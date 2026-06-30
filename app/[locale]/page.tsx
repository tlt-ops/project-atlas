import type { Metadata } from "next";
import Link from "next/link";

import { HeroSection } from "@/components/sections/HeroSection";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import type { Locale } from "@/content/types";
import { buildMetadata } from "@/lib/metadata";
import { ensureLocale, localizedPath } from "@/lib/i18n";
import { readPrefaceManuscript } from "@/lib/manuscript";

type PageProps = {
  params: Promise<{ locale: string }>;
};

const prefaceCopy: Record<
  Locale,
  {
    chapters: Array<{ number: string; title: string; description: string }>;
    beginTitle: string;
    beginBody: string;
    beginLabel: string;
  }
> = {
  en: {
    chapters: [
      {
        number: "Chapter I",
        title: "Seeing Patterns",
        description: "Questions, interests, and the habits of attention that make later work possible."
      },
      {
        number: "Chapter II",
        title: "Building Systems",
        description: "Projects as experiments in turning abstract ideas into things that can be used, tested, and improved."
      },
      {
        number: "Chapter III",
        title: "Meeting Reality",
        description: "Research, constraints, feedback, and the discipline required when an idea meets evidence."
      },
      {
        number: "Chapter IV",
        title: "Looking Forward",
        description: "The academic profile, future direction, and the questions that remain worth pursuing."
      }
    ],
    beginTitle: "Begin with attention.",
    beginBody: "The first chapter starts quietly: with the patterns that make the rest of the work legible.",
    beginLabel: "Continue Reading ->"
  },
  zh: {
    chapters: [
      {
        number: "Chapter I",
        title: "Seeing Patterns",
        description: "问题、兴趣，以及让后续作品得以发生的观察习惯。"
      },
      {
        number: "Chapter II",
        title: "Building Systems",
        description: "项目不是展示品，而是把抽象想法变成可使用、可测试、可改进系统的实验。"
      },
      {
        number: "Chapter III",
        title: "Meeting Reality",
        description: "研究、限制、反馈，以及当想法遇到证据时所需要的纪律。"
      },
      {
        number: "Chapter IV",
        title: "Looking Forward",
        description: "学术画像、未来方向，以及仍然值得继续追问的问题。"
      }
    ],
    beginTitle: "从注意力开始。",
    beginBody: "第一章安静地开始：从那些让后续作品变得可读的模式开始。",
    beginLabel: "继续阅读 ->"
  }
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata("home", ensureLocale(locale));
}

export default async function HomePage({ params }: PageProps) {
  const { locale: localeParam } = await params;
  const locale = ensureLocale(localeParam);
  const copy = prefaceCopy[locale];
  const preface = readPrefaceManuscript();

  return (
    <div className="route-panel">
      <HeroSection locale={locale} />

      <section className="chapter-shell section" aria-labelledby="authors-note-title">
        <div className="container">
          <AnimatedSection className="mx-auto max-w-3xl" variant="fade">
            <p className="eyebrow mb-8">{locale === "zh" ? "Preface" : "Preface"}</p>
            <h2 className="chapter-title" id="authors-note-title">
              {preface.title}
            </h2>
            <div className="mt-10 space-y-7 text-pretty text-xl leading-[1.95] text-[var(--muted-strong)]">
              {preface.body.map((paragraph, index) => (
                <p key={`${preface.title}-${index}`}>{paragraph}</p>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-tight" aria-labelledby="reading-guide-title">
        <div className="container">
          <AnimatedSection className="mx-auto max-w-4xl" variant="fade">
            <p className="eyebrow mb-8">{locale === "zh" ? "Reading Guide" : "Reading Guide"}</p>
            <h2 className="chapter-title" id="reading-guide-title">
              {locale === "zh" ? "如何阅读" : "How To Read This Work"}
            </h2>
            <div className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {copy.chapters.map((chapter) => (
                <article className="py-7 sm:grid sm:grid-cols-[160px_1fr] sm:gap-8" key={chapter.number}>
                  <p className="font-mono text-sm uppercase tracking-[0.24em] text-[var(--accent-2)]">{chapter.number}</p>
                  <div className="mt-3 sm:mt-0">
                    <h3 className="text-2xl font-semibold text-[var(--foreground)]">{chapter.title}</h3>
                    <p className="mt-3 max-w-2xl text-base leading-8 text-[var(--muted)]">{chapter.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="chapter-shell section-tight" aria-labelledby="begin-reading-title">
        <div className="container">
          <AnimatedSection className="mx-auto max-w-3xl text-center" variant="fade">
            <p className="eyebrow mb-8 justify-center">{locale === "zh" ? "Begin Reading" : "Begin Reading"}</p>
            <h2 className="chapter-title mx-auto" id="begin-reading-title">
              {copy.beginTitle}
            </h2>
            <p className="section-copy mx-auto mt-6">{copy.beginBody}</p>
            <Link
              className="focus-ring mt-10 inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--panel)] px-6 py-3 text-sm font-bold uppercase tracking-[0.16em] text-[var(--foreground)] backdrop-blur transition hover:-translate-y-0.5 hover:border-[var(--accent)]"
              href={localizedPath(locale, "/about")}
            >
              {copy.beginLabel}
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
