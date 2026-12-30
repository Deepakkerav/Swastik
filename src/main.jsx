import {createRoot} from 'react-dom/client';import {BrowserRouter} from 'react-router-dom';
import App from './App';import {CartProvider} from './context/CartContext';import {WishlistProvider} from './context/WishlistContext';
import './styles/global.css';import './styles/header.css';import './styles/home.css';import './styles/product.css';import './styles/footer.css';
createRoot(document.getElementById('root')).render(<BrowserRouter><CartProvider><WishlistProvider><App/></WishlistProvider></CartProvider></BrowserRouter>);
