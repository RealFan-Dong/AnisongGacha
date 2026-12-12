import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {applyOverride} from '../src/domain/catalog';
import type {Catalog,Song,Rarity} from '../src/domain/types';

const paths={
  batch:'docs/新增歌曲-20261212-第6批Aqours100首ID对照.json',
  original:'data/reports/aqours-name-audit-20261212-100.json',
  automatic:'data/catalog/automatic.json',
  catalog:'data/catalog/catalog.json',
  overrides:'data/overrides/songs.json',
};
const inputs=Object.fromEntries(Object.entries(paths).map(([key,path])=>[key,readFileSync(path,'utf8')]));
const read=(key:keyof typeof paths)=>JSON.parse(inputs[key]);
const ids=Object.keys(read('batch'));
const original=read('original') as {songs:{id:string;rarity:Rarity;provisional:boolean;recognitionPercent:number|null}[]};
const automatic=read('automatic') as Catalog;
const catalog=read('catalog') as Catalog;
const overrides=read('overrides') as Record<string,{rating?:Record<string,unknown>}>;
const sourceById=new Map(automatic.songs.map(s=>[s.id,s]));
const currentById=new Map(catalog.songs.map(s=>[s.id,s]));
const originalById=new Map(original.songs.map(s=>[s.id,s]));
assert.equal(ids.length,100);
const rows=ids.map(id=>{
  const source=sourceById.get(id),current=currentById.get(id),initial=originalById.get(id);
  assert(source&&current&&initial,`缺少歌曲 ${id}`);
  const patch=overrides[id]??{};
  const configured=applyOverride(source,patch) as Song;
  const configuredEffective=configured.rating.manualRarity??configured.rating.autoRarity;
  const ratingPatch=patch.rating??null;
  const manualOverridePresent=ratingPatch!==null&&Object.hasOwn(ratingPatch,'manualRarity');
  return {
    id,title:current.title.original,versionLabel:current.versionLabel,
    originalAutomaticRarity:initial.rarity,
    originalAutomaticProvisional:initial.provisional,
    originalRecognitionPercent:initial.recognitionPercent,
    builtAutomaticRarity:source.rating.autoRarity,
    songsJsonRatingPatch:ratingPatch,
    manualOverridePresent,
    manualRarityOverride:manualOverridePresent?ratingPatch.manualRarity:null,
    configuredAutomaticRarity:configured.rating.autoRarity,
    configuredManualRarity:configured.rating.manualRarity,
    configuredEffectiveRarity:configuredEffective,
    configuredRatingBasis:configured.rating.manualRarity!==null?'手工覆盖':configured.rating.provisional?'自动暂定':'自动评级',
    currentBuiltAutomaticRarity:current.rating.autoRarity,
    currentBuiltManualRarity:current.rating.manualRarity,
    currentBuiltEffectiveRarity:current.rating.effectiveRarity,
    currentBuiltProvisional:current.rating.provisional,
    matchesCurrentBuild:configuredEffective===current.rating.effectiveRarity,
  };
});
const tiers=['LR','UR','SSR','SR','R','N'] as const;
const count=(key:'originalAutomaticRarity'|'configuredEffectiveRarity'|'currentBuiltEffectiveRarity')=>Object.fromEntries(tiers.map(t=>[t,rows.filter(r=>r[key]===t).length]));
const summary={songs:rows.length,originalProvisional:rows.filter(r=>r.originalAutomaticProvisional).length,
  manualOverrides:rows.filter(r=>r.manualOverridePresent&&r.manualRarityOverride!==null).length,
  pendingRarityDifferences:rows.filter(r=>!r.matchesCurrentBuild).length,
  originalAutomaticCounts:count('originalAutomaticRarity'),
  configuredEffectiveCounts:count('configuredEffectiveRarity'),
  currentBuiltEffectiveCounts:count('currentBuiltEffectiveRarity'),
};
const report={scope:'第6批Aqours新增100首；按本次运行时文件生成的稀有度快照',
  sources:Object.entries(paths).map(([key,path])=>({key,path,sha256:createHash('sha256').update(inputs[key]).digest('hex')})),
  precedence:'配置应生效值 = 应用 songs.json 覆盖后，manualRarity 非 null 时取 manualRarity，否则取 autoRarity。当前构建值单独读取 catalog.json，不假定已重建。',
  summary,rows};
