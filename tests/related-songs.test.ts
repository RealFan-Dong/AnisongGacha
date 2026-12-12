import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {drawBatch,newProgress,makePools} from '../src/domain/gacha';
import {achievementValue,matches,validateAchievements} from '../src/domain/achievements';
import {exportSave,parseSave,validateSong} from '../src/storage/save';
import type {Catalog,GachaRules,Achievement,Song} from '../src/domain/types';
const read=(p:string)=>JSON.parse(readFileSync(p,'utf8'));
const catalog=read('data/catalog/catalog.json') as Catalog;
test('project songs can be drawn and restored from snapshots without counting as anime',()=>{
 const song=catalog.songs.find(s=>s.tags.includes('aqours')&&s.usages[0].type==='IM'&&s.rating.provisional&&s.rating.effectiveRarity==='R')!;
 assert.ok(song);validateSong(song);
 const rules:GachaRules={version:'related-song-test-v1',rates:read('data/rules/gacha.json').rates};
 const index=makePools(catalog).R.findIndex(s=>s.id===song.id);
 const progress=drawBatch(newProgress(),1,catalog,rules,n=>n===10000?2150:index).progress;
 assert.equal(progress.draws[0].songId,song.id);
 const removed={...catalog,songs:catalog.songs.filter(s=>s.id!==song.id),anime:catalog.anime.filter(a=>a.id!==song.usages[0].animeId)};
 const restored=parseSave(JSON.stringify(exportSave(progress,catalog)),removed).payload;
 assert.equal(restored.songSnapshots.find(s=>s.song.id===song.id)?.song.usages[0].type,'IM');
 assert(matches(song,{themeTypes:['IM']}));assert(!matches(song,{themeTypes:['IN']}));
 const metric:Achievement={id:'related-metric',enabled:true,title:'动画数',description:'动画数',icon:'',category:'test',hidden:false,rule:{kind:'metric',metric:'uniqueAnime'},tiers:[{id:'one',target:1,points:0}]};
 assert.equal(achievementValue(metric,restored,removed),0);
 const collection:Achievement={...metric,id:'related-filter',rule:{kind:'collection',measure:'unique',filter:{themeTypes:['IM']}}};
 validateAchievements([collection],catalog);assert.equal(achievementValue(collection,restored,removed),1);
 const malformed={...song,usages:[{...song.usages[0],type:'unknown'}]} as unknown as Song;
 assert.throws(()=>validateSong(malformed));
});
test('Aqours batch contains 100 unique titles with sourced credits and explicit missing ratings',()=>{
 const report=read('data/reports/aqours-name-audit-20261212-100.json');
 const songs=catalog.songs.filter(s=>s.tags.includes('manual-batch-20261212-6-aqours-100'));
 assert.equal(songs.length,100);assert.equal(new Set(songs.map(s=>s.title.original)).size,100);
 assert.equal(songs.filter(s=>s.rating.provisional).length,72);
 for(const s of songs){
  const row=report.songs.find((r:{id:string})=>r.id===s.id);assert.ok(row?.evidenceUrls.length);
  assert.ok(row.artists.every((a:{evidenceUrls:string[]})=>a.evidenceUrls.length));
  assert.ok(row.origins.every((a:{evidenceUrls:string[]})=>a.evidenceUrls.length));
  if(s.rating.provisional){assert.equal(s.rating.recognitionPercent,null);assert.equal(s.rating.autoRarity,'R');assert.equal(s.rating.effectiveRarity,s.rating.manualRarity??'R');}
 }
});
