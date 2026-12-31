import { NextResponse, type NextRequest } from 'next/server';

export const config = {
  matcher: ['/landing/moronel-te-diabetes', '/landing/moronel-gotas-diabetes'],
};

export function proxy(request: NextRequest) {
  // A client-side transition could retain scripts already running in the store.
  // Fetch Metadata remains available even when Next strips its Flight headers.
  const destination = request.headers.get('sec-fetch-dest');
  const document = !destination || destination === 'document';
  const response = document && !request.headers.has('rsc') && !request.nextUrl.searchParams.has('_rsc')
    ? NextResponse.next()
    : new NextResponse(null, { status: 404 });

  const development = process.env.NODE_ENV === 'development';
  response.headers.set('Content-Security-Policy', [
    "default-src 'none'",
    "script-src 'self' 'unsafe-inline'" + (development ? " 'unsafe-eval'" : ''),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    development ? "connect-src 'self' ws://127.0.0.1:* ws://localhost:*" : "connect-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join('; '));
  response.headers.set('Referrer-Policy', 'no-referrer');
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
  return response;
}
