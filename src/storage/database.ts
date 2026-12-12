import type { Progress } from '../domain/types';
import { newProgress } from '../domain/gacha';

interface Stored { revision: string; progress: Progress }
let database: Promise<IDBDatabase> | null = null;
function openDatabase(): Promise<IDBDatabase> {
  if (!database) database = new Promise((resolve, reject) => {
    const request = indexedDB.open('anisong-gacha-preview-v1', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('save');
    request.onsuccess = () => { request.result.onversionchange = () => request.result.close(); resolve(request.result); };
    request.onerror = () => reject(new Error('无法打开本地存储，请检查浏览器存储权限。'));
    request.onblocked = () => reject(new Error('请关闭其他 Anisong 页面后重试。'));
  });
  return database;
}
export async function readProgress(): Promise<Stored> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('save', 'readonly'); const request = tx.objectStore('save').get('current');
    tx.oncomplete = () => resolve(request.result ?? { revision: '', progress: newProgress() }); tx.onerror = () => reject(tx.error);
  });
}
export async function commitProgress(progress: Progress, expectedRevision: string, leaseOwner?: string): Promise<string> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('save', 'readwrite'); const store = tx.objectStore('save'); const request = store.get('current'); const revision = crypto.randomUUID(); let conflict = false;
    request.onsuccess = () => {
      if ((request.result?.revision ?? '') !== expectedRevision) { conflict = true; tx.abort(); return; }
      if(leaseOwner){const lease=store.get('writer-lease');lease.onsuccess=()=>{if(lease.result?.owner!==leaseOwner||lease.result.expiresAt<Date.now()){conflict=true;tx.abort();}else store.put({revision,progress},'current');};}
      else store.put({ revision, progress }, 'current');
    };
    tx.oncomplete = () => resolve(revision);
    tx.onerror = () => reject(new Error('保存失败，原进度已保留。请检查可用存储空间并导出备份。'));
    tx.onabort = () => reject(new Error(conflict ? '进度已在另一个页面修改，请刷新后继续。' : '保存未完成，原进度已保留。'));
  });
}
export async function acquireLease(owner:string, now=Date.now()):Promise<boolean>{
  const db=await openDatabase();return new Promise((resolve,reject)=>{
    const tx=db.transaction('save','readwrite');const store=tx.objectStore('save');const request=store.get('writer-lease');let acquired=false;
    request.onsuccess=()=>{const previous=request.result;if(!previous||previous.owner===owner||previous.expiresAt<=now){store.put({owner,expiresAt:now+15000},'writer-lease');acquired=true;}};
    tx.oncomplete=()=>resolve(acquired);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
  });
}
export async function releaseLease(owner:string):Promise<void>{
  const db=await openDatabase();return new Promise((resolve,reject)=>{
    const tx=db.transaction('save','readwrite');const store=tx.objectStore('save');const request=store.get('writer-lease');
    request.onsuccess=()=>{if(request.result?.owner===owner)store.delete('writer-lease');};tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);
  });
}
