import Link from "next/link";

import { AnimatedSection } from "@/components/ui/AnimatedSection";
import type { Locale } from "@/content/types";
import { localizedPath } from "@/lib/i18n";

type NarrativeChapterProps = {
  chapter: {
    number: string;
    heading: string;
    title: string;
    body: string[];
    reflectionTitle: string;
    reflection: string[];
    nextQuestionTitle: string;
    nextQuestion: string[];
    continueHref: string;
    continueLabel: string;
  };
  locale: Locale;
};

export function NarrativeChapter({ chapter, locale }: NarrativeChapterProps) {
  return (
    <article className="narrative-chapter chapter-shell section">
      <div className="container">
        <AnimatedSection className="mx-auto max-w-4xl" variant="fade">
          <header className="narrative-chapter-header">
            <p className="eyebrow mb-6">{`${chapter.number} / ${chapter.heading}`}</p>
            <h1 className="page-title">{chapter.title}</h1>
          </header>

          <div className="narrative-body">
            <section className="narrative-step" aria-labelledby="chapter-main-body">
              <p className="sr-only" id="chapter-main-body">
                {chapter.title}
              </p>
              <div className="space-y-7">
                {chapter.body.map((paragraph, index) => (
                  <p key={`${chapter.title}-body-${index}`}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="narrative-step" aria-labelledby="chapter-reflection">
              <p className="narrative-step-label" id="chapter-reflection">
                {chapter.reflectionTitle}
              </p>
              <div className="space-y-7">
                {chapter.reflection.map((paragraph, index) => (
                  <p key={`${chapter.title}-reflection-${index}`}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section className="narrative-step" aria-labelledby="chapter-next-question">
              <p className="narrative-step-label" id="chapter-next-question">
                {chapter.nextQuestionTitle}
              </p>
              <div className="space-y-7">
                {chapter.nextQuestion.map((paragraph, index) => (
                  <p key={`${chapter.title}-next-${index}`}>{paragraph}</p>
                ))}
              </div>
            </section>
          </div>

          <div className="narrative-continue">
            <Link className="focus-ring narrative-continue-link" href={localizedPath(locale, chapter.continueHref)}>
              {chapter.continueLabel}
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </article>
  );
}
