import type { Catalog, Song } from './types';
import { canonicalId } from './gacha';
export function applyOverride<T>(base: T, override: unknown): T {
  if (override === null || Array.isArray(override) || typeof override !== 'object') return structuredClone(override) as T;
  const next = { ...base } as Record<string, unknown>;
  for (const [key, value] of Object.entries(override)) {
    if (['__proto__','constructor','prototype'].includes(key)) throw new Error('不允许的覆盖字段');
    next[key] = value && typeof value === 'object' && !Array.isArray(value) ? applyOverride(next[key] ?? {}, value) : structuredClone(value);
  }
  return next as T;
}
const norm = (text: string) => text.normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
export function buildCatalog(source: Catalog, overrides: Record<string, unknown>, forceMerge: Record<string,string>, keepSeparate: string[]) {
  const migrations = { ...source.migrations, ...forceMerge }; const songs: Song[] = []; const keys = new Map<string,string>(); const seen = new Map<string,Song>(); const conflicts: string[] = [];
  const prepared = source.songs.map(original => {
    const patch = overrides[original.id]; const song = patch ? applyOverride(original,patch) : structuredClone(original);
    if (song.id !== original.id) throw new Error('歌曲 ID 只能通过迁移表修改');
    const identityChanged = song.title.original !== original.title.original || JSON.stringify(song.artistIds) !== JSON.stringify(original.artistIds) || song.versionLabel !== original.versionLabel;
    const searchPatch = patch && typeof patch === 'object' && 'search' in patch ? patch.search : null;
    const verificationPatch = searchPatch && typeof searchPatch === 'object' && 'verification' in searchPatch ? searchPatch.verification : null;
    const checkedAgain = verificationPatch && typeof verificationPatch === 'object' && 'status' in verificationPatch && verificationPatch.status === 'verified' && 'checkedAt' in verificationPatch && typeof verificationPatch.checkedAt === 'string' && 'titleQuery' in verificationPatch && 'artistQuery' in verificationPatch;
    if (identityChanged && !checkedAgain) song.search.verification = {status:'pending',checkedAt:null,evidenceUrls:[]};
    song.rating.effectiveRarity = song.rating.manualRarity ?? song.rating.autoRarity;
    if (song.search.verification.status !== 'verified' && song.poolAdmission !== 'manual') song.availableInPool = false;
    return song;
  });
  // Resolve explicit targets before automatic matches, independent of input order.
  prepared.sort((a,b) => Number(Boolean(forceMerge[a.id])) - Number(Boolean(forceMerge[b.id])));
  const preparedIds = new Set(prepared.map(s=>s.id));
  for (const [from,to] of Object.entries(forceMerge)) { if (!preparedIds.has(from) || !preparedIds.has(to)) throw new Error('合并引用不存在'); canonicalId(from,migrations); }
  for (const song of prepared) {
    const key = [norm(song.title.original),[...song.artistIds].sort().join('|'),norm(song.versionLabel ?? '')].join('::');
    const target = forceMerge[song.id] ? canonicalId(song.id,migrations) : !keepSeparate.includes(song.id) ? keys.get(key) : undefined;
    const existing = target ? seen.get(target) : seen.get(song.id);
    if (existing) {
      if (JSON.stringify(existing.rating) !== JSON.stringify(song.rating)) conflicts.push(`合并 ${song.id} → ${existing.id} 的评级冲突，保留目标条目`);
      existing.usages = [...new Map([...existing.usages,...song.usages].map(u=>[JSON.stringify(u),u])).values()];
      existing.sourceRefs = [...new Map([...existing.sourceRefs,...song.sourceRefs].map(r=>[`${r.source}:${r.id}`,r])).values()];
      existing.title.aliases = [...new Set([...existing.title.aliases,...song.title.aliases,...(song.title.original !== existing.title.original ? [song.title.original] : [])])];
      if (song.id !== existing.id) migrations[song.id] = existing.id;
    } else { songs.push(song); seen.set(song.id,song); if (!keepSeparate.includes(song.id)) keys.set(key,song.id); }
  }
  return { catalog:{...source,songs,migrations}, conflicts };
}
