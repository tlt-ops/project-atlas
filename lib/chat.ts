import { awards } from "@/content/awards";
import { chatKnowledgeSources } from "@/content/knowledge";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { researchItems } from "@/content/research";
import { siteConfig } from "@/content/site";
import { timelineItems } from "@/content/timeline";
import type { ChatKnowledgeSource, Locale } from "@/content/types";
import { t, tl } from "@/lib/i18n";
import { readChapterManuscript, readPrefaceManuscript } from "@/lib/manuscript";

export type ChatLink = {
  label: string;
  href: string;
};

export type ChatHistoryMessage = {
  role: "assistant" | "user";
  content: string;
};

type ChatAnswer = {
  answer: string;
  links: ChatLink[];
  source: "local" | "openai";
};

const unknown = {
  en: "I couldn’t find that information in this website.",
  zh: "我在这个网站里找不到这项信息。"
};

const chapterFiles = [
  { id: "manuscript:preface", type: "profile" as const, fileName: "00_PREFACE.md", href: "/" },
  { id: "manuscript:chapter-01", type: "profile" as const, fileName: "01_SEEING_PATTERNS.md", href: "/about" },
  { id: "manuscript:chapter-02", type: "project" as const, fileName: "02_BUILDING_SYSTEMS.md", href: "/projects" },
  { id: "manuscript:chapter-03", type: "research" as const, fileName: "03_MEETING_REALITY.md", href: "/blog" },
  { id: "manuscript:chapter-04", type: "resume" as const, fileName: "04_LOOKING_FORWARD.md", href: "/resume" }
];

function manuscriptKnowledgeSources(): ChatKnowledgeSource[] {
  const preface = readPrefaceManuscript();
  const chapters = chapterFiles.slice(1).map((chapter) => {
    const manuscript = readChapterManuscript(chapter.fileName);
    return {
      id: chapter.id,
      type: chapter.type,
      title: { en: manuscript.title, zh: manuscript.title },
      body: {
        en: [
          manuscript.body.join("\n"),
          `${manuscript.reflectionTitle}: ${manuscript.reflection.join("\n")}`,
          `${manuscript.nextQuestionTitle}: ${manuscript.nextQuestion.join("\n")}`
        ].join("\n"),
        zh: [
          manuscript.body.join("\n"),
          `${manuscript.reflectionTitle}: ${manuscript.reflection.join("\n")}`,
          `${manuscript.nextQuestionTitle}: ${manuscript.nextQuestion.join("\n")}`
        ].join("\n")
      },
      tags: ["manuscript", manuscript.title.toLowerCase(), chapter.href],
      placeholder: false
    };
  });

  return [
    {
      id: "manuscript:preface",
      type: "profile",
      title: { en: preface.title, zh: preface.title },
      body: { en: preface.body.join("\n"), zh: preface.body.join("\n") },
      tags: ["manuscript", "preface", "/"],
      placeholder: false
    },
    ...chapters
  ];
}

function allKnowledgeSources() {
  return [...manuscriptKnowledgeSources(), ...chatKnowledgeSources];
}

function knowledgeSections(locale: Locale) {
  const structuredContent = allKnowledgeSources()
    .map((source) =>
      [
        `Source: ${source.id}`,
        `Type: ${source.type}`,
        `Title: ${t(source.title, locale)}`,
        `Tags: ${source.tags.join(", ")}`,
        `Placeholder: ${source.placeholder ? "yes" : "no"}`,
        t(source.body, locale)
      ].join("\n")
    )
    .join("\n");

  return [
    `Name: ${profile.name}`,
    `Core interests: ${tl(profile.interests, locale).join(", ")}`,
    "",
    structuredContent
  ].join("\n");
}

export function getKnowledgeBase(locale: Locale) {
  return knowledgeSections(locale);
}

function link(label: string, href: string): ChatLink {
  return { label, href };
}

