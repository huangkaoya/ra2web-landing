'use client';

import { useI18n } from '@/i18n/LocaleProvider';
import { RERA21_RELEASE_URL } from '@/lib/rera21';

export default function InstallGuide() {
  const { m } = useI18n();

  return (
    <section id="install" className="scroll-mt-24 bg-[#0a1628] py-16 text-[#e8f1f8]">
      <div className="container mx-auto max-w-[1100px] px-4">
        <p className="cmd-kicker mb-3 text-center">FIELD MANUAL</p>
        <h2 className="mb-4 text-center text-3xl font-semibold md:text-4xl">{m.install.title}</h2>
        <p className="mx-auto mb-10 max-w-3xl text-center leading-7 text-[#b9c7d4]">{m.install.intro}</p>
        <ol className="grid gap-4 md:grid-cols-3">
          {m.install.steps.map((step, index) => (
            <li key={step.title} className="cmd-panel flex h-full min-h-[240px] flex-col p-5">
              <span className="mb-3 font-mono text-sm text-[#3ec8d8]">0{index + 1}</span>
              <h3 className="mb-3 text-lg font-semibold text-white">{step.title}</h3>
              <p className="leading-7 text-[#b9c7d4]">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="cmd-panel mt-6 space-y-3 p-5 text-sm leading-7 text-[#b9c7d4]">
          <p>{m.install.saveNote}</p>
          <p>{m.install.dataNote}</p>
          <a className="inline-block font-semibold text-[#ff9408] underline underline-offset-4" href={RERA21_RELEASE_URL}>
            {m.install.more}
          </a>
        </div>
      </div>
    </section>
  );
}
