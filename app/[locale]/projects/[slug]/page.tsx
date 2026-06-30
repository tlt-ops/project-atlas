import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectCard } from "@/components/project/ProjectCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ChapterHeader } from "@/components/sections/ChapterHeader";
import { TagList } from "@/components/ui/TagList";
import { projectPageContent } from "@/content/pages";
import { projects } from "@/content/projects";
import { contentLabel, locales, uiText } from "@/content/site";
import type { Locale } from "@/content/types";
import { ensureLocale, localizedPath, t } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = ensureLocale(localeParam);
  const project = projects.find((item) => item.slug === slug);
  const suffix = locale === "zh" ? "项目" : "Projects";
  return {
    title: project ? `${t(project.title, locale)} | ${suffix}` : suffix,
    description: project ? t(project.shortDescription, locale) : undefined
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { locale: localeParam, slug } = await params;
  const locale = ensureLocale(localeParam);
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const related = projects.filter((item) => item.slug !== project.slug && item.tags.some((tag) => project.tags.includes(tag))).slice(0, 2);

  return (
    <div className="route-panel">
      <section className="page-hero">
        <div className="container">
          <ButtonLink href={localizedPath(locale, "/projects")} icon="none" variant="ghost">
            {t(uiText.common.backToProjects, locale)}
          </ButtonLink>
          <div className="mt-8 grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <div>
              <p className="eyebrow mb-5">{project.category.map((item) => contentLabel(item, locale)).join(" / ")}</p>
              <h1 className="page-title">{t(project.title, locale)}</h1>
              <p className="section-copy mt-7">{t(project.longDescription, locale)}</p>
              <div className="mt-7">
                <TagList locale={locale} tags={project.tags} />
              </div>
            </div>
            <div className="project-media min-h-[320px]">
              <img alt={t(project.title, locale)} fetchPriority="high" src={project.coverImage} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight pt-0">
        <div className="container grid gap-5 md:grid-cols-2">
          {[
            [t(projectPageContent.detail.fields.timeline, locale), t(project.timeline, locale)],
            [t(projectPageContent.detail.fields.origin, locale), t(project.origin, locale)],
            [t(projectPageContent.detail.fields.coreQuestion, locale), t(project.coreQuestion, locale)],
            [t(projectPageContent.detail.fields.biggestGrowth, locale), t(project.biggestGrowth, locale)]
          ].map(([title, body]) => (
            <article className="case-panel p-6" key={title}>
              <p className="text-sm font-bold text-[var(--accent-2)]">{title}</p>
              <p className="mt-3 text-base leading-8 text-[var(--muted)]">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-tight pt-0">
        <div className="container">
          <ChapterHeader
            index={t(projectPageContent.detail.mediaHeader.index, locale)}
            label={t(projectPageContent.detail.mediaHeader.label, locale)}
            title={t(projectPageContent.detail.mediaHeader.title, locale)}
            subtitle={t(projectPageContent.detail.mediaHeader.subtitle, locale)}
          />
          <div className="mb-5 grid gap-4 md:grid-cols-3">
            <div className="case-panel p-5">
              <p className="text-sm font-bold text-[var(--accent-2)]">{t(projectPageContent.detail.demoLabel, locale)}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{project.demo.placeholder ? t(project.demo.label, locale) : project.demo.href}</p>
            </div>
            <div className="case-panel p-5">
              <p className="text-sm font-bold text-[var(--accent-2)]">{t(projectPageContent.detail.githubLabel, locale)}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{project.github.placeholder ? t(project.github.label, locale) : project.github.href}</p>
            </div>
            <div className="case-panel p-5">
              <p className="text-sm font-bold text-[var(--accent-2)]">{t(projectPageContent.detail.futureDirectionLabel, locale)}</p>
              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{t(project.futureDirection, locale)}</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {project.media.map((media) => (
              <div className="project-media" key={media.src}>
                <img alt={t(media.alt, locale)} src={media.src} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="section-tight pt-0">
          <div className="container">
            <ChapterHeader label={t(projectPageContent.detail.relatedLabel, locale)} title={t(projectPageContent.detail.relatedTitle, locale)} />
            <div className="grid gap-5 md:grid-cols-2">
              {related.map((item) => (
                <ProjectCard key={item.slug} locale={locale as Locale} project={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
