import type { Locale } from './types';

export function resolveLocale(langQuery: string | null | undefined): Locale {
  return langQuery === 'en' ? 'en' : 'zh';
}
