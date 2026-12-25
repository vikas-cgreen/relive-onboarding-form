const root = (process.env.SUPABASE_URL?.trim().replace(/\/+$/, '') || 'https://dctaofhzhnigxqzzxsta.supabase.co');
const bucket = 'relive-encrypted';
const vault = '7753d641f0deeb027bf0253a4ebd8b31';
const photoKeys = new Set(['shop', 'aadhaarFront', 'aadhaarBack', 'panFront', 'panBack', 'other1', 'other2']);
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  const fail = (status, message) => res.status(status).json({ message });
  if (req.method !== 'GET') return fail(405, 'Expected GET.');
  if (req.headers['sec-fetch-site'] === 'cross-site') return fail(403, 'Cross-site request denied.');
  if (root !== 'https://dctaofhzhnigxqzzxsta.supabase.co') return fail(503, 'Administrator must check Vercel environment variables and redeploy.');
  const serviceKey = process.env.SUPABASE_SECRET_KEY?.trim();
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();
  const auth = String(req.headers.authorization || '');
  const token = /^Bearer\s+([^\s]+)$/i.exec(auth)?.[1];
  const id = req.query?.id;
  const key = req.query?.key;
  const partText = req.query?.part;
  if (!serviceKey?.startsWith('sb_secret_') || !publishableKey?.startsWith('sb_publishable_')) return fail(503, 'Administrator must check the Supabase keys in Vercel.');
  if (!token) return fail(401, 'Administrator sign-in is required.');
  if (typeof id !== 'string' || !/^[a-f0-9]{32}$/.test(id) || typeof key !== 'string' || !photoKeys.has(key) || typeof partText !== 'string' || !/^[0-5]$/.test(partText)) return fail(400, 'Invalid photo request.');
  const call = async (url, options = {}, apiKey = serviceKey) => fetch(url, { ...options, headers: { apikey: apiKey, ...(options.headers || {}) }, cache: 'no-store', signal: AbortSignal.timeout(12000) });
  try {
    const userResponse = await call(root + '/auth/v1/user', { headers: { Authorization: 'Bearer ' + token } }, publishableKey);
    if (!userResponse.ok) return fail(401, 'Administrator session expired. Sign in again.');
    const user = await userResponse.json();
    if (!user?.id) return fail(401, 'Administrator session is invalid.');
    const profileUrl = root + '/rest/v1/relive_users?select=role&user_id=eq.' + encodeURIComponent(user.id) + '&limit=1';
    // Match the app's existing cloudLoadProfile check: the signed-in user's token
    // can read its own profile, while the service key is reserved for record/storage access.
    const profileResponse = await call(profileUrl, { headers: { Authorization: 'Bearer ' + token } }, publishableKey);
    if (!profileResponse.ok) return fail(502, 'Could not verify administrator access (' + profileResponse.status + ').');
    const profiles = await profileResponse.json();
    if (!Array.isArray(profiles) || profiles.length !== 1 || profiles[0].role !== 'admin') return fail(403, 'Administrator access is required.');
    const recordUrl = root + '/rest/v1/relive_submissions?select=id,vault,owner_id,attachments&id=eq.' + encodeURIComponent(id) + '&limit=1';
    const recordResponse = await call(recordUrl);
    if (!recordResponse.ok) return fail(502, 'Could not read the saved photo manifest.');
    const records = await recordResponse.json();
    const record = Array.isArray(records) ? records[0] : null;
    if (!record || record.id !== id || record.vault !== vault || !Array.isArray(record.attachments)) return fail(404, 'Saved record or photo manifest was not found.');
    const attachment = record.attachments.find(item => item?.key === key);
    const part = Number(partText);
    if (!attachment || !Number.isInteger(attachment.parts) || attachment.parts < 1 || attachment.parts > 6 || part >= attachment.parts) return fail(404, 'Photo chunk was not listed for this record.');
    const owner = record.owner_id || 'public';
    if (owner !== 'public' && !/^[a-f0-9-]{36}$/.test(owner)) return fail(502, 'Saved photo owner path is invalid.');
    const objectPath = owner + '/' + id + '/' + key + '/' + part + '.bin';
    const storageResponse = await call(root + '/storage/v1/object/authenticated/' + bucket + '/' + objectPath);
    if (!storageResponse.ok) {
      const body = await storageResponse.json().catch(() => null);
      const info = body?.message || body?.error || 'Supabase Storage could not return the encrypted chunk.';
      const status = storageResponse.status === 400 || storageResponse.status === 404 ? 404 : 502;
      return fail(status, 'Photo chunk unavailable: ' + String(info).slice(0, 180));
    }
    const bytes = Buffer.from(await storageResponse.arrayBuffer());
    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Content-Length', String(bytes.length));
    return res.status(200).send(bytes);
  } catch {
    return fail(502, 'Photo download service was interrupted. Retry the export.');
  }
};
