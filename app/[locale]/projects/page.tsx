import type { Metadata } from "next";

import { ProjectExplorer } from "@/components/project/ProjectExplorer";
import { NarrativeChapter } from "@/components/sections/NarrativeChapter";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { getNarrativeChapter } from "@/content/narrativeChapters";
import { projectPageContent } from "@/content/pages";
import { projects } from "@/content/projects";
import { buildMetadata } from "@/lib/metadata";
import { ensureLocale, t } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata("projects", ensureLocale(locale));
}

export default async function ProjectsPage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  const locale = ensureLocale(localeParam);
  const chapter = getNarrativeChapter("buildingSystems", locale);

  return (
    <div className="route-panel">
      <NarrativeChapter chapter={chapter} locale={locale} />

      <section className="narrative-support section-tight">
        <div className="container">
          <AnimatedSection className="mb-10 max-w-3xl" variant="fade">
            <p className="eyebrow mb-5">{t(projectPageContent.archive.eyebrow, locale)}</p>
            <h2 className="chapter-title">{t(projectPageContent.archive.title, locale)}</h2>
            <p className="section-copy mt-6">
              {t(projectPageContent.archive.body, locale)}
            </p>
          </AnimatedSection>
          <ProjectExplorer locale={locale} projects={projects} />
        </div>
      </section>
    </div>
  );
}
