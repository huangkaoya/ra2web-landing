'use client';

import Link from 'next/link';
import FooterContent from './FooterContent';
import LanguageSwitcher from './LanguageSwitcher';
import UnifiedAccount from './UnifiedAccount';
import { useI18n } from '@/i18n/LocaleProvider';
import { localizedPath } from '@/i18n/seo';

interface SubpageLayoutProps {
  title: string;
  titleAs?: 'h1' | 'p';
  children: React.ReactNode;
}

export default function SubpageLayout({ title, titleAs: Title = 'h1', children }: SubpageLayoutProps) {
  const { locale, m } = useI18n();

  return (
    <div className="cmd-grid min-h-screen text-[#e8f1f8]">
      <header className="border-b border-[rgba(62,200,216,0.22)] bg-[#0a1628] py-4 text-white">
        <div className="container mx-auto max-w-[1100px] px-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Title className="min-w-0 text-2xl font-semibold leading-tight md:text-[30px]">{title}</Title>
            <div className="flex flex-wrap items-center gap-2 sm:justify-end">
              <LanguageSwitcher />
              <UnifiedAccount />
              <Link
                href={localizedPath('/', locale)}
                className="bg-[#ff9408] px-4 py-2 text-sm font-bold text-[#1a1204] transition-colors hover:bg-[#ffb444] sm:px-5 sm:text-base"
              >
                {m.subpage.back}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="py-12 md:py-16">
        <div className="container mx-auto max-w-[1100px] px-4">
          <div className="cmd-panel p-5 md:p-8">
            {children}
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-[rgba(62,200,216,0.22)] bg-[#07111d] text-center text-white">
        <FooterContent />
      </footer>
    </div>
  );
}
