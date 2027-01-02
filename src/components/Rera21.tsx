"use client";

import Link from 'next/link';
import ClientDownloads, { version } from './ClientDownloads';
import { localizedPath } from '@/i18n/seo';
import { useI18n } from '@/i18n/LocaleProvider';
import {
  RERA21_ISSUES_URL,
  RERA21_RELEASE_URL,
  RERA21_REPO_URL,
  RERA21_SITE_URL,
  rera21WebPlayUrl,
} from '@/lib/rera21';

const linkClassName =
  'inline-flex min-h-11 items-center justify-center border border-[#ff9408] bg-[#ff9408] px-5 py-2 text-sm font-semibold text-[#1a1204] no-underline transition-colors hover:bg-[#ffb444]';
const outlineClassName =
  'inline-flex min-h-11 items-center justify-center border border-[rgba(62,200,216,0.4)] px-5 py-2 text-sm font-semibold text-[#d7eef3] no-underline transition-colors hover:border-[#ff9408] hover:text-[#ff9408]';

export default function Rera21() {
  const { m, locale } = useI18n();

  return (
    <section
      id="rera21"
      className="scroll-mt-24 border-y border-[rgba(62,200,216,0.22)] bg-[#0d2033] py-16 text-[#e8f1f8]"
    >
      <div className="container mx-auto max-w-[1100px] px-4">
        <p className="cmd-kicker mb-3 text-center">OPEN ENGINE</p>
        <h2 className="mb-3 text-center text-3xl font-semibold md:text-4xl">{m.rera21.title}</h2>
        <p className="mb-2 text-center text-sm text-[#ff9408]">{m.rera21.status}</p>
        <p className="mb-8 text-center text-sm text-[#3ec8d8]">{m.rera21.platforms}</p>

        {m.rera21.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mx-auto mb-4 max-w-3xl text-center leading-7 text-[#b9c7d4] last:mb-10">
            {paragraph}
          </p>
        ))}

        <div className="my-9">
          <h3 className="mb-4 text-center text-xl font-semibold">{m.rera21.downloads} · {version}</h3>
          <ClientDownloads locale={locale} />
          <div className="mt-4 text-center">
            <Link className="text-[#ffb444] underline underline-offset-4" href={localizedPath('/download/', locale)}>
              {m.rera21.guide}
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a href={rera21WebPlayUrl(locale)} target="_blank" rel="noopener noreferrer" className={linkClassName}>
            {m.rera21.webPlay}
          </a>
          <a href={RERA21_REPO_URL} target="_blank" rel="noopener noreferrer" className={outlineClassName}>
            {m.rera21.repo}
          </a>
          <a href={RERA21_SITE_URL} target="_blank" rel="noopener noreferrer" className={outlineClassName}>
            {m.rera21.site}
          </a>
          <a href={RERA21_ISSUES_URL} target="_blank" rel="noopener noreferrer" className={outlineClassName}>
            {m.rera21.issues}
          </a>
          <a href={RERA21_RELEASE_URL} target="_blank" rel="noopener noreferrer" className={outlineClassName}>
            {m.install.more}
          </a>
          <a href="#community" className={outlineClassName}>
            {m.rera21.community}
          </a>
        </div>
      </div>
    </section>
  );
}
