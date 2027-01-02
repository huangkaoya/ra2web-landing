import type { MetadataRoute } from 'next';
import { localeAlternates } from '@/i18n/seo';
import { fetchNewsSlugs } from '@/lib/cms';

// Load published articles at request time so a CMS outage cannot delay the build.
export const revalidate = 0;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const localizedPages = ['/', '/news/', '/download/', '/patch-notes/'].flatMap((pathname) => {
    const { languages } = localeAlternates(pathname, 'zh');
    return [languages['zh-CN'], languages.en].map((url) => ({
      url,
      alternates: { languages },
    }));
  });

  const articleUrls = new Set<string>();
  const articles = await fetchNewsSlugs(AbortSignal.timeout(5000));

  for (const article of articles) {
    const slug = article?.slug;
    if (typeof slug !== 'string' || !slug.trim() || !slug.isWellFormed() || slug === '.' || slug === '..') continue;

    const { canonical } = localeAlternates(`/news/${encodeURIComponent(slug)}/`, 'zh');
    articleUrls.add(canonical);
  }

  return [...localizedPages, ...Array.from(articleUrls, (url) => ({ url }))];
}
