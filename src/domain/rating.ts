import type { Rarity } from './types';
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
