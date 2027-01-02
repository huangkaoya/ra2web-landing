"use client";

import FooterContent from './FooterContent';
import { useI18n } from '@/i18n/LocaleProvider';
import GameEntryLink from './GameEntryLink';

export default function Footer() {
  const { m } = useI18n();
  return (
    <section 
      id="play" 
      className="cmd-grid scroll-mt-24 text-white"
    >
      <div className="Center container mx-auto max-w-[1100px] py-20 text-center">
        <p className="cmd-kicker mb-3">LAUNCH</p>
        <h2 className="text-4xl font-semibold md:text-5xl">{m.footer.playNow}</h2>
        <p className="py-6"></p>
        <div className="w-64 h-[2px] bg-[#ff9408] mx-auto"></div>
        <div className="py-6">
          <GameEntryLink
            rel="nofollow"
            className="launch_game inline-block"
          >
            <span className="logo block w-[316px] h-[150px] bg-[url('/img/cd-logo.png')] bg-no-repeat mx-auto my-6 hover:filter hover:brightness-110 hover:drop-shadow-[0_0_20px_red] transition-all"></span>
          </GameEntryLink>
        </div>
      </div>
      <footer className="w-full border-t border-[rgba(62,200,216,0.22)] bg-[#07111d] text-center">
        <FooterContent />
      </footer>
    </section>
  );
} 