import {useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {ArrowRightIcon, Bars3Icon, XMarkIcon, GlobeAltIcon, MapPinIcon, CalendarDaysIcon, UserGroupIcon, MagnifyingGlassIcon, MapIcon, ChatBubbleLeftRightIcon, TicketIcon, BriefcaseIcon, ChevronUpIcon, ChevronDownIcon, PlayCircleIcon, SunIcon, MoonIcon, BookmarkIcon, BuildingOffice2Icon, CameraIcon, SparklesIcon, ArrowTrendingUpIcon, PhotoIcon} from '@heroicons/react/24/outline';
import {useAuth} from '../context/AuthContext';
import {useLanguage} from '../context/LanguageContext';
import {useDarkMode} from '../context/DarkModeContext';
import useCatalog from '../hooks/useCatalog';
import {catalogStats,priceLabel} from '../lib/catalog';
import './home-redesign.css';

const COPY={
 en:{head:['Explore','Extraordinary','Destinations'],subtitle:'Discover, plan, and book unforgettable travel experiences with our all-in-one tourism management platform.',destination:'Destination',where:'Where do you want to go?',dates:'Travel date',travelers:'Travelers',search:'Search tours',featured:'Featured destination',discover:'Discover',country:'Somalia',description:'Discover the coast, rich culture and diverse landscapes. Explore Somali destinations and find your next adventure.',types:'Explore by tour type',destinations:'Destinations',contact:'Contact',story:'Watch destination story',learn:'Explore Somalia',all:'View all tours',resources:'Travel resources',support:'Travel support',help:'Ask a question',quick:'Quick links',plan:'Plan your trip',account:'My account',illustration:'Editorial travel imagery',coasts:'Stunning coasts',heritage:'Rich heritage',adventure:'Unique adventures',category:['Adventure tours','Beach getaways','Cultural heritage','Wildlife safaris','City tours','Custom itineraries']},
 so:{head:['Sahami','Goobaha Dalxiiska','Cajiibka ah'],subtitle:'Sahami, qorshee oo dalbo safarkaaga adigoo adeegsanaya nidaamka maamulka dalxiiska.',destination:'Goobta',where:'Halkee rabtaa inaad tagto?',dates:'Taariikhda safarka',travelers:'Safrayaal',search:'Raadi safarro',featured:'Goobta la xushay',discover:'Baro',country:'Soomaaliya',description:'Sahami xeebaha, dhaqanka hodanka ah iyo muuqaallada kala duwan. Hel goobta safarkaaga xiga.',types:'Sahami noocyada safarka',destinations:'Goobaha dalxiiska',contact:'Xiriir',story:'Daawo muuqaalka dalxiiska',learn:'Sahami Soomaaliya',all:'Arag dhammaan safarrada',resources:'Macluumaadka safarka',support:'Taageerada safarka',help:'Weydii su’aal',quick:'Xiriirro degdeg ah',plan:'Qorshee safarkaaga',account:'Akoonkayga',illustration:'Sawirro tusaale dalxiis',coasts:'Xeebo qurux badan',heritage:'Dhaqan hodan ah',adventure:'Safarro gaar ah',category:['Dalxiis tacabur','Dalxiis xeebeed','Dhaqan iyo taariikh','Duurjoog','Dalxiis magaalo','Safar gaar ah']},
 ar:{head:['استكشف','وجهات','استثنائية'],subtitle:'اكتشف وخطط واحجز تجارب سفر مميزة عبر منصة إدارة السياحة المتكاملة.',destination:'الوجهة',where:'إلى أين تريد الذهاب؟',dates:'تاريخ السفر',travelers:'المسافرون',search:'ابحث عن الجولات',featured:'وجهة مميزة',discover:'اكتشف',country:'الصومال',description:'استكشف السواحل والثقافة الغنية والمناظر الطبيعية المتنوعة واعثر على مغامرتك القادمة.',types:'استكشف أنواع الرحلات',destinations:'الوجهات',contact:'تواصل معنا',story:'شاهد قصة الوجهة',learn:'استكشف الصومال',all:'عرض جميع الجولات',resources:'موارد السفر',support:'دعم السفر',help:'اطرح سؤالاً',quick:'روابط سريعة',plan:'خطط لرحلتك',account:'حسابي',illustration:'صور سفر توضيحية',coasts:'سواحل جميلة',heritage:'تراث غني',adventure:'مغامرات فريدة',category:['المغامرات','الشواطئ','التراث الثقافي','الحياة البرية','جولات المدن','رحلات مخصصة']}
};
const TYPES=['adventure','beach','heritage','wildlife','city','custom'];
const TYPE_ICONS=[ArrowTrendingUpIcon,SunIcon,BuildingOffice2Icon,CameraIcon,MapPinIcon,MapIcon];
const STYLE_POS=['0% 0%','50% 0%','100% 0%','0% 100%','50% 100%','100% 100%'];
const THUMBS=[1,2,5];
const sprite=(n)=>({backgroundPosition:STYLE_POS[n]});

function Brand(){return <Link to="/" className="tr-brand" aria-label="TMS Home"><span className="tr-brand-mark"><PhotoIcon/></span><strong>TMS</strong><small>Tourism Management System</small></Link>}

export default function Home(){
 const {user, logoutUser}=useAuth();
 const {t,lang,setLang}=useLanguage();
 const {dark,toggle}=useDarkMode();
 const c=COPY[lang]||COPY.en;
 const navigate=useNavigate();
 const {status,data}=useCatalog();
 const stats=catalogStats(data||[]);
 const [destination,setDestination]=useState('');
 const [date,setDate]=useState('');
 const [travelers,setTravelers]=useState('1');
 const [menu,setMenu]=useState(false);
 const [profile,setProfile]=useState(false);
 const [scene,setScene]=useState(0);
 const [playing,setPlaying]=useState(false);
 const search=(e)=>{e.preventDefault();const params=new URLSearchParams();if(destination.trim())params.set('q',destination.trim());if(date)params.set('date',date);if(travelers!=='1')params.set('travelers',travelers);navigate('/packages'+(params.size?'?'+params:''));};
 const nextScene=(direction)=>{setPlaying(false);setScene(s=>(s+direction+4)%4);};
 const changeScene=(s)=>{setPlaying(false);setScene(s);};
 const links=[['/',t.home],['/packages',t.tours],['#featured-destination',c.destinations],['/about',t.about],['/contact',c.contact]];
 const metrics=[[UserGroupIcon,c.travelers,'—'],[MapPinIcon,t.statDestinations,stats.locations],[BriefcaseIcon,t.statTours,stats.packages],[TicketIcon,t.startFrom,stats.lowestPrice===null?'—':priceLabel(stats.lowestPrice)]];
 return <div className="tr-home">
 <section className="tr-hero">
  <header className="tr-header">
   <div className="tr-nav">
    <Brand/>
    <nav className="tr-links" aria-label="Main navigation">{links.map(([to,label])=>to.startsWith('#')?<a key={to} href={to}>{label}</a>:<Link key={to} className={to==='/'?'tr-active':''} to={to}>{label}</Link>)}</nav>
    <div className="tr-actions">
     <button className="tr-icon-button" aria-label={c.search} onClick={()=>document.getElementById('home-destination')?.focus()}><MagnifyingGlassIcon/></button>
     <label className="tr-lang"><GlobeAltIcon/><select value={lang} onChange={e=>setLang(e.target.value)} aria-label="Language"><option value="en">EN</option><option value="so">SO</option><option value="ar">AR</option></select></label>
     <button className="tr-icon-button tr-theme" onClick={toggle} aria-label={dark?'Light mode':'Dark mode'}>{dark?<SunIcon/>:<MoonIcon/>}</button>
     {user?<div className="tr-account"><button className="tr-outline" onClick={()=>setProfile(p=>!p)} aria-expanded={profile}>{c.account}</button>{profile&&<div className="tr-account-menu"><Link to="/profile">{t.profile}</Link><Link to="/tour-history">{t.myBookings}</Link><Link to="/issue-tickets">{c.support}</Link><button onClick={()=>{logoutUser();setProfile(false);}}>{t.logout}</button></div>}</div>:<><Link className="tr-outline" to="/login">{t.signIn}</Link><Link className="tr-button tr-create" to="/register">{t.createAccount}</Link></>}
     <button className="tr-menu-toggle tr-icon-button" aria-label="Toggle menu" aria-expanded={menu} onClick={()=>setMenu(m=>!m)}>{menu?<XMarkIcon/>:<Bars3Icon/>}</button>
    </div>
   </div>
   {menu&&<nav className="tr-mobile-links" aria-label="Mobile navigation">{links.map(([to,label])=>to.startsWith('#')?<a key={to} href={to} onClick={()=>setMenu(false)}>{label}</a>:<Link key={to} to={to} onClick={()=>setMenu(false)}>{label}</Link>)}{!user&&<Link to="/register">{t.createAccount}</Link>}</nav>}
  </header>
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
    {playing?<video src="/WhatsApp Video 2026-05-13 at 2.57.22 AM.mp4" controls autoPlay muted playsInline className="tr-feature-video"/>:scene===0?<img src="/home-media/feature.webp" alt="Illustrative camel caravan on an ocean beach at sunset"/>:<span className="tr-feature-picture tr-sprite" style={sprite(THUMBS[scene-1])}/>}
    {!playing&&scene===0&&<button className="tr-play" onClick={()=>setPlaying(true)}><PlayCircleIcon/><span>{c.story}<small>Somalia</small></span></button>}
    {playing&&<button className="tr-close-video" onClick={()=>setPlaying(false)} aria-label="Close video"><XMarkIcon/></button>}
   </div>
   <div className="tr-feature-copy">
    <p className="tr-kicker"><span/>{c.featured}</p>
    <h2>{c.discover} <span>{c.country}</span></h2>
    <p>{c.description}</p>
    <div className="tr-feature-tags"><span><SunIcon/>{c.coasts}</span><span><BuildingOffice2Icon/>{c.heritage}</span><span><SparklesIcon/>{c.adventure}</span></div>
    <Link className="tr-navy-button" to="/packages">{c.learn}<ArrowRightIcon/></Link>
   </div>
   <div className="tr-thumbs">
    <button onClick={()=>nextScene(-1)} aria-label="Previous image"><ChevronUpIcon/></button>
    <button className={scene===0?'tr-selected':''} onClick={()=>changeScene(0)} aria-label="Camel caravan"><img src="/home-media/feature.webp" alt=""/></button>
    {THUMBS.map((n,i)=><button className={scene===i+1?'tr-selected':''} key={n} onClick={()=>changeScene(i+1)} aria-label={c.category[n]}><span className="tr-sprite" style={sprite(n)}/></button>)}
    <button onClick={()=>nextScene(1)} aria-label="Next image"><ChevronDownIcon/></button>
   </div>
  </section>
  <section className="tr-types">
   <div className="tr-section-title"><h2>{c.types}</h2><Link to="/packages">{c.all}<ArrowRightIcon/></Link></div>
   <div className="tr-type-grid">{TYPES.map((type,i)=>{const Icon=TYPE_ICONS[i];return <Link key={type} to={type==='custom'?'/enquiry':'/packages?theme='+type} className="tr-type-card"><span className="tr-sprite" style={sprite(i)}/><span className="tr-type-overlay"/><span className="tr-type-label"><Icon/>{c.category[i]}</span></Link>})}</div>
  </section>
  <section className="tr-metrics" aria-label="Live catalog statistics">{metrics.slice(1).map(([Icon,label,value])=><div key={label}><Icon/><span><b>{status==='ready'?value:'—'}</b><small>{label}</small></span></div>)}<Link to="/enquiry"><ChatBubbleLeftRightIcon/><span><b>{c.help}</b><small>{c.support}</small></span></Link></section>
 </main>
 <footer className="tr-footer"><div className="tr-footer-grid"><div><Brand/><p>{c.subtitle}</p><small className="tr-credit">{c.illustration}</small></div><div><h3>{c.quick}</h3><Link to="/">{t.home}</Link><Link to="/packages">{t.tours}</Link><Link to="/about">{t.about}</Link><Link to="/contact">{c.contact}</Link></div><div><h3>{c.support}</h3><Link to="/faq">{t.faq}</Link><Link to="/enquiry">{t.enquiry}</Link><Link to="/issue-tickets">{c.help}</Link></div><div><h3>{c.plan}</h3><p>{c.description}</p><Link className="tr-button tr-footer-cta" to="/enquiry">{c.help}<ArrowRightIcon/></Link></div></div><div className="tr-footer-bottom"><span>© {new Date().getFullYear()} TMS — Tourism Management System</span><div><Link to="/privacy">{t.privacy}</Link><Link to="/terms">{t.terms}</Link></div></div></footer>
 </div>;
}
