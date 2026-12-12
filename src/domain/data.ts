import catalogJson from '../../data/catalog/catalog.json';
import rulesJson from '../../data/rules/gacha.json';
import achievementJson from '../../data/achievements.json';
import type { Achievement, Catalog, GachaRules, Song, Progress } from './types';
export const catalog = catalogJson as Catalog;
export const rules = rulesJson as GachaRules;
export const achievements = achievementJson as Achievement[];
const catalogLookup={songs:new Map(catalog.songs.map(s=>[s.id,s])),artists:new Map(catalog.artists.map(a=>[a.id,a])),anime:new Map(catalog.anime.map(a=>[a.id,a]))};
const lookups=new WeakMap<Progress,typeof catalogLookup>();
function lookup(progress?:Progress|null){
  if(!progress)return catalogLookup;
  const cached=lookups.get(progress);if(cached)return cached;
  const value={songs:new Map([...progress.songSnapshots.map(s=>s.song),...catalog.songs].map(s=>[s.id,s])),artists:new Map([...progress.songSnapshots.flatMap(s=>s.artists),...catalog.artists].map(a=>[a.id,a])),anime:new Map([...progress.songSnapshots.flatMap(s=>s.anime),...catalog.anime].map(a=>[a.id,a]))};
  lookups.set(progress,value);return value;
}
export function allSongs(progress?: Progress | null) { return lookup(progress).songs; }
export function artistNames(song: Song, progress?: Progress | null) {
  const artists = lookup(progress).artists;
  return song.artistIds.map(id=>artists.get(id)?.name??id).join(' / ');
}
export function animeName(id: string, progress?: Progress | null) { return lookup(progress).anime.get(id)?.name ?? id; }
export function youtubeUrl(song: Song, progress?: Progress | null) { return `https://www.youtube.com/results?search_query=${encodeURIComponent(song.search.queryOverride || [song.title.original,artistNames(song,progress),song.versionLabel].filter(Boolean).join(' '))}`; }
export function safeUrl(url: string | null) { if (!url) return undefined; try { const parsed = new URL(url,location.href); return ['https:','http:'].includes(parsed.protocol) ? parsed.href : undefined; } catch { return undefined; } }
export const formatNumber = (n: number) => n.toLocaleString('zh-CN');
export const formatDate = (at: string) => new Date(at).toLocaleString('zh-CN',{month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
