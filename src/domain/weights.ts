import { RARITIES } from './types';
import type { Song,Rarity,OwnershipWeights,WeightSnapshot } from './types';

export function validateWeights(w:OwnershipWeights) {
  if(!w||typeof w.version!=='string'||!w.version||w.strategy!=='batch-start'||!Number.isFinite(w.unownedWeight)||!Number.isFinite(w.ownedWeight)||w.ownedWeight<=0||w.unownedWeight<w.ownedWeight)throw new Error('权重必须为有限正数，且已获得权重不能大于未获得权重；策略须为 batch-start');
}
// Convert decimal configuration to exact integer tickets, including scientific
// notation; sampling never relies on floating-point cumulative sums.
function fraction(n:number):[bigint,bigint]{
  const [mantissa,exp='0']=String(n).toLowerCase().split('e');const [whole,decimal='']=mantissa.split('.');const power=Number(exp)-decimal.length;
  const value=BigInt(whole+decimal);return power>=0?[value*10n**BigInt(power),1n]:[value,10n**BigInt(-power)];
}
function gcd(a:bigint,b:bigint):bigint {while(b){[a,b]=[b,a%b];}return a;}
export function weightTickets(w:OwnershipWeights):{owned:bigint;unowned:bigint}{
  validateWeights(w);const [a,b]=fraction(w.ownedWeight),[c,d]=fraction(w.unownedWeight);const owned=a*d,unowned=c*b,divisor=gcd(owned,unowned);return {owned:owned/divisor,unowned:unowned/divisor};
}
export function randomBigInt(limit:bigint,integer:(n:number)=>number):bigint {
  if(limit<=0n)throw new Error('权重总和无效');
  if(limit<=0x100000000n)return BigInt(integer(Number(limit)));
  const words=Math.ceil(limit.toString(2).length/32),range=1n<<BigInt(words*32),ceiling=range-range%limit;
  for(;;){let value=0n;for(let i=0;i<words;i++)value=(value<<32n)+BigInt(integer(0x100000000));if(value<ceiling)return value%limit;}
}
export function freezeWeights(pools:Record<Rarity,Song[]>,ownedIds:ReadonlySet<string>,canonical:(id:string)=>string,w:OwnershipWeights){
  const tickets=weightTickets(w);
  const counts={} as WeightSnapshot['counts'];
  const ranks=Object.fromEntries(RARITIES.map(r=>{
    let total=0n,owned=0;const songs=pools[r].map(s=>{const had=ownedIds.has(canonical(s.id));if(had)owned++;total+=had?tickets.owned:tickets.unowned;return {song:s,ownedAtBatchStart:had,ceiling:total};});
    counts[r]={owned,unowned:songs.length-owned};
    return [r,{songs,total,equal:owned===0||owned===songs.length||tickets.owned===tickets.unowned}];
  })) as Record<Rarity,{songs:{song:Song;ownedAtBatchStart:boolean;ceiling:bigint}[];total:bigint;equal:boolean}>;
  const snapshot:WeightSnapshot={...structuredClone(w),counts};
  return {snapshot,pick(r:Rarity,integer:(n:number)=>number){
    const rank=ranks[r];if(!rank.songs.length)throw new Error(r+' 没有可抽歌曲');
    if(rank.equal)return rank.songs[integer(rank.songs.length)];
    const ticket=randomBigInt(rank.total,integer);let lo=0,hi=rank.songs.length-1;
    while(lo<hi){const mid=Math.floor((lo+hi)/2);if(ticket<rank.songs[mid].ceiling)hi=mid;else lo=mid+1;}return rank.songs[lo];
  }};
}
