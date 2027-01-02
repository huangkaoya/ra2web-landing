import SubpageLayout from '@/components/SubpageLayout';
import ClientDownloads, { version } from '@/components/ClientDownloads';
import JsonLd from '@/components/JsonLd';
import { getI18n } from '@/i18n/get-locale';
import { pageMetadata } from '@/i18n/seo';
import { faqSchema, graphSchema, softwareSchema } from '@/lib/schema';
import { RERA21_RELEASE_URL, rera21WebPlayUrl } from '@/lib/rera21';

export async function generateMetadata() {
  const { locale, m } = await getI18n();
  const title = locale === 'zh' ? 'RERA21 客户端下载 | 红警下载' : 'RERA21 client downloads | Red Alert 2';
  return pageMetadata('/download/', locale, {
    title: `${title} | RA2WEB`,
    description: m.meta.pages.download,
    keywords: m.meta.keywords,
  });
}

export default async function DownloadPage() {
  const { locale, m } = await getI18n();
  const title = locale === 'zh' ? 'RERA21 客户端下载' : 'RERA21 client downloads';
  const schema = graphSchema([
    softwareSchema(locale, m.meta.pages.download),
    faqSchema(m.faq.items),
  ]);

  return (
    <SubpageLayout title={title}>
      <JsonLd data={schema} />
      <article className="mx-auto max-w-3xl leading-7 text-[#d5e2ec]">
        <h2 className="mb-5 text-xl font-bold text-white">{m.install.title} · {version}</h2>
        <p className="mb-6 text-[#b9c7d4]">{m.install.intro}</p>
        <ClientDownloads locale={locale} />
        <ol className="my-6 list-decimal space-y-3 pl-5">
          {m.install.steps.map((step) => (
            <li key={step.title}>
              <strong className="text-white">{step.title}{locale === 'zh' ? '：' : ': '}</strong>
              {step.body}
            </li>
          ))}
        </ol>
        <p className="mb-3 text-[#b9c7d4]">{m.install.saveNote}</p>
        <p className="mb-4 text-[#b9c7d4]">{m.install.dataNote}</p>
        <div className="mb-8 flex flex-wrap gap-3">
          <a className="font-bold text-[#ff9408] underline" href={RERA21_RELEASE_URL}>{m.install.more}</a>
          <a className="font-bold text-[#3ec8d8] underline" href={rera21WebPlayUrl(locale)}>{m.rera21.webPlay}</a>
        </div>
        {m.faq.items.map((item) => (
          <section className="mt-7 border-t border-[rgba(62,200,216,0.22)] pt-5" key={item.q}>
            <h2 className="mb-2 text-lg font-bold text-white">{item.q}</h2>
            <p>{item.a}</p>
          </section>
        ))}
      </article>
    </SubpageLayout>
  );
}