function relatedLinks(question: string, answer: string, locale: Locale): ChatLink[] {
  const text = `${question}\n${answer}`.toLowerCase();
  const links: ChatLink[] = [];
  const labels = {
    preface: locale === "zh" ? "阅读 Preface" : "Read the Preface",
    chapterOne: locale === "zh" ? "阅读 Chapter I" : "Read Chapter I",
    chapterTwo: locale === "zh" ? "阅读 Chapter II" : "Read Chapter II",
    chapterThree: locale === "zh" ? "阅读 Chapter III" : "Read Chapter III",
    chapterFour: locale === "zh" ? "阅读 Chapter IV" : "Read Chapter IV",
    projects: locale === "zh" ? "查看 Projects" : "View Projects",
    research: locale === "zh" ? "查看 Research" : "View Research",
    resume: locale === "zh" ? "查看 Resume" : "View Resume",
    contact: locale === "zh" ? "查看 Contact" : "View Contact"
  };

  const add = (item: ChatLink) => {
    if (!links.some((existing) => existing.href === item.href)) {
      links.push(item);
    }
  };

  if (/(preface|website|site|journey|introduce|who are|who you|navigate|阅读|网站|介绍|是谁|导航)/i.test(text)) {
    add(link(labels.preface, "/"));
  }

  if (/(math|mathematics|pattern|seeing patterns|数学|模式|第一章|\bchapter i\b(?!i))/i.test(text)) {
    add(link(labels.chapterOne, "/about"));
  }

  if (/(project|desktop pet|software|system|remember|forget|building systems|项目|系统|第二章|\bchapter ii\b)/i.test(text)) {
    add(link(labels.chapterTwo, "/projects"));
  }

  if (/(left-behind|migratory|reality|human|support|meeting reality|现实|留守|第三章|\bchapter iii\b)/i.test(text)) {
    add(link(labels.chapterThree, "/blog"));
  }

  if (/(future|robotics|research direction|looking forward|未来|机器人|第四章|\bchapter iv\b)/i.test(text)) {
    add(link(labels.chapterFour, "/resume"));
  }

  if (/(projects|archive|built|作品|项目)/i.test(text)) {
    add(link(labels.projects, "/projects"));
  }

  if (/(\bresearch\b|\bia\b|\bee\b|\bpaper\b|研究|论文|课题)/i.test(text)) {
    add(link(labels.research, "/research"));
  }

  if (/(resume|cv|profile|简历|履历|画像)/i.test(text)) {
    add(link(labels.resume, "/resume"));
  }

  if (/(contact|email|reach|联系|邮箱)/i.test(text)) {
    add(link(labels.contact, "/contact"));
  }

  return links.slice(0, 3);
}

