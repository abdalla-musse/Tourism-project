// Server-only environment selection. A Vercel preview never falls back to production credentials.
function resolveFirebaseConfig(env) {
  const hosted = env.VERCEL === '1' || Boolean(env.VERCEL_ENV);
  const preview = hosted && env.VERCEL_ENV === 'preview';
  const production = hosted && env.VERCEL_ENV === 'production';
  if (hosted && !preview && !production) throw Error('Unknown deployment environment');
  if (hosted && (env.FIRESTORE_EMULATOR_HOST || env.FIREBASE_AUTH_EMULATOR_HOST || env.FIREBASE_STORAGE_EMULATOR_HOST || env.STORAGE_EMULATOR_HOST)) {
    throw Error('Emulators are prohibited on deployed environments');
  }
  const prefix = preview ? 'PREVIEW_FIREBASE_' : 'FIREBASE_';
  const projectId = env[prefix + 'PROJECT_ID'];
  const raw = env[prefix + 'SERVICE_ACCOUNT'];
  const apiKey = env[prefix + 'API_KEY'];
  const storageBucket = env[prefix + 'STORAGE_BUCKET'];
  if (!projectId || !raw || !apiKey) throw Error('Firebase configuration incomplete');
  if (preview && (!env.FIREBASE_PROJECT_ID || projectId === env.FIREBASE_PROJECT_ID)) {
    throw Error('Preview needs its own verified Firebase project');
  }
  if (preview && storageBucket && (!env.FIREBASE_STORAGE_BUCKET || storageBucket === env.FIREBASE_STORAGE_BUCKET)) {
    throw Error('Preview storage must be isolated');
  }
  let credentials;
  try { credentials = JSON.parse(raw); } catch { throw Error('Invalid service account JSON'); }
  if (credentials.type !== 'service_account' || credentials.project_id !== projectId ||
      typeof credentials.client_email !== 'string' || !credentials.client_email ||
      typeof credentials.private_key !== 'string' || !credentials.private_key.includes('BEGIN PRIVATE KEY')) {
    throw Error('Service account does not match configured project');
  }
  return { credentials, projectId, apiKey, storageBucket };
}
module.exports = { resolveFirebaseConfig };
