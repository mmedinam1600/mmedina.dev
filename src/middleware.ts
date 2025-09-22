import createMiddleware from 'next-intl/middleware';
import { routing } from '@/i18n/routing';
// import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const intlMiddleware = createMiddleware(routing);

export const config = {
    // Matcher para las rutas que necesitan internacionalización
    matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
};

export function middleware(request: NextRequest) {
    return intlMiddleware(request);
}