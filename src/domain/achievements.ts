import { RARITIES, THEME_TYPES } from './types';
import { isDirectAnimeUsage } from './usages';
import type { Achievement, Catalog, Progress, Song, SongFilter, Rarity } from './types';
import { canonicalId } from './gacha';

export function matches(song: Song | undefined, filter: SongFilter, rarity?: Rarity): boolean {
  if (!song) return false;
  const actual = rarity ?? song.rating.effectiveRarity;
  const usages = song.usages.filter(u => !u.recordingMatch);
  return (!filter.artistIds?.length || song.artistIds.some(id => filter.artistIds!.includes(id)))
    && (!filter.animeIds?.length || usages.some(u => filter.animeIds!.includes(u.animeId)))
    && (!filter.themeTypes?.length || usages.some(u => filter.themeTypes!.includes(u.type)))
    && (!filter.rarities?.length || filter.rarities.includes(actual))
    && (!filter.minRarity || RARITIES.indexOf(actual) <= RARITIES.indexOf(filter.minRarity))
    && (!filter.years?.length || usages.some(u => u.animeYear !== null && filter.years!.includes(u.animeYear)))
    && (!filter.tags?.length || filter.tags.some(t => song.tags.includes(t)));
}
export function achievementValue(config: Achievement, progress: Progress, catalog: Catalog): number {
  const songs = new Map([...progress.songSnapshots.map(s => s.song), ...catalog.songs].map(s => [s.id, s]));
  const rule = config.rule;
  if (rule.kind === 'metric') {
    if (rule.metric === 'uniqueArtists' || rule.metric === 'uniqueAnime') {
      return new Set(progress.collection.flatMap(c => { const song = songs.get(c.songId); return rule.metric === 'uniqueArtists' ? song?.artistIds ?? [] : song?.usages.filter(isDirectAnimeUsage).map(u => u.animeId) ?? []; })).size;
    }
    return progress.counters[rule.metric];
  }
  if (rule.kind === 'collection') return progress.collection.reduce((n, c) => n + (matches(songs.get(c.songId), rule.filter) ? rule.measure === 'copies' ? c.count : 1 : 0), 0);
  if (rule.kind === 'songSet') {
    const owned = new Set(progress.collection.map(c => canonicalId(c.songId, catalog.migrations)));
    return [...new Set(rule.songIds.map(id => canonicalId(id, catalog.migrations)))].filter(id => owned.has(id)).length;
  }
  const counts = new Map<string, number>(); const eligible = new Set(progress.drawBatches.filter(b => !rule.batchSize || b.size === rule.batchSize).map(b => b.id));
  for (const draw of progress.draws) if (eligible.has(draw.batchId) && matches(songs.get(draw.songId), rule.filter, draw.rarityAtDraw)) counts.set(draw.batchId, (counts.get(draw.batchId) ?? 0) + 1);
  return Math.max(0, ...counts.values());
}
export function targetOf(config: Achievement, target: number | 'all') { return target === 'all' && config.rule.kind === 'songSet' ? new Set(config.rule.songIds).size : Number(target); }
export function evaluateAchievements(progress: Progress, catalog: Catalog, configs: Achievement[], backfilled = false): Progress {
  const unlocked = new Set(progress.achievementUnlocks.map(u => `${u.achievementId}/${u.tierId}`)); const additions: Progress['achievementUnlocks'] = [];
  for (const config of configs.filter(c => c.enabled)) {
    const current = achievementValue(config, progress, catalog);
    for (const tier of config.tiers) if (current >= targetOf(config, tier.target) && !unlocked.has(`${config.id}/${tier.id}`)) {
      additions.push({ achievementId: config.id, tierId: tier.id, at: new Date().toISOString(), backfilled }); unlocked.add(`${config.id}/${tier.id}`);
    }
  }
  return additions.length ? { ...progress, achievementUnlocks: [...progress.achievementUnlocks, ...additions] } : progress;
}
export function achievementStats(progress: Progress, configs: Achievement[]) {
  const active = configs.filter(c => c.enabled); const unlocked = new Set(progress.achievementUnlocks.map(u => `${u.achievementId}/${u.tierId}`));
  return { total: active.length, unlocked: active.filter(c => c.tiers.some(t => unlocked.has(`${c.id}/${t.id}`))).length, points: active.reduce((n, c) => n + c.tiers.reduce((sum, t) => sum + (unlocked.has(`${c.id}/${t.id}`) ? t.points : 0), 0), 0) };
}
export function validateAchievements(configs: Achievement[], catalog: Catalog) {
  const ids = new Set<string>(); const songIds = new Set(catalog.songs.map(s => s.id)); const artists = new Set(catalog.artists.map(s => s.id)); const anime = new Set(catalog.anime.map(s => s.id));
  for (const c of configs) {
    if (!c.id || ids.has(c.id) || typeof c.title !== 'string' || typeof c.description !== 'string' || typeof c.enabled !== 'boolean' || !c.tiers.length) throw new Error('成就 ID、文字或阶段无效'); ids.add(c.id);
    if (!['metric', 'collection', 'songSet', 'batch'].includes(c.rule.kind)) throw new Error('成就规则类型无效');
    if (c.rule.kind === 'metric' && !['totalDraws','singlePullBatches','tenPullBatches','uniqueSongs','uniqueArtists','uniqueAnime'].includes(c.rule.metric)) throw new Error('成就统计指标无效');
    if (c.rule.kind === 'songSet' && (!c.rule.songIds.length || c.rule.songIds.some(id => !songIds.has(id)))) throw new Error('成就歌曲引用无效');
    if (c.rule.kind === 'collection' && !['unique','copies'].includes(c.rule.measure)) throw new Error('成就计数方式无效');
    if (c.rule.kind === 'collection' || c.rule.kind === 'batch') {
      const f = c.rule.filter;
      if (f.artistIds?.some(id => !artists.has(id)) || f.animeIds?.some(id => !anime.has(id)) || f.rarities?.some(r => !RARITIES.includes(r)) || (f.minRarity && !RARITIES.includes(f.minRarity)) || f.themeTypes?.some(t => !THEME_TYPES.includes(t)) || f.years?.some(y => !Number.isInteger(y))) throw new Error('成就筛选引用无效');
      if (c.rule.kind === 'batch' && c.rule.batchSize !== undefined && ![1,10].includes(c.rule.batchSize)) throw new Error('成就批次类型无效');
    }
    let previous = 0; const tiers = new Set<string>();
    for (const tier of c.tiers) {
      const target = targetOf(c, tier.target);
      if (!tier.id || tiers.has(tier.id) || !Number.isSafeInteger(target) || target <= previous || !Number.isSafeInteger(tier.points) || tier.points < 0) throw new Error('成就阶段需唯一、目标递增、点数非负');
      previous = target; tiers.add(tier.id);
    }
  }
}
