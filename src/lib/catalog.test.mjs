import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeCatalog, normalizePackage, filterCatalog, catalogStats, photoUrl, packagePrice, priceLabel } from './catalog.js';
const raw = [
 {id:'a',PackageName:'Mogadishu',PackageLocation:'Banadir',PackageType:'Coast',PackagePrice:160},
 {id:'b',PackageName:'Berbera',PackageLocation:'Sahil',PackageType:'Coast',PackagePrice:'200'},
 {id:'c',PackageName:'Heritage',PackageLocation:'Banadir',PackageType:'Culture',PackagePrice:null}
];
test('invalid API payload rejected instead of false empty state',()=>assert.throws(()=>normalizeCatalog({error:'Unavailable'})));
test('normalizes records and removes duplicate or incomplete items',()=>{
 const list=normalizeCatalog([...raw,raw[0],{id:'bad'}]);assert.equal(list.length,3);assert.equal(list[1].PackagePrice,200);
});
test('invalid catalog prices cannot appear as free',()=>{
 for(const v of [null,'',false,0,-1,'NaN',Infinity])assert.equal(packagePrice(v),null);
 assert.equal(priceLabel(null),'Price unavailable');
});
test('only secure actual photo URLs are accepted',()=>{
 for(const v of [null,'http://localhost/photo.jpg','javascript:alert(1)','https://person:secret@example.com/photo.jpg'])assert.equal(photoUrl(v),null);
 assert.equal(photoUrl('https://example.com/photo.jpg'),'https://example.com/photo.jpg');
});
test('search includes location and category',()=>assert.equal(filterCatalog(normalizeCatalog(raw),{search:' banadir '}).length,2));
test('sort by price keeps missing prices last',()=>{
 assert.deepEqual(filterCatalog(normalizeCatalog(raw),{sortBy:'price-desc'}).map(p=>p.PackageId),['b','a','c']);
});
test('price filtering excludes unpriced packages',()=>assert.equal(filterCatalog(normalizeCatalog(raw),{minPrice:'0',maxPrice:'170'}).length,1));
test('catalog metrics come only from actual results',()=>assert.deepEqual(catalogStats(normalizeCatalog(raw)),{packages:3,locations:2,categories:2,lowestPrice:160}));
test('empty catalog has no fabricated price or count',()=>assert.deepEqual(catalogStats([]),{packages:0,locations:0,categories:0,lowestPrice:null}));
test('legacy data is normalized without fabricating location or title',()=>assert.equal(normalizePackage(raw[0]).PackageImage,null));
