import {test} from 'node:test';
import assert from 'node:assert/strict';
import {REGIONS,GUIDE,countryList,filterDestinations} from './world-guide.js';
test('guide spans six regions and keeps original Somalia destinations',()=>{
 assert.equal(REGIONS.length,6);
 assert.equal(GUIDE.length,47);
 assert.equal(countryList().length,36);
 assert.equal(filterDestinations({country:'Somalia'}).length,9);
});
test('region and country filters are combined',()=>{
 const list=filterDestinations({region:'Asia',country:'Japan'});
 assert.deepEqual(list.map(d=>d[0]),['Tokyo']);
 assert.deepEqual(filterDestinations({region:'Europe',country:'Japan'}),[]);
});
test('search is case and accent insensitive',()=>{
 assert.deepEqual(filterDestinations({q:'cancun'}).map(d=>d[0]),['Cancún']);
 assert.equal(filterDestinations({q:'PARIS'}).length,1);
 assert.equal(filterDestinations({q:'nonexistent destination'}).length,0);
});
test('every destination has a known region and unique identity',()=>{
 assert.equal(new Set(GUIDE.map(d=>d[0]+d[1])).size,GUIDE.length);
 assert.ok(GUIDE.every(d=>REGIONS.some(r=>r.name===d[2])));
});
