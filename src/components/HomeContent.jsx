import {Link} from 'react-router-dom';
import {ArrowRightIcon, MagnifyingGlassIcon, CalendarDaysIcon, TicketIcon, CheckCircleIcon, ClipboardDocumentListIcon, UserCircleIcon, ChatBubbleLeftRightIcon, MapIcon, PlusIcon, ShieldCheckIcon} from '@heroicons/react/24/outline';
import './home-content.css';

const content={
 en:{
 how:'How it works',howDesc:'From finding a tour to managing your booking, TMS keeps the process straightforward.',
 steps:[['Choose a tour','Browse the travel catalog and compare available packages, itineraries and prices.'],['Plan your dates','Select a package, sign in and choose your preferred dates before submitting a request.'],['Manage your booking','Follow the status of your booking in your account. Confirmation depends on availability.']],
 plan:'Plan with confidence',planDesc:'A great trip starts with a clear plan. Take a moment to review what is included and what you need before you travel.',
 check:[['Review the itinerary','Check accommodation, transport, activities and any exclusions listed in the package.'],['Choose the right dates','Consider your group size, travel preferences and budget.'],['Confirm the details','Ask about availability, payment arrangements and cancellation terms before committing.']],
 services:'Everything in one place',servicesDesc:'Your account helps you organize the details that matter throughout your journey.',
 features:[['Booking history','Review your requested and confirmed trips in your account.'],['Personal profile','Keep your contact details and account information up to date.'],['Travel enquiries','Ask about a tour, a specific requirement or a custom itinerary.'],['Support tickets','Create and follow support requests through your account.']],
 faq:'Frequently asked questions',faqDesc:'A few important things to know before planning your trip.',
 questions:[['How do I request a booking?','Choose an available package, sign in, select your travel dates and submit a booking request. It is subject to confirmation.'],['Can I request a custom trip?','Yes. Use the contact form to tell us your preferences, group size and dates. Availability and pricing must be confirmed.'],['Are international tours available?','TMS is designed for international travel. Check the live Tours catalog for the packages that are currently listed.'],['How can I get help with my booking?','Sign in to view your booking history and submit a support ticket, or use the contact form for general questions.']],
 cta:'Your next adventure awaits.',ctaDesc:'Explore available tours, or tell us what you have in mind.',browse:'Explore tours',contact:'Contact us',more:'View all FAQs',editorial:'Illustrative travel photography'
 },
 so:{
 how:'Sida ay u shaqeyso',howDesc:'TMS wuxuu fududeeyaa helidda safar iyo la socodka dalabkaaga.',
 steps:[['Dooro safar','Sahami safarrada la heli karo, qorshayaashooda iyo qiimahooda.'],['Qorshee taariikhaha','Dooro safarka, gal akoonkaaga, kadibna dooro taariikhaha aad rabto.'],['Maamul dalabkaaga','La soco xaaladda dalabkaaga. Xaqiijintu waxay ku xiran tahay helitaanka safarka.']],
 plan:'Si kalsooni leh u qorshee',planDesc:'Safar wanaagsan wuxuu ka bilowdaa qorshe cad. Hubi adeegyada ku jira iyo waxa aad u baahan tahay.',
 check:[['Hubi qorshaha safarka','Akhri hoyga, gaadiidka, waxqabadyada iyo adeegyada aan ku jirin.'],['Dooro taariikho ku habboon','Tixgeli tirada safarayaasha, doorbidkaaga iyo miisaaniyaddaada.'],['Xaqiiji faahfaahinta','Weydii helitaanka, qaabka lacag-bixinta iyo shuruudaha baajinta.']],
 services:'Wax walba hal meel',servicesDesc:'Akoonkaagu wuxuu kaa caawinayaa maareynta xogta safarkaaga.',
 features:[['Taariikhda dalabyada','Ka eeg safarradii aad dalbatay iyo kuwa la xaqiijiyey.'],['Akoonkaaga','Cusboonaysii xogtaada iyo macluumaadka xiriirka.'],['Weydiimaha safarka','Nala soo xiriir wixii ku saabsan safar ama qorshe gaar ah.'],['Taageerada','Abuur codsi taageero oo la soco xaaladdiisa.']],
 faq:'Su’aalaha inta badan la isweydiiyo',faqDesc:'Waxyaabaha muhiimka ah ee aad ogaan karto ka hor safarka.',
 questions:[['Sideen u dalban karaa safar?','Dooro safar la heli karo, gal akoonkaaga, dooro taariikhaha kadibna gudbi dalabkaaga. Xaqiijin ayaa loo baahan yahay.'],['Ma codsan karaa safar gaar ah?','Haa, noo soo dir doorbidkaaga, tirada safarayaasha iyo taariikhaha. Qiimaha iyo helitaanka waa in la xaqiijiyaa.'],['Safarro caalami ah ma jiraan?','TMS wuxuu taageeraa qorsheynta safarrada caalamiga ah. Ka eeg Tours safarrada hadda ku qoran.'],['Sideen ku heli karaa taageero?','Gal akoonkaaga oo la soco dalabkaaga ama gudbi codsi taageero. Sidoo kale nala soo xiriir.']],
 cta:'Safarkaaga xiga ayaa ku sugaya.',ctaDesc:'Sahami safarrada la heli karo ama noo sheeg qorshahaaga.',browse:'Sahami safarrada',contact:'Nala soo xiriir',more:'Dhammaan su’aalaha',editorial:'Sawir dalxiis oo tusaale ah'
 },
 ar:{
 how:'كيف تعمل المنصة',howDesc:'تساعدك TMS في العثور على الرحلات وإدارة طلبات الحجز.',
 steps:[['اختر رحلتك','استعرض الباقات المتاحة وقارن برامجها وأسعارها.'],['حدد التواريخ','اختر الباقة وسجّل الدخول وحدد تواريخ السفر قبل تقديم الطلب.'],['تابع حجزك','تابع حالة الحجز في حسابك. يعتمد التأكيد على التوافر.']],
 plan:'خطط بثقة',planDesc:'تبدأ الرحلة المميزة بخطة واضحة. راجع التفاصيل قبل السفر.',
 check:[['راجع برنامج الرحلة','تحقق من الإقامة والنقل والأنشطة والخدمات غير المشمولة.'],['اختر التواريخ المناسبة','ضع في اعتبارك عدد المسافرين والميزانية وتفضيلات السفر.'],['أكد التفاصيل','استفسر عن التوافر والدفع وشروط الإلغاء قبل الالتزام.']],
 services:'كل شيء في مكان واحد',servicesDesc:'يساعدك حسابك على تنظيم تفاصيل رحلتك.',
 features:[['سجل الحجوزات','راجع طلبات الحجز والرحلات المؤكدة في حسابك.'],['الملف الشخصي','حدّث بيانات الاتصال ومعلومات حسابك.'],['استفسارات السفر','اطرح أسئلتك حول الباقات أو الرحلات المخصصة.'],['طلبات الدعم','أنشئ طلبات الدعم وتابعها عبر حسابك.']],
 faq:'الأسئلة الشائعة',faqDesc:'معلومات مهمة قبل التخطيط لرحلتك.',
 questions:[['كيف أطلب حجز رحلة؟','اختر باقة متاحة وسجل الدخول وحدد التواريخ ثم أرسل الطلب. الحجز يحتاج إلى تأكيد.'],['هل يمكن طلب رحلة مخصصة؟','نعم، أخبرنا بتفضيلاتك وعدد المسافرين والتواريخ. يجب تأكيد التوافر والأسعار.'],['هل تتوفر رحلات دولية؟','صُممت TMS للسفر الدولي. تحقق من قائمة الرحلات الحالية لمعرفة الباقات المتاحة.'],['كيف أحصل على مساعدة؟','سجل الدخول لمتابعة حجوزاتك وتقديم طلب دعم أو استخدم نموذج التواصل.']],
 cta:'مغامرتك القادمة بانتظارك.',ctaDesc:'استكشف الرحلات المتاحة أو أخبرنا بخطتك.',browse:'استكشف الرحلات',contact:'تواصل معنا',more:'عرض كل الأسئلة',editorial:'صورة سفر توضيحية'
 }
};
const stepIcons=[MagnifyingGlassIcon,CalendarDaysIcon,TicketIcon];
const serviceIcons=[ClipboardDocumentListIcon,UserCircleIcon,MapIcon,ChatBubbleLeftRightIcon];
function Heading({title,desc}){return <div className="hm-heading hm-reveal"><h2>{title}</h2><p>{desc}</p></div>}
export default function HomeContent({lang}){
 const c=content[lang]||content.en;
 return <>
 <section className="hm-section hm-how"><div className="hm-wrap"><Heading title={c.how} desc={c.howDesc}/><div className="hm-step-grid">
 {c.steps.map(([title,desc],i)=>{const Icon=stepIcons[i];return <article className="hm-step hm-reveal" key={i}><span className="hm-step-icon"><Icon/></span><div><h3>{title}</h3><p>{desc}</p></div>{i<2&&<ArrowRightIcon className="hm-step-arrow"/>}</article>})}
 </div></div></section>
 <section className="hm-section hm-plan"><div className="hm-wrap hm-plan-grid"><div className="hm-plan-image hm-reveal"><img src="/home-media/travel-planning.webp" loading="lazy" alt={c.editorial}/><span>{c.editorial}</span></div><div className="hm-plan-copy hm-reveal"><h2>{c.plan}</h2><p className="hm-lead">{c.planDesc}</p><div className="hm-checks">{c.check.map(([title,desc],i)=><div key={i}><CheckCircleIcon/><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div><Link className="tr-navy-button" to="/packages">{c.browse}<ArrowRightIcon/></Link></div></div></section>
 <section className="hm-section hm-services"><div className="hm-wrap"><Heading title={c.services} desc={c.servicesDesc}/><div className="hm-service-grid">{c.features.map(([title,desc],i)=>{const Icon=serviceIcons[i];return <article className="hm-service hm-reveal" key={i}><span className="hm-service-icon"><Icon/></span><h3>{title}</h3><p>{desc}</p></article>})}</div></div></section>
 <section className="hm-section hm-faq"><div className="hm-wrap hm-faq-grid"><div className="hm-faq-intro hm-reveal"><h2>{c.faq}</h2><p>{c.faqDesc}</p><Link to="/faq" className="hm-link">{c.more}<ArrowRightIcon/></Link></div><div className="hm-questions">{c.questions.map(([q,a],i)=><details className="hm-question hm-reveal" key={i}><summary>{q}<PlusIcon/></summary><p>{a}</p></details>)}</div></div></section>
 <section className="hm-cta-section"><div className="hm-wrap"><div className="hm-cta hm-reveal"><div><h2>{c.cta}</h2><p>{c.ctaDesc}</p></div><div className="hm-cta-actions"><Link className="tr-button" to="/packages">{c.browse}<ArrowRightIcon/></Link><Link className="tr-outline" to="/contact">{c.contact}</Link></div></div></div></section>
 </>
}
