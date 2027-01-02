import {Link} from 'react-router-dom';
import {ArrowRightIcon, MapPinIcon, MapIcon, ChatBubbleLeftRightIcon, TicketIcon, BriefcaseIcon, SunIcon, BuildingOffice2Icon, CameraIcon, ArrowTrendingUpIcon} from '@heroicons/react/24/outline';
import {useLanguage} from '../context/LanguageContext';
import useCatalog from '../hooks/useCatalog';
import {catalogStats,priceLabel} from '../lib/catalog';
import './home-redesign.css';
import './home-tour-only.css';
import {COPY} from '../components/travel-copy';
import {TravelHeader,TravelFooter} from '../components/TravelShell';
import HomeContent from '../components/HomeContent';
import {ResourceCards} from './TravelTools';

const TYPES=['adventure','beach','heritage','wildlife','city','custom'];
const TYPE_ICONS=[ArrowTrendingUpIcon,SunIcon,BuildingOffice2Icon,CameraIcon,MapPinIcon,MapIcon];
const STYLE_POS=['0% 0%','50% 0%','100% 0%','0% 100%','50% 100%','100% 100%'];
const sprite=(n)=>({backgroundPosition:STYLE_POS[n]});

export default function Home(){
 const {t,lang}=useLanguage();
 const c=COPY[lang]||COPY.en;
 const {status,data}=useCatalog();
 const stats=catalogStats(data||[]);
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
   </div>
  </div>
 </section>
 <main>
  <section className="tr-types">
   <div className="tr-section-title"><h2>{c.types}</h2><Link to="/packages">{c.all}<ArrowRightIcon/></Link></div>
   <div className="tr-type-grid">{TYPES.map((type,i)=>{const Icon=TYPE_ICONS[i];return <Link key={type} to={type==='custom'?'/enquiry':'/packages?theme='+type} className="tr-type-card"><span className="tr-sprite" style={sprite(i)}/><span className="tr-type-overlay"/><span className="tr-type-label"><Icon/>{c.category[i]}</span></Link>})}</div>
  </section>
  <section className="tr-metrics tr-metrics-three" aria-label="Live catalog statistics">{metrics.map(([Icon,label,value])=><div key={label}><Icon/><span><b>{status==='ready'?value:'—'}</b><small>{label}</small></span></div>)}<Link to="/enquiry"><ChatBubbleLeftRightIcon/><span><b>{c.help}</b><small>{c.support}</small></span></Link></section>
  <HomeContent lang={lang}/>
  <ResourceCards lang={lang}/>
 </main>
 <TravelFooter />
 </div>;
}
