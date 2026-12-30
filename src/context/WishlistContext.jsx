import {createContext,useContext} from 'react';
import {useStored,useCart} from './CartContext';
const Ctx=createContext();export const useWishlist=()=>useContext(Ctx);
export function WishlistProvider({children}){const[ids,setIds]=useStored('swastik-wish',[]);const{notify}=useCart();
const toggle=id=>{notify(ids.includes(id)?'Removed from wishlist':'Added to wishlist');setIds(ids.includes(id)?ids.filter(x=>x!==id):[...ids,id])};
return <Ctx.Provider value={{ids,toggle}}>{children}</Ctx.Provider>}
