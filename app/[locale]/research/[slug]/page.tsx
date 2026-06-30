import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { ChapterHeader } from "@/components/sections/ChapterHeader";
import { TagList } from "@/components/ui/TagList";
import { researchPageContent } from "@/content/pages";
import { researchItems } from "@/content/research";
import { locales, uiText } from "@/content/site";
import { ensureLocale, localizedPath, t, tl } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return locales.flatMap((locale) => researchItems.map((item) => ({ locale, slug: item.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = ensureLocale(localeParam);
  const item = researchItems.find((entry) => entry.slug === slug);
  const suffix = locale === "zh" ? "研究" : "Research";
  return {
    title: item ? `${t(item.title, locale)} | ${suffix}` : suffix,
    description: item ? t(item.abstract, locale) : undefined
  };
}

export default async function ResearchDetailPage({ params }: PageProps) {
  const { locale: localeParam, slug } = await params;
  const locale = ensureLocale(localeParam);
  const item = researchItems.find((entry) => entry.slug === slug);

  if (!item) {
    notFound();
  }

  return (
    <div className="route-panel">
      <section className="page-hero">
        <div className="container">
          <ButtonLink href={localizedPath(locale, "/research")} icon="none" variant="ghost">
            {t(uiText.common.backToResearch, locale)}
          </ButtonLink>
          <div className="mt-8 grid gap-8 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="eyebrow mb-5">{item.type} / {t(item.subject, locale)}</p>
              <h1 className="page-title">{t(item.title, locale)}</h1>
              <p className="mt-5 text-sm font-bold text-[var(--accent-2)]">{t(item.statusLabel, locale)} · {t(item.date, locale)}</p>
            </div>
            <article className="publication-card">
              <p className="text-sm font-bold text-[var(--accent-2)]">{locale === "zh" ? "摘要" : "Abstract"}</p>
              <p className="mt-4 text-base leading-8 text-[var(--muted)]">{t(item.abstract, locale)}</p>
              <div className="mt-6">
                <TagList locale={locale} tags={[...item.tags, ...tl(item.tools, locale)]} />
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section-tight pt-0">
        <div className="container">
          <ChapterHeader
            label={t(researchPageContent.detail.notesHeader.label, locale)}
            title={t(researchPageContent.detail.notesHeader.title, locale)}
            subtitle={t(researchPageContent.detail.notesHeader.subtitle, locale)}
          />
          <div className="grid gap-5 lg:grid-cols-[0.72fr_1.28fr]">
            <aside className="case-panel h-max p-6">
              <p className="text-sm font-bold text-[var(--accent-2)]">{t(researchPageContent.detail.metadataLabel, locale)}</p>
              <dl className="mt-5 grid gap-4 text-sm">
                {[
                  [t(researchPageContent.detail.fields.subject, locale), t(item.subject, locale)],
                  [t(researchPageContent.detail.fields.type, locale), item.type],
                  [t(researchPageContent.detail.fields.status, locale), t(item.statusLabel, locale)],
                  [t(researchPageContent.detail.fields.publication, locale), t(item.publication, locale)],
                  [t(researchPageContent.detail.fields.file, locale), item.file.placeholder ? t(item.file.label, locale) : item.file.href]
                ].map(([term, value]) => (
                  <div key={term}>
                    <dt className="font-bold text-[var(--foreground)]">{term}</dt>
                    <dd className="mt-1 text-[var(--muted)]">{value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
            <div className="grid gap-5">
              {[
                [t(researchPageContent.detail.fields.researchQuestion, locale), t(item.researchQuestion, locale)],
                [t(researchPageContent.detail.fields.methods, locale), t(item.methods, locale)],
                [t(researchPageContent.detail.fields.tools, locale), tl(item.tools, locale).join(", ")],
                [t(researchPageContent.detail.fields.reflection, locale), t(item.reflection, locale)]
              ].map(([title, body]) => (
                <article className="case-panel p-6" key={title}>
                  <p className="text-sm font-bold text-[var(--accent-2)]">{title}</p>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{body}</p>
                </article>
              ))}
              <blockquote className="quote-insight">
                <p className="text-sm font-bold text-[var(--accent-2)]">{t(researchPageContent.detail.fields.keyInsight, locale)}</p>
                <p className="mt-3">{t(item.keyInsight, locale)}</p>
              </blockquote>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
