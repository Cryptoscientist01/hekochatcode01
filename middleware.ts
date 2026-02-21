import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  res.headers.set('X-Frame-Options', 'DENY');
  res.headers.set('X-Content-Type-Options', 'nosniff');
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.headers.set('Content-Security-Policy', "default-src 'self'; img-src 'self' https: data:; media-src 'self' https:;");

  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    const csrf = req.headers.get('x-csrf-token');
    const cookie = req.cookies.get('csrf-token')?.value;
    if (cookie && csrf !== cookie) return NextResponse.json({ error: 'Invalid CSRF token' }, { status: 403 });
  }
  return res;
}

export const config = { matcher: ['/api/:path*'] };
