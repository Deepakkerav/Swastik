import {useEffect,useState} from 'react';
import {Link,NavLink,useNavigate,useLocation} from 'react-router-dom';
import {useCart} from '../context/CartContext';
import {useWishlist} from '../context/WishlistContext';
import {types} from '../data/categories';
export default function Header(){const[open,set]=useState(false);const nav=useNavigate();const loc=useLocation();const{count}=useCart();const{ids}=useWishlist();
useEffect(()=>{set(false);window.scrollTo(0,0)},[loc.pathname,loc.search]);
const search=e=>{e.preventDefault();nav(`/shop?q=${encodeURIComponent(e.target.q.value)}`)};
return <><div className="bar">Special offers on combos · Free shipping above ₹499 · Up to 26% off</div>
<header><Link to="/" className="logo"><i>S</i>Swastik</Link>
<form onSubmit={search} className="search"><input name="q" placeholder="Search remedies" aria-label="Search"/><button aria-label="Search">🔍</button></form>
<div className="icons"><Link to="/account" aria-label="Account">👤</Link><Link to="/wishlist" aria-label="Wishlist">♡<sup>{ids.length}</sup></Link><Link to="/cart" aria-label="Cart">🛒<sup>{count}</sup></Link><button className="burger" aria-label="Menu" aria-expanded={open} onClick={()=>set(!open)}>☰</button></div>
<nav className={open?'open':''}><NavLink to="/">Home</NavLink><NavLink to="/shop">Shop</NavLink><div className="drop"><NavLink to="/categories">Categories ▾</NavLink><div>{types.map(([t])=><Link key={t} to={`/shop?type=${t}`}>{t}</Link>)}</div></div><NavLink to="/about">About Us</NavLink><NavLink to="/library">Health Library</NavLink><NavLink to="/contact">Contact Us</NavLink></nav></header></>}
