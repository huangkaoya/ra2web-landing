"use client";

import SubpageLayout from '@/components/SubpageLayout';
import { useI18n } from '@/i18n/LocaleProvider';
import { fill } from '@/i18n/format';

export default function PatchNotes() {
  const { m } = useI18n();
  const patchNotes = m.patchNotes;

  return (
    <SubpageLayout title={patchNotes.title}>
      <div className="space-y-6">
        <h2 className="mb-8 text-center text-3xl font-semibold text-white">{patchNotes.heading}</h2>
        <div className="mx-auto mb-12 h-[2px] w-64 bg-[#ff9408]"></div>
        
        <div className="space-y-10">
          {patchNotes.entries.map((patch, index) => (
            <div key={patch.version} className="border-b border-[rgba(62,200,216,0.22)] pb-8 last:border-0">
              <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between">
                <h3 className="text-xl font-bold text-white">
                  {fill(patchNotes.version, { version: patch.version })}
                  <span className="ml-2 text-sm font-normal text-[#9eb1c3]">({patch.date})</span>
                </h3>
                {index === 0 && (
                  <span className="mt-2 md:mt-0 inline-block bg-[#ff9408] text-white text-xs font-bold px-3 py-1 rounded-full">
                    {patchNotes.latest}
                  </span>
                )}
              </div>
              
              <ul className="list-disc pl-5 space-y-2">
                {patch.changes.map((change) => (
                  <li key={change} className="text-[#c5d4e0]">
                    {change}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </SubpageLayout>
  );
}
