"use client";

import { useI18n } from '@/i18n/LocaleProvider';
import { localizedPath } from '@/i18n/seo';

export default function UnifiedAccount() {
  const { locale } = useI18n();
  const returnTo = encodeURIComponent(localizedPath('/', locale));
  return (
    <div data-unified-account className="text-white justify-center">
      <a href={`/api/account/login?returnTo=${returnTo}`}>{locale === 'zh' ? '登录 / 注册' : 'Sign in / Register'}</a>
    </div>
  );
}
