import {useState} from 'react';
export default function Newsletter(){const[msg,set]=useState('');
const submit=e=>{e.preventDefault();const v=e.target.email.value.trim();if(!/^\S+@\S+\.\S+$/.test(v))return set('Enter a valid email, like name@example.com.');set('Subscribed. Thank you!');e.target.reset()};
return <section className="news"><h2>Health tips in your inbox</h2><form noValidate onSubmit={submit}><input name="email" type="email" placeholder="Your email" aria-label="Email"/><button className="btn">Subscribe</button></form><p role="status">{msg}</p></section>}
