import type { Metadata } from "next";

import { AwardsExplorer } from "@/components/awards/AwardsExplorer";
import { PageHero } from "@/components/sections/PageHero";
import { awards } from "@/content/awards";
import { awardsPageContent } from "@/content/pages";
import { buildMetadata } from "@/lib/metadata";
import { ensureLocale, t } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata("awards", ensureLocale(locale));
}

export default async function AwardsPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  const locale = ensureLocale(localeParam);

  return (
    <div className="route-panel">
      <PageHero
        eyebrow={t(awardsPageContent.hero.eyebrow, locale)}
        title={t(awardsPageContent.hero.title, locale)}
        subtitle={t(awardsPageContent.hero.subtitle, locale)}
      />
      <section className="section-tight pt-0">
        <div className="container">
          <AwardsExplorer awards={awards} locale={locale} />
        </div>
      </section>
    </div>
  );
}
