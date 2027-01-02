import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { getLocaleContext } from "@/i18n/get-locale";
import { getMessages } from "@/i18n/messages";
import { htmlLang } from "@/i18n/format";
import { pageMetadata, SITE_ORIGIN } from "@/i18n/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { locale, pathname } = await getLocaleContext();
  const m = getMessages(locale);
  const metadataBase = new URL(SITE_ORIGIN);
  if (pathname === "/") {
    return { metadataBase, ...pageMetadata(pathname, locale, m.meta) };
  }

  const pages: Record<string, { title: string; description: string }> = {
    "/news/": { title: m.news.title, description: m.meta.pages.news },
    "/download/": { title: locale === "zh" ? "RERA21 客户端下载" : "RERA21 client downloads", description: m.meta.pages.download },
    "/patch-notes/": { title: m.patchNotes.title, description: m.meta.pages.patchNotes },
    "/privacy/": { title: m.privacy.title, description: m.meta.pages.privacy },
    "/cookies/": { title: m.cookies.title, description: m.meta.pages.cookies },
    "/tos/": { title: m.tos.title, description: m.meta.pages.tos },
  };
  const page = pages[pathname];
  if (!page) return { metadataBase };

  return {
    metadataBase,
    ...pageMetadata(pathname, locale, { ...page, title: `${page.title} | RA2WEB` }),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale } = await getLocaleContext();
  const messages = getMessages(locale);

  return (
    <html lang={htmlLang(locale)} suppressHydrationWarning>
      <head>
        <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LocaleProvider locale={locale} messages={messages}>
          {children}
        </LocaleProvider>
        <Script src="/api/account/widget.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
