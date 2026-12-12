import type { Song } from '../src/domain/types';
import { rateTwoLayers, type BaseThresholds, type JapaneseEvidence, type JapaneseEvidencePolicy } from '../src/domain/rating';
export interface EvidenceMatch {recordId:string;songId:string;matchedTitle:string;matchedArtistIds:string[];matchedVersion:string|null;status:string}
export interface EvidenceRegistry {records:JapaneseEvidence[];matches:EvidenceMatch[];ambiguous:EvidenceMatch[]}
export interface Calibration {id:string;songs:{id:string;value:number|null}[]}
export function createRatingPipeline(rules:{version:string;ratedAt:string;thresholds:BaseThresholds;japaneseEvidenceRules?:JapaneseEvidencePolicy},registry:EvidenceRegistry,calibration:Calibration) {
  const records=new Map(registry.records.map(r=>[r.id,r]));
  const metrics=new Map(calibration.songs.map(s=>[s.id,s.value]));
  const scores=calibration.songs.map(s=>s.value).filter((v):v is number=>v!==null).sort((a,b)=>a-b);
  const matches=new Map<string,EvidenceMatch[]>();for(const m of registry.matches){const a=matches.get(m.songId)??[];a.push(m);matches.set(m.songId,a);}
  const ambiguous=new Set(registry.ambiguous.map(m=>m.songId));
  return (song:Song,configured:Song,manualMetric=false):Song['rating']=>{
    const valid=(matches.get(song.id)??[]).filter(m=>m.status==='verified'&&m.matchedTitle===configured.title.original&&m.matchedVersion===configured.versionLabel&&JSON.stringify(m.matchedArtistIds)===JSON.stringify(configured.artistIds));
    const evidence=valid.map(m=>records.get(m.recordId)).filter((r):r is JapaneseEvidence=>Boolean(r)).map(r=>({...r,status:'verified' as const}));
    const rawValue=manualMetric?configured.rating.recognitionPercent:metrics.has(song.id)?metrics.get(song.id)!:song.rating.recognitionPercent;
    const value=rawValue!==null&&Number.isFinite(rawValue)&&rawValue>=0&&rawValue<=100?rawValue:null;
    const result=rateTwoLayers(value,rules.thresholds,evidence,rules.japaneseEvidenceRules);
    const autoBasis=result.provisional?'日本证据及AMQ基础指标均不足，按规则暂定R':`日本证据 ${result.japan.rarity??'无有效等级'}；AMQ基础 ${result.amq??'无有效指标'}，取最高自动等级`;
    // Keep source manual fields independent. buildCatalog applies all current
    // overrides after this automatic pass and resolves effectiveRarity last.
    return {...song.rating,recognitionPercent:value,autoRarity:result.autoRarity,effectiveRarity:song.rating.manualRarity??result.autoRarity,provisional:result.provisional,autoBasis,rulesetVersion:rules.version,
      assessment:{ratedAt:rules.ratedAt,calibrationId:calibration.id,amqBase:result.amq,amqPercentile:value===null?null:scores.filter(v=>v<=value).length/scores.length*100,metricOrigin:manualMetric?'manual':value===null?'missing':'snapshot',japaneseRarity:result.japan.rarity,strengths:result.japan.strengths,evidenceIds:evidence.map(r=>r.id),singingYears:result.japan.years,downloadWeeks:result.japan.downloadWeeks,animationWeeks:result.japan.animationWeeks,coverage:evidence.length?'matched-within-declared-scope':ambiguous.has(song.id)?'ambiguous-within-declared-scope':'not-matched-within-declared-scope',coverageRef:'data/ratings/jp-evidence-amq-v1/evidence.json'}};
  };
}
