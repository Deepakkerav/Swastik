import {Routes,Route} from 'react-router-dom';
import Header from './components/Header';import Footer from './components/Footer';
import Home from './pages/Home';import Shop from './pages/Shop';import ProductDetails from './pages/ProductDetails';import Cart from './pages/Cart';import Wishlist from './pages/Wishlist';import About from './pages/About';import Contact from './pages/Contact';
import {Library,Post,Categories,Account,Info} from './pages/Extra';
export default function App(){const r={'/':Home,'/shop':Shop,'/product/:id':ProductDetails,'/cart':Cart,'/wishlist':Wishlist,'/about':About,'/contact':Contact,'/library':Library,'/library/:id':Post,'/categories':Categories,'/account':Account,'/info/:slug':Info,'*':Home};
return <><Header/><main><Routes>{Object.entries(r).map(([p,C])=><Route key={p} path={p} element={<C/>}/>)}</Routes></main><Footer/></>}
