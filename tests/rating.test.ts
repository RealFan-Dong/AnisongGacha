import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {rateAmqBase,rateTwoLayers,rateJapaneseEvidence,DEFAULT_JAPANESE_POLICY,type JapaneseEvidence} from '../src/domain/rating';
import {createRatingPipeline} from '../scripts/rating-pipeline';
import {applyOverride,buildCatalog} from '../src/domain/catalog';
import type {Catalog} from '../src/domain/types';
const thresholds={SSR:38,SR:27,R:21};
const record=(patch:Partial<JapaneseEvidence>={}):JapaneseEvidence=>({id:'test',category:'singing',kind:'karaoke-annual',year:2025,rank:20,status:'verified',sourceUrl:'https://example.com/chart',...patch});
test('new AMQ layer caps all values at SSR, treats ties equally, and leaves missing values unrated',()=>{
 for(const [v,r]of [[100,'SSR'],[72,'SSR'],[52.5,'SSR'],[38,'SSR'],[37.5,'SR'],[27,'SR'],[21,'R'],[20,'N'],[0,'N']] as const)assert.equal(rateAmqBase(v,thresholds),r);
 for(const v of [null,NaN,Infinity,-1,101]){assert.equal(rateAmqBase(v,thresholds),null);assert.equal(rateTwoLayers(v,thresholds,[]).provisional,true);}
 assert.equal(rateTwoLayers(0,thresholds,[]).provisional,false);
});
test('categories do not double count platforms or same-year and same-week records',()=>{
 const medium=record({rank:40});assert.equal(rateJapaneseEvidence([medium,{...medium,id:'joy'}]).rarity,'SSR');
 assert.equal(rateJapaneseEvidence([medium,record({year:2024,rank:80}),record({year:2023,rank:100})]).rarity,'UR');
 const week=record({category:'consumption',kind:'download-weekly',rank:10,week:'2025-W01'});
 assert.equal(rateJapaneseEvidence(Array.from({length:4},(_,i)=>({...week,id:String(i)}))).strengths.consumption,'medium');
 assert.equal(rateJapaneseEvidence(Array.from({length:4},(_,i)=>({...week,week:'2025-W0'+(i+1)}))).strengths.consumption,'strong');
 const anime=record({category:'consumption',kind:'hot-animation-weekly',rank:20,week:'2025-W01'});
 assert.equal(rateJapaneseEvidence([anime]).rarity,null);
 assert.equal(rateJapaneseEvidence(Array.from({length:4},(_,i)=>({...anime,week:'2025-W0'+(i+1)}))).rarity,'SSR');
});
test('two Japanese strong categories grant LR; a strong plus a medium still grants UR',()=>{
 const strong=record(),medium=record({category:'recognition',kind:'department-award'});
 assert.equal(rateTwoLayers(null,thresholds,[strong,medium]).autoRarity,'UR');
 assert.equal(rateTwoLayers(null,thresholds,[strong,record({category:'recognition',kind:'grand-prize'})]).autoRarity,'LR');
 assert.equal(rateJapaneseEvidence([record({rank:100}),medium]).rarity,'UR');
 assert.equal(rateTwoLayers(null,thresholds,[medium]).autoRarity,'SSR');
 for(const r of [record({category:'recognition',kind:'nomination'}),record({category:'recognition',kind:'artist-award'}),record({status:'ambiguous'})])assert.equal(rateJapaneseEvidence([r]).rarity,null);
});
test('Japanese evidence gates can be maintained through configuration',()=>{
 const policy=structuredClone(DEFAULT_JAPANESE_POLICY);policy.singing.strongAnnualRank=10;
 assert.equal(rateJapaneseEvidence([record()]).rarity,'UR');
 assert.equal(rateJapaneseEvidence([record()],policy).rarity,'SSR');
});
test('identity edits invalidate evidence and manual rank survives automatic recomputation and explicit clearing',()=>{
 const c=JSON.parse(readFileSync('data/source/verified.json','utf8')) as Catalog,s=c.songs[0];
 const ev={...record({category:'recognition',kind:'grand-prize'}),id:'prize'};
 const rate=createRatingPipeline({version:'jp-evidence-amq-v1',ratedAt:'2026-12-12',thresholds},{records:[ev],matches:[{recordId:'prize',songId:s.id,matchedTitle:s.title.original,matchedArtistIds:s.artistIds,matchedVersion:s.versionLabel,status:'verified'}],ambiguous:[]},{id:'frozen',songs:[{id:s.id,value:10}]});
 const rated={...s,rating:rate(s,s)};assert.equal(rated.rating.autoRarity,'UR');
 const one={...c,songs:[rated]};const o={[s.id]:{rating:{manualRarity:'N'}}};assert.equal(buildCatalog(one,o,{},[]).catalog.songs[0].rating.effectiveRarity,'N');
 assert.equal(buildCatalog(one,{[s.id]:{rating:{manualRarity:null}}},{},[]).catalog.songs[0].rating.effectiveRarity,'UR');
 const edited=applyOverride(s,{title:{original:'different recording'}});assert.equal(rate(s,edited).autoRarity,'N');
 const manualMetric=applyOverride(s,{rating:{recognitionPercent:100}});assert.equal(rate(s,manualMetric,true).assessment?.metricOrigin,'manual');
});
