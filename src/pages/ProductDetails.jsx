import {useEffect,useState} from 'react';import {useParams,Link} from 'react-router-dom';
import {products} from '../data/products';import {useCart} from '../context/CartContext';import {useWishlist} from '../context/WishlistContext';import ProductSlider from '../components/ProductSlider';
export default function ProductDetails(){const{id}=useParams();const p=products.find(x=>x.id===+id);const[q,setQ]=useState(1);const[load,setLoad]=useState(true);const{add}=useCart();const{ids,toggle}=useWishlist();
useEffect(()=>{setLoad(true);setQ(1);const t=setTimeout(()=>setLoad(false),400);return()=>clearTimeout(t)},[id]);
if(!p)return <section className="wrap"><p>Product not found. <Link to="/shop">Back to shop</Link></p></section>;
if(load)return <div className="spinner" aria-label="Loading"/>;
return <><section className="wrap split"><img src={p.image} alt={p.name}/><div><h1>{p.name}</h1><p>{p.desc}</p><p><b>₹{p.price}</b> <s>₹{p.mrp}</s> ({p.off}% off)</p><p>Use only as directed by a registered practitioner.</p>
<div className="qty"><button onClick={()=>setQ(Math.max(1,q-1))}>−</button>{q}<button onClick={()=>setQ(q+1)}>+</button></div>
<button className="btn" onClick={()=>add(p,q)}>Add to cart</button> <button className="btn ghost" onClick={()=>toggle(p.id)}>{ids.includes(p.id)?'Remove from wishlist':'Add to wishlist'}</button></div></section>
<ProductSlider title="Related products" items={products.filter(x=>x.id!==p.id&&(x.type===p.type||x.concern===p.concern))}/></>}
