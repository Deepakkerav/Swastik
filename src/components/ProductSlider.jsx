import {useRef} from 'react';
import ProductCard from './ProductCard';
export default function ProductSlider({title,items}){const ref=useRef();const go=d=>ref.current.scrollBy({left:d*280,behavior:'smooth'});
return <section className="wrap"><div className="head"><h2>{title}</h2><div><button className="round" aria-label="Previous" onClick={()=>go(-1)}>‹</button><button className="round" aria-label="Next" onClick={()=>go(1)}>›</button></div></div>
<div className="slider" ref={ref}>{items.map(p=><ProductCard key={p.id} p={p}/>)}</div></section>}
