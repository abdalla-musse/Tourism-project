import {useState} from 'react';
import {Link} from 'react-router-dom';
import {MapPinIcon,ArrowRightIcon,MagnifyingGlassIcon,GlobeAltIcon} from '@heroicons/react/24/outline';
import {TravelPage,PageHero} from '../components/TravelShell';
import {GUIDE,REGIONS,WORLD_POS,countryList,filterDestinations} from '../lib/world-guide';
import './world-guide.css';
export default function Destinations(){
 const [q,setQ]=useState('');const [region,setRegion]=useState('');const [country,setCountry]=useState('');
 const shown=filterDestinations({q,region,country});
 const chooseRegion=value=>{setRegion(value);setCountry('');setQ('');};
 return <TravelPage><PageHero title="Discover" accent="the world." description="Explore iconic cities, beautiful coasts, ancient heritage and natural wonders across six continents." image="destinations" breadcrumb="Destinations"><Link className="tr-button" to="/packages">Browse tours <ArrowRightIcon/></Link></PageHero>
 <section className="tp-wrap tp-section"><div className="tp-heading-row"><div><h2>Explore by region</h2><p className="tp-muted">Choose a region to discover destinations. Images are editorial travel illustrations.</p></div></div>
 <div className="world-region-grid">{REGIONS.map(r=><button type="button" className={'tr-type-card world-region '+(region===r.name?'world-selected':'')} aria-pressed={region===r.name} key={r.name} onClick={()=>chooseRegion(region===r.name?'':r.name)}><span className="world-sprite" style={{backgroundPosition:WORLD_POS[r.image]}}/><span className="tr-type-overlay"/><span className="tr-type-label"><GlobeAltIcon/>{r.name}<ArrowRightIcon/></span></button>)}</div>
 </section>
 <section className="tp-wrap tp-section world-guide-list"><div className="tp-heading-row"><div><h2>{region||'All destinations'}</h2><p className="tp-muted">{shown.length} {shown.length===1?'destination':'destinations'} in this reference guide · live tour availability checked separately.</p></div></div>
 <div className="tp-filterbar world-filters"><label className="tp-inline-search"><MagnifyingGlassIcon/><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search city or country" aria-label="Find a destination"/></label><label>Region<select aria-label="Region" value={region} onChange={e=>chooseRegion(e.target.value)}><option value="">All regions</option>{REGIONS.map(r=><option key={r.name}>{r.name}</option>)}</select></label><label>Country<select aria-label="Country" value={country} onChange={e=>setCountry(e.target.value)}><option value="">All countries</option>{countryList(region).map(c=><option key={c}>{c}</option>)}</select></label><button className="tp-reset" onClick={()=>chooseRegion('')}>Clear filters</button></div>
 <div className="world-place-grid">{shown.map(([name,country,region,style])=><article className="tp-card world-place" key={name+country}><span className="tp-feature-icon"><MapPinIcon/></span><div><h3>{name}</h3><p>{country} · {region}</p><small>{style}</small></div><Link aria-label={'Find tours in '+name} className="tp-text-link" to={'/packages?q='+encodeURIComponent(name)}>Tours <ArrowRightIcon/></Link></article>)}</div>
 {!shown.length&&<div className="tp-empty"><h3>No destinations found</h3><p>Try another destination name, country or region.</p><button className="tr-button" onClick={()=>chooseRegion('')}>Clear search</button></div>}
 </section><section className="tp-wrap tp-bottom-cta"><div><h2>Not sure where to start?</h2><p>Tell us your preferred destination anywhere in the world.</p></div><Link className="tr-button" to="/contact">Plan your journey <ArrowRightIcon/></Link></section></TravelPage>;
}
