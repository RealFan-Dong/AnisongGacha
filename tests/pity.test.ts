import test from 'node:test';import assert from 'node:assert/strict';import{readFileSync}from'node:fs';
import{drawBatch,newProgress,makePools}from'../src/domain/gacha';import{pityCounts}from'../src/domain/pity';import{freezeWeights}from'../src/domain/weights';import{exportSave,parseSave}from'../src/storage/save';import type{Catalog,GachaRules}from'../src/domain/types';
const c=JSON.parse(readFileSync('data/catalog/catalog.json','utf8')) as Catalog;
const rules=JSON.parse(readFileSync('data/rules/gacha.json','utf8')) as GachaRules;
const low=(n:number)=>n===10000?9999:0;
const restore=(p:ReturnType<typeof newProgress>)=>parseSave(JSON.stringify(exportSave(p,c)),c).payload;
test('current weights are 1 and 0.15 with exact weighted intervals',()=>{
 assert.equal(rules.ownershipWeights!.ownedWeight,.15);assert.equal(rules.ownershipWeights!.unownedWeight,1);
 const songs=[0,1].map(i=>({...structuredClone(c.songs[0]),id:'weighted-'+i,rating:{...c.songs[0].rating,effectiveRarity:'N' as const},availableInPool:true}));
 const pools=makePools({...c,songs});const frozen=freezeWeights(pools,new Set(['weighted-0']),id=>id,rules.ownershipWeights!);
 const counts=[0,0];for(let ticket=0;ticket<23;ticket++){const pick=frozen.pick('N',limit=>{assert.equal(limit,23);return ticket;});counts[Number(pick.song.id.at(-1))]++;}assert.deepEqual(counts,[3,20]);
});
test('50 SSR / 100 UR / 150 LR trigger on the exact draw and natural LR never resets counters',()=>{
 let p=newProgress();const milestones:Record<number,string>={50:'SSR',100:'UR',150:'LR',200:'SSR',250:'UR',300:'LR'};
 for(let i=1;i<=300;i++){
  p=drawBatch(p,1,c,rules,i===15?()=>0:low).progress;const d=p.draws.at(-1)!;
  assert.equal(d.rarityAtDraw,milestones[i]??(i===15?'LR':'N'));assert.equal(d.guarantee,milestones[i]?'cumulative-'+milestones[i]:undefined);
  if(i===100)assert.deepEqual(pityCounts(i,rules),{LR:100,UR:0,SSR:0});if(i===150)assert.deepEqual(pityCounts(i,rules),{LR:0,UR:0,SSR:0});
  if([49,99,149].includes(i))p=restore(p);
 }assert.deepEqual(restore(p),p);
});
test('ten-pull SR and cumulative guarantee coexist at 50 / 100 / 150 with frozen ownership',()=>{
 for(const [total,rank]of [[40,'SSR'],[90,'UR'],[140,'LR']] as const){
  let p=newProgress();for(let i=0;i<total;i++)p=drawBatch(p,1,c,rules,low).progress;
  const next=drawBatch(restore(p),10,c,rules,low);assert.equal(next.draws.length,10);assert.equal(next.draws[9].rarityAtDraw,rank);assert.equal(next.draws[9].guarantee,'cumulative-'+rank);
  assert.equal(next.draws.filter(d=>d.rarityAtDraw==='SR').length,1);assert.equal(next.draws.filter(d=>d.guarantee==='ten-SR').length,1);
  assert.equal(next.batch.weightSnapshot!.ownedWeight,.15);assert.ok(next.draws.every(d=>typeof d.ownedAtBatchStart==='boolean'));assert.deepEqual(restore(next.progress),next.progress);
 }
});
test('SR guarantee stays exact even when all ordinary results naturally roll LR',()=>{
 const next=drawBatch(newProgress(),10,c,rules,()=>0);assert.equal(next.draws.filter(d=>d.rarityAtDraw==='SR').length,1);assert.equal(next.draws.filter(d=>d.rarityAtDraw==='LR').length,9);assert.deepEqual(restore(next.progress),next.progress);
});
test('old no-pity weight histories remain intact and existing totals count towards restored guarantees',()=>{
 const old:GachaRules={version:'gacha-owned-weight-v1',rates:rules.rates,ownershipWeights:{...rules.ownershipWeights!,version:'ownership-fixed-v1',ownedWeight:.25}};let p=newProgress();for(let i=0;i<49;i++)p=drawBatch(p,1,c,old,low).progress;
 const history=structuredClone(p);p=drawBatch(restore(p),1,c,rules,low).progress;assert.deepEqual(p.draws.slice(0,49),history.draws);assert.equal(p.draws[49].guarantee,'cumulative-SSR');assert.equal(p.drawBatches[0].weightSnapshot!.ownedWeight,.25);assert.deepEqual(restore(p),p);
});
test('save validation rejects forged guarantees and missing ten-pull SR',()=>{
 const next=drawBatch(newProgress(),10,c,rules,low).progress;
 let bad=structuredClone(next);bad.draws[1].guarantee='cumulative-LR';assert.throws(()=>restore(bad),/保底/);
 bad=structuredClone(next);bad.draws.find(d=>d.guarantee==='ten-SR')!.rarityAtDraw='N';assert.throws(()=>restore(bad));
});
