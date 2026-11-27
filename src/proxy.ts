import { NextResponse } from 'next/server';
import { auth } from '@/auth';

const authProxy = auth((req) => {
  const { pathname } = req.nextUrl;
  const user = req.auth?.user;

  if (!user) {
    const loginUrl = new URL('/login', req.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname.startsWith('/admin') && user.role !== 'admin') {
    return NextResponse.redirect(new URL('/forbidden', req.url));
  }

  return NextResponse.next();
});

export default function proxy(
  ...args: Parameters<typeof authProxy>
): ReturnType<typeof authProxy> {
  return authProxy(...args);
}

export const config = {
  matcher: ['/my-posts/:path*', '/admin/:path*'],
};