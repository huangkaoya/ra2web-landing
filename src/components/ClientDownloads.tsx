import type { Locale } from '@/i18n/types';

export const version = 'v0.0.5';
const root = `https://dl.rera21.com/releases/${version}/RERA21-${version}-`;
export const packages = [
  { os: 'Windows', arch: 'x64', file: 'windows-x64.zip' },
  { os: 'macOS', arch: 'Apple Silicon', file: 'macos-arm64.dmg' },
  { os: 'macOS', arch: 'Intel', file: 'macos-x64.dmg' },
  { os: 'Linux', arch: 'x64', file: 'linux-x64.tar.gz' },
  { os: 'Android', arch: '9+ · ARM64 · APK', file: 'Android-arm64-v8a.apk' },
  { os: 'iOS', arch: '16+ · IPA', file: 'iOS-arm64-unsigned.ipa' },
].map(({ os, arch, file }) => ({ os, arch, url: root + file }));

export default function ClientDownloads({ locale }: { locale: Locale }) {
  return (
    <div className="mx-auto grid max-w-3xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {packages.map(({ os, arch, url }) => (
        <a key={url} href={url} download
          className="flex min-h-16 flex-col items-center justify-center bg-[#ff9408] px-3 py-2 text-[#172332] transition-colors hover:bg-[#ffb444] focus-visible:outline-2 focus-visible:outline-offset-4">
          <strong className="text-lg">{os}</strong>
          <span className="text-sm">{arch}</span>
        </a>
      ))}
      <p className="col-span-full text-center text-sm">
        {locale === 'zh'
          ? '安装包不含游戏资源。Android 和 iOS 为测试版，iOS 的 IPA 未签名，需自行签名后安装。'
          : 'Game files are not included. Android and iOS are test builds. Sign the unsigned IPA before installing it.'}
      </p>
    </div>
  );
}
