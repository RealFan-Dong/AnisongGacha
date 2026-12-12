import { useEffect, useRef, useState } from 'react';
import { achievements, catalog, rules } from '../domain/data';
import type { Progress } from '../domain/types';
import { drawBatch, newProgress, rebuild } from '../domain/gacha';
import { evaluateAchievements } from '../domain/achievements';
import { acquireLease, releaseLease, commitProgress, readProgress } from './database';

export function useGame() {
  const [progress,setProgress] = useState<Progress | null>(null); const [busy,setBusy] = useState(false); const [readOnly,setReadOnly] = useState(false); const [error,setError] = useState('');
  const current = useRef<Progress | null>(null); const revision = useRef(''); const writing = useRef(false); const permitted = useRef(false); const leaseOwner = useRef<string | undefined>(undefined);
  useEffect(()=>{
    let cancelled = false; let release: (()=>void) | undefined; let heartbeat: ReturnType<typeof setInterval> | undefined;
    async function load(canWrite: boolean) {
      try {
        const saved = await readProgress(); if (cancelled) return;
        let p = rebuild(saved.progress,catalog.migrations); const evaluated = evaluateAchievements(p,catalog,achievements,true);
        revision.current = saved.revision;
        if (canWrite && evaluated !== p) { revision.current = await commitProgress(evaluated,revision.current,leaseOwner.current); p = evaluated; }
        if (cancelled) return; current.current = p; permitted.current = canWrite; setProgress(p); setReadOnly(!canWrite);
      } catch (e) { if (!cancelled) setError(e instanceof Error ? e.message : '本地存储不可用'); }
    }
    async function start() {
      // React development remounts must cancel before any lock request is issued.
      await Promise.resolve(); if (cancelled) return;
      if (navigator.locks) {
        await navigator.locks.request('anisong-preview-writer',{ifAvailable:true},async lock=>{
        if (cancelled) return;
        if (!lock) { await load(false); return; }
        const held = new Promise<void>(resolve=>{release=resolve;}); await load(true); if (!cancelled) await held;
        });
      } else {
        const owner=crypto.randomUUID(); const acquired=await acquireLease(owner);
        if(cancelled){if(acquired)await releaseLease(owner);return;}
        if(acquired){
          leaseOwner.current=owner;release=()=>{void releaseLease(owner);};
          heartbeat=setInterval(()=>{void acquireLease(owner).then(ok=>{if(!ok&&!cancelled){permitted.current=false;setReadOnly(true);}}).catch(()=>{if(!cancelled){permitted.current=false;setReadOnly(true);}});},5000);
        }
        await load(acquired);
      }
    }
    void start().catch(e=>{if(!cancelled)setError(String(e));});
    const onPageHide=()=>{permitted.current=false;release?.();if(heartbeat)clearInterval(heartbeat);};window.addEventListener('pagehide',onPageHide);
    const onPageShow=(event:PageTransitionEvent)=>{if(event.persisted)location.reload();};window.addEventListener('pageshow',onPageShow);
    return ()=>{cancelled=true; permitted.current=false; release?.(); if(heartbeat)clearInterval(heartbeat);window.removeEventListener('pagehide',onPageHide);window.removeEventListener('pageshow',onPageShow);};
  },[]);
  async function transact(build: (p:Progress)=>Progress): Promise<Progress> {
    if (!current.current || !permitted.current) throw new Error('此页面为只读，请关闭其他游戏页面后刷新。');
    if (writing.current) throw new Error('正在保存，请稍候');
    writing.current=true; setBusy(true);
    try {
      const next=build(current.current); next.updatedAt=new Date().toISOString();
      revision.current=await commitProgress(next,revision.current,leaseOwner.current); current.current=next; setProgress(next); return next;
    } finally { writing.current=false; setBusy(false); }
  }
  async function draw(size:1|10) {
    const before=current.current?.achievementUnlocks.length??0;
    const next=await transact(p=>evaluateAchievements(drawBatch(p,size,catalog,rules).progress,catalog,achievements));
    return {batch:next.drawBatches.at(-1)!,unlockCount:next.achievementUnlocks.length-before};
  }
  return {progress,busy,readOnly,error,draw,transact,reset:()=>transact(()=>newProgress()),setSkip:(skipAnimation:boolean)=>transact(p=>({...p,settings:{...p.settings,skipAnimation}}))};
}
