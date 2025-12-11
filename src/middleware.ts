import { NextRequest, NextResponse } from 'next/server';
import { EnumTokens } from './lib/cookies';

const protectedRoutes = ['/dashboard'];

const authRoutes = ['/auth/register', '/auth/login'];

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const accessToken = request.cookies.get(EnumTokens.ACCESS_TOKEN)?.value;
  const refreshToken = request.cookies.get(EnumTokens.REFRESH_TOKEN)?.value;

  const isAuthenticated = !!accessToken && !!refreshToken;

  if (!isAuthenticated && protectedRoutes.includes(pathname)) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = '/auth/login';
    return Response.redirect(loginUrl);
  }

  if (isAuthenticated && authRoutes.includes(pathname)) {
    const HomeUrl = request.nextUrl.clone();
    HomeUrl.pathname = '/';
    return Response.redirect(HomeUrl);
  }

  return NextResponse.next();
}

export const cofig = {
  matcher: ['/dashboard', '/auth/:path*'],
};
