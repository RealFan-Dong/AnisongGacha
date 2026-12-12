import { planRarities } from './pity';
import { freezeWeights,validateWeights } from './weights';
import { RARITIES } from './types';
import type { Catalog, GachaRules, Rarity, Progress, Draw, Batch, Song, Counters } from './types';

export function randomInt(limit: number, nextWord = () => crypto.getRandomValues(new Uint32Array(1))[0]): number {
  if (!Number.isSafeInteger(limit) || limit < 1 || limit > 0x100000000) throw new Error('随机范围无效');
  const ceiling = Math.floor(0x100000000 / limit) * limit;
  let value: number;
  do { value = nextWord(); if (!Number.isInteger(value) || value < 0 || value >= 0x100000000) throw new Error('随机输入无效'); } while (value >= ceiling);
  return value % limit;
}
export const emptyCounters = (): Counters => ({ totalDraws: 0, singlePullBatches: 0, tenPullBatches: 0, uniqueSongs: 0, duplicates: 0, rarityCounts: { LR: 0, UR: 0, SSR: 0, SR: 0, R: 0, N: 0 } });
export function newProgress(now = new Date().toISOString()): Progress {
  return { profileId: crypto.randomUUID(), createdAt: now, updatedAt: now, drawBatches: [], draws: [], collection: [], achievementUnlocks: [], counters: emptyCounters(), songSnapshots: [], ruleSnapshots: [], settings: { skipAnimation: false } };
}
export function canonicalId(id: string, migrations: Record<string, string>): string {
  const seen = new Set<string>();
  while (migrations[id]) { if (seen.has(id)) throw new Error('歌曲 ID 迁移存在循环'); seen.add(id); id = migrations[id]; }
  return id;
}
export function rebuild(progress: Progress, migrations: Record<string, string> = {}): Progress {
  const owned = new Map<string, Progress['collection'][number]>();
  const batches = new Map(progress.drawBatches.map(b => [b.id, b]));
  const counters = emptyCounters();
  for (const batch of progress.drawBatches) batch.size === 1 ? counters.singlePullBatches++ : counters.tenPullBatches++;
  for (const draw of progress.draws) {
    const id = canonicalId(draw.songId, migrations);
    const at = batches.get(draw.batchId)!.at;
    const entry = owned.get(id);
    if (entry) { entry.count++; entry.firstAt = at < entry.firstAt ? at : entry.firstAt; entry.lastAt = at > entry.lastAt ? at : entry.lastAt; }
    else owned.set(id, { songId: id, count: 1, firstAt: at, lastAt: at });
    counters.rarityCounts[draw.rarityAtDraw]++;
  }
  counters.totalDraws = progress.draws.length; counters.uniqueSongs = owned.size; counters.duplicates = counters.totalDraws - owned.size;
  return { ...progress, collection: [...owned.values()], counters };
}
export function makePools(catalog: Catalog): Record<Rarity, Song[]> {
  return Object.fromEntries(RARITIES.map(r => [r, catalog.songs.filter(s => s.rating.effectiveRarity === r && (catalog.mode === 'preview' || s.availableInPool))])) as Record<Rarity, Song[]>;
}
export function validateRules(rules: GachaRules, pools?: Record<Rarity, Song[]>) {
  if (!rules.version || RARITIES.some(r => !Number.isFinite(rules.rates[r]) || rules.rates[r] < 0 || Math.abs(rules.rates[r] * 100 - Math.round(rules.rates[r] * 100)) > 1e-8) || Math.abs(RARITIES.reduce((n, r) => n + rules.rates[r], 0) - 100) > 1e-8) throw new Error('出率必须是非负数、最多两位小数，且合计 100%');
  if(rules.ownershipWeights!==undefined)validateWeights(rules.ownershipWeights);
  if(rules.pity && (!['LR','UR','SSR'].every(r=>Number.isSafeInteger(rules.pity![r as keyof typeof rules.pity])&&rules.pity![r as keyof typeof rules.pity]>=20)||rules.pity.LR<=rules.pity.UR||rules.pity.UR<=rules.pity.SSR))throw new Error('保底阈值必须为至少 20 的整数，且 LR > UR > SSR');
  if(rules.tenPullSR!==undefined && typeof rules.tenPullSR!=='boolean')throw new Error('十连保底配置无效');
  if(pools && rules.pity)for(const r of ['LR','UR','SSR'] as const)if(!pools[r].length)throw new Error(r+' 保底缺少歌曲');
  if(pools && rules.tenPullSR && !pools.SR.length)throw new Error('十连 SR 保底缺少歌曲');
  if (pools) for (const r of RARITIES) if (rules.rates[r] > 0 && !pools[r].length) throw new Error(`${r} 有出率但没有可抽歌曲`);
}
export function chooseRarity(ticket: number, rules: GachaRules): Rarity {
  if (!Number.isInteger(ticket) || ticket < 0 || ticket >= 10000) throw new Error('概率票号无效');
  let ceiling = 0;
  for (const r of RARITIES) { ceiling += Math.round(rules.rates[r] * 100); if (ticket < ceiling) return r; }
  throw new Error('出率配置无效');
}
export function drawBatch(progress: Progress, size: 1 | 10, catalog: Catalog, rules: GachaRules, integer = randomInt, at = new Date().toISOString()): { progress: Progress; batch: Batch; draws: Draw[] } {
  if (size !== 1 && size !== 10) throw new Error('仅支持单抽和十连');
  const pools = makePools(catalog); validateRules(rules, pools);
  const frozenRules=structuredClone(rules);
  const existingRule=progress.ruleSnapshots.find(r=>r.version===rules.version);
  if(existingRule&&JSON.stringify(existingRule)!==JSON.stringify(rules))throw new Error('修改出率或权重后必须更新规则版本');
  if(rules.ownershipWeights){
    const oldWeight=progress.ruleSnapshots.find(r=>r.ownershipWeights?.version===rules.ownershipWeights!.version)?.ownershipWeights;
    if(oldWeight&&JSON.stringify(oldWeight)!==JSON.stringify(rules.ownershipWeights))throw new Error('修改权重系数后必须更新权重规则版本');
  }
  const batch: Batch = { id: crypto.randomUUID(), at, size, catalogVersion: catalog.version, rulesVersion: rules.version, ratingVersion: catalog.songs[0].rating.rulesetVersion };
  const seen = new Set(progress.collection.map(c => canonicalId(c.songId, catalog.migrations)));
  const weights=rules.ownershipWeights;
  const frozen=weights?freezeWeights(pools,seen,id=>canonicalId(id,catalog.migrations),weights):null;
  if(frozen){batch.startTotalDraws=progress.draws.length;batch.ownershipWeightVersion=weights!.version;batch.weightSnapshot=frozen.snapshot;}
  const draws: Draw[] = [];
  const snapshots = new Map(progress.songSnapshots.map(s => [s.song.id, s]));
  const planned=planRarities(progress.draws.length,size,frozenRules,()=>chooseRarity(integer(10000),frozenRules),integer);
  for (let position = 0; position < size; position++) {
    const {rarity,guarantee}=planned[position]; const pool=pools[rarity];
    const pick=frozen?.pick(rarity,integer);const song=pick?.song??pool[integer(pool.length)];
    const id = canonicalId(song.id, catalog.migrations);
    draws.push({ id: crypto.randomUUID(), batchId: batch.id, sequence: progress.draws.length + position + 1, position, songId: song.id, rarityAtDraw: rarity, isNew: !seen.has(id), ...(pick?{ownedAtBatchStart:pick.ownedAtBatchStart}:{}), ...(guarantee?{guarantee}:{}) });
    seen.add(id);
    if (!snapshots.has(song.id)) snapshots.set(song.id, { song, artists: catalog.artists.filter(a => song.artistIds.includes(a.id)), anime: catalog.anime.filter(a => song.usages.some(u => u.animeId === a.id)) });
  }
  const next = rebuild({ ...progress, updatedAt: at, drawBatches: [...progress.drawBatches, batch], draws: [...progress.draws, ...draws], songSnapshots: [...snapshots.values()], ruleSnapshots: progress.ruleSnapshots.some(r => r.version === rules.version) ? progress.ruleSnapshots : [...progress.ruleSnapshots, frozenRules] }, catalog.migrations);
  return { progress: next, batch, draws };
}
export function highest(draws: Draw[]): Rarity { return RARITIES.find(r => draws.some(d => d.rarityAtDraw === r)) ?? 'N'; }
