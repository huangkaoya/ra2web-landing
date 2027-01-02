import { fetchNewsBySlug } from '@/lib/cms';
import { normalizeEditorContent } from '@/lib/content-normalize';
import SubpageLayout from '@/components/SubpageLayout';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ShareBar, { MobileShareBar } from '@/components/ShareBar';
import NewsTag from '@/components/NewsTag';
import { getI18n } from '@/i18n/get-locale';
import { displayBrand, fill, formatDate } from '@/i18n/format';
import { localizedPath, pageMetadata } from '@/i18n/seo';

type NewsDetailProps = { params: Promise<{ slug: string }> };
const getNewsPost = cache((routeSlug: string) => {
  // The route parameter can arrive percent-encoded from Next.js.
  let slug = routeSlug;
  try {
    slug = decodeURIComponent(routeSlug);
  } catch {
    // An already-decoded CMS slug may contain a literal percent character.
  }
  return fetchNewsBySlug(slug);
});

export async function generateMetadata({ params }: NewsDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getNewsPost(slug);
  if (!post) return { robots: { index: false } };

  const excerpt = (post.summary?.trim() || post.content || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const characters = Array.from(excerpt);
  const description = characters.length > 160 ? `${characters.slice(0, 159).join('')}…` : excerpt;

  // The English URL translates navigation, while CMS articles share one body.
  return pageMetadata(`/news/${encodeURIComponent(post.slug)}/`, 'zh', {
    title: `${post.title} | RA2WEB`,
    description: description || post.title,
    type: 'article',
  });
}

export default async function NewsDetail({ params }: NewsDetailProps) {
  const { slug } = await params;
  const { locale, m } = await getI18n();
  const post = await getNewsPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <SubpageLayout title={m.news.title} titleAs="p">
      <article className="max-w-4xl mx-auto py-12 px-4 md:px-0">
        <header className="mb-12 border-b border-[rgba(62,200,216,0.22)] pb-10 text-left">
          <div className="flex flex-col items-start gap-4">
            <NewsTag category={post.category || '公告'} className="text-[12px] px-3 mb-2" />
            <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
              {post.title}
            </h1>
            <div className="mt-2 flex items-center justify-start gap-4 text-sm italic text-[#9eb1c3]">
              <span className="flex items-center gap-1.5 font-medium not-italic text-[#c5d4e0]">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {displayBrand(post.author)}
              </span>
              <span className="h-1 w-1 rounded-full bg-[#3a5368]"></span>
              <span className="flex items-center gap-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {fill(m.news.published, { date: formatDate(post.published_at || '', locale) })}
              </span>
            </div>
          </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-12 relative">
          <ShareBar />

          <div className="flex-1">
            {post.cover_url && (
              <div className="mb-12 overflow-hidden border border-[rgba(62,200,216,0.22)]">
                {/* CMS covers come from arbitrary hosts, so a plain img avoids a remotePatterns lock-in. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.cover_url}
                  alt={post.title}
                  className="h-auto w-full object-cover"
                />
              </div>
            )}

            <div
              className="news-content leading-relaxed"
              dangerouslySetInnerHTML={{ __html: normalizeEditorContent(post.content) }}
            />

            <MobileShareBar />

            <footer className="mt-20 flex flex-col items-center justify-between gap-6 border-t border-[rgba(62,200,216,0.22)] pt-8 md:flex-row">
              <Link href={localizedPath('/news/', locale)} className="group flex items-center gap-2 font-bold text-[#9eb1c3] transition-colors hover:text-[#ff9408]">
                <span className="transition-transform group-hover:-translate-x-1">←</span> {m.news.back}
              </Link>
              <div className="font-mono text-xs text-[#9eb1c3]">
                {fill(m.news.updated, { date: formatDate(post.updated_at || '', locale, true) })}
              </div>
            </footer>
          </div>
        </div>
      </article>
    </SubpageLayout>
  );
}
import type { Metadata } from 'next';
import { cache } from 'react';
