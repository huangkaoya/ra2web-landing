import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { htmlLang } from '@/i18n/format';
import { resolveLocale } from '@/i18n/resolve-locale';
import { SITE_ORIGIN } from '@/i18n/seo';

const LANG_HEADER = 'x-ra2web-lang';
const PATH_HEADER = 'x-ra2web-pathname';
const SITE_HOST = new URL(SITE_ORIGIN).hostname;
const ALIAS_HOSTS = new Set(['ra2web.com', 'ra2web-landing.vercel.app']);

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isHomeAlias = pathname === '/index' || pathname === '/index/' || pathname === '/index.php';
  const host = request.headers.get('host')?.split(':')[0].toLowerCase() ?? '';

  const isAliasHost = ALIAS_HOSTS.has(host);
  if (isAliasHost || isHomeAlias) {
    const canonical = new URL(isAliasHost || host === SITE_HOST ? SITE_ORIGIN : request.url);
    canonical.pathname = isHomeAlias ? '/' : pathname;
    canonical.search = search;
    return NextResponse.redirect(canonical, 308);
  }
  const langQuery = request.nextUrl.searchParams.get('lang');
  const locale = resolveLocale(langQuery);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(PATH_HEADER, pathname);
  requestHeaders.set(LANG_HEADER, locale);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  response.headers.set('Content-Language', htmlLang(locale));
  return response;
}

export const config = {
  matcher: [
    {
      source: '/:path*',
      has: [{ type: 'host', value: '(?:ra2web\\.com|ra2web-landing\\.vercel\\.app)' }],
    },
    '/((?!_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml|img/|api/).*)',
  ],
};
