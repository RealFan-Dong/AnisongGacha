export const RARITIES = ['LR', 'UR', 'SSR', 'SR', 'R', 'N'] as const;
export type Rarity = typeof RARITIES[number];
export const THEME_TYPES = ['OP', 'ED', 'IN', 'IM', 'TM'] as const;
export type ThemeType = typeof THEME_TYPES[number];
export interface SongUsage {
  animeId: string; type: ThemeType; number: number | null; animeYear: number | null;
  episodes?: string; usageYear?: number; note?: string; evidenceUrls?: string[];
  /** A work-level association does not assert that this recording was used. */
  recordingMatch?: 'different' | 'unconfirmed';
}
export interface Artist { id: string; name: string; aliases: string[] }
export interface Anime { id: string; name: string; zhHans: string | null; year: number | null }
export interface Song {
  id: string; displayNo: string;
  title: { original: string; zhHans: string | null; romaji: string | null; aliases: string[] };
  versionLabel: string | null; artistIds: string[];
  usages: SongUsage[];
  artwork: { kind: 'placeholder' | 'album' | 'anime'; url: string | null; sourceUrl: string | null };
  rating: { autoRarity: Rarity; manualRarity: Rarity | null; effectiveRarity: Rarity; autoBasis: string; recognitionPercent: number | null; provisional: boolean; rulesetVersion: string; manualReason: string | null;
    assessment?: { ratedAt:string; calibrationId:string; amqBase:Rarity|null; amqPercentile:number|null; metricOrigin:'snapshot'|'manual'|'missing'; japaneseRarity:Rarity|null; strengths:Record<import('./rating').EvidenceCategory,import('./rating').EvidenceStrength>; evidenceIds:string[]; singingYears:number[]; downloadWeeks:string[]; animationWeeks:string[]; coverage:'matched-within-declared-scope'|'ambiguous-within-declared-scope'|'not-matched-within-declared-scope'; coverageRef:string };
  };
  search: { queryOverride: string | null; verification: { status: 'pending' | 'verified'; checkedAt: string | null; evidenceUrls: string[]; titleQuery?: string; artistQuery?: string } };
  sourceRefs: { source: string; id: string; url: string; fetchedAt: string }[];
  availableInPool: boolean; poolAdmission?: 'verified' | 'manual'; tags: string[];
}
export interface Catalog { version: string; mode: 'preview' | 'production'; songs: Song[]; artists: Artist[]; anime: Anime[]; migrations: Record<string, string> }
export interface OwnershipWeights { version:string; unownedWeight:number; ownedWeight:number; strategy:'batch-start' }
export interface WeightSnapshot extends OwnershipWeights { counts:Record<Rarity,{owned:number;unowned:number}> }
export interface GachaRules { version: string; rates: Record<Rarity, number>; pity?: { LR:number; UR:number; SSR:number }; tenPullSR?: boolean; ownershipWeights?:OwnershipWeights }
export interface Draw { id: string; batchId: string; sequence: number; position: number; songId: string; rarityAtDraw: Rarity; isNew: boolean; guarantee?: import('./pity').Guarantee; ownedAtBatchStart?:boolean }
export interface Batch { id: string; at: string; size: 1 | 10; catalogVersion: string; rulesVersion: string; ratingVersion: string; startTotalDraws?:number; ownershipWeightVersion?:string; weightSnapshot?:WeightSnapshot }
export interface Owned { songId: string; count: number; firstAt: string; lastAt: string }
export interface Snapshot { song: Song; artists: Artist[]; anime: Anime[] }
export interface Counters { totalDraws: number; singlePullBatches: number; tenPullBatches: number; uniqueSongs: number; duplicates: number; rarityCounts: Record<Rarity, number> }
export interface Unlock { achievementId: string; tierId: string; at: string; backfilled: boolean }
export interface Progress {
  profileId: string; createdAt: string; updatedAt: string; drawBatches: Batch[]; draws: Draw[]; collection: Owned[];
  achievementUnlocks: Unlock[]; counters: Counters; songSnapshots: Snapshot[]; ruleSnapshots: GachaRules[]; settings: { skipAnimation: boolean };
}
export interface SaveFile { format: 'anisong-gacha-save'; schemaVersion: 1; appVersion: string; catalogVersion: string; ratingVersion: string; gachaRulesVersion: string; ownershipWeightVersion?:string; achievementConfigVersion: string; exportedAt: string; payload: Progress }
export interface SongFilter { artistIds?: string[]; animeIds?: string[]; themeTypes?: ThemeType[]; rarities?: Rarity[]; minRarity?: Rarity; years?: number[]; tags?: string[] }
export type AchievementRule = { kind: 'metric'; metric: 'totalDraws' | 'singlePullBatches' | 'tenPullBatches' | 'uniqueSongs' | 'uniqueArtists' | 'uniqueAnime' } | { kind: 'collection'; measure: 'unique' | 'copies'; filter: SongFilter } | { kind: 'songSet'; songIds: string[] } | { kind: 'batch'; batchSize?: 1 | 10; filter: SongFilter };
export interface Achievement { id: string; enabled: boolean; title: string; description: string; icon: string; category: string; hidden: boolean; rule: AchievementRule; tiers: { id: string; target: number | 'all'; points: number }[] }
