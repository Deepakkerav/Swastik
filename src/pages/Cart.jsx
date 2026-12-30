import {Link} from 'react-router-dom';import {useCart} from '../context/CartContext';
export default function Cart(){const{items,total,setQty,notify}=useCart();
if(!items.length)return <section className="wrap empty"><h1>Your cart is empty</h1><Link className="btn" to="/shop">Browse products</Link></section>;
const ship=total>=499?0:49;
return <section className="wrap"><h1>Cart</h1>{items.map(i=><div className="row" key={i.id}><img src={i.image} alt=""/><Link to={`/product/${i.id}`}>{i.name}</Link><div className="qty"><button onClick={()=>setQty(i.id,i.qty-1)}>−</button>{i.qty}<button onClick={()=>setQty(i.id,i.qty+1)}>+</button></div><b>₹{i.price*i.qty}</b><button onClick={()=>setQty(i.id,0)}>Remove</button></div>)}
<p>Subtotal ₹{total} · Shipping {ship?`₹${ship}`:'free'}</p><h2>Total ₹{total+ship}</h2><button className="btn" onClick={()=>notify('Demo store: payment is not connected')}>Checkout</button></section>}
