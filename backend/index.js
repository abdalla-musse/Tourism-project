require('dotenv').config();
const express = require('express');
const admin = require('firebase-admin');
const multer = require('multer');
const { randomUUID } = require('node:crypto');

const { resolveFirebaseConfig } = require('./firebase-config');
let config;
let firebaseApp;
try {
  config = resolveFirebaseConfig(process.env);
  if (admin.apps.length) throw Error('Unexpected existing Firebase app');
  firebaseApp = admin.initializeApp({
    credential: admin.credential.cert(config.credentials),
    projectId: config.projectId,
    ...(config.storageBucket ? { storageBucket: config.storageBucket } : {})
  });
} catch { console.error('Firebase initialization blocked; check isolated server configuration'); }

const db = firebaseApp ? admin.firestore(firebaseApp) : null;
const auth = firebaseApp ? admin.auth(firebaseApp) : null;
const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));
app.use('/api', (_req, res, next) => { res.set('Cache-Control', 'no-store'); next(); });
const fail = (status, message) => Object.assign(new Error(message), { status });
const guard = (fn) => async (req, res, next) => {
  try { await fn(req, res, next); } catch (e) { next(e); }
};
const ready = (req, res, next) => db && auth ? next() : next(fail(503, 'Service temporarily unavailable'));
const signedIn = guard(async (req, res, next) => {
  const token = /^Bearer (\S+)$/.exec(req.get('authorization') || '')?.[1];
  if (!token) throw fail(401, 'Sign in required');
  try { req.identity = await auth.verifyIdToken(token, true); }
  catch { throw fail(401, 'Session expired or invalid'); }
  next();
});
const adminOnly = (req, res, next) => req.identity?.admin === true ? next() : next(fail(403, 'Administrator access required'));
const text = (v, max = 300, required = true) => {
  if (typeof v !== 'string' || v.trim().length > max || (required && !v.trim())) throw fail(400, 'Invalid input');
  return v.trim();
};
const email = (v) => {
  const e = text(v, 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) throw fail(400, 'Invalid email');
  return e;
};
const password = (v) => {
  if (typeof v !== 'string' || v.length < 8 || v.length > 128) throw fail(400, 'Use a password of 8–128 characters');
  return v;
};
const now = () => admin.firestore.FieldValue.serverTimestamp();
const record = (doc, idName = 'id') => ({ ...doc.data(), id: doc.id, [idName]: doc.id });
const docs = async (query, idName) => (await query.get()).docs.map(d => record(d, idName));
const getDoc = async (collection, id) => {
  const ref = db.collection(collection).doc(id);
  const doc = await ref.get();
  if (!doc.exists) throw fail(404, 'Not found');
  return { ref, doc };
};
const ownEmail = (req) => {
  if (email(req.params.email) !== req.identity.email?.toLowerCase()) throw fail(403, 'Access denied');
};
const packageData = (b) => {
  const price = Number(b.PackagePrice);
  if (!Number.isFinite(price) || price <= 0 || price > 1000000) throw fail(400, 'Invalid package price');
  let image;
  try { image = new URL(text(b.PackageImage, 2048)); } catch { throw fail(400, 'Invalid image URL'); }
  if (image.protocol !== 'https:' || image.username || image.password) throw fail(400, 'An HTTPS image is required');
  const features = Array.isArray(b.PackageFeatures) ? b.PackageFeatures.map(f => text(f, 200)).join(', ') : text(b.PackageFetures || '', 2000, false);
  return { PackageName: text(b.PackageName), PackageLocation: text(b.PackageLocation), PackageType: text(b.PackageType), PackagePrice: price, PackageImage: image.href, PackageFetures: text(features, 2000, false), PackageDescription: text(b.PackageDescription || '', 5000, false), PackageDetails: text(b.PackageDescription || '', 5000, false) };
};

