import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chooseRarity,drawBatch,newProgress,randomInt,rebuild,validateRules,makePools } from '../src/domain/gacha';
import { applyOverride,buildCatalog } from '../src/domain/catalog';
import { achievementValue,evaluateAchievements,achievementStats,validateAchievements } from '../src/domain/achievements';
import { computeThresholds,median,rateRecognition } from '../src/domain/rating';
import { parseSave,exportSave,MAX_SAVE_BYTES } from '../src/storage/save';
import type { Catalog,GachaRules,Achievement,Progress,Draw,Batch } from '../src/domain/types';
const catalog=JSON.parse(readFileSync('data/catalog/catalog.json','utf8')) as Catalog;
// Legacy rules remain replayable after the guarantee upgrade.
const rules:GachaRules={version:'gacha-v1',rates:JSON.parse(readFileSync('data/rules/gacha.json','utf8')).rates};
const at='2026-12-11T12:00:00.000Z';
const roundTrip=(p:Progress,c=catalog)=>parseSave(JSON.stringify(exportSave(p,c)),c).payload;
function repeated(size:1|10=10){return drawBatch(newProgress(at),size,catalog,rules,()=>0,at).progress;}
test('fixed probability boundaries and all 10,000 tickets exactly match configured rates',()=>{
  const counts={LR:0,UR:0,SSR:0,SR:0,R:0,N:0};for(let i=0;i<10000;i++)counts[chooseRarity(i,rules)]++;
  assert.deepEqual(counts,{LR:100,UR:250,SSR:600,SR:1200,R:3000,N:4850});
  for(const [n,r] of [[0,'LR'],[99,'LR'],[100,'UR'],[349,'UR'],[350,'SSR'],[949,'SSR'],[950,'SR'],[2149,'SR'],[2150,'R'],[5149,'R'],[5150,'N'],[9999,'N']] as const)assert.equal(chooseRarity(n,rules),r);
});
test('unbiased integer mapping rejects incomplete upper range',()=>{const sequence=[0xffffffff,0xfffffffe,7];assert.equal(randomInt(3,()=>sequence.shift()!),2);assert.equal(sequence.length,1);assert.throws(()=>randomInt(0));});
test('ten draws are independent with no guarantee and only the first duplicate is NEW',()=>{const p=drawBatch(newProgress(at),10,catalog,rules,n=>n===10000?9999:0,at).progress;assert.equal(p.draws.length,10);assert.equal(p.draws.filter(d=>d.isNew).length,1);assert.ok(p.draws.every(d=>d.rarityAtDraw==='N'));assert.equal(p.collection[0].count,10);assert.equal(p.counters.duplicates,9);});
test('2 singles + 3 ten-pulls yield 32 draws and correct batch counters',()=>{let p=newProgress(at);for(const n of [1,1,10,10,10] as const)p=drawBatch(p,n,catalog,rules,()=>0,at).progress;assert.equal(p.counters.totalDraws,32);assert.equal(p.counters.singlePullBatches,2);assert.equal(p.counters.tenPullBatches,3);assert.equal(p.draws.filter(d=>d.isNew).length,1);assert.equal(Object.values(p.counters.rarityCounts).reduce((a,b)=>a+b,0),32);});
test('each rank picks the injected in-rank song index',()=>{const pools=makePools(catalog);const ticket=350;let i=0;const p=drawBatch(newProgress(at),1,catalog,rules,()=>i++===0?ticket:pools.SSR.length-1,at).progress;assert.equal(p.draws[0].songId,pools.SSR.at(-1)!.id);});
test('empty ranks or malformed rates fail instead of redistributing probabilities',()=>{const empty={...catalog,songs:catalog.songs.filter(s=>s.rating.effectiveRarity!=='LR')};assert.throws(()=>validateRules(rules,makePools(empty)));assert.throws(()=>validateRules({...rules,rates:{...rules.rates,LR:2}}));});
test('save round trip preserves all progress; repeated replacement never adds draws',()=>{const p=repeated();const restored=roundTrip(p);assert.deepEqual(restored,p);assert.deepEqual(roundTrip(restored),p);});
test('corrupt/newer/partial/duplicate-ID/invalid counters cannot import',()=>{const p=repeated();for(const mutate of [(s:ReturnType<typeof exportSave>)=>{s.schemaVersion=2 as 1;},(s:ReturnType<typeof exportSave>)=>{s.payload.draws.pop();},(s:ReturnType<typeof exportSave>)=>{s.payload.draws[1].id=s.payload.draws[0].id;},(s:ReturnType<typeof exportSave>)=>{s.payload.counters.totalDraws=-1;},(s:ReturnType<typeof exportSave>)=>{s.payload.draws[1].position=0;},(s:ReturnType<typeof exportSave>)=>{s.payload.collection[0].count=900;},(s:ReturnType<typeof exportSave>)=>{s.payload.songSnapshots[0].song.title.original='';}]){const save=structuredClone(exportSave(p,catalog));mutate(save);assert.throws(()=>parseSave(JSON.stringify(save),catalog));}assert.throws(()=>parseSave('{broken',catalog));assert.equal(p.draws.length,10);});
test('removed songs restore through snapshots; merges sum collections without rewriting history',()=>{let p=drawBatch(newProgress(at),1,catalog,rules,()=>0,at).progress;let calls=0;p=drawBatch(p,1,catalog,rules,()=>calls++===0?100:0,at).progress;const first=p.draws[0].songId,second=p.draws[1].songId;const updated={...catalog,migrations:{[second]:first},songs:catalog.songs.filter(s=>s.id!==second)};const restored=roundTrip(p,updated);assert.equal(restored.collection.length,1);assert.equal(restored.collection[0].count,2);assert.equal(restored.draws[1].songId,second);assert.equal(restored.counters.totalDraws,2);assert.deepEqual(roundTrip(restored,updated),restored);});
test('manual fields win, null clears, arrays replace, source is unchanged',()=>{const original=catalog.songs[0];const patch={title:{original:'手工名称'},artistIds:[original.artistIds[0]],rating:{manualRarity:null},search:{queryOverride:null}};const next=applyOverride(original,patch);assert.equal(next.title.original,'手工名称');assert.equal(next.rating.manualRarity,null);assert.notEqual(original.title.original,'手工名称');assert.deepEqual(next.artistIds,[original.artistIds[0]]);});
test('repeated imports deduplicate; explicit keepSeparate preserves versions',()=>{const a=structuredClone(catalog.songs[0]);const b={...structuredClone(a),id:'copy-song'};const source={...catalog,songs:[a,b,a]};const built=buildCatalog(source,{}, {},[]);assert.equal(built.catalog.songs.length,1);assert.equal(built.catalog.migrations['copy-song'],a.id);const separate=buildCatalog({...catalog,songs:[a,b]}, {},{},['copy-song']);assert.equal(separate.catalog.songs.length,2);const version={...b,versionLabel:'2026 re-recording'};assert.equal(buildCatalog({...catalog,songs:[a,version]}, {},{},[]).catalog.songs.length,2);});
test('title change invalidates search status; forceMerge handles reverse ordering and preserves uses',()=>{const a={...structuredClone(catalog.songs[0]),availableInPool:true};a.search.verification={status:'verified',checkedAt:at,evidenceUrls:['https://example.com']};const b=structuredClone(catalog.songs[7]);const built=buildCatalog({...catalog,songs:[b,a]},{[a.id]:{title:{original:'changed'}}},{[b.id]:a.id},[]);assert.equal(built.catalog.songs.length,1);assert.equal(built.catalog.songs[0].availableInPool,false);assert.equal(built.catalog.songs[0].search.verification.status,'pending');assert.equal(built.catalog.migrations[b.id],a.id);});
test('queryOverride alone cannot keep a stale verified identity after renaming',()=>{
  const a=structuredClone(catalog.songs[0]);a.search.verification={status:'verified',checkedAt:at,evidenceUrls:['https://example.com'],titleQuery:a.title.original,artistQuery:'original artist'};
  const result=buildCatalog({...catalog,songs:[a]},{[a.id]:{title:{original:'changed'},search:{queryOverride:'changed search'}}},{},[]);
  assert.equal(result.catalog.songs[0].search.verification.status,'pending');
});
const metric:Achievement={id:'metric',enabled:true,title:'test',description:'{current}/{target}',icon:'♪',category:'test',hidden:false,rule:{kind:'metric',metric:'totalDraws'},tiers:[{id:'one',target:1,points:5},{id:'ten',target:10,points:10}]};
test('manual admission keeps pending songs drawable and still permits removal and save restore',()=>{
  const song=structuredClone(catalog.songs[0]);
  song.search.verification={status:'pending',checkedAt:null,evidenceUrls:[]};
  song.availableInPool=true;
  const source={...catalog,songs:[song,...catalog.songs.slice(1)]};
  assert.equal(buildCatalog(source,{}, {},[]).catalog.songs[0].availableInPool,false);
  const manual=buildCatalog(source,{[song.id]:{poolAdmission:'manual'}},{},[]).catalog;
  assert.equal(manual.songs[0].search.verification.status,'pending');
  assert.ok(makePools(manual)[song.rating.effectiveRarity].some(s=>s.id===song.id));
  const p=drawBatch(newProgress(at),1,manual,rules,()=>0,at).progress;
  assert.deepEqual(roundTrip(p,manual),p);
  assert.equal(buildCatalog(manual,{[song.id]:{availableInPool:false}},{},[]).catalog.songs[0].availableInPool,false);
});
test('single/multistage achievements are idempotent; disabling preserves facts but no points',()=>{const p=evaluateAchievements(repeated(),catalog,[metric]);assert.equal(p.achievementUnlocks.length,2);assert.equal(evaluateAchievements(p,catalog,[metric]).achievementUnlocks.length,2);assert.equal(achievementStats(p,[metric]).points,15);assert.equal(achievementStats(p,[{...metric,enabled:false}]).points,0);assert.equal(evaluateAchievements(p,catalog,[{...metric,tiers:[{id:'one',target:100,points:5}]}]).achievementUnlocks.length,2);});
test('collection, songSet, batch and retrospective computation use the right counting basis',()=>{const p=repeated();const songId=p.draws[0].songId;assert.equal(achievementValue({...metric,rule:{kind:'collection',measure:'copies',filter:{rarities:['LR']}}},p,catalog),10);assert.equal(achievementValue({...metric,rule:{kind:'collection',measure:'unique',filter:{rarities:['LR']}}},p,catalog),1);assert.equal(achievementValue({...metric,rule:{kind:'songSet',songIds:[songId,songId]}},p,catalog),1);const changed={...catalog,songs:catalog.songs.map(s=>({...s,rating:{...s.rating,effectiveRarity:'N' as const}}))};assert.equal(achievementValue({...metric,rule:{kind:'batch',batchSize:10,filter:{minRarity:'UR'}}},p,changed),10);assert.ok(evaluateAchievements(p,catalog,[metric],true).achievementUnlocks.every(u=>u.backfilled));});
test('achievement config rejects duplicate IDs, wrong refs, invalid stages and negative points',()=>{for(const configs of [[metric,metric],[{...metric,tiers:[{id:'x',target:1,points:-1}]}],[{...metric,rule:{kind:'songSet',songIds:['missing']}}],[{...metric,tiers:[{id:'x',target:10,points:1},{id:'y',target:2,points:1}]}]])assert.throws(()=>validateAchievements(configs as Achievement[],catalog));});
test('fixed quantiles, median and missing-value fallback do not invent recognition data',()=>{const thresholds=computeThresholds(Array.from({length:101},(_,i)=>i));assert.deepEqual(thresholds,{LR:99,UR:95,SSR:85,SR:65,R:35});assert.equal(rateRecognition(95,thresholds),'UR');assert.equal(rateRecognition(null,thresholds),'R');assert.equal(rateRecognition(0,thresholds),'N');assert.equal(median([1,9,5,7,null as unknown as number]),6);});
test('100,000 draw capacity: complete export remains under limit and restores consistently',()=>{
  const sample=repeated();const batches:Batch[]=[];const draws:Draw[]=[];
  for(let i=0;i<10000;i++){const id=`batch-${i}`;batches.push({...sample.drawBatches[0],id});for(let j=0;j<10;j++)draws.push({...sample.draws[j],id:`draw-${i*10+j}`,batchId:id,sequence:i*10+j+1,isNew:i===0&&j===0});}
  const p=rebuild({...sample,drawBatches:batches,draws});const start=performance.now();const serialized=JSON.stringify(exportSave(p,catalog));const bytes=new TextEncoder().encode(serialized).byteLength;assert.ok(bytes<MAX_SAVE_BYTES);const restored=parseSave(serialized,catalog);assert.equal(restored.payload.counters.totalDraws,100000);assert.equal(restored.payload.collection[0].count,100000);assert.equal(restored.payload.drawBatches.length,10000);console.log(`CAPACITY: ${bytes} bytes, export + validate ${(performance.now()-start).toFixed(0)} ms`);
});