const output='docs/Aqours本轮新增100首-ID歌名与稀有度对照';
writeFileSync(output+'.json',JSON.stringify(report,null,2)+'\n');
const cell=(v:unknown)=>String(v).replace(/\|/g,'\\|').replace(/[\r\n]/g,' ');
const manual=(r:typeof rows[number])=>!r.manualOverridePresent?'未设置':r.manualRarityOverride===null?'null（清除手工）':String(r.manualRarityOverride);
const table=(data:typeof rows)=>'| 歌曲 ID | 当前歌名 | 原始自动稀有度 | 自动评级状态 | 原始辨识指标 | songs.json 手工值 | 按配置应生效 | 当前构建值 | 一致性 |\n|---|---|---|---|---|---|---|---|---|\n'+data.map(r=>`| ${r.id} | ${cell(r.title)}${r.versionLabel?'［'+cell(r.versionLabel)+'］':''} | ${r.originalAutomaticRarity} | ${r.originalAutomaticProvisional?'暂定':'有指标'} | ${r.originalRecognitionPercent===null?'无':r.originalRecognitionPercent+'%'} | ${manual(r)} | ${r.configuredEffectiveRarity}（${r.configuredRatingBasis}） | ${r.currentBuiltEffectiveRarity} | ${r.matchesCurrentBuild?'一致':'待同步'} |`).join('\n')+'\n';
const distribution='| 稀有度 | 原始自动划分 | 按 songs.json 应生效 | 当前构建值 |\n|---|---|---|---|\n'+tiers.map(t=>`| ${t} | ${summary.originalAutomaticCounts[t]} | ${summary.configuredEffectiveCounts[t]} | ${summary.currentBuiltEffectiveCounts[t]} |`).join('\n');
const doc=`# Aqours 本轮新增100首：ID、歌名与稀有度对照\n\n覆盖第6批新增的全部100首歌曲。本表读取运行时磁盘文件，不改评级、不重新构建曲库。\n\n## 读取结果\n\n- 原始自动划分中，${summary.originalProvisional}首缺少辨识指标、暂定为R。\n- songs.json 为${summary.manualOverrides}首设置了非空手工稀有度。\n- ${summary.pendingRarityDifferences}首的配置应生效稀有度与当前构建值不同，已标为“待同步”；即使手工值与自动值相同，也会照实列出。\n\n${distribution}\n\n## 列的含义\n\n- **原始自动稀有度／自动评级状态／原始辨识指标**：读取[Aqours新增核对报告](../data/reports/aqours-name-audit-20261212-100.json)，保留本轮最初导入时的自动划分；“暂定”只说明自动评级缺少指标，不代表手工指定的等级也是暂定。\n- **songs.json手工值**：读取[歌曲覆盖配置](../data/overrides/songs.json)的 rating.manualRarity。“未设置”表示该字段不存在；null表示明确清除手工覆盖。原始rating覆盖对象及manualReason保存在[配套JSON](Aqours本轮新增100首-ID歌名与稀有度对照.json)。\n- **按配置应生效**：对[最后构建的自动层](../data/catalog/automatic.json)应用当前songs.json后计算；manualRarity非null优先，否则使用autoRarity。表内同时注明手工覆盖、自动评级或自动暂定。\n- **当前构建值**：直接读取[当前有效曲库](../data/catalog/catalog.json)的rating.effectiveRarity，代表现有构建数据中的实际值。与配置不一致不表示覆盖丢失，可能尚未重新构建。\n\n本次仅生成对照文档。若后续决定应用覆盖，可运行曲库构建；之后执行 \`node --import tsx scripts/report-aqours-rarities.ts\` 更新本表。当前歌名以有效曲库为准，版本标签放在方括号中。\n\n## 100首完整对照\n\n${table(rows)}\n## 配置与当前构建不一致的${summary.pendingRarityDifferences}首\n\n${table(rows.filter(r=>!r.matchesCurrentBuild))}`;
writeFileSync(output+'.md',doc);
// Ensure the report used one consistent snapshot and did not alter its inputs.
for(const [key,path]of Object.entries(paths))assert.equal(readFileSync(path,'utf8'),inputs[key],`生成期间输入文件发生变化：${path}`);
assert.equal(new Set(rows.map(r=>r.id)).size,100);
assert.equal(rows.reduce((n,r)=>n+Number(r.originalAutomaticProvisional),0),72);
console.log(JSON.stringify(summary,null,2));
