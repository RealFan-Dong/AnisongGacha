import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {makePools} from '../src/domain/gacha';
import {rateTwoLayers,type JapaneseEvidence} from '../src/domain/rating';
import type {Catalog} from '../src/domain/types';
const read=(p:string)=>JSON.parse(readFileSync(p,'utf8'));
test('local pool supports explicit manual additions and preserves verified songs and measured grades',()=>{
 const c=read('data/catalog/catalog.json') as Catalog;const rules=read('data/rules/rating.json');const evidence=read('data/source/verification-evidence.json');
 assert.equal(c.mode,'production');const active=c.songs.filter(s=>s.availableInPool);assert.ok(active.length>=37);const pools=makePools(c);for(const song of c.songs.filter(s=>!s.availableInPool))assert.ok(!Object.values(pools).flat().some(s=>s.id===song.id));
 const verified=active.filter(s=>s.search.verification.status==='verified');
 const manual=active.filter(s=>s.poolAdmission==='manual');
 assert.equal(verified.length,37);assert.equal(verified.length+manual.length,active.length);
 for(const s of verified){assert.equal(s.search.verification.titleQuery,s.title.original);assert.ok(evidence.some((e:{id:string})=>e.id===s.id));}
 for(const s of manual){assert.equal(s.search.verification.status,'pending');assert.equal(s.search.verification.checkedAt,null);assert.deepEqual(s.search.verification.evidenceUrls,[]);}
 const ratingEvidence=read(rules.evidenceFile);const records=new Map<string,JapaneseEvidence>(ratingEvidence.records.map((r:JapaneseEvidence)=>[r.id,r]));
 for(const s of active){
   assert.equal(s.rating.rulesetVersion,rules.version);
   const ev=s.rating.assessment!.evidenceIds.map(id=>({...records.get(id)!,status:'verified' as const}));
   assert.equal(s.rating.autoRarity,rateTwoLayers(s.rating.recognitionPercent,rules.thresholds,ev).autoRarity);
   assert.equal(s.rating.effectiveRarity,s.rating.manualRarity??s.rating.autoRarity);
 }
 for(const id of ['amq_11860','amq_66587','amq_19861','amq_8169'])assert.equal(c.songs.find(s=>s.id===id)?.availableInPool,true);
 assert.ok(active.some(s=>s.id==='amq_71657'));assert.ok(active.some(s=>s.id==='amq_23582'));
 for(const pool of Object.values(makePools(c)))assert.ok(pool.length>0);
});
