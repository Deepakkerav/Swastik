import {createContext,useContext,useEffect,useState} from 'react';
import {products} from '../data/products';
export function useStored(key,init){const[v,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(key))??init}catch{return init}});useEffect(()=>{localStorage.setItem(key,JSON.stringify(v))},[key,v]);return[v,set]}
const Ctx=createContext();export const useCart=()=>useContext(Ctx);
export function CartProvider({children}){
const[cart,setCart]=useStored('swastik-cart',{});const[toast,setToast]=useState('');
useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),2500);return()=>clearTimeout(t)},[toast]);
const setQty=(id,q)=>setCart(c=>{const n={...c};q>0?n[id]=q:delete n[id];return n});
const add=(p,q=1)=>{setCart(c=>({...c,[p.id]:(c[p.id]||0)+q}));setToast(`${p.name} added to cart`)};
const items=products.filter(p=>cart[p.id]).map(p=>({...p,qty:cart[p.id]}));
const count=items.reduce((s,i)=>s+i.qty,0),total=items.reduce((s,i)=>s+i.qty*i.price,0);
return <Ctx.Provider value={{items,count,total,add,setQty,notify:setToast}}>{children}{toast&&<div className="toast" role="status">{toast}</div>}</Ctx.Provider>}
