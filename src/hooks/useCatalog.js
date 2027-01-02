import { useEffect, useState } from 'react';
import { getPackages, getPackage } from '../services/api';
import { normalizeCatalog, normalizePackage } from '../lib/catalog';

export default function useCatalog(id) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState({ id, attempt, status:'loading', data:null });
  useEffect(() => {
    const controller = new AbortController();
    const request = id === undefined ? getPackages({signal:controller.signal}) : getPackage(id,{signal:controller.signal});
    request.then(res => {
      if (controller.signal.aborted) return;
      const data = id === undefined ? normalizeCatalog(res.data) : normalizePackage(res.data?.package);
      if (id !== undefined && (!data || data.PackageId !== id)) throw Error('Unexpected package response');
      setResult({id, attempt, status:'ready',data});
    }).catch(err => {
      if (controller.signal.aborted) return;
      setResult({id,attempt,status:id!==undefined && err.response?.status===404?'not-found':'error',data:null});
    });
    return () => controller.abort();
  }, [id,attempt]);
  const current = result.id === id && result.attempt === attempt ? result : {status:'loading',data:null};
  return {...current, retry:()=>setAttempt(a=>a+1)};
}
