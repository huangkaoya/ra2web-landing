"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useI18n } from '@/i18n/LocaleProvider';
import { fill } from '@/i18n/format';
import GameEntryLink from './GameEntryLink';

const SLIDE_IMAGES = [
  "/img/Slider-img1b.jpg",
  "/img/Slider-img3b.jpg",
  "/img/Slider-img2b.jpg",
];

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
    <div 
      className="text-white pt-[56px] md:pt-[102px] bg-cover bg-center bg-no-repeat" 
      style={{ backgroundImage: 'url("/img/Banner-bg.jpg")' }}
      id="home"
    >
      <div className="container mx-auto px-4 py-8 md:py-16 max-w-[1100px]">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Left Side - Welcome Text */}
          <div className="lg:w-2/5 mb-8 lg:mb-0 lg:pr-8">
            <p className="mb-2 text-lg font-bold text-[#ff9000]">{m.banner.welcome}</p>
            <h1 className="mb-6 text-4xl font-bold md:text-5xl">{m.banner.heading}</h1>
            <p className="mb-8 text-xl">{m.banner.intro}</p>
            <a
              href="https://web.youlidefuchou.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mb-4 inline-flex min-h-12 max-w-full items-center justify-center bg-[#ffd365] px-6 py-3 text-center text-lg leading-snug font-bold text-[#281700] shadow-[0_0_20px_#ff900055] transition-colors hover:bg-[#ffe292] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd365]"
            >
              {m.banner.playYuri}
            </a>
            <div className="flex flex-wrap gap-4">
              <GameEntryLink
                rel="nofollow"
                className="inline-flex items-center justify-center whitespace-nowrap bg-[#ff9000] hover:bg-[#e3860e] text-white font-bold py-3 px-8 text-lg transition-colors duration-300"
              >
                {m.banner.playNow}
              </GameEntryLink>
              <a
                href="https://www.bilibili.com/toy/m7OYj6aBWZJxSY4I"
                target="_blank"
                rel="nofollow noopener noreferrer"
                className="inline-flex items-center justify-center whitespace-nowrap bg-white text-[#c45a00] hover:bg-[#ff9000] hover:text-white font-bold py-3 px-8 text-lg shadow-[0_0_0_2px_#ff9000] transition-colors duration-300"
              >
                {m.banner.reliable}
              </a>
              <GameEntryLink
                rel="nofollow"
                className="inline-flex items-center justify-center whitespace-nowrap border border-white hover:border-[#ff9000] hover:text-[#ff9000] text-white font-bold py-3 px-8 text-lg transition-colors duration-300"
              >
                {m.banner.stable}
              </GameEntryLink>
              <a href="#rera21" className="inline-flex items-center border border-white px-6 py-3 text-lg font-bold hover:border-[#ff9000] hover:text-[#ff9000]">
                {locale === 'zh' ? '桌面客户端下载' : 'Desktop downloads'}
              </a>
            </div>
          </div>
          
          {/* Right Side - Slider - 调整为更大比例 */}
          <div className="lg:w-3/5 w-full relative">
            <div className="slider-container overflow-hidden shadow-2xl relative lg:-mr-6" style={{ paddingBottom: '62%' }}>
              {slides.map((slide, index) => (
                <div 
                  key={index}
                  className={`slider-item transition-opacity duration-1000 absolute inset-0 ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                  aria-hidden={index !== currentSlide}
                >
                  <Image
                    src={slide.image}
                    alt=""
                    fill
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-black/70 text-white p-4">
                    <p className="text-xl font-bold">{slide.title} <span className="text-sm font-normal block text-[#ff9000]">{slide.subtitle}</span></p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Slider Navigation Dots */}
            <div className="slider-dots flex justify-center mt-4 space-x-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-4 h-4 rounded-full transition-colors duration-300 ${index === currentSlide ? 'bg-[#ff9000]' : 'bg-gray-400'}`}
                  aria-label={fill(m.banner.goToSlide, { n: index + 1 })}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
