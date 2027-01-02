const str = value => typeof value === 'string' ? value.trim() : '';
export const packagePrice = value => {
  if (typeof value !== 'number' && typeof value !== 'string') return null;
  if (typeof value === 'string' && !value.trim()) return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
};
export const priceLabel = value => {
  const n = packagePrice(value);
  return n === null ? 'Price unavailable' : '$ ' + n.toLocaleString();
};
export function photoUrl(value) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}
export function normalizePackage(p) {
  if (!p || typeof p !== 'object') return null;
  const id = str(p.PackageId || p.id), name = str(p.PackageName);
  if (!id || !name || id.includes('/')) return null;
  return { PackageId:id, PackageName:name, PackageLocation:str(p.PackageLocation),
    PackageType:str(p.PackageType), PackagePrice:packagePrice(p.PackagePrice),
    PackageImage:photoUrl(p.PackageImage),
    PackageFetures:Array.isArray(p.PackageFeatures) ? p.PackageFeatures.map(str).filter(Boolean).join(', ') : str(p.PackageFetures),
    PackageDescription:str(p.PackageDescription), PackageDetails:str(p.PackageDetails),
    PackageDays:typeof p.PackageDays==='number'?p.PackageDays:str(p.PackageDays),
    PackageNights:typeof p.PackageNights==='number'?p.PackageNights:str(p.PackageNights) };
}
export function normalizeCatalog(payload) {
  if (!Array.isArray(payload)) throw Error('Unexpected catalog response');
  const seen = new Set();
  return payload.map(normalizePackage).filter(p => {
    if (!p || seen.has(p.PackageId)) return false;
    seen.add(p.PackageId); return true;
  });
}
export function filterCatalog(packages, {search='',sortBy='default',minPrice='',maxPrice='',typeFilter='All'} = {}) {
  const q = search.trim().toLowerCase();
  let list = packages.filter(p => (!q || [p.PackageName,p.PackageLocation,p.PackageType].some(s => s.toLowerCase().includes(q))) &&
    (typeFilter === 'All' || p.PackageType === typeFilter) &&
    (minPrice === '' || (p.PackagePrice !== null && p.PackagePrice >= Number(minPrice))) &&
    (maxPrice === '' || (p.PackagePrice !== null && p.PackagePrice <= Number(maxPrice))));
  if (sortBy === 'name') list.sort((a,b)=>a.PackageName.localeCompare(b.PackageName));
  if (sortBy === 'price-asc' || sortBy === 'price-desc') list.sort((a,b)=>{
    if(a.PackagePrice===null)return b.PackagePrice===null?0:1;
    if(b.PackagePrice===null)return -1;
    return (a.PackagePrice-b.PackagePrice)*(sortBy==='price-asc'?1:-1);
  });
  return list;
}
export function catalogStats(packages) {
  const prices = packages.map(p=>p.PackagePrice).filter(p=>p!==null);
  return { packages:packages.length,
    locations:new Set(packages.map(p=>p.PackageLocation.toLowerCase()).filter(Boolean)).size,
    categories:new Set(packages.map(p=>p.PackageType.toLowerCase()).filter(Boolean)).size,
    lowestPrice:prices.length?Math.min(...prices):null };
}
