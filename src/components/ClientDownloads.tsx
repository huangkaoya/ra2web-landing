import type { Locale } from '@/i18n/types';
import { packages, version } from '@/lib/rera21';

export { packages, version };

export default function ClientDownloads({
  locale,
  group,
}: {
  locale: Locale;
  group?: 'desktop' | 'mobile';
}) {
  const items = group ? packages.filter((item) => item.group === group) : packages;
  const columns = group ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';
  const note =
    group === 'desktop'
      ? locale === 'zh'
        ? '安装包不含游戏资源。Windows 与 Linux 请先完整解压后再运行。'
        : 'Game files are not included. Extract the Windows and Linux archives before launching.'
      : group === 'mobile'
        ? locale === 'zh'
          ? '安装包不含游戏资源。Android 与 iOS 为测试版，iOS 的 IPA 未签名，需自行签名后安装。'
          : 'Game files are not included. Android and iOS are test builds. Sign the unsigned IPA before installing it.'
        : locale === 'zh'
          ? '安装包不含游戏资源。Android 与 iOS 为测试版，iOS 的 IPA 未签名，需自行签名后安装。'
          : 'Game files are not included. Android and iOS are test builds. Sign the unsigned IPA before installing it.';

  return (
    <div className={`grid gap-3 ${columns}`}>
      {items.map(({ os, arch, url }) => (
        <a
          key={url}
          href={url}
          className="flex min-h-[88px] flex-col items-center justify-center border border-[#ff9408] bg-[#ff9408] px-3 py-3 text-center text-[#1a1204] transition-colors hover:bg-[#ffb444] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3ec8d8]"
        >
          <strong className="text-lg leading-tight">{os}</strong>
          <span className="mt-1 text-sm leading-snug">{arch}</span>
        </a>
      ))}
      <p className="col-span-full text-center text-sm leading-6 text-[#9eb1c3]">{note}</p>
    </div>
  );
}
