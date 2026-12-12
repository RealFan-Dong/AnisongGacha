import { RARITIES, THEME_TYPES } from '../domain/types';
import type { Catalog, Progress, SaveFile, Song } from '../domain/types';
import { validateWeights } from '../domain/weights';
import { cumulativeGuarantee } from '../domain/pity';
import { rebuild, validateRules } from '../domain/gacha';

export const MAX_SAVE_BYTES = 100 * 1024 * 1024;
function ensure(value: unknown, message: string): asserts value { if (!value) throw new Error(message); }
const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const isText = (v: unknown): v is string => typeof v === 'string' && v.length > 0 && v.length < 20000;
const isDate = (v: unknown) => isText(v) && /^\d{4}-\d{2}-\d{2}T/.test(v) && Number.isFinite(Date.parse(v));
const strings = (v: unknown): v is string[] => Array.isArray(v) && v.every(isText);
export function validateSong(value: unknown): asserts value is Song {
  ensure(isObject(value), '歌曲资料无效'); const s = value;
  ensure(isText(s.id) && isText(s.displayNo) && isObject(s.title) && isText(s.title.original) && Array.isArray(s.title.aliases) && s.title.aliases.every(isText) && (s.title.zhHans === null || isText(s.title.zhHans)) && (s.title.romaji === null || isText(s.title.romaji)), '歌曲名称或编号无效');
  ensure((s.versionLabel === null || isText(s.versionLabel)) && strings(s.artistIds) && s.artistIds.length && Array.isArray(s.usages) && s.usages.length && s.usages.every(u => isObject(u) && isText(u.animeId) && THEME_TYPES.includes(u.type as never) && (u.animeYear === null || Number.isInteger(u.animeYear)) && (u.number === null || Number.isInteger(u.number))
    && (u.episodes === undefined || isText(u.episodes)) && (u.usageYear === undefined || Number.isInteger(u.usageYear))
    && (u.note === undefined || isText(u.note)) && (u.evidenceUrls === undefined || strings(u.evidenceUrls))
    && (u.recordingMatch === undefined || ['different','unconfirmed'].includes(u.recordingMatch as string))), '歌曲关联无效');
  ensure(isObject(s.rating) && RARITIES.includes(s.rating.effectiveRarity as never) && RARITIES.includes(s.rating.autoRarity as never) && (s.rating.manualRarity === null || RARITIES.includes(s.rating.manualRarity as never)) && typeof s.rating.provisional === 'boolean' && isText(s.rating.rulesetVersion), '歌曲评级无效');
  ensure(isObject(s.artwork) && ['placeholder','album','anime'].includes(s.artwork.kind as string) && (s.artwork.url === null || isText(s.artwork.url)), '歌曲图片无效');
  ensure(isObject(s.search) && (s.search.queryOverride === null || isText(s.search.queryOverride)) && isObject(s.search.verification) && ['pending','verified'].includes(s.search.verification.status as string) && Array.isArray(s.search.verification.evidenceUrls) && s.search.verification.evidenceUrls.every(isText), '歌曲搜索资料无效');
  ensure(Array.isArray(s.sourceRefs) && s.sourceRefs.every(r => isObject(r) && isText(r.source) && isText(r.id) && isText(r.url)) && typeof s.availableInPool === 'boolean' && Array.isArray(s.tags) && s.tags.every(isText), '歌曲来源无效');
  ensure(s.poolAdmission === undefined || ['verified','manual'].includes(s.poolAdmission as string), '歌曲入池方式无效');
}
export function exportSave(progress: Progress, catalog: Catalog): SaveFile {
  return { format: 'anisong-gacha-save', schemaVersion: 1, appVersion: '0.2.0', catalogVersion: catalog.version, ratingVersion: catalog.songs[0]?.rating.rulesetVersion ?? 'rating-v1', gachaRulesVersion: progress.ruleSnapshots.at(-1)?.version ?? 'gacha-v1', ...(progress.ruleSnapshots.at(-1)?.ownershipWeights?{ownershipWeightVersion:progress.ruleSnapshots.at(-1)!.ownershipWeights!.version}:{}), achievementConfigVersion: 'achievements-v1', exportedAt: new Date().toISOString(), payload: progress };
}
export function parseSave(text: string, catalog: Catalog): SaveFile {
  ensure(new TextEncoder().encode(text).byteLength <= MAX_SAVE_BYTES, '文件超过 100 MB 上限');
  let raw: unknown; try { raw = JSON.parse(text); } catch { throw new Error('无法读取 JSON，请选择完整的 Anisong 存档文件'); }
  ensure(isObject(raw) && raw.format === 'anisong-gacha-save', '这不是 Anisong 存档');
  ensure(raw.schemaVersion === 1, typeof raw.schemaVersion === 'number' && raw.schemaVersion > 1 ? '此存档来自较新版本，请先更新应用' : '不支持此存档版本');
  ensure(isDate(raw.exportedAt) && isText(raw.catalogVersion) && isText(raw.appVersion) && isText(raw.ratingVersion) && isText(raw.gachaRulesVersion) && isText(raw.achievementConfigVersion) && isObject(raw.payload), '存档头部无效');
  const p = raw.payload;
  ensure(isText(p.profileId) && isDate(p.createdAt) && isDate(p.updatedAt), '存档时间或身份无效');
  for (const field of ['drawBatches','draws','collection','songSnapshots','ruleSnapshots','achievementUnlocks']) ensure(Array.isArray(p[field]), `存档缺少 ${field}`);
  ensure(isObject(p.settings) && typeof p.settings.skipAnimation === 'boolean' && isObject(p.counters), '存档设置或统计无效');
  const progress = p as unknown as Progress;
  const rules = new Set<string>();
  for (const rule of progress.ruleSnapshots) { ensure(isObject(rule) && isText(rule.version) && isObject(rule.rates) && !rules.has(rule.version), '规则快照重复或无效'); validateRules(rule); rules.add(rule.version); }
  const snapshots = new Set<string>();
  for (const snap of progress.songSnapshots) {
    ensure(isObject(snap), '歌曲快照无效'); validateSong(snap.song); ensure(!snapshots.has(snap.song.id), '歌曲快照重复'); snapshots.add(snap.song.id);
    ensure(Array.isArray(snap.artists) && snap.artists.every(a => isObject(a) && isText(a.id) && isText(a.name) && Array.isArray(a.aliases) && a.aliases.every(isText)), '艺人快照无效');
    ensure(Array.isArray(snap.anime) && snap.anime.every(a => isObject(a) && isText(a.id) && isText(a.name) && (a.zhHans === null || isText(a.zhHans)) && (a.year === null || Number.isInteger(a.year))), '动画快照无效');
    ensure(snap.song.artistIds.every(id => snap.artists.some(a => a.id === id)) && snap.song.usages.every(u => snap.anime.some(a => a.id === u.animeId)), '快照关联缺失');
  }
  if(raw.ownershipWeightVersion!==undefined)ensure(isText(raw.ownershipWeightVersion),'权重规则版本无效');
  const ruleMap=new Map(progress.ruleSnapshots.map(r=>[r.version,r]));
  let batchStart=0;
  const batches = new Map<string, { size: number; positions: Set<number> }>();
  for (const batch of progress.drawBatches) {
    ensure(isObject(batch) && isText(batch.id) && !batches.has(batch.id) && isDate(batch.at) && [1,10].includes(batch.size) && rules.has(batch.rulesVersion) && isText(batch.catalogVersion) && isText(batch.ratingVersion), '批次无效、重复或规则缺失');
    const rule=ruleMap.get(batch.rulesVersion)!;
    if(rule.ownershipWeights){
      const w=batch.weightSnapshot;
      ensure(isObject(w),'批次缺少冻结权重快照');validateWeights(w!);
      ensure(batch.startTotalDraws===batchStart&&batch.ownershipWeightVersion===rule.ownershipWeights.version,'批次起始抽数或权重版本无效');
      ensure(w.version===rule.ownershipWeights.version&&w.unownedWeight===rule.ownershipWeights.unownedWeight&&w.ownedWeight===rule.ownershipWeights.ownedWeight&&w.strategy===rule.ownershipWeights.strategy,'批次权重与规则不一致');
      ensure(isObject(w.counts),'批次权重数量缺失');
      for(const r of RARITIES){const c=w.counts[r];ensure(isObject(c)&&Number.isSafeInteger(c.owned)&&Number.isSafeInteger(c.unowned)&&(c.owned as number)>=0&&(c.unowned as number)>=0&&(rule.rates[r]===0||(c.owned as number)+(c.unowned as number)>0),'批次权重数量无效');}
    }else ensure(batch.weightSnapshot===undefined&&batch.ownershipWeightVersion===undefined,'旧规则不能伪造权重快照');
    batchStart+=batch.size;
    batches.set(batch.id, { size: batch.size, positions: new Set() });
  }
  const batchOwnership=new Map<string,Map<string,boolean>>();
  const batchUnique=new Map<string,Record<string,Set<string>>>();
  const drawIds = new Set<string>(); let previousBatch = -1; const order = new Map(progress.drawBatches.map((b,i) => [b.id,i]));
  for (const [i, draw] of progress.draws.entries()) {
    ensure(isObject(draw) && isText(draw.id) && !drawIds.has(draw.id) && draw.sequence === i + 1 && typeof draw.isNew === 'boolean' && RARITIES.includes(draw.rarityAtDraw) && snapshots.has(draw.songId), '抽取序号、歌曲快照或等级无效');
    const snapshot=progress.ruleSnapshots.find(r=>r.version===progress.drawBatches[order.get(draw.batchId)!]?.rulesVersion);
    if(snapshot?.ownershipWeights){
      ensure(typeof draw.ownedAtBatchStart==='boolean','权重抽取缺少批次拥有状态');
      const b=progress.drawBatches[order.get(draw.batchId)!];
      const count=b.weightSnapshot!.counts[draw.rarityAtDraw][draw.ownedAtBatchStart?'owned':'unowned'];
      let seen=batchOwnership.get(b.id);if(!seen){seen=new Map();batchOwnership.set(b.id,seen);}
      ensure(!seen.has(draw.songId)||seen.get(draw.songId)===draw.ownedAtBatchStart,'同批歌曲拥有状态不一致');
      ensure(draw.isNew===(!draw.ownedAtBatchStart&&!seen.has(draw.songId)),'新卡标记与批次拥有状态不一致');seen.set(draw.songId,draw.ownedAtBatchStart);
      let unique=batchUnique.get(b.id);if(!unique){unique={};batchUnique.set(b.id,unique);}
      const key=draw.rarityAtDraw+':'+draw.ownedAtBatchStart;const ids=unique[key]??new Set<string>();ids.add(draw.songId);unique[key]=ids;
      ensure(ids.size<=count,'抽中歌曲数超过批次权重数量');
    }
    if(snapshot){
      const required=cumulativeGuarantee(i,snapshot);
      ensure(draw.guarantee===undefined||['cumulative-LR','cumulative-UR','cumulative-SSR','ten-SR'].includes(draw.guarantee),'保底来源无效');
      if(required)ensure(draw.rarityAtDraw===required&&draw.guarantee==='cumulative-'+required,'累计保底与历史不一致');
      else ensure(!draw.guarantee?.startsWith('cumulative-'),'累计保底触发时点无效');
      if(draw.guarantee==='ten-SR')ensure(snapshot.tenPullSR&&progress.drawBatches[order.get(draw.batchId)!].size===10&&draw.rarityAtDraw==='SR','十连保底无效');
    }
    drawIds.add(draw.id); const batch = batches.get(draw.batchId);
    ensure(batch && Number.isInteger(draw.position) && draw.position === batch.positions.size && draw.position < batch.size && order.get(draw.batchId)! >= previousBatch, '批次位置重复、不连续或关联缺失');
    batch.positions.add(draw.position); previousBatch = order.get(draw.batchId)!;
  }
  ensure([...batches.values()].every(b => b.positions.size === b.size), '批次不完整，必须恰好包含 1 或 10 张卡');
  const srBatches=new Set(progress.draws.filter(d=>d.rarityAtDraw==='SR').map(d=>d.batchId));
  for(const batch of progress.drawBatches){
    const snapshot=progress.ruleSnapshots.find(r=>r.version===batch.rulesVersion);
    if(batch.size===10&&snapshot?.tenPullSR)ensure(srBatches.has(batch.id),'十连缺少 SR 保底');
  }
  const rebuilt = rebuild(progress);
  const ownedIds = new Set<string>();
  for (const c of progress.collection) { ensure(isObject(c) && isText(c.songId) && !ownedIds.has(c.songId) && Number.isSafeInteger(c.count) && c.count > 0 && isDate(c.firstAt) && isDate(c.lastAt), '收藏计数或时间无效'); ownedIds.add(c.songId); }
  // Both unmigrated and current migrated collections are valid; historical draw IDs are immutable.
  const migrated = rebuild(progress, catalog.migrations);
  const normalized = (v: Progress['collection']) => JSON.stringify([...v].sort((a,b) => a.songId.localeCompare(b.songId)).map(c => [c.songId,c.count,c.firstAt,c.lastAt]));
  ensure(normalized(progress.collection) === normalized(rebuilt.collection) || normalized(progress.collection) === normalized(migrated.collection), '收藏与完整历史不一致');
  const expected = progress.collection.length === migrated.collection.length ? migrated.counters : rebuilt.counters;
  for (const key of ['totalDraws','singlePullBatches','tenPullBatches','uniqueSongs','duplicates'] as const) ensure(progress.counters[key] === expected[key], '累计统计与完整历史不一致');
  ensure(isObject(progress.counters.rarityCounts), '等级统计无效');
  for (const r of RARITIES) ensure(progress.counters.rarityCounts[r] === rebuilt.counters.rarityCounts[r], '等级统计与历史不一致');
  const unlockIds = new Set<string>();
  for (const u of progress.achievementUnlocks) { ensure(isObject(u) && isText(u.achievementId) && isText(u.tierId) && isDate(u.at) && typeof u.backfilled === 'boolean' && !unlockIds.has(`${u.achievementId}/${u.tierId}`), '成就解锁记录无效或重复'); unlockIds.add(`${u.achievementId}/${u.tierId}`); }
  return { ...(raw as unknown as SaveFile), payload: migrated };
}
