"use client";

import { useMemo, useState } from "react";

import { contentLabel, uiText } from "@/content/site";
import type { Award, Locale } from "@/content/types";
import { t } from "@/lib/i18n";

export function AwardsExplorer({ awards, locale }: { awards: Award[]; locale: Locale }) {
  const categories = useMemo(() => Array.from(new Set(awards.map((award) => award.category))).sort(), [awards]);
  const [category, setCategory] = useState("All");
  const filtered = (category === "All" ? awards : awards.filter((award) => award.category === category)).slice().sort(
    (first, second) => first.priority - second.priority
  );

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        <button className="chip" onClick={() => setCategory("All")} aria-pressed={category === "All"} type="button">
          {t(uiText.common.all, locale)}
        </button>
        {categories.map((item) => (
          <button className="chip" onClick={() => setCategory(item)} aria-pressed={category === item} key={item} type="button">
            {contentLabel(item, locale)}
          </button>
        ))}
      </div>
      <div className="grid gap-5">
        {filtered.map((award) => (
          <article className="publication-card grid gap-5 sm:grid-cols-[116px_1fr]" key={award.id}>
            <div className="project-media aspect-square">
              <img alt={t(award.title, locale)} src={award.certificateImage} />
            </div>
            <div>
              <div className="mb-3 flex flex-wrap gap-2">
                <span className="chip">{contentLabel(award.category, locale)}</span>
                {award.placeholder ? <span className="chip">{t(uiText.common.placeholder, locale)}</span> : null}
              </div>
              <h3 className="text-xl font-semibold">{t(award.title, locale)}</h3>
              <p className="mt-2 text-sm font-bold text-[var(--accent-2)]">{t(award.organization, locale)} · {t(award.date, locale)}</p>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{t(award.description, locale)}</p>
              <p className="mt-4 font-mono text-xs text-[var(--muted)]">
                {award.verification.placeholder ? t(award.verification.label, locale) : award.verification.href}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
