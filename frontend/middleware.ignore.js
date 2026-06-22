// import { NextResponse } from 'next/server';

// const protectedRoutes = ['/dashboard', '/create-trip', '/trip'];
// const authRoutes = ['/login', '/register'];

// export function middleware(request) {
//   const token = request.cookies.get('token')?.value;
//   const { pathname } = request.nextUrl;

//   const isProtected = protectedRoutes.some(r => pathname.startsWith(r));
//   const isAuth = authRoutes.some(r => pathname.startsWith(r));

//   if (isProtected && !token)
//     return NextResponse.redirect(new URL('/login', request.url));

//   if (isAuth && token)
//     return NextResponse.redirect(new URL('/dashboard', request.url));

//   return NextResponse.next();
// }

// export const config = { matcher: ['/((?!api|_next|.*\\..*).*)'] };

import { NextResponse } from 'next/server';

const protectedRoutes = ['/dashboard', '/trips'];

export function middleware(request) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtected && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/trips/:path*'],
};