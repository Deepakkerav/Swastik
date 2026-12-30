import {art,types,concerns} from './categories';
const rows=`Arnica Montana 30C|0|4|125|100|b,p
Rhus Tox 200C|0|4|135|108|t
Kali Phos 6X|1|5|130|104|b
Ferrum Phos 6X|1|3|130|110|n
Bio-Combination 6|2|6|160|128|p,t
Bio-Combination 25|2|1|160|136|n
Calendula Mother Tincture|3|7|260|208|b,p
Alfalfa Mother Tincture|3|5|280|224|t
Digestive Care Tablets|4|1|220|187|p,n
Kids Wellness Tablets|4|0|240|192|b
Women's Care Drops|5|2|310|248|t,n
Joint Comfort Oil|5|4|350|280|p
Cold Season Combo|5|6|540|399|c,b
Skin Care Combo|5|7|620|465|c`;
export const products=rows.split('\n').map((r,i)=>{const[name,t,c,mrp,price,tags]=r.split('|');return{id:i+1,name,type:types[t][0],concern:concerns[c][0],mrp:+mrp,price:+price,off:Math.round((1-price/mrp)*100),tags:tags.split(','),image:art(types[t][1]),desc:`${types[t][0]} from the Swastik ${concerns[c][0]} range.`}});
export const sections=[['b','Best Selling'],['t','Trending Now'],['n','New Arrivals'],['c','Special Combos'],['p','Popular Products']];
export const posts=[['Digestion','Everyday habits for a calmer stomach','🥗','Regular meal times, enough fibre and water are simple places to start. Eat slowly and note which foods bother you. See a doctor if pain or changes in digestion persist.','18 Dec 2026'],['Lifestyle','Sleeping better in busy weeks','🌙','Keep a steady wake-up time, dim screens before bed and limit late caffeine. Talk to a doctor if poor sleep continues for several weeks.','11 Dec 2026'],['Respiratory','Looking after yourself in winter','🧣','Wash hands often, stay hydrated and keep rooms ventilated. Breathing difficulty or high fever needs prompt medical care.','4 Dec 2026']].map(([cat,title,i,body,date],id)=>({id,cat,title,body,date,image:art(i)}));
