const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync(__dirname+'/index.js','utf8');

function harness(configured=true) {
  const routes = new Map(), global = [], writes = [];
  const app = { disable(){}, use(...args){ if(args[0]==='/api' && args[1].name === 'ready') global.push(args[1]); } };
  for(const method of ['get','post','put','delete']) app[method] = (path,...handlers)=>routes.set(method+' '+path,handlers);
  const doc = data=>({exists:true,id:'pkg',data:()=>data});
  const db = { doc:()=>({get:async()=>doc({})}), collection:n=>({
    doc:id=>({get:async()=>doc(n==='packages'?{PackageName:'Test',PackageLocation:'City',PackagePrice:250,PackageType:'Tour'}:n==='bookings'?{ownerUid:'someone-else',status:0}:{FullName:'Test User'}),update:async data=>writes.push({n,id,data})}),
    add:async data=>{writes.push({n,data});return {id:'new'};},
    where:()=>({get:async()=>({docs:[]})}),get:async()=>({docs:[]})
  })};
  const auth = {verifyIdToken:async(t,revoked)=>{assert.equal(revoked,true); if(t==='bad')throw Error();return {uid:'user-1',email:'test@example.com',admin:t==='admin'};}};
  const firestore=()=>db;firestore.FieldValue={serverTimestamp:()=>0};
  const firebase={apps:[],initializeApp:()=>({}),credential:{cert:()=>({})},firestore,auth:()=>auth};
  const express=()=>app;express.json=()=>()=>{};
  const multer=()=>({single:()=>()=>{}});multer.memoryStorage=()=>({});
  const module={exports:{}};
  vm.runInNewContext(source,{require:n=>({'dotenv':{config(){}},express,'firebase-admin':firebase,'./firebase-config':{resolveFirebaseConfig:()=>{if(!configured)throw Error('missing config');return {credentials:{},projectId:'test',apiKey:'test-key'};}},multer,'node:crypto':{randomUUID:()=> 'uuid'}}[n]),module,process:{env:{NODE_ENV:'test',FIREBASE_API_KEY:'test-key'}},console,URL,Date,Buffer,AbortSignal,fetch:async()=>{throw Error('Live network prohibited');}});
  async function send(method,path,{token,body={},params={}}={}){
    const req={get:k=>k==='authorization'&&token?'Bearer '+token:undefined,body,params,query:{}};
    const res={statusCode:200,status(n){this.statusCode=n;return this;},json(v){this.data=v;return this;}};
    const handlers=[...((path==='/api/health')?[]:global),...routes.get(method+' '+path)];
    let i=0;
    async function next(err){if(err){res.statusCode=err.status||500;return;} const h=handlers[i++];if(h)await h(req,res,next);}
    await next();
    await new Promise(resolve=>setImmediate(resolve));
    return res;
  }
  return {send,writes};
}
test('database unavailable fails closed',async()=>{const h=harness(false);assert.equal((await h.send('get','/api/packages')).statusCode,503);});
test('admin listing denied for anonymous and ordinary users',async()=>{const h=harness();assert.equal((await h.send('get','/api/bookings')).statusCode,401);assert.equal((await h.send('get','/api/bookings',{token:'user'})).statusCode,403);assert.equal((await h.send('get','/api/bookings',{token:'bad'})).statusCode,401);});
test('admin listing accepts verified admin token',async()=>{const h=harness();assert.equal((await h.send('get','/api/bookings',{token:'admin'})).statusCode,200);});
test('customer cannot access another customer booking',async()=>{const h=harness();assert.equal((await h.send('put','/api/bookings/:id/cancel',{token:'user',params:{id:'other'}})).statusCode,403);assert.equal(h.writes.length,0);});
test('booking price and identity come from server only',async()=>{const h=harness();const r=await h.send('post','/api/bookings',{token:'user',body:{packageId:'pkg',PackagePrice:1,UserEmail:'other@example.com',ownerUid:'other',FromDate:'2099-01-01',ToDate:'2099-01-02'}});assert.equal(r.statusCode,201);assert.equal(h.writes[0].data.PackagePrice,250);assert.equal(h.writes[0].data.ownerUid,'user-1');assert.equal(h.writes[0].data.UserEmail,'test@example.com');});
test('invalid booking dates do not write',async()=>{const h=harness();const r=await h.send('post','/api/bookings',{token:'user',body:{packageId:'pkg',FromDate:'2099-02-30',ToDate:'2099-03-01'}});assert.equal(r.statusCode,400);assert.equal(h.writes.length,0);});
test('package creation requires administrator',async()=>{const h=harness();assert.equal((await h.send('post','/api/packages',{token:'user'})).statusCode,403);assert.equal(h.writes.length,0);});
test('profile access cannot rely on a supplied email',async()=>{const h=harness();assert.equal((await h.send('get','/api/profile/:email',{token:'user',params:{email:'other@example.com'}})).statusCode,403);});

