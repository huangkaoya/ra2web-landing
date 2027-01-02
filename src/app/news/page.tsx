import SubpageLayout from '@/components/SubpageLayout';
import Link from 'next/link';
import NewsTag from '@/components/NewsTag';
import { fetchNewsList } from '@/lib/cms';
import { getI18n } from '@/i18n/get-locale';
import { displayBrand, fill, formatDate } from '@/i18n/format';
import { localizedPath } from '@/i18n/seo';

export default async function NewsPage() {
  const { locale, m } = await getI18n();
  const news = await fetchNewsList({ limit: 20 });

  return (
    <SubpageLayout title={m.news.title}>
      <div className="space-y-8">
        <div className="text-center mb-12">
          <h2 className="mb-4 text-3xl font-semibold text-white">{m.news.latest}</h2>
          <div className="mx-auto h-[2px] w-32 bg-[#ff9408]"></div>
        </div>

        <div className="flex flex-col border-t border-[rgba(62,200,216,0.22)]">
          {news.map((item) => (
            <Link 
              key={item.id} 
              href={localizedPath(`/news/${encodeURIComponent(item.slug)}/`, locale)}
              className="group flex flex-col justify-between rounded-none border-b border-[rgba(62,200,216,0.22)] px-2 py-4 transition-all hover:bg-[#10283d] md:flex-row md:items-center"
            >
              <div className="flex min-w-0 flex-1 items-center gap-4">
                <NewsTag category={item.category || '公告'} />
                <h3 className="text-base font-bold leading-6 text-[#f3f7fb] transition-colors group-hover:text-[#ff9408]">
                  {item.title}
                </h3>
              </div>
              
              <div className="mt-2 flex shrink-0 items-center gap-8 text-sm text-[#9eb1c3] md:mt-0">
                <div className="flex items-center gap-2">
                  <span className="hidden italic sm:inline">{fill(m.news.author, { name: displayBrand(item.author) })}</span>
                  <span className="hidden h-1 w-1 rounded-full bg-[#3a5368] sm:inline"></span>
                  <span className="font-mono tracking-tight">{formatDate(item.published_at || '', locale)}</span>
                </div>
                <span className="text-[#ff9408] font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  {m.news.readMore}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {news.length === 0 && (
          <div className="py-20 text-center italic text-[#9eb1c3]">
            {m.news.empty}
          </div>
        )}
      </div>
    </SubpageLayout>
  );
}
