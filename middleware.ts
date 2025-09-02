import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

import { routes } from '@/src/shared/constants/routes';

import { getEmailFromCookies } from './src/shared/lib/cookies';

export async function middleware(req: NextRequest) {
  const email = await getEmailFromCookies();
  const isAuthPage =
    req.nextUrl.pathname === routes.login ||
    req.nextUrl.pathname === routes.register;

  if (!email && !isAuthPage) {
    return NextResponse.redirect(new URL(routes.login, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|public).*)'],
};
