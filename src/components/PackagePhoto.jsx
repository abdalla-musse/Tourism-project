import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { photoUrl } from '../lib/catalog';
function Photo({src,alt,className,eager}) {
  const {t}=useLanguage();
  const [failed,setFailed] = useState(false);
  if (!src || failed) return <div className={`${className} flex items-center justify-center bg-slate-200 text-slate-600`} role="img" aria-label={t.photoUnavailable}><span className="rounded-lg bg-white/90 px-3 py-2 text-xs font-semibold">{t.photoUnavailable}</span></div>;
  return <img src={src} alt={alt} className={className} loading={eager?'eager':'lazy'} decoding="async" onError={()=>setFailed(true)} />;
}
export default function PackagePhoto({src,...props}) {
  const safe=photoUrl(src);
  return <Photo key={safe||'missing'} src={safe} {...props} />;
}
