import {useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {ArrowRightIcon, Bars3Icon, XMarkIcon, GlobeAltIcon, MapPinIcon, CalendarDaysIcon, UserGroupIcon, MagnifyingGlassIcon, MapIcon, ChatBubbleLeftRightIcon, TicketIcon, BriefcaseIcon, ChevronUpIcon, ChevronDownIcon, PlayCircleIcon, SunIcon, MoonIcon, BookmarkIcon, BuildingOffice2Icon, CameraIcon, SparklesIcon, ArrowTrendingUpIcon, PhotoIcon} from '@heroicons/react/24/outline';
import {useLanguage} from '../context/LanguageContext';
import useCatalog from '../hooks/useCatalog';
import {catalogStats,priceLabel} from '../lib/catalog';
import './home-redesign.css';
import './world-guide.css';
import {REGIONS,WORLD_POS} from '../lib/world-guide';
import {COPY} from '../components/travel-copy';
import {TravelHeader,TravelFooter} from '../components/TravelShell';

const TYPES=['adventure','beach','heritage','wildlife','city','custom'];
const TYPE_ICONS=[ArrowTrendingUpIcon,SunIcon,BuildingOffice2Icon,CameraIcon,MapPinIcon,MapIcon];
const STYLE_POS=['0% 0%','50% 0%','100% 0%','0% 100%','50% 100%','100% 100%'];
const SCENES=[...REGIONS.map(r=>({label:r.feature,image:r.image})),{label:'Somalia',image:null}];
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
 const [scene,setScene]=useState(0);
 const [playing,setPlaying]=useState(false);
 const search=(e)=>{e.preventDefault();const params=new URLSearchParams();if(destination.trim())params.set('q',destination.trim());if(date)params.set('date',date);if(travelers!=='1')params.set('travelers',travelers);navigate('/packages'+(params.size?'?'+params:''));};
 const nextScene=(direction)=>{setPlaying(false);setScene(s=>(s+direction+SCENES.length)%SCENES.length);};
 const changeScene=(s)=>{setPlaying(false);setScene(s);};
 const metrics=[[UserGroupIcon,c.travelers,'—'],[MapPinIcon,t.statDestinations,stats.locations],[BriefcaseIcon,t.statTours,stats.packages],[TicketIcon,t.startFrom,stats.lowestPrice===null?'—':priceLabel(stats.lowestPrice)]];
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
  <section className="tr-feature" id="featured-destination">
   <div className="tr-feature-media">
    {playing?<video src="/WhatsApp Video 2026-05-13 at 2.57.22 AM.mp4" controls autoPlay muted playsInline className="tr-feature-video"/>:SCENES[scene].image===null?<img key="somalia" className="tm-scene" src="/home-media/feature.webp" alt="Illustrative camel caravan on an ocean beach at sunset"/>:<span key={scene} className="world-sprite tm-scene" role="img" aria-label={'Editorial illustration: '+SCENES[scene].label} style={{backgroundPosition:WORLD_POS[SCENES[scene].image]}}/>}
    {!playing&&SCENES[scene].image===null&&<button className="tr-play" onClick={()=>setPlaying(true)}><PlayCircleIcon/><span>{c.story}<small>Somalia</small></span></button>}
    {!playing&&SCENES[scene].image!==null&&<span className="world-feature-label"><MapPinIcon/>{SCENES[scene].label}</span>}
    {playing&&<button className="tr-close-video" onClick={()=>setPlaying(false)} aria-label="Close video"><XMarkIcon/></button>}
   </div>
   <div className="tr-feature-copy">
    <p className="tr-kicker"><span/>{c.featured}</p>
    <h2>{c.discover} <span>{c.country}</span></h2>
    <p>{c.description}</p>
    <div className="tr-feature-tags"><span><SunIcon/>{c.coasts}</span><span><BuildingOffice2Icon/>{c.heritage}</span><span><SparklesIcon/>{c.adventure}</span></div>
    <Link className="tr-navy-button" to="/destinations">{c.learn}<ArrowRightIcon/></Link>
   </div>
   <div className="tr-thumbs">
    <button onClick={()=>nextScene(-1)} aria-label="Previous image"><ChevronUpIcon/></button>
    {SCENES.map((item,i)=>({item,i})).slice(scene<4?0:3,scene<4?4:7).map(({item,i})=><button className={scene===i?'tr-selected':''} key={item.label} onClick={()=>changeScene(i)} aria-label={item.label} aria-pressed={scene===i}>{item.image===null?<img src="/home-media/feature.webp" alt=""/>:<span className="world-sprite" style={{backgroundPosition:WORLD_POS[item.image]}}/>}</button>)}
    <button onClick={()=>nextScene(1)} aria-label="Next image"><ChevronDownIcon/></button>
   </div>
  </section>
  <section className="tr-types">
   <div className="tr-section-title"><h2>{c.types}</h2><Link to="/packages">{c.all}<ArrowRightIcon/></Link></div>
   <div className="tr-type-grid">{TYPES.map((type,i)=>{const Icon=TYPE_ICONS[i];return <Link key={type} to={type==='custom'?'/enquiry':'/packages?theme='+type} className="tr-type-card"><span className="tr-sprite" style={sprite(i)}/><span className="tr-type-overlay"/><span className="tr-type-label"><Icon/>{c.category[i]}</span></Link>})}</div>
  </section>
  <section className="tr-metrics" aria-label="Live catalog statistics">{metrics.slice(1).map(([Icon,label,value])=><div key={label}><Icon/><span><b>{status==='ready'?value:'—'}</b><small>{label}</small></span></div>)}<Link to="/enquiry"><ChatBubbleLeftRightIcon/><span><b>{c.help}</b><small>{c.support}</small></span></Link></section>
 </main>
 <TravelFooter />
 </div>;
}
