"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import LanguageSwitcher from './LanguageSwitcher';
import UnifiedAccount from './UnifiedAccount';
import { useI18n } from '@/i18n/LocaleProvider';
import { localizedPath } from '@/i18n/seo';
import { followGameEntry } from './GameEntryLink';
import { GAME_ENTRY_URL } from '@/lib/game-entry';

const SECTION_IDS = ['home', 'about', 'features', 'community', 'media', 'donate', 'play'];

export default function Navigation() {
  const { locale, m } = useI18n();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { href: '#home', label: m.nav.home },
    { href: '#features', label: m.nav.features },
    { href: '#community', label: m.nav.community },
    { href: '#media', label: m.nav.media },
    { href: localizedPath('/news/', locale), label: m.nav.news, isPageLink: true },
    { href: GAME_ENTRY_URL, label: m.nav.play, isExternal: true },
  ];

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.substring(1);
      const element = document.getElementById(targetId);
      if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: elementPosition - (isScrolled ? 56 : 102) - (window.innerWidth >= 768 ? 40 : 0), // 修正高度为102px (小版本为56px)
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
      
      // 设置header是否显示为较小版本
      setIsScrolled(scrollPosition > 50);

      // 滚动监听逻辑 - 判断哪个部分在视口内
      // 阈值为视口高度的40%
      const viewportHeight = window.innerHeight;
      const scrollThreshold = viewportHeight * 0.4;

      // 从底部向上遍历，找到第一个在阈值以上的section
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

      // 如果页面顶部，默认选中home
      if (scrollPosition < viewportHeight * 0.3) {
        currentSection = 'home';
      }

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    // 使用防抖处理滚动事件
    let timeoutId: NodeJS.Timeout | null = null;
    const debouncedScrollHandler = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(handleScroll, 50);
    };

    window.addEventListener('scroll', debouncedScrollHandler, { passive: true });
    handleScroll(); // 初始检查

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      window.removeEventListener('scroll', debouncedScrollHandler);
    };
  }, []);

  return (
    <header className="w-full fixed top-0 left-0 z-50 transition-all duration-500 ease-in-out h-[56px] md:h-auto bg-black/50">
      <div className="h-full w-full">
        <div className="container mx-auto px-4 max-w-[1100px] h-full flex justify-between items-center">
          {/* 在移动设备上固定小尺寸，在桌面设备上根据滚动状态变化 */}
          <Link 
            href={`${localizedPath('/', locale)}#home`}
            onClick={(e) => handleNavClick(e, '#home')} 
            className={`site-logo shrink-0 bg-contain bg-no-repeat bg-left-top w-[106px] h-[50px] mt-[3px] md:transition-all md:duration-500 ${isScrolled ? 'md:w-[106px] md:h-[50px] md:mt-[3px]' : 'md:w-[158px] md:h-[75px] md:mt-[15px]'}`}
            style={{ backgroundImage: "url('/img/logo.png')" }}
            aria-label={m.nav.logoAria}
          />

          <div className="md:hidden absolute top-0 right-[55px] h-[56px] flex items-center">
            <LanguageSwitcher />
          </div>

          <button 
            onClick={toggleMenu} 
            className={`md:hidden text-white focus:outline-none ${mobileMenuOpen ? 'bg-[#e3860e]' : 'bg-[#ff9408]'} w-[55px] h-[56px] flex items-center justify-center transition-colors absolute top-0 right-0`}
            aria-label={mobileMenuOpen ? m.nav.closeMenu : m.nav.openMenu}
          >
            {mobileMenuOpen ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            )}
          </button>

          {/* 桌面端导航。中文可以在任意字间断行，语言切换挤占宽度后 flex 收缩会把标签折成两行，所以标签不换行、不收缩。 */}
          <div className="hidden md:flex md:items-center md:shrink-0 md:ml-auto">
          <nav className="flex items-center">
            <ul className="md:flex md:flex-row md:flex-nowrap list-none m-0">
              {navItems.map((item) => {
                const sectionId = item.href.startsWith('#') ? item.href.substring(1) : null;
                const isActive = sectionId === activeSection;
                const Tag = item.isPageLink ? Link : 'a';
                const linkProps = item.isExternal 
                  ? { target: "_blank", rel: "nofollow noopener noreferrer", onClick: (e: React.MouseEvent<HTMLAnchorElement>) => { void followGameEntry(e); } } 
                  : { onClick: (e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, item.href) }; 

                return (
                  <li 
                    key={item.href} 
                    className={`m-0 p-0 relative shrink-0 transition-all duration-500 group ${isActive ? 'active' : ''} ${isScrolled ? 'h-[56px]' : 'h-[102px]'}`}
                  >
                    <Tag
                      href={item.href}
                      {...linkProps}
                      className={`relative flex items-center justify-center whitespace-nowrap font-normal font-['Open_Sans'] text-base text-white no-underline h-full transition-all duration-300 
                        ${isScrolled 
                          ? 'md:py-[16px] md:px-2 lg:px-6 xl:px-8' 
                          : 'md:pt-[30px] md:pb-[30px] md:px-2 lg:pt-[30px] lg:pb-[30px] lg:px-6 xl:pt-[42px] xl:pb-[33px] xl:px-8'
                        }`}
                    >
                      {item.label}
                      <span 
                        className={`absolute inset-0 z-[-10] border-b-[5px] border-[#ff9000] transition-opacity duration-500 bg-gradient-to-b from-[#57120d] to-[#FF5722] opacity-0 group-hover:opacity-100 ${isActive ? '!opacity-100' : ''}`}
                      />
                    </Tag>
                  </li>
                );
              })}
            </ul>
          </nav>
          <LanguageSwitcher className="ml-3 shrink-0" />
          </div>
        </div>
      </div>

      <div className="hidden md:flex justify-end container mx-auto px-4 max-w-[1100px] py-1 border-t border-white/10">
        <UnifiedAccount />
      </div>

      {/* 移动导航菜单 */}
      <nav 
        className={`md:hidden fixed top-[56px] left-0 w-full bg-black/95 shadow-lg transition-all duration-300 ease-in-out z-40 ${
          mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        style={{ maxHeight: mobileMenuOpen ? '80vh' : '0', overflow: 'auto' }}
      >
        <ul className="flex flex-col list-none m-0">
          {navItems.map((item) => {
            const sectionId = item.href.startsWith('#') ? item.href.substring(1) : null;
            const isActive = sectionId === activeSection;
            const Tag = item.isPageLink ? Link : 'a';
            const linkProps = item.isExternal 
              ? { target: "_blank", rel: "nofollow noopener noreferrer", onClick: (e: React.MouseEvent<HTMLAnchorElement>) => { setMobileMenuOpen(false); void followGameEntry(e); } } 
              : { onClick: (e: React.MouseEvent<HTMLAnchorElement>) => handleNavClick(e, item.href) };

            return (
              <li 
                key={item.href} 
                className={`w-full border-b border-gray-700 last:border-b-0 ${isActive ? 'bg-[#ff9000]' : ''}`}
              >
                <Tag
                  href={item.href}
                  {...linkProps}
                  className={`block w-full py-4 px-6 text-white font-normal font-['Open_Sans'] text-base no-underline hover:bg-[#333] transition-colors duration-200`}
                >
                  {item.label}
                </Tag>
              </li>
            );
          })}
          <li className="px-6 py-4 text-white border-t border-gray-700"><UnifiedAccount /></li>
        </ul>
      </nav>
    </header>
  );
}
