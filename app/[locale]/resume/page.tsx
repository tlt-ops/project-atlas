import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { ChapterHeader } from "@/components/sections/ChapterHeader";
import { NarrativeChapter } from "@/components/sections/NarrativeChapter";
import { Timeline } from "@/components/timeline/Timeline";
import { getNarrativeChapter } from "@/content/narrativeChapters";
import { getProfileName } from "@/content/profile";
import { getResumeMetricValue, resumeContent } from "@/content/resume";
import { timelineItems } from "@/content/timeline";
import { buildMetadata } from "@/lib/metadata";
import { resumePdfExists } from "@/lib/resume";
import { ensureLocale, t, tl } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata("resume", ensureLocale(locale));
}

export default async function ResumePage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  const locale = ensureLocale(localeParam);
  const hasResume = resumePdfExists();
  const chapter = getNarrativeChapter("lookingForward", locale);
  const profileName = getProfileName(locale);

  return (
    <div className="route-panel">
      <NarrativeChapter chapter={chapter} locale={locale} />

      <section className="narrative-support section-tight">
        <div className="container">
          <ChapterHeader
            label={t(resumeContent.support.label, locale)}
            title={t(resumeContent.support.title, locale)}
            subtitle={t(resumeContent.support.subtitle, locale)}
          />
          <div className="mb-8">
            {hasResume ? (
              <ButtonLink download href={resumeContent.download.file} icon="download">
                {t(resumeContent.download.label, locale)}
              </ButtonLink>
            ) : (
              <div className="case-panel max-w-lg p-5">
                <p className="font-bold">{t(resumeContent.download.missingTitle, locale)}</p>
                <p className="mt-2 text-sm text-[var(--muted)]">{t(resumeContent.download.missingHelp, locale)}</p>
              </div>
            )}
          </div>
          <article className="story-card p-7">
            <div className="relative z-10 grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
              <div>
                <p className="text-sm font-bold text-[var(--accent-2)]">{t(resumeContent.profileSummary.label, locale)}</p>
                <h2 className="mt-4 text-3xl font-semibold">{profileName}</h2>
                <p className="mt-5 text-base leading-8 text-[var(--muted)]">{t(resumeContent.profileSummary.body, locale)}</p>
              </div>
              <div className="flex flex-wrap content-start gap-2">
                {tl(resumeContent.profileSummary.skillGroups, locale).map((skill) => (
                  <span className="chip" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section-tight pt-0">
        <div className="container grid gap-5 md:grid-cols-3">
          {resumeContent.metrics.map((metric) => (
            <article className="surface rounded-lg p-6" key={metric.id}>
              <p className="text-sm font-bold text-[var(--accent-2)]">{t(metric.label, locale)}</p>
              <p className="mt-3 text-4xl font-semibold">{getResumeMetricValue(metric)}</p>
              <p className="mt-3 text-sm text-[var(--muted)]">{t(metric.description, locale)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-tight pt-0">
        <div className="container">
          <ChapterHeader title={t(resumeContent.timeline.title, locale)} label={t(resumeContent.timeline.label, locale)} />
          <Timeline items={timelineItems} locale={locale} />
        </div>
      </section>
    </div>
  );
}
