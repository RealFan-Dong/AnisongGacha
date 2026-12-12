// Historical pity data stays readable; no new draw may run a retired rule.
import test from 'node:test';import assert from 'node:assert/strict';import{readFileSync}from'node:fs';
import{drawBatch,newProgress}from'../src/domain/gacha';import{exportSave,parseSave}from'../src/storage/save';import type{Catalog,GachaRules}from'../src/domain/types';
const c=JSON.parse(readFileSync('data/catalog/catalog.json','utf8')) as Catalog;const current=JSON.parse(readFileSync('data/rules/gacha.json','utf8')) as GachaRules;
const old:GachaRules={version:'gacha-v2-pity',rates:current.rates,pity:{LR:150,UR:100,SSR:50},tenPullSR:true};
test('old pity history imports intact and next draw uses weights without retroactive guarantees',()=>{
 let p=newProgress();for(let i=0;i<50;i++){const legacy={version:'gacha-v1',rates:old.rates};p=drawBatch(p,1,c,legacy,n=>n===10000?(i===49?350:9999):0).progress;}
 p.ruleSnapshots=[old];p.drawBatches.forEach(b=>b.rulesVersion=old.version);p.draws[49].guarantee='cumulative-SSR';
 const restored=parseSave(JSON.stringify(exportSave(p,c)),c).payload;assert.deepEqual(restored,p);const next=drawBatch(restored,10,c,current,n=>n===10000?9999:0).progress;assert.deepEqual(next.draws.slice(0,50),p.draws);assert.ok(next.draws.slice(50).every(d=>d.rarityAtDraw==='N'&&!d.guarantee));
 assert.equal(next.drawBatches[0].weightSnapshot,undefined);assert.ok(next.drawBatches.at(-1)!.weightSnapshot);
});
test('retired pity configuration cannot start new draws',()=>assert.throws(()=>drawBatch(newProgress(),10,c,old,()=>0),/旧保底/));
