import assert from 'node:assert/strict';
import { displayBrand } from './format.ts';
import { resolveLocale } from './resolve-locale.ts';
import { localeAlternates, localizedPath, pageMetadata, safePathname } from './seo.ts';

assert.equal(displayBrand('Ra2Web'), 'ra2web');
assert.equal(displayBrand('RA2WEB'), 'ra2web');
assert.equal(displayBrand(''), 'ra2web');
assert.equal(displayBrand('Chronodivide'), 'Chronodivide');

assert.equal(resolveLocale(null), 'zh');
assert.equal(resolveLocale('zh'), 'zh');
assert.equal(resolveLocale('en'), 'en');
assert.equal(resolveLocale('fr'), 'zh');
assert.equal(localizedPath('/news/', 'zh'), '/news/');
assert.equal(localizedPath('/news/', 'en'), '/news/?lang=en');

const homeZh = localeAlternates('/', 'zh');
assert.equal(homeZh.canonical, 'https://www.ra2web.com/');
assert.equal(homeZh.languages['zh-CN'], 'https://www.ra2web.com/');
assert.equal(homeZh.languages.en, 'https://www.ra2web.com/?lang=en');
assert.equal(homeZh.languages['x-default'], 'https://www.ra2web.com/');
const newsEn = localeAlternates('/news/', 'en');
assert.equal(newsEn.canonical, 'https://www.ra2web.com/news/?lang=en');
assert.equal(newsEn.languages['zh-CN'], 'https://www.ra2web.com/news/');
assert.equal(safePathname('https://evil.example/'), '/');
assert.equal(safePathname('/news/'), '/news/');
const article = pageMetadata('/news/example/', 'zh', {
  title: 'News | RA2WEB',
  description: 'A news article',
  type: 'article',
});
assert.deepEqual(article.alternates, { canonical: 'https://www.ra2web.com/news/example/' });

console.log('Locale and metadata checks passed');
