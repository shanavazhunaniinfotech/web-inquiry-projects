// "Add a website" submissions for /gallery/.
// POST {url, name}            -> saves the link as pending (anyone with the gallery password)
// GET                         -> {count} of links waiting for review
// GET  with x-admin-key       -> {count, items:[{domain,url,name,at,path}]}
// POST {action:'clear', paths} with x-admin-key -> removes reviewed links
// The gallery password is checked by middleware.js before this runs.
import { put, list, get, del } from '@vercel/blob';

const PREFIX = 'pending/';
const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

function isAdmin(request) {
  const key = process.env.GALLERY_ADMIN_KEY;
  return Boolean(key) && request.headers.get('x-admin-key') === key;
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
  if (!isAdmin(request)) return json({ count: blobs.length });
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
    if (!isAdmin(request)) return json({ error: 'Not allowed.' }, 403);
    const paths = (Array.isArray(body.paths) ? body.paths : []).filter(p => typeof p === 'string' && p.startsWith(PREFIX));
    if (paths.length) await del(paths);
    return json({ cleared: paths.length });
  }

  const link = cleanUrl(body && body.url);
  if (!link) return json({ error: 'That doesn’t look like a website link. Try something like example.com' }, 400);
  const name = String((body && body.name) || '').trim().slice(0, 60);

  const already = await list({ prefix: PREFIX + link.domain + '/', limit: 1 });
  if (already.blobs.length) return json({ ok: true, duplicate: true, domain: link.domain });

  const at = new Date().toISOString();
  const path = PREFIX + link.domain + '/' + at.replace(/[:.]/g, '-') + '.json';
  await put(path, JSON.stringify({ url: link.url, domain: link.domain, name, at }), {
    access: 'private', contentType: 'application/json', addRandomSuffix: false,
  });
  return json({ ok: true, domain: link.domain });
}
