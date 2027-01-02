import {useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {ArrowRightIcon, MapPinIcon, CalendarDaysIcon, UserGroupIcon, MagnifyingGlassIcon, MapIcon, ChatBubbleLeftRightIcon, TicketIcon, BriefcaseIcon, SunIcon, BookmarkIcon, BuildingOffice2Icon, CameraIcon, ArrowTrendingUpIcon} from '@heroicons/react/24/outline';
import {useLanguage} from '../context/LanguageContext';
import useCatalog from '../hooks/useCatalog';
import {catalogStats,priceLabel} from '../lib/catalog';
import './home-redesign.css';
import './home-tour-only.css';
import {COPY} from '../components/travel-copy';
import {TravelHeader,TravelFooter} from '../components/TravelShell';

const TYPES=['adventure','beach','heritage','wildlife','city','custom'];
const TYPE_ICONS=[ArrowTrendingUpIcon,SunIcon,BuildingOffice2Icon,CameraIcon,MapPinIcon,MapIcon];
const STYLE_POS=['0% 0%','50% 0%','100% 0%','0% 100%','50% 100%','100% 100%'];
const sprite=(n)=>({backgroundPosition:STYLE_POS[n]});

export default function Home(){
 const {t,lang}=useLanguage();
 const c=COPY[lang]||COPY.en;
 const navigate=useNavigate();
 const {status,data}=useCatalog();
 const stats=catalogStats(data||[]);
 const [destination,setDestination]=useState('');
 const [date,setDate]=useState('');
 const [travelers,setTravelers]=useState('1');
 const search=(e)=>{e.preventDefault();const params=new URLSearchParams();if(destination.trim())params.set('q',destination.trim());if(date)params.set('date',date);if(travelers!=='1')params.set('travelers',travelers);navigate('/packages'+(params.size?'?'+params:''));};
 const metrics=[[BriefcaseIcon,t.statTours,stats.packages],[TicketIcon,t.startFrom,stats.lowestPrice===null?'—':priceLabel(stats.lowestPrice)]];
 return <div className="tr-home">
 <section className="tr-hero">
  <div className="tm-backdrop" aria-hidden="true"/>
  <TravelHeader hero />
  <div className="tr-hero-inner">
   <div className="tr-hero-copy">
    <p className="tr-eyebrow">TMS — TOURISM MANAGEMENT SYSTEM</p>
    <h1>{c.head[0]}<br/>{c.head[1]}<br/><span>{c.head[2]}</span></h1>
    <p className="tr-subtitle">{c.subtitle}</p>
    <form className="tr-search" onSubmit={search}>
     <label className="tr-search-field"><MapPinIcon/><span><b>{c.destination}</b><input id="home-destination" value={destination} onChange={e=>setDestination(e.target.value)} maxLength={100} placeholder={c.where}/></span></label>
     <label className="tr-search-field"><CalendarDaysIcon/><span><b>{c.dates}</b><input type="date" min={new Date().toISOString().slice(0,10)} value={date} onChange={e=>setDate(e.target.value)}/></span></label>
     <label className="tr-search-field"><UserGroupIcon/><span><b>{c.travelers}</b><select value={travelers} onChange={e=>setTravelers(e.target.value)}>{Array.from({length:8},(_,i)=><option key={i+1} value={i+1}>{i+1}</option>)}</select></span></label>
     <button className="tr-button tr-search-button" type="submit"><MagnifyingGlassIcon/>{c.search}</button>
    </form>
    <div className="tr-benefits"><Link to="/packages"><TicketIcon/>{t.browsePackages}</Link><Link to="/enquiry"><MapIcon/>{c.plan}</Link><Link to="/contact"><ChatBubbleLeftRightIcon/>{c.support}</Link><Link to="/tour-history"><BookmarkIcon/>{t.myBookings}</Link></div>
   </div>
  </div>
 </section>
 <main>
  <section className="tr-types">
   <div className="tr-section-title"><h2>{c.types}</h2><Link to="/packages">{c.all}<ArrowRightIcon/></Link></div>
   <div className="tr-type-grid">{TYPES.map((type,i)=>{const Icon=TYPE_ICONS[i];return <Link key={type} to={type==='custom'?'/enquiry':'/packages?theme='+type} className="tr-type-card"><span className="tr-sprite" style={sprite(i)}/><span className="tr-type-overlay"/><span className="tr-type-label"><Icon/>{c.category[i]}</span></Link>})}</div>
  </section>
  <section className="tr-metrics tr-metrics-three" aria-label="Live catalog statistics">{metrics.map(([Icon,label,value])=><div key={label}><Icon/><span><b>{status==='ready'?value:'—'}</b><small>{label}</small></span></div>)}<Link to="/enquiry"><ChatBubbleLeftRightIcon/><span><b>{c.help}</b><small>{c.support}</small></span></Link></section>
 </main>
 <TravelFooter />
 </div>;
}
