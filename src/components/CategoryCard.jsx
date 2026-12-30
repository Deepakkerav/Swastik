import {Link} from 'react-router-dom';
export default function CategoryCard({name,icon,param}){return <Link className="card cat" to={`/shop?${param}=${encodeURIComponent(name)}`}><span>{icon}</span><h3>{name}</h3><em>Explore</em></Link>}
