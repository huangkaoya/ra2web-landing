import type { Metadata } from 'next';
import type { Locale } from './types';

/** Production origin. Preview hosts should still advertise the canonical site. */
export const SITE_ORIGIN = 'https://www.ra2web.com';

/** Only accept a path the proxy copied from the request URL. */
export function safePathname(pathname: string | null | undefined): string {
  if (!pathname || !pathname.startsWith('/') || pathname.startsWith('//')) return '/';
  if (/[?#\\]/.test(pathname)) return '/';
  return pathname;
}

export function localizedPath(pathname: string, locale: Locale): string {
  return locale === 'en' ? `${pathname}?lang=en` : pathname;
}

export function localeAlternates(pathname: string, locale: Locale): {
  canonical: string;
  languages: Record<string, string>;
} {
  const path = safePathname(pathname);
  const zh = new URL(localizedPath(path, 'zh'), SITE_ORIGIN).href;
  const en = new URL(localizedPath(path, 'en'), SITE_ORIGIN).href;
  return {
    canonical: locale === 'en' ? en : zh,
    languages: {
      'zh-CN': zh,
      en,
      'x-default': zh,
    },
  };
}

export function pageMetadata(
  pathname: string,
  locale: Locale,
  { title, description, type = 'website' }: {
    title: string;
    description: string;
    type?: 'website' | 'article';
  },
): Metadata {
  const { canonical, languages } = localeAlternates(pathname, locale);
  const ogLocale = locale === 'zh' ? 'zh_CN' : 'en_US';
  const alternateLocale = locale === 'zh' ? 'en_US' : 'zh_CN';
  const translated = type !== 'article';

  return {
    title,
    description,
    alternates: translated ? { canonical, languages } : { canonical },
    openGraph: {
      title,
      description,
      locale: ogLocale,
      ...(translated && { alternateLocale: [alternateLocale] }),
      siteName: 'RA2WEB',
      type,
      url: canonical,
    },
    twitter: { card: 'summary', title, description },
  };
}
