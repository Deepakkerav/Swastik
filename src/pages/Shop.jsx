import {useSearchParams,Link} from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import {products} from '../data/products';import {types,concerns} from '../data/categories';
export default function Shop(){const[sp,setSp]=useSearchParams();const get=k=>sp.get(k)||'';
const put=(k,v)=>{const n=new URLSearchParams(sp);v?n.set(k,v):n.delete(k);setSp(n,{replace:true})};
let list=products.filter(p=>(p.name+p.type+p.concern).toLowerCase().includes(get('q').toLowerCase())&&(!get('type')||p.type===get('type'))&&(!get('concern')||p.concern===get('concern')));
if(get('sort'))list=[...list].sort((a,b)=>(a.price-b.price)*(get('sort')==='low'?1:-1));
return <section className="wrap"><h1>Shop</h1><div className="filters"><input value={get('q')} onChange={e=>put('q',e.target.value)} placeholder="Search" aria-label="Search"/>
{[['type',types,'All types'],['concern',concerns,'All concerns']].map(([k,l,a])=><select key={k} aria-label={a} value={get(k)} onChange={e=>put(k,e.target.value)}><option value="">{a}</option>{l.map(([n])=><option key={n}>{n}</option>)}</select>)}
<select aria-label="Sort" value={get('sort')} onChange={e=>put('sort',e.target.value)}><option value="">Sort by</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div>
{list.length?<div className="grid">{list.map(p=><ProductCard key={p.id} p={p}/>)}</div>:<p>No products match. <Link to="/shop">Clear filters</Link></p>}</section>}
