"use client";

import FooterContent from './FooterContent';
import { useI18n } from '@/i18n/LocaleProvider';
import { GAME_ENTRY_HREF } from '@/lib/game-entry';

export default function Footer() {
  const { m } = useI18n();
  return (
    <section 
      id="play" 
      className="text-white bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url("/img/Get-bg.jpg")' }}
    >
      <div className="Center container mx-auto max-w-[1100px] text-center py-28">
        <h2 className="text-5xl md:text-[57px] font-normal uppercase leading-[60px] font-['Oswald',sans-serif]">{m.footer.playNow}</h2>
        <p className="py-6"></p>
        <div className="w-64 h-[2px] bg-[#ff9408] mx-auto"></div>
        <div className="py-6">
          <a 
            href={GAME_ENTRY_HREF} 
            target="_blank" 
            rel="nofollow" 
            className="launch_game inline-block"
          >
            <span className="logo block w-[316px] h-[150px] bg-[url('/img/cd-logo.png')] bg-no-repeat mx-auto my-6 hover:filter hover:brightness-110 hover:drop-shadow-[0_0_20px_red] transition-all"></span>
          </a>
        </div>
      </div>
      <footer className="w-full text-center bg-black/60">
        <FooterContent />
      </footer>
    </section>
  );
} 