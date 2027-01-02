"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import LanguageSwitcher from './LanguageSwitcher';
import UnifiedAccount from './UnifiedAccount';
import { useI18n } from '@/i18n/LocaleProvider';
import { localizedPath } from '@/i18n/seo';
import { followGameEntry } from './GameEntryLink';
import { GAME_ENTRY_URL } from '@/lib/game-entry';

const SECTION_IDS = ['home', 'launchpad', 'about', 'features', 'faq', 'community', 'media', 'donate', 'play'];
const NAV_OFFSET = 72;

export default function Navigation() {
  const { locale, m } = useI18n();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { href: '#home', label: m.nav.home },
    { href: '#launchpad', label: m.nav.launchpad },
    { href: '#features', label: m.nav.features },
    { href: '#faq', label: m.nav.faq },
    { href: localizedPath('/news/', locale), label: m.nav.news, isPageLink: true },
    { href: localizedPath('/download/', locale), label: m.nav.download, isPageLink: true },
    { href: GAME_ENTRY_URL, label: m.nav.play, isExternal: true },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition - NAV_OFFSET,
          behavior: 'smooth'
        });
        setMobileMenuOpen(false);
      }
    } else {
      setMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const viewportHeight = window.innerHeight;
      const scrollThreshold = viewportHeight * 0.4;

      let currentSection = '';
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const id = SECTION_IDS[i];
        const element = document.getElementById(id);
        if (element) {
          const elementTop = element.getBoundingClientRect().top;
          if (elementTop < scrollThreshold) {
            currentSection = id;
            break;
          }
        }
      }

      if (scrollPosition < viewportHeight * 0.3) {
        currentSection = 'home';
      }

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    let timeoutId: NodeJS.Timeout | null = null;
    const debouncedScrollHandler = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(handleScroll, 50);
    };

    window.addEventListener('scroll', debouncedScrollHandler, { passive: true });
    handleScroll();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      window.removeEventListener('scroll', debouncedScrollHandler);
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 z-50 h-[72px] w-full border-b border-[rgba(62,200,216,0.22)] bg-[#0a1628]/95 backdrop-blur-sm">
      <div className="container mx-auto flex h-full max-w-[1100px] items-center justify-between gap-3 px-4">
        <Link
          href={`${localizedPath('/', locale)}#home`}
          onClick={(e) => handleNavClick(e, '#home')}
          className="site-logo h-[46px] w-[98px] shrink-0 bg-contain bg-left bg-no-repeat"
          style={{ backgroundImage: "url('/img/logo.png')" }}
          aria-label={m.nav.logoAria}
        />

        <div className="absolute top-0 right-[52px] flex h-[72px] items-center md:hidden">
          <LanguageSwitcher />
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`absolute top-0 right-0 flex h-[72px] w-[52px] items-center justify-center text-white md:hidden ${mobileMenuOpen ? 'bg-[#d67d06]' : 'bg-[#ff9408]'}`}
          aria-label={mobileMenuOpen ? m.nav.closeMenu : m.nav.openMenu}
        >
          {mobileMenuOpen ? (
            <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>

        <div className="ml-auto hidden min-w-0 items-center gap-3 md:flex">
          <nav className="min-w-0">
            <ul className="flex flex-nowrap items-center">
              {navItems.map((item) => {
                const sectionId = item.href.startsWith('#') ? item.href.substring(1) : null;
                const isActive = sectionId === activeSection;
                const Tag = item.isPageLink ? Link : 'a';
                const linkProps = item.isExternal
                  ? { target: "_blank", rel: "nofollow noopener noreferrer", onClick: (e: React.MouseEvent<HTMLAnchorElement>) => { void followGameEntry(e); } }
                  : { onClick: (e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, item.href) };

                return (
                  <li key={item.href} className="shrink-0">
                    <Tag
                      href={item.href}
                      {...linkProps}
                      className={`relative flex h-[72px] items-center whitespace-nowrap px-2 text-sm text-white no-underline transition-colors lg:px-3 ${
                        isActive ? 'text-[#ff9408]' : 'hover:text-[#3ec8d8]'
                      }`}
                    >
                      {item.label}
                      <span className={`absolute inset-x-2 bottom-0 h-[2px] bg-[#ff9408] ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                    </Tag>
                  </li>
                );
              })}
            </ul>
          </nav>
          <LanguageSwitcher className="shrink-0" />
          <div className="hidden shrink-0 xl:block">
            <UnifiedAccount />
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <button
          type="button"
          className="fixed inset-0 top-[72px] z-30 bg-[#0a1628]/70 md:hidden"
          aria-label={m.nav.closeMenu}
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <nav
        className={`fixed top-[72px] left-0 z-40 w-full border-b border-[rgba(62,200,216,0.22)] bg-[#0a1628] md:hidden ${
          mobileMenuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        style={{ maxHeight: mobileMenuOpen ? '80vh' : '0', overflow: 'auto' }}
      >
        <ul className="flex flex-col">
          {navItems.map((item) => {
            const sectionId = item.href.startsWith('#') ? item.href.substring(1) : null;
            const isActive = sectionId === activeSection;
            const Tag = item.isPageLink ? Link : 'a';
            const linkProps = item.isExternal
              ? { target: "_blank", rel: "nofollow noopener noreferrer", onClick: (e: React.MouseEvent<HTMLAnchorElement>) => { setMobileMenuOpen(false); void followGameEntry(e); } }
              : { onClick: (e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, item.href) };

            return (
              <li key={item.href} className={`border-b border-[rgba(62,200,216,0.16)] ${isActive ? 'bg-[#ff9408] text-[#1a1204]' : ''}`}>
                <Tag
                  href={item.href}
                  {...linkProps}
                  className="block w-full px-6 py-4 text-base no-underline"
                >
                  {item.label}
                </Tag>
              </li>
            );
          })}
          <li className="border-t border-[rgba(62,200,216,0.16)] px-6 py-4 text-white"><UnifiedAccount /></li>
        </ul>
      </nav>
    </header>
  );
}
