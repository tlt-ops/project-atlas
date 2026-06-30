import Link from "next/link";

import { contentLabel, uiText } from "@/content/site";
import type { Locale, Project } from "@/content/types";
import { localizedPath, t } from "@/lib/i18n";
import { AnimatedCard } from "@/components/ui/AnimatedSection";
import { TagList } from "@/components/ui/TagList";

export function ProjectCard({
  project,
  locale,
  priority = false,
  featured = false
}: {
  project: Project;
  locale: Locale;
  priority?: boolean;
  featured?: boolean;
}) {
  return (
    <AnimatedCard className={featured ? "story-card h-full p-3" : "surface flex h-full flex-col rounded-lg p-3"} variant={featured ? "tilt" : "lift"}>
      <Link href={localizedPath(locale, `/projects/${project.slug}`)} className={featured ? "group grid h-full gap-5 lg:grid-cols-[1.1fr_.9fr]" : "group flex h-full flex-col"}>
        <div className={featured ? "project-media featured-project-media" : "project-media"}>
          <img alt={t(project.title, locale)} fetchPriority={priority ? "high" : "auto"} src={project.coverImage} />
        </div>
        <div className={featured ? "relative z-10 flex flex-col justify-center p-5" : "flex flex-1 flex-col p-3"}>
          <div className="mb-4 flex flex-wrap gap-2">
            {project.featured ? <span className="chip">{locale === "zh" ? "叙事证据" : "Narrative Evidence"}</span> : null}
            {project.placeholder ? <span className="chip">{t(uiText.common.placeholder, locale)}</span> : null}
            <span className="chip">{contentLabel(project.category[0], locale)}</span>
          </div>
          <h3 className={featured ? "text-balance text-4xl font-semibold leading-tight text-[var(--foreground)] group-hover:text-[var(--accent)]" : "text-2xl font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)]"}>
            {t(project.title, locale)}
          </h3>
          <p className={featured ? "mt-5 text-base leading-8 text-[var(--muted)]" : "mt-3 flex-1 text-sm leading-7 text-[var(--muted)]"}>
            {featured ? t(project.longDescription, locale) : t(project.shortDescription, locale)}
          </p>
          {featured ? (
            <div className="mt-6 grid gap-3 text-sm md:grid-cols-2">
              <div className="rounded-lg border border-[var(--border)] bg-[var(--panel-soft)] p-4">
                <p className="font-bold text-[var(--accent-2)]">{locale === "zh" ? "问题" : "Question"}</p>
                <p className="mt-2 leading-6 text-[var(--muted)]">{t(project.coreQuestion, locale)}</p>
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--panel-soft)] p-4">
                <p className="font-bold text-[var(--accent-2)]">{locale === "zh" ? "反思" : "Reflection"}</p>
                <p className="mt-2 leading-6 text-[var(--muted)]">{t(project.reflection, locale)}</p>
              </div>
            </div>
          ) : null}
          <div className="mt-5">
            <TagList locale={locale} tags={project.tags.slice(0, 3)} />
          </div>
        </div>
      </Link>
    </AnimatedCard>
  );
}
