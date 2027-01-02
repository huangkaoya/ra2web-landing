'use client';

import { useI18n } from '@/i18n/LocaleProvider';

export default function Faq() {
  const { m } = useI18n();

  return (
    <section id="faq" className="scroll-mt-24 border-y border-[rgba(62,200,216,0.22)] bg-[#0d2033] py-16 text-[#e8f1f8]">
      <div className="container mx-auto max-w-[1100px] px-4">
        <p className="cmd-kicker mb-3 text-center">BRIEFING</p>
        <h2 className="mb-4 text-center text-3xl font-semibold md:text-4xl">{m.faq.title}</h2>
        <p className="mx-auto mb-10 max-w-3xl text-center leading-7 text-[#b9c7d4]">{m.faq.intro}</p>
        <div className="grid gap-4 md:grid-cols-2">
          {m.faq.items.map((item) => (
            <article key={item.q} className="cmd-panel flex h-full flex-col p-5">
              <h3 className="mb-3 text-lg font-semibold leading-7 text-white">{item.q}</h3>
              <p className="leading-7 text-[#b9c7d4]">{item.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
