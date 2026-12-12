import { Disc3, Sparkles, Music2 } from 'lucide-react';
import type { Song, Progress, Rarity } from '../domain/types';
import { animeName, artistNames, safeUrl } from '../domain/data';
import { useState } from 'react';
export function Artwork({song,large=false}:{song:Song;large?:boolean}) {
  const [failed,setFailed]=useState(false); const url=safeUrl(song.artwork.url);
  return <div className={`artwork ${large?'artwork-large':''} art-${song.rating.effectiveRarity}`}>
    {url&&!failed?<img src={url} alt={`${song.title.original} · ${song.artwork.kind==='anime'?'动画封面':'专辑封面'}`} loading="lazy" onError={()=>setFailed(true)}/>:<><div className="vinyl"><div className="vinyl-label"><Music2 size={large?27:20}/></div></div><span className="art-spark s1">✦</span><span className="art-spark s2">✧</span><span className="art-caption">ANISONG COLLECTION</span></>}
  </div>;
}
export function CardBack({onClick,hero=false}:{onClick?:()=>void;hero?:boolean}) {
  const content=<><span className="back-label">ANISONG</span><div className="back-corners"/><div className="back-orbit"><span className="orbit-star">✦</span><Disc3 strokeWidth={.8} size={88}/></div><span className="back-title">遇见你的下一首心动</span><span className="back-bottom">{hero?'A MELODY, A MEMORY.':'轻触翻开'}</span><span className="back-star">✧</span></>;
  return onClick?<button className="card-back" onClick={onClick} aria-label="翻开歌曲卡片">{content}</button>:<div className="card-back hero-back">{content}</div>;
}
export function SongCard({song,progress,compact=false,isNew=false,count,rarity,onClick}:{song:Song;progress?:Progress;compact?:boolean;isNew?:boolean;count?:number;rarity?:Rarity;onClick?:()=>void}) {
  const r=rarity??song.rating.effectiveRarity;
  const body=<><div className="card-top"><span className={`rarity rarity-${r}`}>{r}</span><span>{song.usages[0]?.type}{song.usages[0]?.number??''}</span></div><Artwork song={song} large={!compact}/><div className="card-copy"><h3>{song.title.original}</h3><p className="card-artist">{artistNames(song,progress)}</p>{!compact&&<p className="card-anime">{animeName(song.usages[0].animeId,progress)}</p>}</div>{!compact&&<div className="card-tags">{song.usages[0].animeYear&&<span>动画年份 {song.usages[0].animeYear}</span>}<span>{song.usages[0].type==='IM'?'企划关联曲':song.usages[0].type==='IN'?'插入曲':`${song.usages[0].type} 主题曲`}</span></div>}<div className="card-bottom"><span>NO. {song.displayNo}</span>{isNew?<span className="new-label"><Sparkles size={12}/>NEW</span>:count?<span>× {count}</span>:<span>ANISONG</span>}</div><span className="card-watermark" aria-hidden="true">{r}</span></>;
  return onClick?<button className={`song-card card-${r} ${compact?'compact':''}`} onClick={onClick} aria-label={`查看 ${song.title.original}，${r}，持有 ${count??1} 张`}>{body}</button>:<article className={`song-card card-${r} ${compact?'compact':''}`}>{body}</article>;
}
