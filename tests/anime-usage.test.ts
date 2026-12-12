import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { primaryUsage, usageLabel } from '../src/domain/usages';
import { achievementValue, matches } from '../src/domain/achievements';
import { drawBatch, makePools, newProgress } from '../src/domain/gacha';
import { exportSave, parseSave, validateSong } from '../src/storage/save';
import type { Achievement, Catalog, GachaRules, Song } from '../src/domain/types';

const catalog = JSON.parse(readFileSync('data/catalog/catalog.json', 'utf8')) as Catalog;
const get = (id: string) => catalog.songs.find(s => s.id === id)!;

test('animation associations take precedence over projects without changing recording credits or earning anime achievements', () => {
  const song = get('million_2a515fd8f11d');
  const usage = primaryUsage(song);
  assert.equal(usage.animeYear, 2023);
  assert.equal(usage.recordingMatch, 'different');
  assert.equal(song.artistIds.length, 4);
  assert.ok(usage.note?.includes('三人版'));
  assert.ok(usageLabel(usage).includes('曲目关联'));
  assert.equal(primaryUsage({ ...song, usages: [...song.usages].reverse() }).type, 'IN');
  assert(!matches(song, { themeTypes: ['IN'] }));
  assert(matches(song, { themeTypes: ['IM'] }));
  const progress = newProgress();
  progress.collection = [{ songId: song.id, count: 1, firstAt: progress.createdAt, lastAt: progress.createdAt }];
  const achievement: Achievement = { id: 'anime-usage-test', enabled: true, title: '动画', description: '', icon: '', category: 'test', hidden: false, rule: { kind: 'metric', metric: 'uniqueAnime' }, tiers: [{ id: 'one', target: 1, points: 0 }] };
  assert.equal(achievementValue(achievement, progress, catalog), 0);
  const direct = get('amq_76426');
  assert.equal(primaryUsage(direct).recordingMatch, undefined);
  assert(matches(direct, { themeTypes: ['IN'] }));
});

test('new usage metadata and movie themes survive export and removed-song snapshot recovery', () => {
  const original = get('amq_75499');
  assert.equal(primaryUsage(original).type, 'TM');
  const song: Song = structuredClone(original);
  song.usages[0] = { ...song.usages[0], episodes: '#1', usageYear: 2022, note: '电影主題歌', recordingMatch: 'unconfirmed' };
  const local = { ...catalog, songs: [song] };
  const rules: GachaRules = { version: 'usage-save-test', rates: { LR: 0, UR: 0, SSR: 0, SR: 0, R: 0, N: 0 } };
  rules.rates[song.rating.effectiveRarity] = 100;
  assert.equal(makePools(local)[song.rating.effectiveRarity].length, 1);
  const progress = drawBatch(newProgress(), 1, local, rules, () => 0).progress;
  const restored = parseSave(JSON.stringify(exportSave(progress, local)), { ...catalog, songs: [] }).payload;
  assert.deepEqual(restored.songSnapshots[0].song.usages, song.usages);
  assert.ok(restored.songSnapshots[0].anime.some(a => a.id === song.usages[0].animeId));
  for (const invalid of [{ recordingMatch: 'same-title' }, { episodes: 10 }, { usageYear: '2022' }, { evidenceUrls: [null] }]) {
    const bad = { ...song, usages: [{ ...song.usages[0], ...invalid }] };
    assert.throws(() => validateSong(bad));
  }
  const legacy = structuredClone(original);
  legacy.usages = [{ animeId: original.usages[0].animeId, type: 'ED', number: 1, animeYear: 2022 }];
  assert.doesNotThrow(() => validateSong(legacy));
});

test('episode-specific usages preserve the regular theme and original performance version', () => {
  const idol = get('amq_73733');
  assert(idol.usages.some(u => u.type === 'OP'));
  assert(idol.usages.some(u => u.type === 'ED' && u.episodes === '#1'));
  const lisa = get('amq_7691');
  assert.equal(lisa.versionLabel, 'Yui ver.');
  assert(lisa.usages.every(u => u.episodes === '#10'));
  const title = get('amq_34003');
  assert(title.usages.some(u => u.type === 'IN'));
  assert(title.usages.some(u => u.type === 'ED' && u.episodes === '#3'));
  assert.equal(catalog.anime.find(a => a.id === primaryUsage(get('amq_14680')).animeId)?.year, 2005);
  // A correction to a later season's ED must not change the original season's OP.
  assert.equal(get('amq_20020').usages.find(u => u.type === 'OP')?.number, 1);
  assert.equal(get('amq_71627').usages.find(u => u.type === 'OP')?.number, 1);
  const avid = get('amq_65911');
  assert(avid.usages.some(u => u.animeId === 'anime_23089' && u.type === 'IN' && u.episodes === '#9'));
  assert(!avid.usages.some(u => u.animeId === 'anime_24481' && u.type === 'IN' && u.episodes === '#9'));
});
