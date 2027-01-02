import SubpageLayout from '@/components/SubpageLayout';
import ClientDownloads, { packages, version } from '@/components/ClientDownloads';
import { getLocale } from '@/i18n/get-locale';
import { pageMetadata } from '@/i18n/seo';

const text = {
  zh: {
    title: 'RERA21 客户端下载',
    description: '下载 RERA21 开源红警引擎，选择 Windows、macOS、Linux、Android 或 iOS 版本，了解如何导入正版《红色警戒 2》和《尤里的复仇》资源。',
    install: '选择适合设备的安装包',
    steps: [
      'Windows x64 请先完整解压 ZIP。Linux x64 请解压 tar.gz，再运行包内的客户端。',
      '在苹果菜单中打开“关于本机”。芯片为 Apple M 系列请选择 Apple Silicon，处理器为 Intel 请选择 Intel。下载后打开 DMG，将应用拖到“应用程序”。',
      '在电脑上可自动查找游戏文件或手动选择目录。在手机或平板上，请从文件中导入已有的游戏资源。玩《尤里的复仇》还需要《红色警戒 2》的基础资源。',
    ],
    faq: [
      ['搜索“红色警戒重制版正版下载”，能在这里获得原版游戏吗？', '这里提供 RA2WEB 团队独立开发的 RERA21 引擎，安装包不含商业游戏资源。请通过 EA 或授权商店获取原版游戏。'],
      ['搜索“尤里的复仇重制版正版下载”，还要装第二个客户端吗？', '同一个客户端可管理两套资源。导入原版和资料片后，在客户端内切换模式即可。RERA21 与 EA 无隶属关系。'],
      ['“开源红警”和“开源尤里的复仇”开放了哪些内容？', 'RERA21 的引擎代码采用 MIT 许可证。原作的图像、声音和战役文件仍归各自权利人所有。'],
    ],
    more: '查看桌面版发布记录与文件校验值',
  },
  en: {
    title: 'RERA21 client downloads',
    description: 'Get the RERA21 engine for Windows, macOS, Linux, Android or iOS and learn how to import your Red Alert 2 and Yuri’s Revenge files.',
    install: 'Choose a package for your device',
    steps: [
      'On Windows x64, fully extract the ZIP. On Linux x64, extract the tar.gz archive before running the client.',
      'On a Mac, open About This Mac. Choose Apple Silicon for an Apple M-series chip or Intel for an Intel processor. Open the DMG and drag the app to Applications.',
      'On desktop, scan for game files or select your installation folder. On mobile, use the file picker to import your game files. Yuri’s Revenge also needs the base Red Alert 2 files.',
    ],
    faq: [
      ['Is the original game included?', 'RA2WEB develops RERA21 independently of EA. Get the original games from EA or an authorized store.'],
      ['Do I need separate clients?', 'One client manages both games. Once you import the base game and expansion, you can switch modes.'],
      ['What is open source?', 'The MIT license covers RERA21 engine code. The original art, audio and campaign files belong to their respective owners.'],
    ],
    more: 'Desktop release notes and checksums',
  },
};

export async function generateMetadata() {
  const locale = await getLocale();
  const copy = text[locale];
  return pageMetadata('/download/', locale, { title: `${copy.title} | RA2WEB`, description: copy.description });
}

export default async function DownloadPage() {
  const locale = await getLocale();
  const copy = text[locale];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'RERA21',
    softwareVersion: version.slice(1),
    applicationCategory: 'GameApplication',
    operatingSystem: [...new Set(packages.map(p => p.os))],
    downloadUrl: packages.map(p => p.url),
    license: 'https://opensource.org/license/mit',
    description: copy.description,
  };
  return (
    <SubpageLayout title={copy.title}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className="mx-auto max-w-3xl text-[#172332] leading-7">
        <h2 className="mb-5 text-xl font-bold">{copy.install} · {version}</h2>
        <ClientDownloads locale={locale} />
        <ul className="my-6 list-disc space-y-2 pl-5">{copy.steps.map(step => <li key={step}>{step}</li>)}</ul>
        <a className="font-bold text-[#8a4100] underline" href={`https://github.com/ra2web/RERA21/releases/tag/${version}`}>{copy.more}</a>
        {copy.faq.map(([question, answer]) => (
          <section className="mt-7 border-t border-slate-300 pt-5" key={question}>
            <h2 className="mb-2 text-lg font-bold">{question}</h2>
            <p>{answer}</p>
          </section>
        ))}
      </article>
    </SubpageLayout>
  );
}
