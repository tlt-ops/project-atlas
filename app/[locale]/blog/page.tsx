import type { Metadata } from "next";

import { NarrativeChapter } from "@/components/sections/NarrativeChapter";
import { getNarrativeChapter } from "@/content/narrativeChapters";
import { buildMetadata } from "@/lib/metadata";
import { ensureLocale } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata("blog", ensureLocale(locale));
}

export default async function BlogPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  const locale = ensureLocale(localeParam);
  const chapter = getNarrativeChapter("meetingReality", locale);

  return (
    <div className="route-panel">
      <NarrativeChapter chapter={chapter} locale={locale} />
    </div>
  );
}
