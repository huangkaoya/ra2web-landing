import type { Locale } from '@/i18n/types';
import { SITE_ORIGIN, localizedPath } from '@/i18n/seo';
import { packages, RERA21_VERSION, rera21WebPlayUrl } from '@/lib/rera21';

type FaqItem = { q: string; a: string };

export function websiteSchema(locale: Locale, name: string, description: string) {
  return {
    '@type': 'WebSite',
    name,
    url: new URL(localizedPath('/', locale), SITE_ORIGIN).href,
    inLanguage: locale === 'zh' ? 'zh-CN' : 'en',
    description,
    publisher: {
      '@type': 'Organization',
      name: 'RA2WEB LTD',
      url: SITE_ORIGIN,
    },
  };
}

export function softwareSchema(locale: Locale, description: string) {
  return {
    '@type': 'SoftwareApplication',
    name: 'RERA21',
    alternateName: ['RA2WEB', '红色井界'],
    softwareVersion: RERA21_VERSION.slice(1),
    applicationCategory: 'GameApplication',
    operatingSystem: 'Windows, macOS, Linux, Android, iOS, Web Browser',
    downloadUrl: packages.map((item) => item.url),
    installUrl: new URL(localizedPath('/download/', locale), SITE_ORIGIN).href,
    url: rera21WebPlayUrl(locale),
    license: 'https://opensource.org/license/mit',
    description,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'CNY',
    },
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function graphSchema(nodes: unknown[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
}