function findSources(question: string, locale: Locale) {
  const words = question
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word.length > 2);

  return allKnowledgeSources()
    .map((source) => {
      const haystack = [source.id, source.type, t(source.title, locale), source.tags.join(" "), t(source.body, locale)].join(" ").toLowerCase();
      const score = words.reduce((total, word) => total + (haystack.includes(word) ? 1 : 0), 0);
      return { source, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

function localFallback(question: string, locale: Locale): Omit<ChatAnswer, "source"> {
  const q = question.toLowerCase();
  const matchedSources = findSources(question, locale);

  const withLinks = (answer: string): Omit<ChatAnswer, "source"> => ({
    answer,
    links: relatedLinks(question, answer, locale)
  });

  if (/(navigate|where|find|section|page|website|site|导航|哪里|页面|网站)/i.test(question)) {
    return withLinks(
      locale === "zh"
        ? "这个网站按阅读顺序组织：Cover、Preface、Chapter I Seeing Patterns、Chapter II Building Systems、Chapter III Meeting Reality、Chapter IV Looking Forward，然后是 Appendix。你可以从首页开始阅读，也可以直接进入 Projects、Research、Resume 或 Contact。"
        : "This website is organized as a reading sequence: Cover, Preface, Chapter I Seeing Patterns, Chapter II Building Systems, Chapter III Meeting Reality, Chapter IV Looking Forward, then the Appendix. Start from the home page if you want the full narrative, or jump directly to Projects, Research, Resume, or Contact."
    );
  }

  if (/(introduce|who are|who you|about you|journey|one minute|你是谁|介绍|一分钟|经历)/i.test(question)) {
    return withLinks(
      locale === "zh"
        ? "这个网站呈现的是一名对计算机科学、数学、人工智能和以人为中心计算感兴趣的学生。核心线索不是成果清单，而是一个问题如何不断改变观察世界的方式：数学训练了寻找结构的习惯，软件把想法变成可测试的系统，现实提醒系统最终要服务于人。"
        : "This site presents a student interested in computer science, mathematics, artificial intelligence, and human-centered computing. The central thread is not a list of achievements; it is the way one question keeps changing how the work is framed: mathematics trains the habit of finding structure, software turns ideas into testable systems, and reality asks those systems to serve people."
    );
  }

  if (/(desktop pet|digital life|remember|forget|pet)/i.test(question)) {
    return withLinks(
      locale === "zh"
        ? "Chapter II describes the desktop pet as the moment software stopped feeling like a collection of functions. A small memory feature made the project feel less like a tool and more like a question: what would a digital life require? The chapter says this shifted the work from building features toward designing an experience."
        : "Chapter II describes the desktop pet as the moment software stopped feeling like a collection of functions. A small memory feature made the project feel less like a tool and more like a question: what would a digital life require? The chapter says this shifted the work from building features toward designing an experience."
    );
  }

  if (/(favorite|favourite|means the most|most meaningful|最喜欢|最重要|最有意义)/i.test(question)) {
    return withLinks(
      locale === "zh"
        ? "这个网站没有明确说“最喜欢的项目”是哪一个，所以我不能替它下结论。最接近的线索在 Chapter II：desktop pet 是一个转折点，因为它让项目从功能实现转向对体验、记忆和数字生命的思考。"
        : "The website does not name a single favorite project, so I should not choose one for it. The closest clue is in Chapter II: the desktop pet is presented as a turning point because it moved the work from implementing functions toward thinking about experience, memory, and digital life."
    );
  }

  if (/(personal project)/i.test(question)) {
    return withLinks(
      locale === "zh"
        ? "我在这个网站里找不到 Personal Project 的具体内容。当前能确认的是：网站把作品作为证据，而不是故事本身；如果需要具体解释，还需要先把 Personal Project 的真实内容加入网站。"
        : "I couldn’t find the specific Personal Project content in this website. What I can confirm is that the site treats projects as evidence rather than the story itself; a specific explanation would need the real Personal Project content to be added first."
    );
  }

  if (/(little migratory birds|left-behind|留守|小候鸟|migratory)/i.test(question)) {
    return withLinks(
      locale === "zh"
        ? "我在网站里没有找到 Little Migratory Birds 这个项目名。最接近的内容在 Chapter III：作者与一群留守儿童交谈时，意识到许多想用技术解决的问题并不只是技术问题，而是人的问题。结论很克制：技术不能替代陪伴，但可以帮助移除障碍、创造机会，让支持更容易被触达。"
        : "I couldn’t find the project title Little Migratory Birds in this website. The closest related material is Chapter III: after speaking with left-behind children, the site reflects that many problems technology hopes to solve are not technical problems alone, but human ones. The lesson is restrained: technology cannot replace companionship, but it can remove barriers, create opportunities, and make support easier to reach."
    );
  }

  if (/(why.*math|mathematics|choose mathematics|数学)/i.test(question)) {
    return withLinks(
      locale === "zh"
        ? "Chapter I explains mathematics as a way of learning where to look before solving. The important lesson was not calculation, but recognizing that one idea can solve a family of problems. That became a habit: search for structure before searching for answers."
        : "Chapter I explains mathematics as a way of learning where to look before solving. The important lesson was not calculation, but recognizing that one idea can solve a family of problems. That became a habit: search for structure before searching for answers."
    );
  }

  if (/(why.*ai|artificial intelligence|ai|人工智能)/i.test(question)) {
    return withLinks(
      locale === "zh"
        ? "The site frames AI through patterns and systems rather than hype. Chapter I says algorithms felt familiar because they were patterns that could act. The broader interest is in how mathematical ideas become intelligent systems, and how those systems can help people learn, think, and solve meaningful problems."
        : "The site frames AI through patterns and systems rather than hype. Chapter I says algorithms felt familiar because they were patterns that could act. The broader interest is in how mathematical ideas become intelligent systems, and how those systems can help people learn, think, and solve meaningful problems."
    );
  }

  if (/(future|direction|robotics|exploring|未来|方向|机器人|探索)/i.test(question)) {
    return withLinks(
      locale === "zh"
        ? "Chapter IV says the future field may change: computer science, robotics, or something that does not yet exist. The stable part is the question: how can better systems create more opportunities for people? The website presents that uncertainty as part of research, because research keeps replacing answers with better questions."
        : "Chapter IV says the future field may change: computer science, robotics, or something that does not yet exist. The stable part is the question: how can better systems create more opportunities for people? The website presents that uncertainty as part of research, because research keeps replacing answers with better questions."
    );
  }

  if (/(research interest|research interests|研究兴趣)/i.test(question)) {
    return withLinks(
      locale === "zh"
        ? `${profile.name} 的公开研究兴趣集中在 ${tl(profile.interests, locale).join("、")}。从手稿看，核心问题是：更好的系统如何为人创造更多机会。`
        : `${profile.name}'s stated interests are ${tl(profile.interests, locale).join(", ")}. From the manuscript, the core research question is how better systems can create more opportunities for people.`
    );
  }

  const projectMatches = projects.filter((project) => {
    const haystack = [
      t(project.title, locale),
      t(project.shortDescription, locale),
      t(project.coreQuestion, locale),
      t(project.motivation, locale),
      t(project.reflection, locale),
      project.category.join(" "),
      project.tags.join(" ")
    ]
      .join(" ")
      .toLowerCase();
    return q.split(/\s+/).some((word) => word.length > 2 && haystack.includes(word));
  });

  if (/(project|build|built|作品|项目|strongest|最强)/i.test(question)) {
    const list = (projectMatches.length ? projectMatches : projects.slice(0, 3))
      .map((project) => `- ${t(project.title, locale)}: ${t(project.shortDescription, locale)}`)
      .join("\n");
    return withLinks(
      locale === "zh"
        ? `项目页目前仍保留部分占位结构，所以我只能描述网站已经公开的内容。可查看：\n${list}`
        : `The projects page still contains placeholder-marked entries, so I can only describe what the site currently publishes. You can review:\n${list}`
    );
  }

  if (/(research|ia|ee|paper|研究|论文|课题)/i.test(question)) {
    const list = researchItems
      .map((item) => `- ${t(item.title, locale)} (${t(item.subject, locale)}): ${t(item.researchQuestion, locale)}`)
      .join("\n");
    return withLinks(
      locale === "zh"
        ? `研究页支持 IA、EE 与独立研究条目，但具体问题目前仍有占位内容：\n${list}`
        : `The research page supports IA, EE, and independent research entries, but some details are still placeholder-marked:\n${list}`
    );
  }

  if (/(resume|cv|简历|履历)/i.test(question)) {
    return withLinks(
      locale === "zh"
        ? "简历页面展示正式申请资料的位置，包括学术画像、技能、项目、研究、奖项和时间线。若最终 PDF 尚未加入，页面会明确显示。"
        : "The resume page is the formal application-facing section. It connects the academic profile, skills, projects, research, awards, and timeline. If the final PDF has not been added, the page says so directly."
    );
  }

  if (/(contact|email|reach|联系|邮箱|电话)/i.test(question)) {
    return withLinks(
      locale === "zh"
        ? "可以通过 Contact 页面查看网站公开提供的联系方式。如果某项联系方式仍是占位内容，我不会把它当作真实信息。"
        : "Use the Contact page for the public contact options shown on the site. If a contact field is still placeholder-marked, I should not treat it as final public information."
    );
  }

  if (/(award|honor|prize|奖|荣誉|竞赛)/i.test(question)) {
    const list = awards.map((award) => `- ${t(award.title, locale)}: ${t(award.description, locale)}`).join("\n");
    return withLinks(
      locale === "zh"
        ? `奖项页面已经搭好结构，但不会编造真实奖项：\n${list}`
        : `The awards page is structured, but it does not invent achievements:\n${list}`
    );
  }

  if (/(timeline|when|history|时间线|什么时候)/i.test(question)) {
    const list = timelineItems.map((item) => `- ${t(item.date, locale)}: ${t(item.title, locale)} — ${t(item.description, locale)}`).join("\n");
    return withLinks(locale === "zh" ? `网站时间线目前包含：\n${list}` : `The site timeline currently includes:\n${list}`);
  }

  if (matchedSources.length > 0) {
    const source = matchedSources[0].source;
    const body = t(source.body, locale)
      .split("\n")
      .filter(Boolean)
      .slice(0, 4)
      .join("\n");
    return withLinks(
      locale === "zh"
        ? `我在 ${t(source.title, locale)} 中找到了最相关的内容：\n${body}`
        : `The closest relevant section I found is ${t(source.title, locale)}:\n${body}`
    );
  }

  return withLinks(unknown[locale]);
}

function formatHistory(history: ChatHistoryMessage[] = []) {
  return history
    .slice(-8)
    .map((message) => `${message.role === "user" ? "Visitor" : "Atlas Assistant"}: ${message.content.slice(0, 700)}`)
    .join("\n");
}

export async function answerQuestion(question: string, locale: Locale, history: ChatHistoryMessage[] = []): Promise<ChatAnswer> {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    return {
      ...localFallback(question, locale),
      source: "local"
    };
  }

  const model = process.env.OPENAI_MODEL ?? "gpt-4.1-mini";
  const systemPrompt =
    [
      "You are Atlas Assistant, an AI guide for Project Atlas.",
      "You are not a general-purpose chatbot. Help visitors understand the student, projects, research, manuscript, resume, awards, timeline, and navigation of this website.",
      "Answer only from the provided website content. Never invent achievements, scores, schools, contact details, project facts, motivations, or experiences.",
      "If the answer cannot be found in the website content, say exactly: \"I couldn’t find that information in this website.\"",
      "If content is marked placeholder-only, be honest that it is not finalized.",
      "Sound calm, thoughtful, curious, honest, and academic. Never use marketing language.",
      "Keep normal answers concise, usually 100–300 words. Provide more detail only when asked."
    ].join(" ");

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        input: [
          {
            role: "system",
            content: systemPrompt
          },
          {
            role: "user",
            content: [
              `Locale: ${locale}`,
              "",
              `Recent conversation:\n${formatHistory(history) || "No prior conversation."}`,
              "",
              `Website content:\n${knowledgeSections(locale)}`,
              "",
              `Question:\n${question}`
            ].join("\n")
          }
        ],
        max_output_tokens: 450
      })
    });

    if (!response.ok) {
      return { ...localFallback(question, locale), source: "local" };
    }

    const data = (await response.json()) as {
      output_text?: string;
      output?: Array<{ content?: Array<{ text?: string }> }>;
    };

    const text =
      data.output_text ??
      data.output?.flatMap((item) => item.content ?? []).map((content) => content.text).find(Boolean);

    if (!text) {
      return { ...localFallback(question, locale), source: "local" };
    }

    return {
      answer: text,
      links: relatedLinks(question, text, locale),
      source: "openai"
    };
  } catch {
    return {
      ...localFallback(question, locale),
      source: "local"
    };
  }
}

export function chatIsEnabled() {
  return siteConfig.chatEnabled;
}
