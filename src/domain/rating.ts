import type { Rarity, Song } from './types';
export type Thresholds={LR:number;UR:number;SSR:number;SR:number;R:number};
export function median(values:number[]) { const valid=values.filter(n=>Number.isFinite(n)&&n>=0&&n<=100).sort((a,b)=>a-b); if(!valid.length)return null;const m=Math.floor(valid.length/2);return valid.length%2?valid[m]:(valid[m-1]+valid[m])/2; }
export function computeThresholds(values:number[]):Thresholds {
  const valid=values.filter(n=>Number.isFinite(n)&&n>=0&&n<=100).sort((a,b)=>a-b);if(!valid.length)throw new Error('没有可用于评级的有效指标');
  const percentile=(q:number)=>{const i=(valid.length-1)*q;const lower=Math.floor(i);return valid[lower]+(valid[Math.ceil(i)]-valid[lower])*(i-lower);};
  return {LR:percentile(.99),UR:percentile(.95),SSR:percentile(.85),SR:percentile(.65),R:percentile(.35)};
}
export function rateRecognition(value:number|null,thresholds:Thresholds):Rarity {
  if(value===null||!Number.isFinite(value)||value<0||value>100)return 'R';
  const keys=['LR','UR','SSR','SR','R'] as const;
  for(const key of keys)if(value>=thresholds[key])return key;
  return 'N';
}

export type BaseThresholds = { SSR:number; SR:number; R:number };
export type EvidenceCategory = 'singing'|'consumption'|'recognition';
export type EvidenceStrength = 'none'|'medium'|'strong';
export interface JapaneseEvidencePolicy {
  singing:{strongAnnualRank:number;strongDistinctTop100Years:number;mediumAnnualRank:number};
  consumption:{strongAnnualRank:number;strongDownloadDistinctTop10Weeks:number;mediumDownloadWeeklyRank:number;mediumHotAnimationDistinctTop20Weeks:number};
  recognition:{strong:string[];medium:string[]};
}
export const DEFAULT_JAPANESE_POLICY:JapaneseEvidencePolicy={singing:{strongAnnualRank:20,strongDistinctTop100Years:3,mediumAnnualRank:100},consumption:{strongAnnualRank:10,strongDownloadDistinctTop10Weeks:4,mediumDownloadWeeklyRank:10,mediumHotAnimationDistinctTop20Weeks:4},recognition:{strong:['grand-prize'],medium:['department-award','user-award']}};
export interface JapaneseEvidence {
  id:string; category:EvidenceCategory;
  kind:'karaoke-annual'|'download-annual'|'download-weekly'|'hot-animation-annual'|'hot-animation-weekly'|'grand-prize'|'department-award'|'user-award'|'nomination'|'artist-award';
  year:number; rank?:number; week?:string; sourceUrl:string;
  status?:'verified'|'ambiguous';
}
export function rateAmqBase(value:number|null, thresholds:BaseThresholds):Rarity|null {
  if(value===null||!Number.isFinite(value)||value<0||value>100)return null;
  for(const key of ['SSR','SR','R'] as const)if(value>=thresholds[key])return key;
  return 'N';
}
export function rateJapaneseEvidence(records:JapaneseEvidence[],policy:JapaneseEvidencePolicy=DEFAULT_JAPANESE_POLICY) {
  // A statistical week is an ISO week, shared by all publishers. Repeated pages
  // and two publishers reporting that week cannot add an extra week.
  const valid=records.filter(r=>r.status==='verified'&&/^https:\/\//.test(r.sourceUrl)&&Number.isInteger(r.year));
  const ranked=(r:JapaneseEvidence,max:number)=>Number.isInteger(r.rank)&&r.rank!>0&&r.rank!<=max;
  const singing=valid.filter(r=>r.category==='singing'&&r.kind==='karaoke-annual'&&ranked(r,Math.max(100,policy.singing.mediumAnnualRank)));
  const top10Weeks=new Set(valid.filter(r=>r.category==='consumption'&&r.kind==='download-weekly'&&ranked(r,10)&&/^\d{4}-W\d{2}$/.test(r.week??'')).map(r=>r.week!));
  const downloadWeeks=new Set(valid.filter(r=>r.category==='consumption'&&r.kind==='download-weekly'&&ranked(r,policy.consumption.mediumDownloadWeeklyRank)&&/^\d{4}-W\d{2}$/.test(r.week??'')).map(r=>r.week!));
  const animationWeeks=new Set(valid.filter(r=>r.category==='consumption'&&r.kind==='hot-animation-weekly'&&ranked(r,20)&&/^\d{4}-W\d{2}$/.test(r.week??'')).map(r=>r.week!));
  const annual=valid.some(r=>r.category==='consumption'&&['download-annual','hot-animation-annual'].includes(r.kind)&&ranked(r,policy.consumption.strongAnnualRank));
  const strengths:Record<EvidenceCategory,EvidenceStrength>={
    singing:singing.some(r=>ranked(r,policy.singing.strongAnnualRank))||new Set(singing.filter(r=>ranked(r,100)).map(r=>r.year)).size>=policy.singing.strongDistinctTop100Years?'strong':singing.some(r=>ranked(r,policy.singing.mediumAnnualRank))?'medium':'none',
    consumption:annual||top10Weeks.size>=policy.consumption.strongDownloadDistinctTop10Weeks?'strong':downloadWeeks.size||animationWeeks.size>=policy.consumption.mediumHotAnimationDistinctTop20Weeks?'medium':'none',
    recognition:valid.some(r=>r.category==='recognition'&&policy.recognition.strong.includes(r.kind))?'strong':valid.some(r=>r.category==='recognition'&&policy.recognition.medium.includes(r.kind))?'medium':'none',
  };
  const strong=Object.values(strengths).filter(s=>s==='strong').length,medium=Object.values(strengths).filter(s=>s!=='none').length;
  const rarity:Rarity|null=strong>=2?'LR':strong>=1||medium>=2?'UR':medium>=1?'SSR':null;
  return {rarity,strengths,years:[...new Set(singing.map(r=>r.year))].sort(),downloadWeeks:[...downloadWeeks].sort(),animationWeeks:[...animationWeeks].sort()};
}
export function rateTwoLayers(value:number|null,thresholds:BaseThresholds,records:JapaneseEvidence[],policy:JapaneseEvidencePolicy=DEFAULT_JAPANESE_POLICY) {
  const amq=rateAmqBase(value,thresholds),japan=rateJapaneseEvidence(records,policy);
  const order:Rarity[]=['N','R','SR','SSR','UR','LR'];
  const provisional=amq===null&&japan.rarity===null;
  const autoRarity=provisional?'R':order[Math.max(amq===null?-1:order.indexOf(amq),japan.rarity===null?-1:order.indexOf(japan.rarity))];
  return {autoRarity,provisional,amq,japan};
}

export function ratingSummary(song:Song) {
  const r=song.rating;
  if(r.manualRarity!==null)return `手工指定 ${r.effectiveRarity}（自动参考 ${r.autoRarity}）`;
  if(r.assessment?.japaneseRarity)return `日本榜单／奖项支持，自动等级 ${r.effectiveRarity}`;
  if(r.provisional)return `资料不足，暂定 ${r.effectiveRarity}`;
  return `AMQ 基础评级 ${r.effectiveRarity}（易识别指标 ${r.recognitionPercent}）`;
}
