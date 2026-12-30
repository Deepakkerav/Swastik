
import Hero from '../components/Hero';import ProductCard from '../components/ProductCard';import CategoryCard from '../components/CategoryCard';import ProductSlider from '../components/ProductSlider';import Testimonials from '../components/Testimonials';import Newsletter from '../components/Newsletter';
import {concerns,types} from '../data/categories';import {products,sections} from '../data/products';
import About from './About';import {Library} from './Extra';
export default function Home(){return <><Hero/>
{[['Health categories',concerns,'concern'],['Product range',types,'type']].map(([h,l,k])=><section className="wrap" key={h}><h2>{h}</h2><div className="grid">{l.map(([name,icon])=><CategoryCard key={name} name={name} icon={icon} param={k}/>)}</div></section>)}
<section className="wrap"><h2>Featured products</h2><div className="grid">{products.slice(0,8).map(p=><ProductCard key={p.id} p={p}/>)}</div></section>
{sections.map(([k,t])=><ProductSlider key={k} title={t} items={products.filter(p=>p.tags.includes(k))}/>)}
<About/><Library/><Testimonials/><Newsletter/></>}
