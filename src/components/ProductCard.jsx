import {Link} from 'react-router-dom';
import {useCart} from '../context/CartContext';
import {useWishlist} from '../context/WishlistContext';
export default function ProductCard({p}){const{add}=useCart();const{ids,toggle}=useWishlist();const on=ids.includes(p.id);
return <article className="card product"><span className="badge">{p.off}% off</span><button className="heart" aria-label="Toggle wishlist" aria-pressed={on} onClick={()=>toggle(p.id)}>{on?'♥':'♡'}</button>
<img src={p.image} alt={p.name}/><div className="body"><h3>{p.name}</h3><p>{p.desc}</p><p><b>₹{p.price}</b> <s>₹{p.mrp}</s></p>
<button className="btn" onClick={()=>add(p)}>Add to cart</button><Link to={`/product/${p.id}`}>View details</Link></div></article>}
