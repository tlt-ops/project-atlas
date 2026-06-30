import { readChapterManuscript } from "@/lib/manuscript";
import type { Locale } from "./types";

export type NarrativeChapterKey = "origins" | "buildingSystems" | "meetingReality" | "lookingForward";

export type NarrativeChapter = {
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

type ChapterSource = {
  fileName: string;
  number: string;
  continueHref: string;
  continueLabel: Record<Locale, string>;
};

const chapterSources: Record<NarrativeChapterKey, ChapterSource> = {
  origins: {
    fileName: "01_SEEING_PATTERNS.md",
    number: "Chapter I",
    continueHref: "/projects",
    continueLabel: { en: "Continue to Chapter II", zh: "继续到第二章" }
  },
  buildingSystems: {
    fileName: "02_BUILDING_SYSTEMS.md",
    number: "Chapter II",
    continueHref: "/blog",
    continueLabel: { en: "Continue to Chapter III", zh: "继续到第三章" }
  },
  meetingReality: {
    fileName: "03_MEETING_REALITY.md",
    number: "Chapter III",
    continueHref: "/resume",
    continueLabel: { en: "Continue to Chapter IV", zh: "继续到第四章" }
  },
  lookingForward: {
    fileName: "04_LOOKING_FORWARD.md",
    number: "Chapter IV",
    continueHref: "/research",
    continueLabel: { en: "Continue to the Appendix", zh: "继续到附录" }
  }
};

export function getNarrativeChapter(key: NarrativeChapterKey, locale: Locale): NarrativeChapter {
  const source = chapterSources[key];
  const manuscript = readChapterManuscript(source.fileName);

  return {
    number: source.number,
    heading: manuscript.title,
    title: manuscript.title,
    body: manuscript.body,
    reflectionTitle: manuscript.reflectionTitle,
    reflection: manuscript.reflection,
    nextQuestionTitle: manuscript.nextQuestionTitle,
    nextQuestion: manuscript.nextQuestion,
    continueHref: source.continueHref,
    continueLabel: source.continueLabel[locale]
  };
}