async function identityRequest(action, body) {
  if (!config?.apiKey) throw fail(503, 'Authentication not configured');
  const response = await fetch('https://identitytoolkit.googleapis.com/v1/accounts:' + action + '?key=' + encodeURIComponent(config.apiKey), {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(10000)
  });
  const data = await response.json();
  if (!response.ok) {
    if (response.status === 429 || data.error?.message === 'TOO_MANY_ATTEMPTS_TRY_LATER') throw fail(429, 'Try again later');
    if (action === 'sendOobCode' && data.error?.message === 'EMAIL_NOT_FOUND') return {};
    if (response.status >= 500 || ['API_KEY_INVALID','OPERATION_NOT_ALLOWED','PROJECT_NOT_FOUND'].includes(data.error?.message)) throw fail(503, 'Authentication unavailable');
    throw fail(401, 'Invalid credentials or request');
  }
  return data;
}
async function login(req, res, requireAdmin) {
  const e = email(req.body.email || req.body.username);
  const credentials = await identityRequest('signInWithPassword', { email: e, password: password(req.body.password), returnSecureToken: true });
  const identity = await auth.verifyIdToken(credentials.idToken, true);
  if (requireAdmin && identity.admin !== true) throw fail(403, 'Administrator access required');
  if (!requireAdmin && identity.admin === true) throw fail(403, 'Use the administrator login');
  const profile = await db.collection('profiles').doc(identity.uid).get();
  const name = profile.data()?.FullName || credentials.displayName || e;
  res.json({ token: credentials.idToken, ...(requireAdmin ? { admin: { username: e, UserEmail: e, UserId: identity.uid } } : { user: { UserId: identity.uid, UserEmail: e, UserName: name } }) });
}
app.get('/api/health', guard(async (_req, res) => {
  if (!db || !auth || !config?.apiKey) return res.status(503).json({ status: 'unavailable', firebase: false });
  try { await db.doc('_health/probe').get(); res.json({ status: 'ok', firebase: true, authConfigured: true }); }
  catch { res.status(503).json({ status: 'unavailable', firebase: false }); }
}));
app.use('/api', ready);
const signup = guard(async (req, res) => {
  const FullName = text(req.body.name || req.body.FullName);
  const EmailId = email(req.body.email || req.body.EmailId);
  const Password = password(req.body.password || req.body.Password);
  const MobileNumber = text(req.body.mobile || req.body.MobileNo || '', 40, false);
  let user;
  try { user = await auth.createUser({ email: EmailId, password: Password, displayName: FullName }); }
  catch (e) { if (e.code === 'auth/email-already-exists') throw fail(409, 'Unable to register this email'); throw e; }
  try { await db.collection('profiles').doc(user.uid).create({ FullName, EmailId, MobileNumber, createdAt: now() }); }
  catch (e) { await auth.deleteUser(user.uid).catch(() => {}); throw e; }
  res.status(201).json({ id: user.uid });
});
app.post('/api/register', signup);
app.post('/api/signup', signup);
app.post('/api/login', guard((req, res) => login(req, res, false)));
app.post('/api/admin/login', guard((req, res) => login(req, res, true)));
app.post('/api/forgot-password', guard(async (req, res) => {
  await identityRequest('sendOobCode', { requestType: 'PASSWORD_RESET', email: email(req.body.email) });
  res.json({ ok: true });
}));
app.get('/api/me', signedIn, guard(async (req, res) => {
  const i = req.identity;
  const p = (await db.collection('profiles').doc(i.uid).get()).data();
  res.json(i.admin === true ? { admin: { username: i.email, UserEmail: i.email, UserId: i.uid } } : { user: { UserId: i.uid, UserEmail: i.email, UserName: p?.FullName || i.name || i.email } });
}));
const changePassword = guard(async (req, res) => {
  const verified = await identityRequest('signInWithPassword', { email: req.identity.email, password: password(req.body.oldPassword), returnSecureToken: true });
  if (verified.localId !== req.identity.uid) throw fail(403, 'Access denied');
  await auth.updateUser(req.identity.uid, { password: password(req.body.newPassword) });
  await auth.revokeRefreshTokens(req.identity.uid);
  res.json({ ok: true });
});
app.put('/api/change-password', signedIn, changePassword);
app.put('/api/admin/change-password', signedIn, adminOnly, changePassword);

