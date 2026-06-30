import type { Metadata } from "next";

import { ResearchCard } from "@/components/research/ResearchCard";
import { PageHero } from "@/components/sections/PageHero";
import { researchPageContent } from "@/content/pages";
import { researchItems } from "@/content/research";
import { buildMetadata } from "@/lib/metadata";
import { ensureLocale, t } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata("research", ensureLocale(locale));
}

export default async function ResearchPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  const locale = ensureLocale(localeParam);

  return (
    <div className="route-panel">
      <PageHero
        eyebrow={t(researchPageContent.hero.eyebrow, locale)}
        title={t(researchPageContent.hero.title, locale)}
        subtitle={t(researchPageContent.hero.subtitle, locale)}
      />
      <section className="section-tight pt-0">
        <div className="container grid gap-5">
          {researchItems.map((item) => (
            <ResearchCard item={item} key={item.slug} locale={locale} />
          ))}
        </div>
      </section>
    </div>
  );
}
