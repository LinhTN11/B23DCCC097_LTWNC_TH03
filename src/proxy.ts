import { NextResponse } from 'next/server';
import { auth } from '@/auth';

export default auth((req) => {
  if (!req.auth) {
    const callbackUrl = req.nextUrl.pathname + req.nextUrl.search;
    const loginUrl = new URL(
      `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`,
      req.url
    );
    return NextResponse.redirect(loginUrl);
  }

  if (
    req.nextUrl.pathname.startsWith('/admin') &&
    req.auth.user?.role !== 'admin'
  ) {
    return NextResponse.redirect(new URL('/forbidden', req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/my-posts/:path*', '/admin/:path*'],
};
