import {useState} from 'react';
import {Link} from 'react-router-dom';
import {EnvelopeIcon,CheckCircleIcon,ArrowLeftIcon} from '@heroicons/react/24/outline';
import {requestPasswordReset} from '../services/api';
import {TravelAuth,AuthField,AuthSubmit,AuthAlert} from '../components/TravelAuth';
export default function ForgotPassword(){
 const [email,setEmail]=useState('');const [sent,setSent]=useState(false);const [loading,setLoading]=useState(false);const [error,setError]=useState('');
 async function handleSubmit(e){e.preventDefault();if(loading)return;setLoading(true);setError('');try{await requestPasswordReset(email);setSent(true);}catch{setError('Unable to request a reset. Please try again later.');}finally{setLoading(false);}}
 return <TravelAuth kind="reset">{sent?<><div className="ta-reset-icon"><CheckCircleIcon/></div><div className="ta-heading"><h1>Check your inbox</h1><p>If an account exists, a reset link has been requested for <strong>{email}</strong>.</p><p>Check your spam folder if you don't receive it.</p></div><button className="ta-secondary" onClick={()=>setSent(false)}>Try a different email</button></>:<><div className="ta-heading"><h1>Forgot password?</h1><p>Enter your email to request a password reset link.</p></div><AuthAlert>{error}</AuthAlert><form onSubmit={handleSubmit} className="ta-form"><AuthField id="reset-email" label="Email address" icon={EnvelopeIcon} type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/><AuthSubmit loading={loading} busy="Sending…">Send Reset Link</AuthSubmit></form></>}<p className="ta-switch"><Link to="/login"><ArrowLeftIcon/> Back to Sign In</Link></p></TravelAuth>
}
