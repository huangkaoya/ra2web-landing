"use client";

import Image from 'next/image';
import { useI18n } from '@/i18n/LocaleProvider';

const FEATURE_META = [
  { id: "Card1", accent: "#3aa4d8", iconUrl: "/img/xplatform-icn.png" },
  { id: "Card2", accent: "#ff9408", iconUrl: "/img/network-icn.png" },
  { id: "Card3", accent: "#c04a3b", iconUrl: "/img/modern-icn.png" },
  { id: "Card4", accent: "#8ea0ad", iconUrl: "/img/mod-icn.png" },
];

export default function Features() {
  const { m } = useI18n();
  const featureItems = FEATURE_META.map((meta, index) => ({
    ...meta,
    ...m.features.items[index],
  }));

  return (
    <section 
      id="features" 
      className="relative scroll-mt-24 overflow-hidden bg-[#0a1628] py-16 text-white"
    >
      <div className="container relative mx-auto px-4 max-w-[1100px]">
        <p className="cmd-kicker mb-3 text-center">SYSTEMS</p>
        <h2 className="mb-8 text-center text-3xl font-semibold md:text-4xl">{m.features.title}</h2>
        
        <div className="Featureside w-full pb-4">
          <ul className="grid list-none grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {featureItems.map((item) => (
              <li 
                key={item.id} 
                className="cmd-panel group relative flex h-full min-h-[340px] flex-col overflow-hidden px-5 pb-8 pt-9 text-center transition-all duration-300 hover:border-[#ff9408]"
              >
                <span className="absolute left-0 top-0 h-[3px] w-full" style={{ backgroundColor: item.accent }}></span>
                <span className="absolute inset-x-7 top-0 h-24 opacity-15 blur-2xl transition-opacity duration-300 group-hover:opacity-25" style={{ backgroundColor: item.accent }}></span>
                
                <div className="relative mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-[4px] border border-white/10 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <span className="absolute h-16 w-16 rounded-full opacity-20 blur-xl" style={{ backgroundColor: item.accent }}></span>
                  <Image
                    src={item.iconUrl}
                    alt=""
                    width={76}
                    height={76}
                    className="relative h-[76px] w-[76px] object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.35)]"
                  />
                </div>

                <div className="relative">
                  <h3 className="mb-4 flex min-h-14 items-center justify-center text-[20px] font-semibold leading-7 text-white">{item.title}</h3>
                  <div className="mx-auto mb-5 h-px w-12" style={{ backgroundColor: item.accent }}></div>
                  <p className="text-[15px] leading-7 text-[#c2ced9]">
                    {item.description}
                  </p>
                </div>

                <div className="absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
} 
