import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
export default function CatalogNotice({status,retry,detail=false}) {
  const {t}=useLanguage();
  const notFound=status==='not-found';
  return <div role="status" className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 text-center sm:p-12">
    <h2 className="text-xl font-black text-slate-900">{notFound?t.packageNotFound:t.catalogUnavailable}</h2>
    <p className="mt-2 text-sm text-slate-600">{notFound?t.packageMissing:t.catalogRetryMessage}</p>
    <div className="mt-5 flex flex-wrap justify-center gap-3">
      {!notFound && <button type="button" onClick={retry} className="rounded-xl bg-emerald-600 px-5 py-3 font-bold text-white hover:bg-emerald-700">{t.tryAgain}</button>}
      {detail && <Link to="/packages" className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-bold text-slate-800">{t.browsePackages}</Link>}
    </div>
  </div>;
}
