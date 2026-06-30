import { readFileSync } from "node:fs";
import path from "node:path";

export type ManuscriptMeta = {
  title: string;
  chapter?: string;
  status?: string;
  version?: string;
};

export type PrefaceManuscript = {
  meta: ManuscriptMeta;
  title: string;
  body: string[];
};

export type ChapterManuscript = PrefaceManuscript & {
  reflectionTitle: string;
  reflection: string[];
  nextQuestionTitle: string;
  nextQuestion: string[];
};

const manuscriptRoot = path.join(process.cwd(), "manuscript");
const divider = "⸻";

function readManuscriptFile(fileName: string) {
  return readFileSync(path.join(manuscriptRoot, fileName), "utf8").replaceAll("\r\n", "\n").trim();
}

function splitBlocks(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
}

function parseMeta(lines: string[]) {
  const meta: Partial<ManuscriptMeta> = {};
  let cursor = 0;

  while (cursor < lines.length) {
    const line = lines[cursor]?.trim() ?? "";

    if (!line) {
      cursor += 1;
      break;
    }

    const match = line.match(/^([A-Za-z][A-Za-z0-9_-]*):\s*(.+)$/);

    if (!match) {
      break;
    }

    meta[match[1] as keyof ManuscriptMeta] = match[2];
    cursor += 1;
  }

  return {
    meta: {
      title: meta.title ?? "Untitled",
      chapter: meta.chapter,
      status: meta.status,
      version: meta.version
    },
    bodyStart: cursor
  };
}

export function readPrefaceManuscript(fileName = "00_PREFACE.md"): PrefaceManuscript {
  const text = readManuscriptFile(fileName);
  const lines = text.split("\n");
  const { meta, bodyStart } = parseMeta(lines);
  const blocks = splitBlocks(lines.slice(bodyStart).join("\n"));
  const [title = meta.title, ...body] = blocks;

  return {
    meta,
    title,
    body
  };
}

export function readChapterManuscript(fileName: string): ChapterManuscript {
  const text = readManuscriptFile(fileName);
  const lines = text.split("\n");
  const { meta, bodyStart } = parseMeta(lines);
  const blocks = splitBlocks(lines.slice(bodyStart).join("\n"));
  const firstDivider = blocks.indexOf(divider);
  const secondDivider = blocks.indexOf(divider, firstDivider + 1);

  if (firstDivider < 0 || secondDivider < 0) {
    throw new Error(`Chapter manuscript ${fileName} must include Reflection and Next Question sections.`);
  }

  const [title = meta.title, ...body] = blocks.slice(0, firstDivider);
  const [reflectionTitle = "Reflection", ...reflection] = blocks.slice(firstDivider + 1, secondDivider);
  const [nextQuestionTitle = "Next Question", ...nextQuestion] = blocks.slice(secondDivider + 1);

  return {
    meta,
    title,
    body,
    reflectionTitle,
    reflection,
    nextQuestionTitle,
    nextQuestion
  };
}
