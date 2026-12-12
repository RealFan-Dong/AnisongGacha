import type { GachaRules, Rarity } from './types';
export type PityRank = 'LR' | 'UR' | 'SSR';
export type Guarantee = 'cumulative-LR' | 'cumulative-UR' | 'cumulative-SSR' | 'ten-SR';
export const PITY_RANKS = ['LR','UR','SSR'] as const;
// Each upper-tier guarantee restarts all lower-tier cycles. Natural pulls never
// affect these counters, so complete history is the canonical state on restore.
export function pityCounts(totalDraws:number, rules:GachaRules):Record<PityRank,number> {
  if(!Number.isSafeInteger(totalDraws)||totalDraws<0)throw new Error('保底累计抽数无效');
  if(!rules.pity)return {LR:0,UR:0,SSR:0};
  const LR=totalDraws%rules.pity.LR;
  const UR=LR%rules.pity.UR;
  return {LR,UR,SSR:UR%rules.pity.SSR};
}
export function cumulativeGuarantee(completedDraws:number,rules:GachaRules):PityRank|null {
  if(!rules.pity)return null;
  const counts=pityCounts(completedDraws,rules);
  return PITY_RANKS.find(r=>counts[r]+1>=rules.pity![r])??null;
}
export function guaranteeLabel(reason:Guarantee|undefined):string {
  if(!reason)return '';
  return reason==='ten-SR'?'十连 SR 保底':`${reason.slice(11)} 累计保底`;
}
export function planRarities(total:number,size:1|10,rules:GachaRules,roll:()=>Rarity,integer:(n:number)=>number):{rarity:Rarity;guarantee?:Guarantee}[] {
  const result=Array.from({length:size},(_,i)=>{
    const rank=cumulativeGuarantee(total+i,rules);
    return rank?{rarity:rank as Rarity,guarantee:`cumulative-${rank}` as Guarantee}:{rarity:roll()};
  });
  if(size===10&&rules.tenPullSR&&!result.some(d=>d.rarity==='SR')){
    const ordinary=result.map((d,i)=>({d,i})).filter(({d})=>!('guarantee' in d));
    const low=ordinary.filter(({d})=>d.rarity==='N'||d.rarity==='R');
    const eligible=low.length?low:ordinary;
    if(!eligible.length)throw new Error('十连 SR 保底没有可用卡位');
    result[eligible[integer(eligible.length)].i]={rarity:'SR',guarantee:'ten-SR'};
  }
  return result;
}