app.get('/api/packages', guard(async (_req, res) => res.json(await docs(db.collection('packages'), 'PackageId'))));
app.get('/api/packages/:id', guard(async (req, res) => res.json({ package: record((await getDoc('packages', req.params.id)).doc, 'PackageId') })));
app.post('/api/packages', signedIn, adminOnly, guard(async (req, res) => {
  const ref = await db.collection('packages').add({ ...packageData(req.body), createdAt: now() });
  res.status(201).json({ id: ref.id });
}));
app.put('/api/packages/:id', signedIn, adminOnly, guard(async (req, res) => {
  await (await getDoc('packages', req.params.id)).ref.update(packageData(req.body)); res.json({ ok: true });
}));
app.delete('/api/packages/:id', signedIn, adminOnly, guard(async (req, res) => {
  await (await getDoc('packages', req.params.id)).ref.delete(); res.json({ ok: true });
}));
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 1 } });
app.post('/api/upload', signedIn, adminOnly, upload.single('image'), guard(async (req, res) => {
  const f = req.file;
  const b = f?.buffer;
  const jpeg = f?.mimetype === 'image/jpeg' && b?.[0] === 255 && b?.[1] === 216 && b?.[2] === 255;
  const png = f?.mimetype === 'image/png' && b?.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]));
  const webp = f?.mimetype === 'image/webp' && b?.subarray(0,4).toString() === 'RIFF' && b?.subarray(8,12).toString() === 'WEBP';
  if (!jpeg && !png && !webp) throw fail(400, 'Upload a JPEG, PNG or WebP image');
  if (!config?.storageBucket) throw fail(503, 'Storage not configured');
  const bucket = admin.storage(firebaseApp).bucket();
  const filename = 'uploads/' + randomUUID() + (jpeg ? '.jpg' : png ? '.png' : '.webp');
  await bucket.file(filename).save(b, { resumable: false, metadata: { contentType: f.mimetype }, public: true });
  res.json({ url: 'https://storage.googleapis.com/' + bucket.name + '/' + filename, filename });
}));

