import {useMemo,useState,useEffect} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {ArrowRightIcon,MagnifyingGlassIcon,MapPinIcon,AdjustmentsHorizontalIcon,TicketIcon,ArrowPathIcon} from '@heroicons/react/24/outline';
import useCatalog from '../hooks/useCatalog';
import {filterCatalog,priceLabel} from '../lib/catalog';
import {parseHomeSearch,matchHomeTheme} from '../lib/home-search';
import PackagePhoto from '../components/PackagePhoto';
import {TravelPage,PageHero} from '../components/TravelShell';

const THEMES=[['','All tours'],['adventure','Adventure'],['beach','Beaches'],['heritage','Culture & heritage'],['wildlife','Wildlife & nature'],['city','City tours']];
export default function PackageList(){
 const {status,data,retry}=useCatalog();const packages=useMemo(()=>data||[],[data]);
 const [params,setParams]=useSearchParams();const trip=parseHomeSearch(params);
 const [search,setSearch]=useState(trip.q);const [sortBy,setSortBy]=useState('default');const [minPrice,setMinPrice]=useState('');const [maxPrice,setMaxPrice]=useState('');const [typeFilter,setTypeFilter]=useState('All');
 useEffect(()=>setSearch(trip.q),[trip.q]);
 const filtered=useMemo(()=>filterCatalog(packages.filter(p=>matchHomeTheme(p,trip.theme)),{search,sortBy,minPrice,maxPrice,typeFilter}),[packages,trip.theme,search,sortBy,minPrice,maxPrice,typeFilter]);
 const types=useMemo(()=>['All',...new Set(packages.map(p=>p.PackageType).filter(Boolean))],[packages]);
 const invalidRange=minPrice!==''&&maxPrice!==''&&Number(minPrice)>Number(maxPrice);
 const clear=()=>{setSearch('');setSortBy('default');setMinPrice('');setMaxPrice('');setTypeFilter('All');setParams({})};
 const themeChange=theme=>{const next=new URLSearchParams(params);if(theme)next.set('theme',theme);else next.delete('theme');setParams(next);};
 return <TravelPage><PageHero title="Find your next" accent="adventure." description="Explore international tour packages by city, country, travel style and budget." image="tours" breadcrumb="Tours">
 <label className="tp-search"><MagnifyingGlassIcon/><input id="tour-search" type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by city, country, name or tour type" aria-label="Search packages"/></label>
 </PageHero>
 <section className="tp-wrap tp-section">
 <div className="tp-heading-row"><div><h2>Explore tour packages</h2><p className="tp-muted">{status==='ready'?`${filtered.length} matching packages`:status==='loading'?'Checking the live catalog…':'Live catalog temporarily unavailable'}</p></div><Link className="tp-text-link" to="/destinations">Destination guide <ArrowRightIcon/></Link></div>
 <div className="tp-chips">{THEMES.map(([key,label])=><button key={key} type="button" aria-pressed={trip.theme===key} className={trip.theme===key?'tp-chip tp-chip-active':'tp-chip'} onClick={()=>themeChange(key)}>{label}</button>)}</div>
 <div className="tp-filterbar">
 <span className="tp-filter-label"><AdjustmentsHorizontalIcon/> Filter & sort</span>
 <label>Sort<select value={sortBy} onChange={e=>setSortBy(e.target.value)}><option value="default">Recommended</option><option value="name">Name A–Z</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option></select></label>
 <label>Min price ($)<input type="number" min="0" value={minPrice} onChange={e=>setMinPrice(e.target.value)} placeholder="Any"/></label>
 <label>Max price ($)<input type="number" min="0" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} placeholder="Any"/></label>
 {types.length>1&&<label>Package type<select value={typeFilter} onChange={e=>setTypeFilter(e.target.value)}>{types.map(type=><option key={type}>{type}</option>)}</select></label>}
 <button type="button" className="tp-reset" onClick={clear}>Clear filters</button>
 </div>
 {(trip.date||trip.travelers>1)&&<div className="tp-plan-note">{trip.date?`Preferred travel date: ${trip.date} · `:''}{trip.travelers} traveler(s). Availability and group price must be confirmed separately. <Link to="/contact">Ask about availability</Link></div>}
 {status==='loading'?<div className="tp-empty" role="status"><ArrowPathIcon className="tp-spin"/><h3>Loading tour packages</h3></div>:status==='error'?<div className="tp-empty" role="status"><TicketIcon/><h3>Packages are temporarily unavailable</h3><p>We could not load the live catalog. You can still explore the destination guide or try again.</p><div className="tp-button-row"><button type="button" className="tr-button" onClick={retry}><ArrowPathIcon/>Try again</button><Link className="tp-secondary" to="/destinations">Explore destinations <ArrowRightIcon/></Link></div></div>:invalidRange?<div className="tp-empty" role="alert"><h3>Check your price range</h3><p>Minimum price must not exceed maximum price.</p></div>:filtered.length===0?<div className="tp-empty"><h3>{packages.length?'No matching tours':'No tours are currently listed'}</h3><p>{packages.length?'Try adjusting your filters.':'Browse the destination guide to plan a future journey.'}</p><button className="tr-button" onClick={clear}>Clear filters</button></div>:<div className="tp-card-grid">{filtered.map(p=><article className="tp-card" key={p.PackageId}><div className="tp-card-media"><PackagePhoto src={p.PackageImage} alt={p.PackageName} className="tp-package-photo"/>{p.PackageType&&<span className="tp-photo-tag">{p.PackageType}</span>}</div><div className="tp-card-body"><h3>{p.PackageName}</h3><p className="tp-location"><MapPinIcon/>{p.PackageLocation||'Location not specified'}</p><p className="tp-card-description">{p.PackageDescription||p.PackageFetures}</p><div className="tp-card-bottom"><strong>{priceLabel(p.PackagePrice)}</strong><Link className="tr-navy-button" to={'/packages/'+encodeURIComponent(p.PackageId)}>View details <ArrowRightIcon/></Link></div></div></article>)}</div>}
 </section><section className="tp-wrap tp-bottom-cta"><div><h2>Need a custom itinerary?</h2><p>Tell us where you want to go and what you have in mind.</p></div><Link className="tr-button" to="/contact">Plan a trip <ArrowRightIcon/></Link></section>
 </TravelPage>;
}
