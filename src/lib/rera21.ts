import type { Locale } from '@/i18n/types';

export const RERA21_VERSION = 'v0.0.5';
export const RERA21_RELEASE_URL = `https://github.com/ra2web/RERA21/releases/tag/${RERA21_VERSION}`;
export const RERA21_REPO_URL = 'https://github.com/ra2web/RERA21';
export const RERA21_SITE_URL = 'https://rera21.org/';
export const RERA21_ISSUES_URL = 'https://github.com/ra2web/RERA21/issues';
export const BILIBILI_TOY_URL = 'https://www.bilibili.com/toy/m7OYj6aBWZJxSY4I';
export const YURI_WEB_PLAY_URL = 'https://web.youlidefuchou.com/';

const PACKAGE_ROOT = `https://dl.rera21.com/releases/${RERA21_VERSION}/RERA21-${RERA21_VERSION}-`;

export const rera21Packages = [
  { id: 'windows', os: 'Windows', arch: 'x64', file: 'windows-x64.zip', group: 'desktop' },
  { id: 'macos-arm', os: 'macOS', arch: 'Apple Silicon', file: 'macos-arm64.dmg', group: 'desktop' },
  { id: 'macos-intel', os: 'macOS', arch: 'Intel', file: 'macos-x64.dmg', group: 'desktop' },
  { id: 'linux', os: 'Linux', arch: 'x64', file: 'linux-x64.tar.gz', group: 'desktop' },
  { id: 'android', os: 'Android', arch: 'ARM64 · APK', file: 'Android-arm64-v8a.apk', group: 'mobile' },
  { id: 'ios', os: 'iOS', arch: 'ARM64 · IPA', file: 'iOS-arm64-unsigned.ipa', group: 'mobile' },
] as const;

export const packages = rera21Packages.map(({ os, arch, file, group, id }) => ({
  id,
  os,
  arch,
  group,
  url: PACKAGE_ROOT + file,
}));

export const version = RERA21_VERSION;

export function rera21WebPlayUrl(locale: Locale): string {
  return locale === 'en' ? 'https://main.rera21.org/?lang=en' : 'https://main.rera21.org/?lang=zh';
}
