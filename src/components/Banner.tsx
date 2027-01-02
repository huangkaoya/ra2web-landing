"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useI18n } from '@/i18n/LocaleProvider';
import { fill } from '@/i18n/format';
import GameEntryLink from './GameEntryLink';
import { BILIBILI_TOY_URL, YURI_WEB_PLAY_URL, rera21WebPlayUrl } from '@/lib/rera21';

const SLIDE_IMAGES = [
  "/img/Slider-img1b.jpg",
  "/img/Slider-img3b.jpg",
  "/img/Slider-img2b.jpg",
];

const ctaPrimary =
  'inline-flex min-h-12 w-full items-center justify-center bg-[#ff9408] px-4 py-3 text-center text-base font-bold leading-snug text-[#1a1204] transition-colors hover:bg-[#ffb444]';
const ctaGhost =
  'inline-flex min-h-12 w-full items-center justify-center border border-[rgba(62,200,216,0.45)] px-4 py-3 text-center text-base font-bold leading-snug text-[#d7eef3] transition-colors hover:border-[#ff9408] hover:text-[#ff9408]';

export default function Banner() {
  const { m, locale } = useI18n();
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = m.banner.slides.map((slide, index) => ({
    image: SLIDE_IMAGES[index],
    ...slide,
  }));

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section
      className="cmd-grid relative overflow-hidden pt-[72px] text-white"
      id="home"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(62,200,216,0.12),transparent_42%),radial-gradient(circle_at_left,rgba(255,148,8,0.08),transparent_36%)]" />
      <div className="container relative mx-auto max-w-[1100px] px-4 py-10 md:py-16">
        <div className="flex flex-col items-stretch gap-10 lg:flex-row lg:items-center">
          <div className="min-w-0 lg:w-[46%]">
            <p className="cmd-kicker mb-3">{m.banner.kicker}</p>
            <p className="mb-2 text-sm font-semibold text-[#ff9408]">{m.banner.welcome}</p>
            <h1 className="mb-4 text-4xl font-semibold leading-tight md:text-5xl">{m.banner.heading}</h1>
            <p className="mb-4 text-base leading-7 text-[#c5d4e0] md:text-lg">{m.banner.intro}</p>
            <p className="mb-6 border-l-2 border-[#3ec8d8] pl-3 text-sm leading-6 text-[#3ec8d8]">{m.banner.platforms}</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={rera21WebPlayUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className={ctaPrimary}
              >
                {m.banner.playRera}
              </a>
              <GameEntryLink rel="nofollow" className={ctaPrimary}>
                {m.banner.playNow}
              </GameEntryLink>
              <a href="#launchpad" className={ctaGhost}>
                {m.banner.download}
              </a>
              <a
                href={YURI_WEB_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={ctaGhost}
              >
                {m.banner.playYuri}
              </a>
              <a
                href={BILIBILI_TOY_URL}
                target="_blank"
                rel="nofollow noopener noreferrer"
                className={ctaGhost}
              >
                {m.banner.reliable}
              </a>
              <GameEntryLink rel="nofollow" className={ctaGhost}>
                {m.banner.stable}
              </GameEntryLink>
            </div>
          </div>

          <div className="relative min-w-0 w-full lg:w-[54%]">
            <div className="cmd-panel overflow-hidden">
              <div className="flex items-center justify-between border-b border-[rgba(62,200,216,0.22)] px-4 py-2 font-mono text-[11px] tracking-widest text-[#3ec8d8]">
                <span>LIVE FEED</span>
                <span>RA2WEB // HUD</span>
              </div>
              <div className="relative overflow-hidden" style={{ paddingBottom: '62%' }}>
                {slides.map((slide, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'z-10 opacity-100' : 'z-0 opacity-0'}`}
                    aria-hidden={index !== currentSlide}
                  >
                    <Image
                      src={slide.image}
                      alt=""
                      fill
                      className="object-cover"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-[#0a1628]/80 p-4">
                      <p className="text-lg font-semibold">
                        {slide.title}
                        <span className="mt-1 block text-sm font-normal text-[#ff9408]">{slide.subtitle}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 flex justify-center gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-3 w-3 transition-colors ${index === currentSlide ? 'bg-[#ff9408]' : 'bg-[#3a5368]'}`}
                  aria-label={fill(m.banner.goToSlide, { n: index + 1 })}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
