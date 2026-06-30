import Link from "next/link";

import { uiText } from "@/content/site";
import type { Locale, ResearchItem } from "@/content/types";
import { localizedPath, t, tl } from "@/lib/i18n";
import { AnimatedCard } from "@/components/ui/AnimatedSection";
import { TagList } from "@/components/ui/TagList";

export function ResearchCard({ item, locale }: { item: ResearchItem; locale: Locale }) {
  return (
    <AnimatedCard className="publication-card" variant="fade">
      <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
        <aside className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <span className="chip">{item.type}</span>
            <span className="chip">{t(item.statusLabel, locale)}</span>
          </div>
          <p className="font-mono text-xs font-bold uppercase text-[var(--accent-2)]">{t(item.subject, locale)} · {t(item.date, locale)}</p>
          <TagList locale={locale} tags={[...item.tags, ...tl(item.tools, locale)].slice(0, 5)} />
        </aside>
        <div>
          <h3 className="text-balance text-3xl font-semibold lg:text-4xl">{t(item.title, locale)}</h3>
          <div className="research-rule my-5" />
          <p className="text-sm font-bold text-[var(--accent-2)]">{locale === "zh" ? "研究问题" : "Research question"}</p>
          <p className="mt-2 text-base leading-8 text-[var(--muted-strong)]">{t(item.researchQuestion, locale)}</p>
          <p className="mt-5 line-clamp-3 text-sm leading-7 text-[var(--muted)]">{t(item.abstract, locale)}</p>
          <Link className="mt-6 inline-flex text-sm font-bold text-[var(--accent)]" href={localizedPath(locale, `/research/${item.slug}`)}>
            {t(uiText.common.readMore, locale)}
          </Link>
        </div>
      </div>
    </AnimatedCard>
  );
}
