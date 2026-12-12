import type { Song, SongUsage } from './types';

export function isDirectAnimeUsage(usage: SongUsage) {
  return usage.type !== 'IM' && usage.recordingMatch === undefined;
}

export function primaryUsage(song: Song): SongUsage {
  return song.usages.find(isDirectAnimeUsage) ?? song.usages.find(u => u.type !== 'IM') ?? song.usages[0];
}

export function usageLabel(usage: SongUsage) {
  if (usage.type === 'IM') return '企划／特典关联曲';
  const theme = usage.type === 'IN' ? '插入曲' : usage.type === 'TM' ? '主題歌' : `${usage.type}${usage.number ?? ''}`;
  return [theme, usage.episodes ? `使用集数 ${usage.episodes}` : null,
    usage.usageYear ? `使用年份 ${usage.usageYear}` : null,
    usage.recordingMatch ? '曲目关联 · 动画录音版本另注' : null].filter(Boolean).join(' · ');
}
