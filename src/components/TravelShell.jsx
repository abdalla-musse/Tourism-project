import {useState} from 'react';
import {Link,NavLink,useLocation,useNavigate} from 'react-router-dom';
import {ArrowRightIcon,Bars3Icon,XMarkIcon,GlobeAltIcon,MagnifyingGlassIcon,SunIcon,MoonIcon,PhotoIcon} from '@heroicons/react/24/outline';
import {useAuth} from '../context/AuthContext';
import {useLanguage} from '../context/LanguageContext';
import {useDarkMode} from '../context/DarkModeContext';
import {COPY} from './travel-copy';
import {copy as resourceCopy,routes as resourceRoutes} from '../pages/travel-tools-copy';
import '../pages/home-redesign.css';
import '../pages/travel-pages.css';

export function Brand(){return <Link to="/" className="tr-brand" aria-label="TMS Home"><span className="tr-brand-mark"><PhotoIcon/></span><strong>TMS</strong><small>Tourism Management System</small></Link>}

export function TravelHeader({hero=false}){
 const {user,admin,logoutUser,logoutAdmin}=useAuth();
 const {t,lang,setLang}=useLanguage();
 const {dark,toggle}=useDarkMode();
 const c=COPY[lang]||COPY.en;
 const {pathname}=useLocation();
 const navigate=useNavigate();
 const [menu,setMenu]=useState(false);
 const [profile,setProfile]=useState(false);
 const links=[['/',t.home],['/packages',t.tours],['/about',t.about],['/contact',c.contact]];
 const navigation=([to,label])=><NavLink key={to} end={to==='/'} to={to} className={({isActive})=>isActive?'tr-active':''} onClick={()=>{setMenu(false);setProfile(false);}}>{label}</NavLink>;
 function search(){const node=document.getElementById(pathname==='/'?'home-destination':'tour-search');if(node)node.focus();else navigate('/packages');}
 return <header className={'tr-header '+(hero?'':'tr-inner-header')}>
 <div className="tr-nav"><Brand/><nav className="tr-links" aria-label="Main navigation">{links.map(navigation)}</nav>
 <div className="tr-actions">
 <button className="tr-icon-button" aria-label={c.search} onClick={search}><MagnifyingGlassIcon/></button>
 <label className="tr-lang"><GlobeAltIcon/><select value={lang} onChange={e=>setLang(e.target.value)} aria-label="Language"><option value="en">EN</option><option value="so">SO</option><option value="ar">AR</option></select></label>
 <button className="tr-icon-button tr-theme" onClick={toggle} aria-label={dark?'Light mode':'Dark mode'}>{dark?<SunIcon/>:<MoonIcon/>}</button>
 {user||admin?<div className="tr-account"><button className="tr-outline" onClick={()=>setProfile(p=>!p)} aria-expanded={profile}>{c.account}</button>{profile&&<div className="tr-account-menu">{admin?<Link to="/admin/dashboard">Admin dashboard</Link>:<><Link to="/profile">{t.profile}</Link><Link to="/tour-history">{t.myBookings}</Link><Link to="/issue-tickets">{c.support}</Link></>}<button onClick={()=>{admin?logoutAdmin():logoutUser();setProfile(false);}}>{t.logout}</button></div>}</div>:<><Link className="tr-outline" to="/login">{t.signIn}</Link><Link className="tr-button tr-create" to="/register">{t.createAccount}</Link></>}
 <button className="tr-menu-toggle tr-icon-button" aria-label="Toggle menu" aria-expanded={menu} onClick={()=>setMenu(m=>!m)}>{menu?<XMarkIcon/>:<Bars3Icon/>}</button>
 </div></div>
 {menu&&<nav className="tr-mobile-links" aria-label="Mobile navigation">{links.map(navigation)}{!user&&!admin&&<Link to="/register">{t.createAccount}</Link>}<Link to="/faq">{t.faq}</Link></nav>}
 </header>;
}

export function TravelFooter(){
 const {t,lang}=useLanguage();const c=COPY[lang]||COPY.en;
 return <footer className="tr-footer"><div className="tr-footer-grid"><div><Brand/><p>{c.subtitle}</p><small className="tr-credit">{c.illustration}</small></div><div><h3>{c.quick}</h3><Link to="/">{t.home}</Link><Link to="/packages">{t.tours}</Link><Link to="/about">{t.about}</Link><Link to="/contact">{c.contact}</Link></div><div><h3>{c.support}</h3><Link to="/faq">{t.faq}</Link><Link to="/contact">{t.enquiry}</Link><Link to="/issue-tickets">{c.help}</Link></div><div><h3>{(resourceCopy[lang]||resourceCopy.en).title}</h3>{resourceRoutes.map((path,i)=><Link key={path} to={path}>{(resourceCopy[lang]||resourceCopy.en).pages[i][0]}</Link>)}</div></div><div className="tr-footer-bottom"><span>© {new Date().getFullYear()} TMS — Tourism Management System</span><div><Link to="/privacy">{t.privacy}</Link><Link to="/terms">{t.terms}</Link></div></div></footer>;
}

export function TravelPage({children}){return <div className="tr-home tr-page"><TravelHeader/><main>{children}</main><TravelFooter/></div>}

export function PageHero({title,accent,description,image='hero',children,breadcrumb}){
 return <section className={'tp-hero tp-hero-'+image}><div className="tm-backdrop" aria-hidden="true"/><div className="tp-wrap">
 <div className="tp-breadcrumb"><Link to="/">Home</Link><span>/</span><span>{breadcrumb}</span></div>
 <h1>{title} {accent&&<span>{accent}</span>}</h1><p className="tp-hero-desc">{description}</p>{children}</div></section>;
}
