'use client';

import { useState } from 'react';
import ClientDownloads from './ClientDownloads';
import GameEntryLink from './GameEntryLink';
import { useI18n } from '@/i18n/LocaleProvider';
import {
  BILIBILI_TOY_URL,
  YURI_WEB_PLAY_URL,
  rera21WebPlayUrl,
} from '@/lib/rera21';

type TabId = 'web' | 'desktop' | 'mobile';

export default function Launchpad() {
  const { m, locale } = useI18n();
  const [tab, setTab] = useState<TabId>('web');
  const tabs: { id: TabId; label: string }[] = [
    { id: 'web', label: m.launchpad.tabWeb },
    { id: 'desktop', label: m.launchpad.tabDesktop },
    { id: 'mobile', label: m.launchpad.tabMobile },
  ];

  const webCards = [
    {
      title: m.launchpad.reraWebTitle,
      body: m.launchpad.reraWebBody,
      href: rera21WebPlayUrl(locale),
      external: true,
    },
    {
      title: m.launchpad.yuriTitle,
      body: m.launchpad.yuriBody,
      href: YURI_WEB_PLAY_URL,
      external: true,
    },
    {
      title: m.launchpad.biliTitle,
      body: m.launchpad.biliBody,
      href: BILIBILI_TOY_URL,
      external: true,
    },
  ];

  return (
    <section id="launchpad" className="scroll-mt-24 border-y border-[rgba(62,200,216,0.22)] bg-[#0d2033] py-16 text-[#e8f1f8]">
      <div className="container mx-auto max-w-[1100px] px-4">
        <p className="cmd-kicker mb-3 text-center">PLATFORM MATRIX</p>
        <h2 className="mb-4 text-center text-3xl font-semibold tracking-wide md:text-4xl">{m.launchpad.title}</h2>
        <p className="mx-auto mb-8 max-w-3xl text-center leading-7 text-[#b9c7d4]">{m.launchpad.intro}</p>

        <div className="mx-auto mb-8 grid max-w-xl grid-cols-3 gap-2" role="tablist" aria-label={m.launchpad.title}>
          {tabs.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`flex min-h-11 items-center justify-center border px-2 py-2 text-center text-xs font-semibold leading-tight transition-colors sm:text-sm ${
                  active
                    ? 'border-[#ff9408] bg-[#ff9408] text-[#1a1204]'
                    : 'border-[rgba(62,200,216,0.35)] bg-transparent text-[#d5e4ef] hover:border-[#ff9408] hover:text-[#ff9408]'
                }`}
                onClick={() => setTab(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {tab === 'web' && (
          <div>
            <p className="mx-auto mb-6 max-w-3xl text-center text-sm leading-6 text-[#9eb1c3]">{m.launchpad.webLead}</p>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="cmd-panel flex h-full min-h-[220px] flex-col p-5">
                <h3 className="mb-3 text-xl font-semibold text-white">{m.launchpad.browserTitle}</h3>
                <p className="mb-5 flex-1 leading-7 text-[#b9c7d4]">{m.launchpad.browserBody}</p>
                <GameEntryLink className="inline-flex min-h-11 items-center justify-center bg-[#ff9408] px-5 py-2 font-bold text-[#1a1204] hover:bg-[#ffb444]">
                  {m.launchpad.open}
                </GameEntryLink>
              </article>
              {webCards.map((card) => (
                <article key={card.href} className="cmd-panel flex h-full min-h-[220px] flex-col p-5">
                  <h3 className="mb-3 text-xl font-semibold text-white">{card.title}</h3>
                  <p className="mb-5 flex-1 leading-7 text-[#b9c7d4]">{card.body}</p>
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center justify-center border border-[#3ec8d8] px-5 py-2 font-bold text-[#3ec8d8] hover:bg-[#3ec8d8] hover:text-[#0a1628]"
                  >
                    {m.launchpad.open}
                  </a>
                </article>
              ))}
            </div>
          </div>
        )}

        {tab === 'desktop' && (
          <div>
            <p className="mx-auto mb-6 max-w-3xl text-center text-sm leading-6 text-[#9eb1c3]">{m.launchpad.desktopLead}</p>
            <ClientDownloads locale={locale} group="desktop" />
          </div>
        )}

        {tab === 'mobile' && (
          <div>
            <p className="mx-auto mb-6 max-w-3xl text-center text-sm leading-6 text-[#9eb1c3]">{m.launchpad.mobileLead}</p>
            <ClientDownloads locale={locale} group="mobile" />
          </div>
        )}

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-6 text-[#9eb1c3]">{m.launchpad.notes}</p>
      </div>
    </section>
  );
}
