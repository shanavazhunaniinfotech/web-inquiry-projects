// "Add a website" submissions for /gallery/.
// POST {url, name}            -> saves the link as pending (anyone with the gallery password)
// GET                         -> {count} of links waiting for review
// GET  as an admin            -> {count, items:[{domain,url,name,by,at,path}]}
// POST {action:'clear', paths} as an admin -> removes reviewed links
// Admin = signed in to the gallery with an admin account, or the x-admin-key header.
// Signing in is checked by middleware.js before this runs.
import { put, list, get, del } from '@vercel/blob';

const PREFIX = 'pending/';
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

const COOKIE = 'gallery_session';
const enc = new TextEncoder();

// Same signed cookie that middleware.js sets on sign-in.
async function signedInAs(request) {
  const secret = process.env.GALLERY_SESSION_SECRET;
  if (!secret) return null;
  const raw = (request.headers.get('cookie') || '').split(/;\s*/).find(c => c.startsWith(COOKIE + '='));
  if (!raw) return null;
  const [body, sig] = raw.slice(COOKIE.length + 1).split('.');
  if (!body || !sig) return null;
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  let ok = false;
  try { ok = await crypto.subtle.verify('HMAC', key, Buffer.from(sig, 'base64url'), enc.encode(body)); } catch { return null; }
  if (!ok) return null;
  let s;
  try { s = JSON.parse(Buffer.from(body, 'base64url').toString()); } catch { return null; }
  if (!s || !(s.exp > Date.now())) return null;
  let people = {};
  try { people = JSON.parse(process.env.GALLERY_USERS || '{}'); } catch {}
  const u = people[s.u];
  return u ? { username: s.u, name: u.n, admin: u.r === 'admin' } : null;
}

async function isAdmin(request) {
  const sent = request.headers.get('x-admin-key');
  for (const key of [process.env.GALLERY_ADMIN_KEY, process.env.GALLERY_BOT_KEY]) {
    if (key && sent === key) return true;
  }
  const who = await signedInAs(request);
  return Boolean(who && who.admin);
}

function cleanUrl(raw) {
  let s = String(raw || '').trim();
  if (!s || s.length > 300) return null;
  if (!/^https?:\/\//i.test(s)) s = 'https://' + s;
  let u;
  try { u = new URL(s); } catch { return null; }
  if (!/^https?:$/.test(u.protocol)) return null;
  const host = u.hostname.toLowerCase().replace(/^www\./, '');
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(host)) return null;
  return { url: u.origin + (u.pathname === '/' ? '/' : u.pathname), domain: host };
}

async function pendingBlobs() {
  const out = [];
  let cursor;
  do {
    const r = await list({ prefix: PREFIX, cursor, limit: 1000 });
    out.push(...r.blobs);
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  return out;
}

export async function GET(request) {
  const blobs = await pendingBlobs();
  if (!(await isAdmin(request))) return json({ count: blobs.length });
  const items = [];
  for (const b of blobs.slice(0, 300)) {
    try {
      const r = await get(b.pathname, { access: 'private', useCache: false });
      const data = r && r.statusCode === 200 ? JSON.parse(await new Response(r.stream).text()) : {};
      items.push({ ...data, path: b.pathname });
    } catch {
      items.push({ path: b.pathname });
    }
  }
  return json({ count: blobs.length, items });
}

export async function POST(request) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Send JSON.' }, 400); }

  if (body && body.action === 'clear') {
    if (!(await isAdmin(request))) return json({ error: 'Not allowed.' }, 403);
    const paths = (Array.isArray(body.paths) ? body.paths : []).filter(p => typeof p === 'string' && p.startsWith(PREFIX));
    if (paths.length) await del(paths);
    return json({ cleared: paths.length });
  }

  const link = cleanUrl(body && body.url);
  if (!link) return json({ error: 'That doesn’t look like a website link. Try something like example.com' }, 400);
  const name = String((body && body.name) || '').trim().slice(0, 60);

  const already = await list({ prefix: PREFIX + link.domain + '/', limit: 1 });
  if (already.blobs.length) return json({ ok: true, duplicate: true, domain: link.domain });

  const who = await signedInAs(request);
  const by = who ? who.name : '';
  const at = new Date().toISOString();
  const path = PREFIX + link.domain + '/' + at.replace(/[:.]/g, '-') + '.json';
  await put(path, JSON.stringify({ url: link.url, domain: link.domain, name, by, at }), {
    access: 'private', contentType: 'application/json', addRandomSuffix: false,
  });
  return json({ ok: true, domain: link.domain });
}
