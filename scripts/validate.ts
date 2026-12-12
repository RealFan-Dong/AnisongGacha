import { readFileSync, readdirSync } from 'node:fs';
import type { Achievement, Catalog, GachaRules } from '../src/domain/types';
import { validateSong } from '../src/storage/save';
import { makePools,validateRules,canonicalId } from '../src/domain/gacha';
import { validateAchievements } from '../src/domain/achievements';
const read=(p:string)=>JSON.parse(readFileSync(p,'utf8'));
const catalog=read('data/catalog/catalog.json') as Catalog;
const rules=read('data/rules/gacha.json') as GachaRules;
const ids=new Set<string>();const artists=new Set(catalog.artists.map(a=>a.id));const anime=new Set(catalog.anime.map(a=>a.id));
const approval=read('data/source/release-approval.json');
for(const song of catalog.songs){
  validateSong(song);
  if(ids.has(song.id))throw new Error(`重复歌曲 ID：${song.id}`);ids.add(song.id);
  if(song.artistIds.some(a=>!artists.has(a))||song.usages.some(u=>!anime.has(u.animeId)))throw new Error(`无效引用：${song.id}`);
  if(song.rating.effectiveRarity!==(song.rating.manualRarity??song.rating.autoRarity))throw new Error('生效等级不一致');
  if(song.availableInPool&&!(song.poolAdmission==='manual'&&approval.scope==='local-only')&&(song.search.verification.status!=='verified'||!song.search.verification.checkedAt||!song.search.verification.evidenceUrls.length||!song.search.verification.titleQuery||!song.search.verification.artistQuery))throw new Error(`正式入池缺少双重检索核验：${song.id}`);
}
for(const id of Object.keys(catalog.migrations))if(!ids.has(canonicalId(id,catalog.migrations)))throw new Error('迁移目标不存在');
validateRules(rules,makePools(catalog));
validateAchievements(read('data/achievements.json') as Achievement[],catalog);
for(const file of readdirSync('templates/achievements'))validateAchievements([read(`templates/achievements/${file}`)],catalog);
console.log(`校验通过：${catalog.songs.length} 首${catalog.mode==='preview'?'预览':'正式'}歌曲、6 档出率、歌曲引用、ID 迁移、正式成就及 4 个停用模板。`);
