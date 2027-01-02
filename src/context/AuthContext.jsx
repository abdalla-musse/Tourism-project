import { createContext, useContext, useState, useEffect } from 'react';
import api, { getSession } from '../services/api';
const AuthContext = createContext(null);
const KEY = 'tms-session-token';
export function AuthProvider({ children }) {
  const [user,setUser] = useState(null);
  const [admin,setAdmin] = useState(null);
  const [token,setToken] = useState('');
  const [checking,setChecking] = useState(true);
  const clear = () => { sessionStorage.removeItem(KEY); setUser(null); setAdmin(null); setToken(''); };
  useEffect(() => {
    let active = true;
    for (const key of ['user','admin','token']) localStorage.removeItem(key);
    const saved = sessionStorage.getItem(KEY);
    if (saved) getSession().then(({data}) => {
      if (!active) return;
      setUser(data.user || null); setAdmin(data.admin || null); setToken(saved);
    }).catch(()=>{if(active)clear();}).finally(()=>{if(active)setChecking(false);});
    else setChecking(false);
    const interceptor = api.interceptors.response.use(r=>r, error=>{
      if (error.response?.status === 401 && !['/login','/admin/login'].includes(error.config?.url)) clear();
      return Promise.reject(error);
    });
    return ()=>{active=false;api.interceptors.response.eject(interceptor);};
  },[]);
  const loginUser = (data,tok)=>{ sessionStorage.setItem(KEY,tok); setUser(data);setAdmin(null);setToken(tok); };
  const loginAdmin = (data,tok)=>{ sessionStorage.setItem(KEY,tok); setAdmin(data);setUser(null);setToken(tok); };
  return <AuthContext.Provider value={{user,admin,token,checking,loginUser,loginAdmin,logoutUser:clear,logoutAdmin:clear}}>{children}</AuthContext.Provider>;
}
export const useAuth = ()=>useContext(AuthContext);
