export const config = {
  matcher: ['/', '/index', '/index.html', '/gallery', '/gallery/:path*', '/api/gallery-submissions', '/api/gallery-submissions/',
    // Free Lawyer (flipity/design-4) inner pages: locked behind the client-list password until approved
    '/flipity/design-4/get-advice', '/flipity/design-4/get-advice/:path*', '/flipity/design-4/templates', '/flipity/design-4/templates/:path*', '/flipity/design-4/your-cases', '/flipity/design-4/your-cases/:path*', '/flipity/design-4/resources', '/flipity/design-4/resources/:path*', '/flipity/design-4/for-businesses', '/flipity/design-4/for-businesses/:path*'],
};

// ---------- client list (/): one shared password, browser prompt ----------
function passwordFrom(request) {
  const header = request.headers.get('authorization') || '';
  if (!header.startsWith('Basic ')) return null;
  try {
    const decoded = atob(header.slice(6));
    return decoded.slice(decoded.indexOf(':') + 1);
  } catch {
    return null;
  }
}

function deny(realm) {
  return new Response('Password required', {
    status: 401,
    headers: {
      'WWW-Authenticate': `Basic realm="${realm}", charset="UTF-8"`,
      'Cache-Control': 'no-store',
    },
  });
}

// ---------- gallery: website password, then each person's own username + password ----------
// GALLERY_SITE_PASSWORD  the shared website password (step 1)
// GALLERY_USERS          JSON {username: {n: name, r: 'admin'|'member', s: salt, h: sha256hex(salt + ':' + password)}}
// GALLERY_SESSION_SECRET signs the sign-in cookie
const COOKIE = 'gallery_session';
const DAYS = 30;
const enc = new TextEncoder();

const b64url = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64url = s => atob(s.replace(/-/g, '+').replace(/_/g, '/'));

async function sha256hex(text) {
  const d = await crypto.subtle.digest('SHA-256', enc.encode(text));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function hmac(text) {
  const key = await crypto.subtle.importKey('raw', enc.encode(process.env.GALLERY_SESSION_SECRET || ''), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64url(await crypto.subtle.sign('HMAC', key, enc.encode(text)));
}

function same(a, b) {
  a = String(a); b = String(b);
  let diff = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

function users() {
  try { return JSON.parse(process.env.GALLERY_USERS || '{}'); } catch { return {}; }
}

async function readSession(request) {
  if (!process.env.GALLERY_SESSION_SECRET) return null;
  const raw = (request.headers.get('cookie') || '').split(/;\s*/).find(c => c.startsWith(COOKIE + '='));
  if (!raw) return null;
  const [body, sig] = raw.slice(COOKIE.length + 1).split('.');
  if (!body || !sig || !same(sig, await hmac(body))) return null;
  let s;
  try { s = JSON.parse(fromB64url(body)); } catch { return null; }
  if (!s || !s.u || !(s.exp > Date.now())) return null;
  const u = users()[s.u];
  if (!u) return null; // removed people are signed out at once
  return { username: s.u, name: u.n, role: u.r === 'admin' ? 'admin' : 'member' };
}

const json = (body, status = 200, extra = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...extra } });

async function login(request) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Please try again.' }, 400); }
  await new Promise(r => setTimeout(r, 400)); // slows down guessing

  const site = process.env.GALLERY_SITE_PASSWORD;
  if (!site || !same(String(body.site || ''), site)) return json({ error: 'Wrong website password.', step: 1 }, 401);
  if (body.check) return json({ ok: true });

  const username = String(body.username || '').trim().toLowerCase();
  const u = users()[username];
  const hash = u ? await sha256hex(u.s + ':' + String(body.password || '')) : '';
  if (!u || !same(hash, u.h)) return json({ error: 'Wrong username or password.', step: 2 }, 401);

  const exp = Date.now() + DAYS * 864e5;
  const payload = b64url(enc.encode(JSON.stringify({ u: username, exp })));
  const cookie = `${COOKIE}=${payload}.${await hmac(payload)}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`;
  return json({ ok: true, name: u.n }, 200, { 'set-cookie': cookie });
}

function goToLogin(request, pathname) {
  if (pathname.startsWith('/gallery/api/') || pathname.startsWith('/api/')) return json({ error: 'Please sign in.' }, 401);
  return Response.redirect(new URL('/gallery/login/', request.url), 302);
}

export default async function middleware(request) {
  const { pathname: rawPath } = new URL(request.url);
  // vercel.json has trailingSlash: true, so compare paths without the final slash.
  const pathname = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
  const isGallery = pathname === '/gallery' || pathname.startsWith('/gallery/') ||
    pathname.startsWith('/api/gallery-submissions');

  if (!isGallery) {
    const expected = process.env.HOME_PASSWORD;
    const password = passwordFrom(request);
    if (expected && password !== null && password === expected) return;
    return deny('Client Sites');
  }

  // Open without signing in: the sign-in page and the logo it shows.
  if (pathname === '/gallery/login' || pathname === '/gallery/logo.png') return;
  if (pathname === '/gallery/api/login') {
    return request.method === 'POST' ? login(request) : json({ error: 'Use the sign-in page.' }, 405);
  }
  if (pathname === '/gallery/api/logout') {
    return new Response(null, {
      status: 302,
      headers: { location: new URL('/gallery/login/', request.url).toString(), 'set-cookie': `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`, 'cache-control': 'no-store' },
    });
  }

  const who = await readSession(request);
  if (!who) return goToLogin(request, pathname);

  if (pathname === '/gallery/api/me') return json(who);

  // "Add a website" box: /gallery/api/submissions/ is served by /api/gallery-submissions.
  if (pathname.startsWith('/gallery/api/submissions')) {
    return new Response(null, {
      headers: { 'x-middleware-rewrite': new URL('/api/gallery-submissions', request.url).toString() },
    });
  }
  return;
};
