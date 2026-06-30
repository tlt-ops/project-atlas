"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { contentLabel, uiText } from "@/content/site";
import type { Locale, Project } from "@/content/types";
import { t } from "@/lib/i18n";
import { normalizeSearch } from "@/lib/utils";
import { ProjectCard } from "@/components/project/ProjectCard";

export function ProjectExplorer({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const categories = useMemo(() => Array.from(new Set(projects.flatMap((project) => project.category))).sort(), [projects]);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = projects.filter((project) => {
    const matchesCategory = category === "All" || project.category.includes(category as Project["category"][number]);
    const search = normalizeSearch(query);
    const haystack = normalizeSearch([
      t(project.title, locale),
      t(project.shortDescription, locale),
      t(project.coreQuestion, locale),
      t(project.motivation, locale),
      t(project.reflection, locale),
      project.status,
      project.techStack.join(" "),
      project.tags.join(" "),
      project.category.join(" ")
    ].join(" "));
    return matchesCategory && (!search || haystack.includes(search));
  });
  const featuredProject = filtered.find((project) => project.featured) ?? filtered[0];
  const remaining = featuredProject ? filtered.filter((project) => project.slug !== featuredProject.slug) : filtered;

  return (
    <div>
      <div className="mb-10 rounded-lg border border-[var(--border)] bg-[var(--panel)] p-3 backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button className="chip" onClick={() => setCategory("All")} aria-pressed={category === "All"} type="button">
            {t(uiText.common.all, locale)}
          </button>
          {categories.map((item) => (
            <button className="chip" onClick={() => setCategory(item)} aria-pressed={category === item} key={item} type="button">
              {contentLabel(item, locale)}
            </button>
          ))}
        </div>
        <label className="flex min-h-11 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 backdrop-blur lg:w-80">
          <Search aria-hidden size={17} />
          <span className="sr-only">{t(uiText.common.search, locale)}</span>
          <input
            className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t(uiText.common.search, locale)}
            value={query}
          />
        </label>
        </div>
      </div>
      {filtered.length ? (
        <>
          {featuredProject ? (
            <div className="mb-8">
              <ProjectCard featured locale={locale} priority project={featuredProject} />
            </div>
          ) : null}
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {remaining.map((project, index) => (
              <ProjectCard key={project.slug} locale={locale} priority={index < 2} project={project} />
            ))}
          </div>
        </>
      ) : (
        <p className="surface rounded-lg p-6 text-[var(--muted)]">{t(uiText.common.noResults, locale)}</p>
      )}
    </div>
  );
}
