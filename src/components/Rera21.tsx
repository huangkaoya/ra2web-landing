"use client";

import Link from 'next/link';
import ClientDownloads, { version } from './ClientDownloads';
import { localizedPath } from '@/i18n/seo';
import { useI18n } from '@/i18n/LocaleProvider';

const REPO_URL = 'https://github.com/ra2web/RERA21';
const SITE_URL = 'https://rera21.org/';
const ISSUES_URL = 'https://github.com/ra2web/RERA21/issues';

const linkClassName =
  'inline-flex items-center justify-center border border-[#ff9408] bg-[#ff9408] px-6 py-3 text-[16px] text-white no-underline transition-colors hover:border-[#e3860e] hover:bg-[#e3860e]';
const outlineClassName =
  'inline-flex items-center justify-center border border-[#2a4660] px-6 py-3 text-[16px] text-[#e8f1f8] no-underline transition-colors hover:border-[#ff9408] hover:bg-[#ff9408] hover:text-white';

export default function Rera21() {
  const { m, locale } = useI18n();

  return (
    <section
      id="rera21"
      className="scroll-mt-24 border-y border-[#18334d] bg-[#0d2033] py-16 text-[#e8f1f8]"
    >
      <div className="container mx-auto max-w-[1100px] px-4">
        <h2 className="mb-3 text-center font-['Oswald',sans-serif] text-4xl font-normal uppercase leading-[60px] md:text-[50px]">
          {m.rera21.title}
        </h2>
        <p className="mb-8 text-center text-sm font-normal text-[#ff9000]">{m.rera21.status}</p>
        <div className="mx-auto mb-12 h-[2px] w-64 bg-[#ff9408]"></div>

        {m.rera21.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mx-auto mb-4 max-w-3xl text-center text-[#b9c7d4] last:mb-10">
            {paragraph}
          </p>
        ))}

        <div className="my-9 text-center">
          <h3 className="mb-4 text-xl font-bold">{locale === 'zh' ? '客户端下载' : 'Client downloads'} · {version}</h3>
          <ClientDownloads locale={locale} />
          <Link className="mt-4 inline-block text-[#ffb444] underline underline-offset-4" href={localizedPath('/download/', locale)}>
            {locale === 'zh' ? '查看安装与资源导入指南' : 'Installation and game data guide'}
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className={linkClassName}>
            {m.rera21.repo}
          </a>
          <a href={SITE_URL} target="_blank" rel="noopener noreferrer" className={outlineClassName}>
            {m.rera21.site}
          </a>
          <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className={outlineClassName}>
            {m.rera21.issues}
          </a>
          <a href="#community" className={outlineClassName}>
            {m.rera21.community}
          </a>
        </div>
      </div>
    </section>
  );
}
