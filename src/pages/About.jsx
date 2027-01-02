import {Link} from 'react-router-dom';
import {ArrowRightIcon,MapPinIcon,TicketIcon,CalendarDaysIcon,ChatBubbleLeftRightIcon} from '@heroicons/react/24/outline';
import {TravelPage,PageHero} from '../components/TravelShell';
const FEATURES=[
 [MapPinIcon,'Discover destinations','Browse places and experiences across the global destination guide.'],
 [TicketIcon,'Compare tours','See the package details, prices and categories when the live catalog is available.'],
 [CalendarDaysIcon,'Plan your journey','Choose travel preferences and submit a booking request for confirmation.'],
 [ChatBubbleLeftRightIcon,'Ask for help','Send travel questions and use your account to follow your bookings.']
];
export default function About(){return <TravelPage><PageHero title="Journeys made" accent="meaningful." description="TMS brings travel discovery, planning and booking management together in one place." image="about" breadcrumb="About"><Link className="tr-button" to="/destinations">Discover the world <ArrowRightIcon/></Link></PageHero>
 <section className="tp-wrap tp-section tp-about-grid"><div className="tp-about-image"><img src="/home-media/feature.webp" alt="Illustrative camel caravan on a coast"/></div><div><p className="tp-kicker">Our purpose</p><h2>Discover more. Plan with confidence.</h2><p className="tp-copy">Tourism Management System (TMS) is built to make exploring destinations and organizing travel easier. Our focus is to bring together international tour information, travel requests, and account-based booking management.</p><p className="tp-copy">From coastal escapes to cultural experiences, we help you compare options and plan the journey that suits you.</p><Link className="tr-navy-button" to="/packages">Explore tours <ArrowRightIcon/></Link></div></section>
 <section className="tp-band"><div className="tp-wrap tp-section"><div className="tp-heading-row"><div><h2>One platform for your journey</h2><p className="tp-muted">Explore, plan and manage travel in a simple way.</p></div></div><div className="tp-feature-grid">{FEATURES.map(([Icon,title,desc])=><div className="tp-mini-card" key={title}><span className="tp-feature-icon"><Icon/></span><h3>{title}</h3><p>{desc}</p></div>)}</div></div></section>
 <section className="tp-wrap tp-bottom-cta"><div><h2>Ready to explore?</h2><p>See destinations or get in touch with the travel team.</p></div><Link className="tr-button" to="/contact">Contact us <ArrowRightIcon/></Link></section></TravelPage>}
