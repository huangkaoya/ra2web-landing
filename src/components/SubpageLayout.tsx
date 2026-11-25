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
    <div className="min-h-screen bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url("/img/Get-bg.jpg")' }}>
      <header className="bg-[#1e2328] text-white py-4 border-b-2 border-[#ff9408]">
        <div className="container mx-auto px-4 max-w-[1100px]">
          <div className="flex flex-wrap justify-between items-center gap-3">
            <Title className="text-2xl md:text-[30px] font-normal uppercase font-['Oswald',sans-serif]">{title}</Title>
            <div className="flex flex-wrap items-center gap-3">
              <LanguageSwitcher />
              <UnifiedAccount />
              <Link
                href={localizedPath('/', locale)}
                className="bg-[#ff9408] hover:bg-[#e0840b] text-white py-2 px-6 transition-colors uppercase font-bold tracking-wide"
              >
                {m.subpage.back}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="py-16">
        <div className="container mx-auto px-4 max-w-[1100px]">
          <div className="bg-white/95 p-8 shadow-md">
            {children}
          </div>
        </div>
      </main>

      <footer className="w-full text-center bg-black/60 text-white">
        <FooterContent />
      </footer>
    </div>
  );
}
