import {useState} from 'react';
import {Link} from 'react-router-dom';
import {BookOpenIcon,CalendarDaysIcon,ClipboardDocumentCheckIcon,CalculatorIcon,TicketIcon,ArrowRightIcon,CheckCircleIcon} from '@heroicons/react/24/outline';
import {useLanguage} from '../context/LanguageContext';
import {TravelPage} from '../components/TravelShell';
import {copy,routes} from './travel-tools-copy';
import './travel-tools.css';

const icons=[BookOpenIcon,CalendarDaysIcon,ClipboardDocumentCheckIcon,CalculatorIcon,TicketIcon];
const bound=(value,min,max)=>Math.max(min,Math.min(max,Math.floor(Number(value)||min)));
const money=(n,lang)=>new Intl.NumberFormat(lang==='ar'?'ar':'en-US',{style:'currency',currency:'USD'}).format(n);
export function ResourceCards({lang,exclude=-1}){
 const c=copy[lang]||copy.en;
 return <section className="tt-section"><div className="tt-wrap">
 <h2 className="tt-heading">{exclude<0?c.title:c.related}</h2>{exclude<0&&<p className="tt-intro">{c.intro}</p>}
 <div className="tt-cards">{c.pages.map((page,i)=>{const Icon=icons[i];return i!==exclude&&<Link className="tt-card hm-reveal" key={routes[i]} to={routes[i]}><span className="tt-icon"><Icon/></span><h3>{page[0]}</h3><p>{page[2]}</p><span className="tt-link">{c.open}<ArrowRightIcon/></span></Link>})}</div></div></section>
}
function Planner({c,lang}){
 const [start,setStart]=useState('');const [days,setDays]=useState(3);const [plans,setPlans]=useState({});
 return <><div className="tt-input-grid"><label>{c.date}<input type="date" value={start} onChange={e=>setStart(e.target.value)}/></label><label>{c.days}<select value={days} onChange={e=>setDays(Number(e.target.value))}>{Array.from({length:30},(_,i)=><option key={i} value={i+1}>{i+1}</option>)}</select></label></div>
 <div className="tt-itinerary">{Array.from({length:days},(_,i)=>{const d=start?new Date(start+'T12:00:00'):null;if(d)d.setDate(d.getDate()+i);return <label key={i}><span>{c.day} {i+1}{d&&Number.isFinite(d.getTime())?' — '+d.toLocaleDateString(lang==='ar'?'ar':'en-US',{month:'short',day:'numeric',year:'numeric'}):''}</span><textarea rows={2} maxLength={500} placeholder={c.activity} value={plans[i]||''} onChange={e=>setPlans(p=>({...p,[i]:e.target.value}))}/></label>})}</div>
 <button className="tt-reset" type="button" onClick={()=>{setStart('');setDays(3);setPlans({});}}>{c.reset}</button><p className="tt-note">{c.local}</p></>
}
function Packing({c}){
 const [checked,setChecked]=useState([]);const count=checked.length;
 return <><div className="tt-progress-label" role="status">{c.packed}: {count}/{c.items.length}</div><progress value={count} max={c.items.length}/><div className="tt-checklist">{c.items.map((item,i)=><label className={checked.includes(i)?'tt-checked':''} key={i}><input type="checkbox" checked={checked.includes(i)} onChange={e=>setChecked(old=>e.target.checked?[...old,i]:old.filter(x=>x!==i))}/><span>{item}</span></label>)}</div><button type="button" className="tt-reset" onClick={()=>setChecked([])}>{c.reset}</button><p className="tt-note">{c.local}</p></>
}
function Budget({c,lang}){
 const [days,setDays]=useState(3);const [people,setPeople]=useState(1);const [costs,setCosts]=useState(['','','','','']);
 const [hotel,food,transport,activities,other]=costs.map(v=>Math.min(1000000,Math.max(0,Number(v)||0)));
 const total=hotel*Math.max(days-1,0)+food*days*people+transport+activities+other;
 return <><div className="tt-input-grid"><label>{c.days}<input type="number" min="1" max="365" value={days} onChange={e=>setDays(bound(e.target.value,1,365))}/></label><label>{c.people}<input type="number" min="1" max="100" value={people} onChange={e=>setPeople(bound(e.target.value,1,100))}/></label>{c.costs.map((name,i)=><label key={i}>{name}<input type="number" min="0" max="1000000" step=".01" value={costs[i]} placeholder="0.00" onChange={e=>setCosts(old=>old.map((v,j)=>j===i?e.target.value:v))}/></label>)}</div><div className="tt-total" aria-live="polite"><div>{c.total}<b>{money(total,lang)}</b></div><div>{c.perPerson}<b>{money(total/people,lang)}</b></div></div><p className="tt-note">{c.estimate}</p><button type="button" className="tt-reset" onClick={()=>{setDays(3);setPeople(1);setCosts(['','','','','']);}}>{c.reset}</button></>
}
export default function TravelTools({index}){
 const {lang}=useLanguage();const c=copy[lang]||copy.en;const p=c.pages[index];const Icon=icons[index];
 return <TravelPage><div className="tt-page" dir={lang==='ar'?'rtl':'ltr'}><section className="tt-hero"><div className="tt-wrap"><nav className="tt-breadcrumb"><Link to="/">{c.home}</Link> / {p[0]}</nav><span className="tt-icon"><Icon/></span><h1>{p[1]}</h1><p>{p[2]}</p></div></section>
 <section className="tt-section"><div className="tt-wrap tt-layout"><div className="tt-panel hm-reveal"><h2>{p[3]}</h2>{index===1?<Planner c={c} lang={lang}/>:index===2?<Packing c={c}/>:index===3?<Budget c={c} lang={lang}/>:<div className="tt-guide">{p[4].map(([title,description])=><article key={title}><CheckCircleIcon/><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>}</div><aside className="tt-aside hm-reveal"><img src="/home-media/travel-planning.webp" alt="" loading="lazy"/><div><h2>{c.start}</h2><Link to="/packages" className="tr-button">{c.browse}<ArrowRightIcon/></Link><Link to="/contact" className="tt-link">{c.contact}<ArrowRightIcon/></Link>{index===4&&<Link to="/tour-history" className="tt-link">{c.booking}<ArrowRightIcon/></Link>}</div></aside></div></section>
 <ResourceCards lang={lang} exclude={index}/></div></TravelPage>
}
