import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const publicRoutes = ['/login'];
  
  // Allow static assets
  if (pathname.startsWith('/images/')) {
    return NextResponse.next();
  }

  const session = request.cookies.get('session')?.value;

  if (!session && !publicRoutes.includes(pathname)) {
    const loginUrl = new URL('/login', request.url);
    return NextResponse.redirect(loginUrl);
  }

  if (session && pathname === '/login') {
    const uploadUrl = new URL('/upload', request.url);
    return NextResponse.redirect(uploadUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next|api|favicon.ico).*)',
  ],
};
