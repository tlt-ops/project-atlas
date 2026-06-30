import { notFound } from "next/navigation";

import { AmbientAudio } from "@/components/layout/AmbientAudio";
import { Footer } from "@/components/layout/Footer";
import { IntroLoader } from "@/components/layout/IntroLoader";
import { Navbar } from "@/components/layout/Navbar";
import { AcademicCompanion } from "@/components/mascot/AcademicCompanion";
import { Analytics } from "@/components/providers/Analytics";
import { HtmlLangSync } from "@/components/providers/HtmlLangSync";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { FloatingChat } from "@/components/chat/FloatingChat";
import { locales, siteConfig } from "@/content/site";
import type { Locale } from "@/content/types";
import { isLocale } from "@/lib/i18n";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam as Locale;

  return (
    <ThemeProvider>
      <HtmlLangSync locale={locale} />
      <script
        dangerouslySetInnerHTML={{
          __html: `try{if(sessionStorage.getItem(${JSON.stringify(siteConfig.introStorageKey)})==="true"){document.documentElement.dataset.introPlayed="true";}}catch{}`
        }}
      />
      <IntroLoader locale={locale} />
      <div className="app-shell" lang={locale}>
        <Navbar locale={locale} />
        <main className="page-main">{children}</main>
        <Footer locale={locale} />
        <FloatingChat locale={locale} />
        <AmbientAudio locale={locale} />
        <AcademicCompanion />
        <Analytics />
      </div>
    </ThemeProvider>
  );
}