const dates = (b) => {
  const FromDate = text(b.FromDate, 10), ToDate = text(b.ToDate, 10);
  const valid = s => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0,10) === s;
  if (!valid(FromDate) || !valid(ToDate) || FromDate > ToDate || FromDate < new Date().toISOString().slice(0,10)) throw fail(400, 'Invalid travel dates');
  return { FromDate, ToDate };
};
const own = (req, doc) => { if (req.identity.admin !== true && doc.data().ownerUid !== req.identity.uid) throw fail(403, 'Access denied'); };
app.post('/api/bookings', signedIn, guard(async (req, res) => {
  const packageId = text(req.body.packageId, 200);
  const { doc } = await getDoc('packages', packageId);
  const p = doc.data();
  const profile = (await db.collection('profiles').doc(req.identity.uid).get()).data();
  const ref = await db.collection('bookings').add({ packageId, PackageName: p.PackageName, PackageLocation: p.PackageLocation, PackagePrice: p.PackagePrice, PackageType: p.PackageType, ownerUid: req.identity.uid, UserEmail: req.identity.email, UserName: profile?.FullName || req.identity.name || req.identity.email, ...dates(req.body), Comment: text(req.body.Comment || '', 2000, false), status: 0, createdAt: now() });
  res.status(201).json({ id: ref.id });
}));
app.get('/api/bookings', signedIn, adminOnly, guard(async (_req, res) => res.json({ bookings: await docs(db.collection('bookings'), 'BookingId') })));
app.get('/api/bookings/user/:email', signedIn, guard(async (req, res) => {
  ownEmail(req); res.json({ bookings: await docs(db.collection('bookings').where('ownerUid','==',req.identity.uid), 'BookingId') });
}));
app.put('/api/bookings/:id/confirm', signedIn, adminOnly, guard(async (req, res) => {
  const { ref, doc } = await getDoc('bookings',req.params.id);
  if (Number(doc.data().status) !== 0) throw fail(409,'Booking is not pending');
  await ref.update({status:1}); res.json({ok:true});
}));
app.put('/api/bookings/:id/cancel', signedIn, guard(async (req, res) => {
  const { ref, doc } = await getDoc('bookings',req.params.id); own(req,doc);
  if (req.identity.admin !== true && Number(doc.data().status) !== 0) throw fail(409,'Only pending bookings can be cancelled');
  await ref.update({status:2}); res.json({ok:true});
}));
app.put('/api/bookings/:id', signedIn, adminOnly, guard(async (req,res) => {
  const { ref } = await getDoc('bookings',req.params.id);
  const status = Number(req.body.status);
  if (![0,1,2].includes(status)) throw fail(400,'Invalid status');
  await ref.update({status, Comment: text(req.body.Comment || '',2000,false)}); res.json({ok:true});
}));
app.delete('/api/bookings/:id', signedIn, adminOnly, guard(async (req,res) => {
  await (await getDoc('bookings',req.params.id)).ref.delete(); res.json({ok:true});
}));
app.get('/api/profile/:email', signedIn, guard(async (req,res) => {
  ownEmail(req); const profile = (await db.collection('profiles').doc(req.identity.uid).get()).data();
  res.json({user: {FullName:profile?.FullName || req.identity.name || '', EmailId:req.identity.email, MobileNumber:profile?.MobileNumber || ''}});
}));
app.put('/api/profile/:email', signedIn, guard(async (req,res) => {
  ownEmail(req); const FullName = text(req.body.FullName), MobileNumber = text(req.body.MobileNumber || '',40,false);
  await db.collection('profiles').doc(req.identity.uid).set({FullName,MobileNumber,EmailId:req.identity.email},{merge:true});
  res.json({ok:true});
}));
app.get('/api/users', signedIn, adminOnly, guard(async (_req,res) => {
  const profiles = await docs(db.collection('profiles'),'UserId');
  res.json({users:profiles.map(({UserId,FullName,EmailId,MobileNumber})=>({id:UserId,UserId,FullName,EmailId,MobileNumber,MobileNo:MobileNumber}))});
}));
app.delete('/api/users/:id', signedIn, adminOnly, guard(async (req,res) => {
  const user = await auth.getUser(req.params.id);
  if (user.customClaims?.admin === true || user.uid === req.identity.uid) throw fail(403,'Cannot remove administrator');
  await auth.updateUser(user.uid,{disabled:true}); await auth.revokeRefreshTokens(user.uid);
  await db.collection('profiles').doc(user.uid).delete(); res.json({ok:true});
}));
app.post('/api/enquiry', guard(async (req,res) => {
  const EmailId = email(req.body.email);
  const ref = await db.collection('enquiries').add({FullName:text(req.body.name),EmailId,UserEmail:EmailId,MobileNumber:text(req.body.mobile || '',40,false),Subject:text(req.body.subject),Message:text(req.body.message,3000),status:'Pending',createdAt:now()});
  res.status(201).json({id:ref.id});
}));
app.get('/api/enquiries', signedIn, adminOnly, guard(async (_req,res) => res.json({enquiries:await docs(db.collection('enquiries'),'EnquiryId')})));
app.put('/api/enquiries/:id/reply', signedIn, adminOnly, guard(async (req,res) => {
  await (await getDoc('enquiries',req.params.id)).ref.update({AdminReply:text(req.body.reply,3000),status:'Replied'}); res.json({ok:true});
}));
app.delete('/api/enquiries/:id', signedIn, adminOnly, guard(async (req,res) => {
  await (await getDoc('enquiries',req.params.id)).ref.delete(); res.json({ok:true});
}));
app.get('/api/issues', signedIn, guard(async (req,res) => {
  const col = db.collection('issues'); res.json({issues:await docs(req.identity.admin===true ? col : col.where('ownerUid','==',req.identity.uid),'IssueId')});
}));
app.post('/api/issues', signedIn, guard(async (req,res) => {
  const ref = await db.collection('issues').add({ownerUid:req.identity.uid,UserEmail:req.identity.email,Subject:text(req.body.subject),IssueDesc:text(req.body.message,3000),Status:0,createdAt:now()}); res.status(201).json({id:ref.id});
}));
app.put('/api/issues/:id', signedIn, adminOnly, guard(async (req,res) => {
  await (await getDoc('issues',req.params.id)).ref.update({Status:1,AdminRemarks:text(req.body.remarks || '',3000,false)}); res.json({ok:true});
}));
app.delete('/api/issues/:id', signedIn, adminOnly, guard(async (req,res) => {
  await (await getDoc('issues',req.params.id)).ref.delete(); res.json({ok:true});
}));
app.get('/api/admin/dashboard', signedIn, adminOnly, guard(async (_req,res) => {
  const [users,packages,bookings,enquiries,issues] = await Promise.all(['profiles','packages','bookings','enquiries','issues'].map(n=>docs(db.collection(n))));
  res.json({users:users.length,packages:packages.length,bookings:bookings.length,enquiries:enquiries.length,issues:issues.length,pendingBookings:bookings.filter(b=>Number(b.status)===0).length,confirmedBookings:bookings.filter(b=>Number(b.status)===1).length,cancelledBookings:bookings.filter(b=>Number(b.status)===2).length,openIssues:issues.filter(i=>Number(i.Status)!==1).length,resolvedIssues:issues.filter(i=>Number(i.Status)===1).length});
}));
app.use('/api', (_req,res)=>res.status(404).json({error:'API route not found'}));
app.use((err,_req,res,_next)=>{
  const status=err.status || (err instanceof multer.MulterError ? 400 : 500);
  if(status>=500) console.error('API request failed');
  res.status(status).json({error:status>=500?'Service temporarily unavailable':err.message});
});
module.exports = app;
if (require.main === module && process.env.NODE_ENV !== 'production') app.listen(Number(process.env.PORT)||5050);

