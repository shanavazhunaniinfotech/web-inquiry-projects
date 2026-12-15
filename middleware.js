export const config = {
  matcher: ['/', '/index', '/index.html', '/gallery', '/gallery/:path*', '/api/gallery-submissions', '/api/gallery-submissions/'],
};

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

export default function middleware(request) {
  const { pathname } = new URL(request.url);
  const isGallery = pathname === '/gallery' || pathname.startsWith('/gallery/') ||
    pathname.startsWith('/api/gallery-submissions');

  const expected = isGallery ? process.env.GALLERY_PASSWORD : process.env.HOME_PASSWORD;
  const password = passwordFrom(request);

  if (expected && password !== null && password === expected) {
    // "Add a website" box: /gallery/api/submissions/ is served by /api/gallery-submissions.
    // It sits under /gallery/ so browsers send the saved gallery password with it.
    if (pathname.startsWith('/gallery/api/submissions')) {
      return new Response(null, {
        headers: { 'x-middleware-rewrite': new URL('/api/gallery-submissions', request.url).toString() },
      });
    }
    return;
  }

  return deny(isGallery ? 'Website Gallery' : 'Client Sites');
}
