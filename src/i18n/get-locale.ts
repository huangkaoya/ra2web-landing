import { cache } from 'react';
import { headers } from 'next/headers';
import { getMessages } from './messages';
import { resolveLocale } from './resolve-locale';
import { safePathname } from './seo';
import type { Locale, Messages } from './types';

export const getLocaleContext = cache(async (): Promise<{ locale: Locale; pathname: string }> => {
  const headerStore = await headers();
  return {
    locale: resolveLocale(headerStore.get('x-ra2web-lang')),
    pathname: safePathname(headerStore.get('x-ra2web-pathname')),
  };
});

export async function getLocale(): Promise<Locale> {
  return (await getLocaleContext()).locale;
}

export async function getI18n(): Promise<{ locale: Locale; m: Messages }> {
  const locale = await getLocale();
  return { locale, m: getMessages(locale) };
}
