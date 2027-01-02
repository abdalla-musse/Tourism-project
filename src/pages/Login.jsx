import {useState} from 'react';
import {Link,useNavigate,useLocation} from 'react-router-dom';
import {EnvelopeIcon,LockClosedIcon} from '@heroicons/react/24/outline';
import {loginUser as apiLogin} from '../services/api';
import {useAuth} from '../context/AuthContext';
import {TravelAuth,AuthField,AuthSubmit,AuthAlert} from '../components/TravelAuth';
export default function Login(){
 const {loginUser}=useAuth();const navigate=useNavigate();const location=useLocation();
 const [form,setForm]=useState({email:'',password:''});const [showPwd,setShowPwd]=useState(false);const [error,setError]=useState('');const [loading,setLoading]=useState(false);
 const change=key=>e=>setForm(f=>({...f,[key]:e.target.value}));
 const handleSubmit=async e=>{e.preventDefault();if(loading)return;setError('');setLoading(true);try{const res=await apiLogin(form);loginUser(res.data.user,res.data.token);const returnTo=location.state?.returnTo;navigate(typeof returnTo==='string'&&/^\/packages\/[^/?#]+$/.test(returnTo)?returnTo:'/packages',{replace:true});}catch(err){setError(err.response?.status===503?'Sign-in is temporarily unavailable. Please try again later.':err.response?.data?.error||'Login failed. Please check your credentials and try again.');}finally{setLoading(false);}};
 return <TravelAuth kind="login"><div className="ta-heading"><h1>Welcome back</h1><p>Sign in to your TMS account.</p></div><AuthAlert success>{location.state?.msg}</AuthAlert><AuthAlert>{error}</AuthAlert><form onSubmit={handleSubmit} className="ta-form">
 <AuthField id="login-email" label="Email address" icon={EnvelopeIcon} type="email" required autoComplete="email" value={form.email} onChange={change('email')} placeholder="you@example.com"/>
 <AuthField id="login-password" label="Password" icon={LockClosedIcon} required autoComplete="current-password" show={showPwd} onToggle={()=>setShowPwd(v=>!v)} value={form.password} onChange={change('password')} placeholder="Enter your password"/>
 <div className="ta-form-links"><Link to="/forgot-password">Forgot password?</Link></div><AuthSubmit loading={loading} busy="Signing in…">Sign In</AuthSubmit></form><p className="ta-switch">Don't have an account? <Link to="/register">Create Account</Link></p></TravelAuth>
}
