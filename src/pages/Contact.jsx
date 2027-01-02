import {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRightIcon,ChatBubbleLeftRightIcon,CalendarDaysIcon,QuestionMarkCircleIcon,PaperAirplaneIcon} from '@heroicons/react/24/outline';
import {sendEnquiry} from '../services/api';
import {TravelPage,PageHero} from '../components/TravelShell';
const EMPTY={name:'',email:'',mobile:'',subject:'',message:''};
export default function Contact(){
 const [form,setForm]=useState(EMPTY);const [status,setStatus]=useState('idle');
 const change=e=>{setForm(f=>({...f,[e.target.name]:e.target.value}));if(status==='success'||status==='error')setStatus('idle')};
 async function submit(e){e.preventDefault();if(status==='sending')return;setStatus('sending');try{await sendEnquiry(form);setStatus('success');setForm({...EMPTY});}catch{setStatus('error');}}
 const field=(name,label,type='text',required=true,maxLength=300)=><label>{label}<input name={name} type={type} required={required} maxLength={maxLength} value={form[name]} onChange={change}/></label>;
 return <TravelPage><PageHero title="Let’s plan your" accent="next journey." description="Ask about destinations, tour packages, your booking, or a custom travel request." image="contact" breadcrumb="Contact"/>
 <section className="tp-wrap tp-section tp-contact-grid"><div className="tp-contact-intro"><p className="tp-kicker">Get in touch</p><h2>How can we help?</h2><p className="tp-copy">Use the enquiry form to contact TMS. For an existing booking or account issue, sign in to access your booking history and support tickets.</p>
 <div className="tp-contact-options"><Link to="/packages"><span className="tp-feature-icon"><CalendarDaysIcon/></span><span><strong>Tour & booking questions</strong><small>Browse the available packages</small></span><ArrowRightIcon/></Link><Link to="/issue-tickets"><span className="tp-feature-icon"><ChatBubbleLeftRightIcon/></span><span><strong>Account support</strong><small>Open your support tickets</small></span><ArrowRightIcon/></Link><Link to="/faq"><span className="tp-feature-icon"><QuestionMarkCircleIcon/></span><span><strong>Frequently asked questions</strong><small>Find travel information</small></span><ArrowRightIcon/></Link></div></div>
 <form className="tp-contact-form" onSubmit={submit}><h2>Send an enquiry</h2><p className="tp-muted">Tell us about your travel plans or question.</p><div className="tp-contact-fields">{field('name','Full name')}{field('email','Email address','email',true,254)}{field('mobile','Phone (optional)','tel',false,40)}{field('subject','Subject')}</div><label>Message<textarea name="message" rows={6} required maxLength={3000} value={form.message} onChange={change} placeholder="How can we help?"/></label>
 {status==='success'&&<p className="tp-form-success" role="status">Your enquiry was submitted successfully.</p>}{status==='error'&&<p className="tp-form-error" role="alert">Your message was not sent. The service may be temporarily unavailable. Please try again later.</p>}
 <button className="tr-button" disabled={status==='sending'} type="submit"><PaperAirplaneIcon/>{status==='sending'?'Sending…':'Send message'}</button></form></section>
 </TravelPage>;
}
