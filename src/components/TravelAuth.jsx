import {Link} from 'react-router-dom';
import {ArrowLeftIcon,ArrowRightIcon,CheckCircleIcon,EyeIcon,EyeSlashIcon,MoonIcon,SunIcon} from '@heroicons/react/24/outline';
import {Brand} from './TravelShell';
import {useDarkMode} from '../context/DarkModeContext';
import './travel-auth.css';

const visuals={
 login:{title:'Your next journey',accent:'starts here.',description:'Access your bookings, track your travel history and explore new destinations.',features:['Manage your trips','Explore new experiences','Get account support']},
 register:{title:'Explore more.',accent:'Travel your way.',description:'Create your TMS account to plan and manage journeys in one place.',features:['Discover destinations','Manage booking requests','Keep your travel details together']},
 reset:{title:'Back to your',accent:'next adventure.',description:'Recover access to your travel account and continue planning.',features:[]}
};
export function TravelAuth({kind,children}){
 const v=visuals[kind];const {dark,toggle}=useDarkMode();
 return <div className="tr-home ta-shell"><aside className={'ta-visual ta-'+kind}><div className="tm-backdrop" aria-hidden="true"/><Brand/><div className="ta-visual-copy"><h2>{v.title}<br/><span>{v.accent}</span></h2><p>{v.description}</p>{v.features.length>0&&<ul>{v.features.map(f=><li key={f}><CheckCircleIcon/>{f}</li>)}</ul>}</div><small className="ta-credit">TMS — Editorial travel imagery</small></aside><main className="ta-main"><header className="ta-top"><Link to="/" className="ta-back"><ArrowLeftIcon/>Back to Home</Link><button type="button" className="ta-theme" onClick={toggle} aria-label={dark?'Light mode':'Dark mode'}>{dark?<SunIcon/>:<MoonIcon/>}</button></header><div className="ta-center"><div className="ta-form-card">{children}</div></div><footer className="ta-footer"><span>© {new Date().getFullYear()} TMS</span><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link></footer></main></div>
}
export function AuthField({label,id,type='text',icon:Icon,show,onToggle,...props}){
 return <label className="ta-field" htmlFor={id}><span>{label}</span><div className="ta-input">{Icon&&<Icon/>}<input {...props} id={id} type={onToggle?(show?'text':'password'):type}/>{onToggle&&<button type="button" onClick={onToggle} aria-label={show?'Hide password':'Show password'}>{show?<EyeSlashIcon/>:<EyeIcon/>}</button>}</div></label>
}
export function AuthSubmit({loading,children,busy}){return <button className="tr-button ta-submit" disabled={loading} type="submit">{loading?busy:children}{!loading&&<ArrowRightIcon/>}</button>}
export function AuthAlert({children,success=false}){return children?<p className={success?'ta-alert ta-success':'ta-alert'} role={success?'status':'alert'}>{children}</p>:null}
