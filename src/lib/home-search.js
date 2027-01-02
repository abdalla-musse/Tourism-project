const MATCH={
 adventure:/adventure|hiking|mountain|trek|diving|nature/i,
 beach:/beach|coast|sea|diving|resort|ocean/i,
 heritage:/history|historical|culture|cultural|heritage|archaeolog/i,
 wildlife:/wildlife|safari|nature|bird/i,
 city:/city|urban|business|market|capital/i
};
export function parseHomeSearch(params){
 const theme=params.get('theme')||'';
 const q=(params.get('q')||'').slice(0,100);
 const date=params.get('date')||'';
 const travelers=Number(params.get('travelers')||1);
 return {q,theme:Object.hasOwn(MATCH,theme)?theme:'',date:/^\d{4}-\d{2}-\d{2}$/.test(date)?date:'',travelers:Number.isInteger(travelers)&&travelers>=1&&travelers<=8?travelers:1};
}
export function matchHomeTheme(p,theme){
 return !Object.hasOwn(MATCH,theme)||MATCH[theme].test([p.PackageName,p.PackageType,p.PackageFetures,p.PackageDescription].filter(Boolean).join(' '));
}
