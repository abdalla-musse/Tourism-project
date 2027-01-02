import {useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {UserIcon,EnvelopeIcon,PhoneIcon,LockClosedIcon} from '@heroicons/react/24/outline';
import {registerUser} from '../services/api';
import {TravelAuth,AuthField,AuthSubmit,AuthAlert} from '../components/TravelAuth';
export default function Register(){
 const navigate=useNavigate();const [form,setForm]=useState({name:'',email:'',mobile:'',password:''});const [showPwd,setShowPwd]=useState(false);const [error,setError]=useState('');const [loading,setLoading]=useState(false);
 const change=key=>e=>setForm(f=>({...f,[key]:e.target.value}));
 const handleSubmit=async e=>{e.preventDefault();if(loading)return;setError('');setLoading(true);try{await registerUser(form);navigate('/login',{state:{msg:'Account created successfully. Please sign in.'}});}catch(err){setError(err.response?.status===503?'Registration is temporarily unavailable. Please try again later.':err.response?.data?.error||'Registration failed. Please try again.');}finally{setLoading(false);}};
 const score=[form.password.length>=8,/[0-9]/.test(form.password),/[^a-zA-Z0-9]/.test(form.password)].filter(Boolean).length;
 return <TravelAuth kind="register"><div className="ta-heading"><h1>Create account</h1><p>Start planning your next adventure.</p></div><AuthAlert>{error}</AuthAlert><form onSubmit={handleSubmit} className="ta-form">
 <AuthField id="register-name" label="Full name" icon={UserIcon} required autoComplete="name" value={form.name} onChange={change('name')} placeholder="Enter your full name"/>
 <AuthField id="register-email" label="Email address" icon={EnvelopeIcon} type="email" required autoComplete="email" value={form.email} onChange={change('email')} placeholder="you@example.com"/>
 <AuthField id="register-phone" label="Mobile number" icon={PhoneIcon} type="tel" required autoComplete="tel" value={form.mobile} onChange={change('mobile')} placeholder="Include country code"/>
 <AuthField id="register-password" label="Password" icon={LockClosedIcon} required minLength={8} maxLength={128} autoComplete="new-password" show={showPwd} onToggle={()=>setShowPwd(v=>!v)} value={form.password} onChange={change('password')} placeholder="At least 8 characters"/>
 {form.password&&<div className="ta-strength"><div className="ta-strength-track"><span style={{width:Math.max(1,score)*100/3+'%',background:['#b54b42','#b54b42','#b7821a','#237b58'][score]}}/></div><small>{score<2?'Weak — choose a longer password':score===2?'Fair — add numbers and symbols':'Strong — use a unique password'}</small></div>}
 <AuthSubmit loading={loading} busy="Creating account…">Create Account</AuthSubmit></form><p className="ta-switch">Already have an account? <Link to="/login">Sign In</Link></p></TravelAuth>
}
