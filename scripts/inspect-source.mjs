import { DatabaseSync } from 'node:sqlite';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
const path = process.argv[2] ?? '/tmp/anisong-source.db';
const db = new DatabaseSync(path, { readOnly: true });
const rows = db.prepare('SELECT * FROM songs').all();
const anime = new Map(db.prepare('SELECT * FROM animes').all().map(a => [a.annId, a]));
const artists = new Map();
for (const a of db.prepare('SELECT * FROM link_artist_name ORDER BY inserted_order').all()) if (!artists.has(a.artist_id)) artists.set(a.artist_id, {id: `artist_${a.artist_id}`, name: a.original_name || a.romaji_name, aliases: []});
const links = new Map();
for (const link of db.prepare('SELECT * FROM link_song_artist').all()) { if (!links.has(link.song_id)) links.set(link.song_id, []); links.get(link.song_id).push(`artist_${link.artist_id}`); }
const date = '2026-12-11';
const candidates = new Map(); const difficulties = []; let excluded = 0;
for (const r of rows) {
  if (r.isDub || r.isRebroadcast || ![1,2,3].includes(r.songType) || !links.get(r.id)?.length) { excluded++; continue; }
  const id = `amq_${r.amqSongId}`;
  const a = anime.get(r.annId); if (!a) continue;
  const y = String(a.animeVintage).match(/(?:19|20)\d{2}/);
  const usage = { animeId: `anime_${r.annId}`, type: ['','OP','ED','IN'][r.songType], number: r.songNumber || null, animeYear: y ? Number(y[0]) : null };
  if (candidates.has(id)) { const s = candidates.get(id); if (!s.usages.some(u => JSON.stringify(u) === JSON.stringify(usage))) s.usages.push(usage); s.sourceRefs.push({ source: 'AnisongDB', id: String(r.id), url: 'https://github.com/xSardine/AMQ-Artists-DB', fetchedAt: date }); continue; }
  if (Number.isFinite(r.songDifficulty) && r.songDifficulty >= 0 && r.songDifficulty <= 100) difficulties.push(r.songDifficulty);
  candidates.set(id, {id, displayNo:String(r.amqSongId).padStart(6,'0'), title:{original:r.originalSongName || r.romajiSongName,zhHans:null,romaji:r.romajiSongName,aliases:[]},versionLabel:null,artistIds:[...new Set(links.get(r.id))],usages:[usage],artwork:{kind:'placeholder',url:null,sourceUrl:null},rating:{autoRarity:'R',manualRarity:null,effectiveRarity:'R',autoBasis:'unrated',recognitionPercent:null,provisional:true,rulesetVersion:'preview-rating-v1',manualReason:null},search:{queryOverride:null,verification:{status:'pending',checkedAt:null,evidenceUrls:[]}},sourceRefs:[{source:'AnisongDB',id:String(r.id),url:'https://github.com/xSardine/AMQ-Artists-DB',fetchedAt:date}],availableInPool:false,tags:[]});
}
const wanted = ['Idol','unravel','Zankoku na Tenshi no Thesis','Gurenge','only my railgun','Connect','Guren no Yumiya','God knows...','Blue Bird','KICK BACK','Kaikai Kitan','Shinunoga E-Wa','Suzume','Zenzenzense','Sparkle','A Cruel Angel\'s Thesis','Butter-Fly','Silhouette','again','Aozora no Rhapsody','Shukufuku','Kigeki','Mixed Nuts','SPECIALZ','Bling-Bang-Bang-Born','Brave Shine','crossing field','Catch the Moment','secret base ~Kimi ga Kureta Mono~ (10 years after Ver.)','Sugar Song to Bitter Step','Hikaru Nara','DADDY! DADDY! DO!','Renai Circulation','Platinum Disco','Fuwa Fuwa Time','Don\'t say "lazy"','Hare Hare Yukai','My Soul, Your Beats!','This game','Redo','STYX HELIX','Departures ~Anata ni Okuru Ai no Uta~','Hacking to the Gate','The Everlasting Guilty Crown','Sorairo Days','Duvet','Tank!'];
const selected = [];
const preferredIds = {Idol:'amq_73733',unravel:'amq_9310'};
for (const name of wanted) { const found = preferredIds[name] ? candidates.get(preferredIds[name]) : [...candidates.values()].find(s => s.title.original === name && !selected.some(x => x.id === s.id)); if (found) selected.push(found); if (selected.length === 36) break; }
const originalTitles = {'Idol':'アイドル','Zankoku na Tenshi no Thesis':'残酷な天使のテーゼ','Gurenge':'紅蓮華','Connect':'コネクト','Guren no Yumiya':'紅蓮の弓矢','Blue Bird':'ブルーバード','Kaikai Kitan':'廻廻奇譚','Zenzenzense':'前前前世','Sparkle':'スパークル','Silhouette':'シルエット','Aozora no Rhapsody':'青空のラプソディ','Shukufuku':'祝福','Kigeki':'喜劇','Mixed Nuts':'ミックスナッツ','Sugar Song to Bitter Step':'シュガーソングとビターステップ','Hikaru Nara':'光るなら','Renai Circulation':'恋愛サーキュレーション','Platinum Disco':'白金ディスコ','Fuwa Fuwa Time':'ふわふわ時間','Hare Hare Yukai':'ハレ晴レユカイ','Sorairo Days':'空色デイズ'};
const tiers = ['LR','UR','SSR','SR','R','N']; const overrides = {};
selected.forEach((s,i) => { overrides[s.id] = { ...(originalTitles[s.title.original] ? {title:{original:originalTitles[s.title.original]}} : {}), rating:{manualRarity:tiers[Math.min(5,Math.floor(i/6))],manualReason:'界面预览用等级；不代表歌曲热度或 AMQ 自动评级'}}; });
const selectedArtistIds = new Set(selected.flatMap(s => s.artistIds)); const selectedAnimeIds = new Set(selected.flatMap(s => s.usages.map(u=>u.animeId)));
const catalog = {version:'preview-20261211',mode:'preview',songs:selected,artists:[...artists.values()].filter(a=>selectedArtistIds.has(a.id)),anime:[...anime.values()].filter(a=>selectedAnimeIds.has(`anime_${a.annId}`)).map(a=>({id:`anime_${a.annId}`,name:a.originalJPName||a.animeJPName||a.animeENName,zhHans:null,year:String(a.animeVintage).match(/(?:19|20)\d{2}/)?.[0] ? Number(String(a.animeVintage).match(/(?:19|20)\d{2}/)[0]):null})),migrations:{}};
const report = {fetchedAt:date,sourceUrl:'https://raw.githubusercontent.com/xSardine/AMQ-Artists-DB/main/backEnd/app/data/Enhanced-AMQ-Database.sample.db',sourceBlobSha:'222a65e4f65b9190c7beae704049b826df2998f1',sha256:createHash('sha256').update(readFileSync(path)).digest('hex'),rawRecords:rows.length,distinctUpstreamSongIds:new Set(rows.map(r=>r.amqSongId)).size,validDifficultyRecords:rows.filter(r=>Number.isFinite(r.songDifficulty)&&r.songDifficulty>=0&&r.songDifficulty<=100).length,originalTitleRecords:rows.filter(r=>r.originalSongName).length,excludedRecords:excluded,candidateSongs:candidates.size,mergedUsageRecords:rows.length-excluded-candidates.size,previewSongs:selected.length,officialPoolSongs:0,verifiedSearchSongs:0,artworkCoverage:0,difficultyDirectionConfirmed:false,metadataRedistributionConfirmed:false,note:'该快照原文歌名全部缺失；难度方向与再发布条件尚未确认。候选库只供本地评估，正式入池为 0。预览名称有人工补齐但均未声称已通过双重搜索核验。'};
for (const dir of ['data/raw','data/source','data/reports']) mkdirSync(dir,{recursive:true});
writeFileSync('data/raw/candidates.json',JSON.stringify([...candidates.values()]));
writeFileSync('data/source/preview.json',JSON.stringify(catalog,null,2)+'\n');
writeFileSync('data/source/preview-overrides.json',JSON.stringify(overrides,null,2)+'\n');
writeFileSync('data/reports/source-report.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report,null,2));
