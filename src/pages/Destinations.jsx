import {useState} from 'react';
import {Link} from 'react-router-dom';
import {MapPinIcon,ArrowRightIcon,MagnifyingGlassIcon} from '@heroicons/react/24/outline';
import {TravelPage,PageHero} from '../components/TravelShell';
const GUIDE=[
 ['Mogadishu','Banadir','City & coast',4],['Berbera','Saaxil','Coast & heritage',1],['Hargeisa','Woqooyi Galbeed','Heritage & culture',2],['Kismayo','Lower Juba','Coast & nature',1],['Bosaso','Bari','Coast & city',4],['Borama','Awdal','Nature & landscapes',0],['Garowe','Nugal','Culture & city',5],['Beledweyne','Hiran','River & nature',3],['Baidoa','Bay','Culture & agriculture',0]
];
const POS=['0% 0%','50% 0%','100% 0%','0% 100%','50% 100%','100% 100%'];
export default function Destinations(){
 const [q,setQ]=useState('');const shown=GUIDE.filter(d=>d.slice(0,3).join(' ').toLowerCase().includes(q.trim().toLowerCase()));
 return <TravelPage><PageHero title="Discover" accent="Somalia." description="From ocean coastlines to historic cities and inland landscapes, find inspiration for your next journey." image="destinations" breadcrumb="Destinations"><Link className="tr-button" to="/packages">Browse tours <ArrowRightIcon/></Link></PageHero>
 <section className="tp-wrap tp-section"><div className="tp-heading-row"><div><h2>Destination guide</h2><p className="tp-muted">Explore a curated reference guide to Somali destinations. Images are thematic illustrations; available tours are checked separately.</p></div><label className="tp-inline-search"><MagnifyingGlassIcon/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Find a destination" aria-label="Find a destination"/></label></div>
 <div className="tp-card-grid">{shown.map(([name,region,style,n])=><article className="tp-card tp-destination-card" key={name}><div className="tp-card-media"><span className="tr-sprite" style={{backgroundPosition:POS[n]}}/><div className="tp-destination-gradient"/><div className="tp-destination-title"><span><MapPinIcon/>{region}</span><h3>{name}</h3></div></div><div className="tp-card-body"><p className="tp-muted">{style}</p><Link className="tp-text-link" to={'/packages?q='+encodeURIComponent(name)}>Find tours <ArrowRightIcon/></Link></div></article>)}</div>
 {!shown.length&&<div className="tp-empty"><h3>No destinations found</h3><p>Try another destination name or region.</p><button className="tr-button" onClick={()=>setQ('')}>Clear search</button></div>}
 </section><section className="tp-wrap tp-bottom-cta"><div><h2>Not sure where to start?</h2><p>Tell us your preferred destination or travel style.</p></div><Link className="tr-button" to="/contact">Plan your journey <ArrowRightIcon/></Link></section></TravelPage>;
}
