import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import type { Catalog } from '../src/domain/types';
import { applyOverride, buildCatalog } from '../src/domain/catalog';
import { validateSong } from '../src/storage/save';
import { validateRules, makePools } from '../src/domain/gacha';
import { createRatingPipeline } from './rating-pipeline';
const read = (p:string) => JSON.parse(readFileSync(p,'utf8'));
const sourceArg=process.argv.indexOf('--source');
const sourcePath=sourceArg>=0?process.argv[sourceArg+1]:(existsSync('data/source/catalog-config.json')?read('data/source/catalog-config.json').source:'data/source/preview.json');
if(!sourcePath)throw new Error('--source 需要一个曲库 JSON 路径');
const source = read(sourcePath) as Catalog;
const overrides = applyOverride(source.mode==='preview'?read('data/source/preview-overrides.json'):{},read('data/overrides/songs.json'));
const merge = read('data/overrides/merges.json');
const additions=read('data/overrides/additions.json') as Pick<Catalog,'songs'|'artists'|'anime'>;
source.songs.push(...additions.songs);source.artists.push(...additions.artists);source.anime.push(...additions.anime);
const artistOverrides=read('data/overrides/artists.json');const animeOverrides=read('data/overrides/anime.json');
const changedArtists=new Set<string>();
source.artists = source.artists.map(a=>{const next=applyOverride(a,artistOverrides[a.id]??{});if(next.id!==a.id)throw new Error('艺人 ID 不能通过字段覆盖修改');if(next.name!==a.name)changedArtists.add(a.id);return next;});
source.anime = source.anime.map(a=>{const next=applyOverride(a,animeOverrides[a.id]??{});if(next.id!==a.id)throw new Error('动画 ID 不能通过字段覆盖修改');return next;});
for(const song of source.songs)if(song.artistIds.some(id=>changedArtists.has(id))){song.search.verification={status:'pending',checkedAt:null,evidenceUrls:[]};song.availableInPool=false;}
const ratingRules=read('data/rules/rating.json');
if(source.mode!=='preview'&&ratingRules.version==='jp-evidence-amq-v1'){
  const rate=createRatingPipeline(ratingRules,read(ratingRules.evidenceFile),read(ratingRules.calibrationFile));
  for(const song of source.songs){const patch=overrides[song.id];const configured=applyOverride(song,patch??{});song.rating=rate(song,configured,Boolean(patch?.rating&&Object.hasOwn(patch.rating,'recognitionPercent')));}
}
const output = buildCatalog(source,overrides,merge.forceMerge,merge.keepSeparate);
for (const song of output.catalog.songs) validateSong(song);
if(source.mode==='production'){
  if(!existsSync('data/source/release-approval.json'))throw new Error('正式曲库需要记录数据使用声明、难度方向和检索核验完成情况');
  const approval=read('data/source/release-approval.json');
  if(approval.catalogVersion!==source.version||(approval.scope!=='local-only'&&approval.metadataRedistributionConfirmed!==true)||approval.difficultyDirectionConfirmed!==true)throw new Error('正式发布的数据核验未通过或版本不匹配');
  for(const song of output.catalog.songs.filter(s=>s.availableInPool)) {
    if(song.poolAdmission==='manual' && approval.scope==='local-only')continue;
    if(song.search.verification.status!=='verified'||!song.search.verification.checkedAt||!song.search.verification.titleQuery||!song.search.verification.artistQuery||!song.search.verification.evidenceUrls.length)throw new Error(`正式入池缺少检索依据：${song.id}`);
  }
}
validateRules(read('data/rules/gacha.json'),makePools(output.catalog));
const prior = existsSync('data/catalog/catalog.json') ? read('data/catalog/catalog.json') as Catalog : null;
const previousAutomatic=existsSync('data/catalog/automatic.json')?read('data/catalog/automatic.json') as Catalog:null;
const priorById=new Map(prior?.songs.map(s=>[s.id,s]));const autoById=new Map(previousAutomatic?.songs.map(s=>[s.id,s]));const sourceById=new Map(source.songs.map(s=>[s.id,s]));
const diff = output.catalog.songs.filter(s=>JSON.stringify(priorById.get(s.id))!==JSON.stringify(s)).map(s=>({id:s.id,oldAutomatic:autoById.get(s.id)??null,newAutomatic:sourceById.get(s.id),oldEffective:priorById.get(s.id)??null,manual:overrides[s.id]??null,effective:s}));
mkdirSync('data/reports',{recursive:true});
writeFileSync('data/reports/changes.json',JSON.stringify({changes:diff,conflicts:output.conflicts},null,2)+'\n');
if (!process.argv.includes('--preview')) {
  writeFileSync('data/catalog/catalog.json',JSON.stringify(output.catalog,null,2)+'\n');
  writeFileSync('data/catalog/automatic.json',JSON.stringify(source,null,2)+'\n');
  writeFileSync('data/catalog/id-migrations.json',JSON.stringify(output.catalog.migrations,null,2)+'\n');
  const cell=(value:string)=>value.replace(/\|/g,'\\|').replace(/[\r\n]/g,' ');
  const artistNames=new Map(output.catalog.artists.map(a=>[a.id,a.name]));
  const rows=output.catalog.songs.map(s=>`| ${s.id} | ${cell(s.title.original)} | ${cell(s.artistIds.map(id=>artistNames.get(id)??id).join('、'))} | ${s.rating.effectiveRarity}${s.rating.provisional?'（暂定）':''} | ${s.availableInPool?(s.search.verification.status==='verified'?'已入池 · 已核验':'已入池 · 手动添加，待核对'):'未入池 · 待检查'} |`);
  mkdirSync('docs',{recursive:true});
  writeFileSync('docs/歌曲ID对照表.json',JSON.stringify(Object.fromEntries(output.catalog.songs.map(s=>[s.id,s.title.original])),null,2)+'\n');
  writeFileSync('docs/歌曲ID与稀有度对照表.json',JSON.stringify(output.catalog.songs.map(s=>({id:s.id,title:s.title.original,rarity:s.rating.effectiveRarity,provisional:s.rating.provisional,recognitionPercent:s.rating.recognitionPercent})),null,2)+'\n');
  const rarities=['LR','UR','SSR','SR','R','N'] as const;
  const counts=rarities.map(r=>`| ${r} | ${output.catalog.songs.filter(s=>s.rating.effectiveRarity===r).length} |`);
  const groups=rarities.map(r=>{
    const songs=output.catalog.songs.filter(s=>s.rating.effectiveRarity===r);
    return `## ${r}（${songs.length} 首）\n\n| 歌曲 ID | 歌名 | 歌手 | 评级状态 |\n|---|---|---|---|\n`+songs.map(s=>`| ${s.id} | ${cell(s.title.original)} | ${cell(s.artistIds.map(id=>artistNames.get(id)??id).join('、'))} | ${s.rating.manualRarity?'手工':s.rating.provisional?'暂定':'指标评级'} |`).join('\n');
  });
  writeFileSync('docs/歌曲稀有度统计.md',`# 当前曲库稀有度与歌曲清单\n\n由曲库构建自动生成，共 ${output.catalog.songs.length} 首，其中 ${output.catalog.songs.filter(s=>s.rating.provisional).length} 首标为暂定评级。每首沿用当前生效评级；[ID、歌名与稀有度 JSON](歌曲ID与稀有度对照表.json)。\n\n| 稀有度 | 歌曲数 |\n|---|---|\n${counts.join('\n')}\n\n${groups.join('\n\n')}\n`);
  writeFileSync('docs/歌曲ID对照表.md',`# 歌曲 ID 对照表\n\n由 \`pnpm catalog:build\` 自动生成，包含全部 ${rows.length} 首歌曲，其中 ${output.catalog.songs.filter(s=>s.availableInPool).length} 首可抽取。\n\n用 ID 在 \`data/overrides/songs.json\` 中填写覆盖；新增条目在 \`data/overrides/additions.json\`。本次新增清单见 [本次新增歌曲](本次新增歌曲.md)。\n\n| 歌曲 ID | 歌名 | 艺人 | 等级 | 状态 |\n|---|---|---|---|---|\n${rows.join('\n')}\n`);
}
console.log(`${process.argv.includes('--preview')?'变更预览':'曲库构建'}：${output.catalog.songs.length} 首${source.mode==='preview'?'预览':'正式'}歌曲，${diff.length} 项变更，${output.conflicts.length} 项合并冲突；通过入池标记 ${output.catalog.songs.filter(s=>s.availableInPool).length} 首。`);
