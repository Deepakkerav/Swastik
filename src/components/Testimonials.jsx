import {useState} from 'react';
const list=[['Priya S.',5,'Easy to find what I needed, and checkout was simple.'],['Rahul M.',4,'Clear prices and a tidy layout.'],['Anita K.',5,'I like browsing by health concern.']];
export default function Testimonials(){const[i,set]=useState(0);const[n,s,t]=list[i];const go=d=>set((i+d+list.length)%list.length);
return <section className="wrap quote"><h2>What customers say</h2><div className="avatar">{n[0]}</div><p className="stars" aria-label={`${s} stars`}>{'★'.repeat(s)}{'☆'.repeat(5-s)}</p><p>{t}</p><b>{n}</b><small> (sample review)</small><div><button className="round" aria-label="Previous review" onClick={()=>go(-1)}>‹</button><button className="round" aria-label="Next review" onClick={()=>go(1)}>›</button></div></section>}
