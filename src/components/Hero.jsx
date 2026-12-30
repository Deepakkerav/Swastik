import {useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
const slides=[['🌿','Natural care range for everyday wellness.'],['👨‍👩‍👧','Remedies organised by health concern for the whole family.'],['🎁','Save on Special Combos this season.']];
export default function Hero(){const[i,set]=useState(0);const go=d=>set(x=>(x+d+slides.length)%slides.length);
useEffect(()=>{const t=setTimeout(()=>go(1),5000);return()=>clearTimeout(t)},[i]);
return <section className="hero"><div><h1>Your Health, Our Priority</h1><p>{slides[i][1]}</p><Link className="btn" to="/shop">Shop Now</Link> <Link className="btn ghost" to="/categories">Explore Products</Link></div>
<div className="art" aria-hidden="true">{slides[i][0]}</div><button className="round prev" aria-label="Previous slide" onClick={()=>go(-1)}>‹</button><button className="round next" aria-label="Next slide" onClick={()=>go(1)}>›</button></section>}
