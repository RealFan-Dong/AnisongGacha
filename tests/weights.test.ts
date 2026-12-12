import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync}from'node:fs';
import {RARITIES}from'../src/domain/types';import type{Catalog,GachaRules}from'../src/domain/types';
import{freezeWeights,weightTickets,randomBigInt}from'../src/domain/weights';
import{drawBatch,newProgress,makePools,validateRules,chooseRarity}from'../src/domain/gacha';
import{exportSave,parseSave}from'../src/storage/save';
const source=JSON.parse(readFileSync('data/catalog/catalog.json','utf8')) as Catalog;
// Historical no-pity 0.25 configuration still round-trips unchanged.
const current=JSON.parse(readFileSync('data/rules/gacha.json','utf8')) as GachaRules;
const rules:GachaRules={version:'gacha-owned-weight-v1',rates:current.rates,ownershipWeights:{...current.ownershipWeights!,version:'ownership-fixed-v1',ownedWeight:0.25}};const w=rules.ownershipWeights!;
function fixture(n=2):Catalog {return {...source,migrations:{},songs:RARITIES.flatMap(r=>Array.from({length:r==='N'?n:1},(_,i)=>{const s=structuredClone(source.songs[0]);s.id=r+'-'+i;s.rating.effectiveRarity=r;s.availableInPool=true;return s;}))};}
const low=(n:number)=>n===10000?9999:0;
const restore=(p:ReturnType<typeof newProgress>,c:Catalog)=>parseSave(JSON.stringify(exportSave(p,c)),c).payload;
test('20 unowned and 80 owned give exactly 50% in-rank new probability and correct boundaries',()=>{
 const c=fixture(100),owned=new Set(c.songs.filter(s=>s.id.startsWith('N-')).slice(20).map(s=>s.id));const f=freezeWeights(makePools(c),owned,id=>id,w);const counts=new Map<string,number>();
 for(let ticket=0;ticket<160;ticket++){const s=f.pick('N',limit=>{assert.equal(limit,160);return ticket;});counts.set(s.song.id,(counts.get(s.song.id)||0)+1);}
 assert.equal([...counts].filter(([id])=>+id.slice(2)<20).reduce((n,[,v])=>n+v,0),80);
 assert.equal(counts.get('N-0'),4);assert.equal(counts.get('N-20'),1);
 for(const [ticket,id]of [[0,'N-0'],[3,'N-0'],[4,'N-1'],[79,'N-19'],[80,'N-20'],[159,'N-99']] as const)assert.equal(f.pick('N',()=>ticket).song.id,id);
});
test('ten-pull freezes ownership, allows repeated new song, and updates only next batch',()=>{
 const c=fixture();const first=drawBatch(newProgress(),1,c,rules,low).progress;assert.equal(first.draws[0].songId,'N-0');
 const ten=drawBatch(first,10,c,rules,n=>n===10000?9999:1);assert.ok(ten.draws.every(d=>d.songId==='N-1'&&!d.ownedAtBatchStart&&!d.guarantee));assert.equal(ten.draws.filter(d=>d.isNew).length,1);assert.deepEqual(ten.batch.weightSnapshot!.counts.N,{owned:1,unowned:1});
 const next=drawBatch(restore(ten.progress,c),1,c,rules,low);assert.deepEqual(next.batch.weightSnapshot!.counts.N,{owned:2,unowned:0});assert.equal(next.draws[0].ownedAtBatchStart,true);assert.deepEqual(restore(next.progress,c),next.progress);
});
test('all owned, all unowned and equal coefficients select uniformly; copies do not compound',()=>{
 const c=fixture(8);for(const owned of [new Set<string>(),new Set(c.songs.map(s=>s.id))]){const f=freezeWeights(makePools(c),owned,id=>id,w);for(let i=0;i<8;i++)assert.equal(f.pick('N',limit=>{assert.equal(limit,8);return i;}).song.id,'N-'+i);}
 const f=freezeWeights(makePools(c),new Set(['N-0']),id=>id,{...w,ownedWeight:1});assert.equal(f.pick('N',()=>7).song.id,'N-7');
 let p=drawBatch(newProgress(),1,c,rules,low).progress;const before=drawBatch(p,1,c,rules,low).batch.weightSnapshot;
 for(let i=0;i<30;i++)p=drawBatch(p,1,c,{version:'legacy',rates:rules.rates},low).progress;
 assert.deepEqual(drawBatch(p,1,c,rules,low).batch.weightSnapshot,before);
});
test('legacy no-pity snapshots preserve their grade distribution without guarantees',()=>{
 const counts=Object.fromEntries(RARITIES.map(r=>[r,0]));for(let i=0;i<10000;i++)counts[chooseRarity(i,rules)]++;assert.deepEqual(counts,{LR:100,UR:250,SSR:600,SR:1200,R:3000,N:4850});
 const c=fixture();let p=newProgress();for(let i=0;i<16;i++)p=drawBatch(p,10,c,rules,low).progress;assert.equal(p.draws.length,160);assert.ok(p.draws.every(d=>d.rarityAtDraw==='N'&&!d.guarantee));
});
test('invalid coefficients fail, exact decimal tickets support tiny, large and scientific values',()=>{
 for(const [owned,unowned]of [[0,1],[-1,1],[2,1],[NaN,1],[1,Infinity],[1,0]])assert.throws(()=>validateRules({...rules,ownershipWeights:{...w,ownedWeight:owned,unownedWeight:unowned}}));
 assert.deepEqual(weightTickets(w),{owned:1n,unowned:4n});assert.deepEqual(weightTickets({...w,ownedWeight:0.1,unownedWeight:0.3}),{owned:1n,unowned:3n});
 assert.equal(weightTickets({...w,ownedWeight:1e-30,unownedWeight:1e30}).unowned,10n**60n);
 assert.equal(randomBigInt(0x100000001n,()=>0),0n);
 let calls=0;const words=[0xffffffff,0xffffffff,0,7];assert.equal(randomBigInt(0x100000001n,()=>{calls++;return words.shift()!;}),7n);assert.equal(calls,4);
});
test('manual coefficient changes need a new version and never rewrite historical snapshots',()=>{
 const c=fixture();const p=drawBatch(newProgress(),10,c,rules,low).progress;const history=structuredClone(p.drawBatches);const changed={...rules,ownershipWeights:{...w,ownedWeight:0.5}};
 assert.throws(()=>drawBatch(p,1,c,changed,low),/版本/);
 const next=drawBatch(p,1,c,{...changed,version:'gacha-owned-weight-v2',ownershipWeights:{...changed.ownershipWeights,version:'ownership-fixed-v2'}},low).progress;
 assert.deepEqual(next.drawBatches.slice(0,1),history);assert.equal(next.ruleSnapshots[0].ownershipWeights!.ownedWeight,0.25);assert.equal(next.drawBatches[1].weightSnapshot!.ownedWeight,0.5);assert.deepEqual(restore(next,c),next);
});
test('stable ID migrations determine ownership; malformed snapshots and per-batch ownership are rejected',()=>{
 const c=fixture();let p=drawBatch(newProgress(),1,c,rules,low).progress;const merged={...c,migrations:{'N-0':'N-1'},songs:c.songs.filter(s=>s.id!=='N-0')};const next=drawBatch(p,1,merged,rules,low);assert.equal(next.draws[0].ownedAtBatchStart,true);assert.equal(next.draws[0].isNew,false);
 p=drawBatch(p,10,c,rules,low).progress;
 for(const mutate of [(x:typeof p)=>{delete x.drawBatches[0].weightSnapshot;},(x:typeof p)=>{x.drawBatches[1].startTotalDraws=0;},(x:typeof p)=>{x.drawBatches[1].weightSnapshot!.ownedWeight=0.5;},(x:typeof p)=>{delete x.draws[1].ownedAtBatchStart;},(x:typeof p)=>{x.draws[1].guarantee='ten-SR';}]){const bad=structuredClone(p);mutate(bad);assert.throws(()=>restore(bad,c));}
});
test('100,000 weighted draws retain compact snapshots and import without reusing completed batch weights',()=>{
 const c=fixture(),sample=drawBatch(newProgress(),10,c,rules,low).progress;
 const batches:typeof sample.drawBatches=[],draws:typeof sample.draws=[];
 for(let i=0;i<10000;i++){
  const batch=structuredClone(sample.drawBatches[0]);batch.id='weight-batch-'+i;batch.startTotalDraws=i*10;
  if(i>0)batch.weightSnapshot!.counts.N={owned:1,unowned:1};batches.push(batch);
  for(let j=0;j<10;j++)draws.push({...sample.draws[j],id:`weight-draw-${i*10+j}`,batchId:batch.id,sequence:i*10+j+1,isNew:i===0&&j===0,ownedAtBatchStart:i>0});
 }
 const p={...sample,drawBatches:batches,draws,collection:[{...sample.collection[0],count:100000}],counters:{...sample.counters,totalDraws:100000,tenPullBatches:10000,duplicates:99999,rarityCounts:{...sample.counters.rarityCounts,N:100000}}};
 const serialized=JSON.stringify(exportSave(p,c));assert.ok(new TextEncoder().encode(serialized).byteLength<100*1024*1024);
 const restored=parseSave(serialized,c).payload;assert.equal(restored.draws.length,100000);
 assert.deepEqual(drawBatch(restored,1,c,rules,low).batch.weightSnapshot!.counts.N,{owned:1,unowned:1});
});
