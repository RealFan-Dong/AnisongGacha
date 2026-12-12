import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { X } from 'lucide-react';
export function Modal({title,onClose,children,wide=false}:{title:string;onClose:()=>void;children:ReactNode;wide?:boolean}) {
  const ref=useRef<HTMLDialogElement>(null); const close=useRef(onClose); close.current=onClose;
  useEffect(()=>{const dialog=ref.current!; const focused=document.activeElement as HTMLElement; dialog.showModal(); return ()=>{dialog.close(); focused?.focus?.();};},[]);
  return <dialog ref={ref} className={`modal ${wide?'modal-wide':''}`} aria-label={title} onCancel={e=>{e.preventDefault();close.current();}} onClick={e=>{if(e.target===e.currentTarget)close.current();}}><div className="modal-inner"><button className="icon-button modal-close" aria-label="关闭" onClick={onClose}><X size={20}/></button>{children}</div></dialog>;
}
