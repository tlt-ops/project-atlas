import { readChapterManuscript, readPrefaceManuscript } from "@/lib/manuscript";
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
  number: Record<Locale, string>;
  continueHref: string;
  continueLabel: Record<Locale, string>;
};

export type PrefaceContent = {
  title: string;
  body: string[];
};

type ChapterCopy = Pick<
  NarrativeChapter,
  "heading" | "title" | "body" | "reflectionTitle" | "reflection" | "nextQuestionTitle" | "nextQuestion"
>;

const localizedPreface: Partial<Record<Locale, PrefaceContent>> = {
  zh: {
    title: "前言",
    body: [
      "这个网站存在，是因为智力工作很少从一个完成后的成就开始。它常常从一个问题开始；这个问题停留得足够久，直到改变一个人看世界的方式。",
      "有些问题会变成数学模型。有些会变成小程序、研究笔记、未完成的原型，或一次谨慎的反思。单独看，它们都可能显得普通。放在一起，它们构成了一份注意力的记录：什么被看见，什么被测试，什么变得更清楚，什么仍然保持开放。",
      "接下来的页面并不是为了证明一个已经完成的身份。它们是为了保存思考本身的移动。这是一本文字仍在生长的笔记，记录数学、计算机科学、人工智能与人的好奇心开始彼此塑造的地方。"
    ]
  }
};

const localizedChapterCopy: Partial<Record<Locale, Record<NarrativeChapterKey, ChapterCopy>>> = {
  zh: {
    origins: {
      heading: "看见模式",
      title: "看见模式",
      body: [
        "黑板已经写满了。",
        "老师又在角落里写下一个方程。",
        "我以为那只是另一道题。",
        "但它同时解开了前面三道题。",
        "我记得自己从笔记本上抬起头，停了几秒。",
        "原来数学并不是我以为的那样。",
        "那是我第一次意识到，一个想法可以解决一整类问题。",
        "那个瞬间一直留在我心里。",
        "从那以后，我不再只问，",
        "“这道题该怎么解？”",
        "相反，我开始问，",
        "“这是什么类型的问题？”",
        "如果我理解了其中的模式，答案常常会变得出乎意料地简单。",
        "几年后，当我开始编程时，那种感觉又回来了。",
        "算法并不只是指令。",
        "它们是能够行动的模式。",
        "无论是在理解人工智能、设计软件，还是建模教育数据时，我都发现自己总会在写代码之前先停一下。",
        "我是在先寻找模式。",
        "回头看，数学教会我的并不只是如何解决问题。",
        "它教会我，在试图解决问题之前，应该先看向哪里。"
      ],
      reflectionTitle: "反思",
      reflection: [
        "数学给我的最重要的东西不是计算。",
        "而是在寻找答案之前，先寻找结构。",
        "这个习惯后来安静地成为我之后所有建造的基础。"
      ],
      nextQuestionTitle: "下一个问题",
      nextQuestion: ["如果人能够识别模式，", "系统也能学会识别它们吗？"]
    },
    buildingSystems: {
      heading: "建造系统",
      title: "建造系统",
      body: [
        "我原本以为自己在做一个桌面宠物。",
        "一个晚上，我又经历了一次很长的调试，合上了电脑。",
        "第二天，我再次打开它。",
        "角色看着我。",
        "然后，它提到了我们前一天聊过的事情。",
        "我停了下来。",
        "有几秒钟，我只是看着屏幕。",
        "这个功能本身很小。",
        "它背后的代码也并不特别复杂。",
        "但它突然不再像软件。",
        "在那之前，我一直在想功能。",
        "它应该怎样移动？",
        "它应该怎样说话？",
        "它应该怎样回应？",
        "那个瞬间安静地改变了这个项目。",
        "我不再只是想做一个更好的桌面宠物。",
        "我开始想理解，一个数字生命可能需要什么。",
        "随着项目继续生长，我发现了另一个挑战。",
        "用户很少能准确说出自己想要什么。",
        "他们能描述什么地方别扭。",
        "他们能描述什么地方自然。",
        "但找到正确的交互，是设计者的责任。",
        "从那以后，每一个新功能都从另一个问题开始。",
        "不是，",
        "“我接下来应该做什么？”",
        "而是，",
        "“这个体验应该产生什么？”",
        "这个问题一直留了下来。",
        "它塑造了我之后建造的软件。",
        "也继续塑造着我未来想建造的系统。"
      ],
      reflectionTitle: "反思",
      reflection: [
        "好的软件很少由它包含多少功能来定义。",
        "它更常由人是否忘记自己正在与软件交互来定义。"
      ],
      nextQuestionTitle: "下一个问题",
      nextQuestion: ["如果一个系统能够记住，", "它应该记住什么？", "又应该忘记什么？"]
    },
    meetingReality: {
      heading: "面对现实",
      title: "面对现实",
      body: [
        "在那之前，我提出的大多数问题都住在电脑里。",
        "然后，它们出现在我面前。",
        "我仍然记得，自己问一群留守儿童怎么看待他们的父母。",
        "房间突然安静了下来。",
        "有人低下头。",
        "有人犹豫。",
        "也有人只是笑了笑，没有回答。",
        "这并不是因为他们不爱自己的父母。",
        "而是因为许多人已经不知道该如何描述一种很少经历的东西。",
        "那阵沉默在谈话结束后很久仍然留在我心里。",
        "那是我第一次意识到，许多我希望技术解决的问题，并不只是技术问题。",
        "它们是人的问题。",
        "我不能写一个软件来替代陪伴。",
        "我不能设计一个算法来替代共同长大。",
        "技术有它的边界。",
        "接受这些边界，并没有让技术变得不重要。",
        "它让我提出了更好的问题。",
        "如果技术不能替代人的连接，",
        "它仍然可以做什么？",
        "这个问题安静地改变了我工作的方向。",
        "我不再只是因为系统有趣就去建造它们，",
        "而是开始关心系统如何移除障碍、创造机会，并让支持更容易抵达。",
        "我后来为这个项目建的网站，只是其中一种可能的回答。",
        "问题本身留了下来。",
        "它后来进入了我的数学研究、软件项目，以及我今天仍在继续探索的问题。"
      ],
      reflectionTitle: "反思",
      reflection: ["面对现实并没有改变我对技术的兴趣。", "它改变了我想建造技术的原因。"],
      nextQuestionTitle: "下一个问题",
      nextQuestion: ["如果技术不能替代人，", "它怎样帮助人更完整地成为自己？"]
    },
    lookingForward: {
      heading: "走向未来",
      title: "走向未来",
      body: [
        "人们常问我未来想学什么。",
        "计算机科学是最显然的答案。",
        "但我并不认为这是完整的答案。",
        "这本笔记里的项目探索过不同领域。",
        "数学。",
        "人工智能。",
        "软件工程。",
        "机器学习。",
        "教育。",
        "乍看之下，它们似乎并不相关。",
        "但对我来说，它们一直是在用不同方式探索同一个问题。",
        "更好的系统如何为人创造更多机会？",
        "我不知道十年后哪个学科会给出最好的答案。",
        "也许仍然是计算机科学。",
        "也许会变成机器人学。",
        "也许会是某种现在还不存在的东西。",
        "这种不确定并不让我担心。",
        "因为我从来不是执着于某一个领域。",
        "我一直执着于那个问题。",
        "回头看，每一个项目都安静地修正了我原本相信的东西。",
        "数学教我寻找模式。",
        "软件教我建造系统。",
        "现实教我，系统最终必须服务于人。",
        "我预期下一章还会再次修正我。",
        "这正是研究值得做的原因。",
        "不是因为它保证答案，",
        "而是因为它不断用更好的问题替换它们。"
      ],
      reflectionTitle: "反思",
      reflection: ["我学习的领域可能会改变。", "但我关心的问题大概不会。"],
      nextQuestionTitle: "下一个问题",
      nextQuestion: ["什么问题值得用一生去尝试回答？"]
    }
  }
};

const chapterSources: Record<NarrativeChapterKey, ChapterSource> = {
  origins: {
    fileName: "01_SEEING_PATTERNS.md",
    number: { en: "Chapter I", zh: "第一章" },
    continueHref: "/projects",
    continueLabel: { en: "Continue to Chapter II", zh: "继续到第二章" }
  },
  buildingSystems: {
    fileName: "02_BUILDING_SYSTEMS.md",
    number: { en: "Chapter II", zh: "第二章" },
    continueHref: "/blog",
    continueLabel: { en: "Continue to Chapter III", zh: "继续到第三章" }
  },
  meetingReality: {
    fileName: "03_MEETING_REALITY.md",
    number: { en: "Chapter III", zh: "第三章" },
    continueHref: "/resume",
    continueLabel: { en: "Continue to Chapter IV", zh: "继续到第四章" }
  },
  lookingForward: {
    fileName: "04_LOOKING_FORWARD.md",
    number: { en: "Chapter IV", zh: "第四章" },
    continueHref: "/research",
    continueLabel: { en: "Continue to the Appendix", zh: "继续到附录" }
  }
};

export function getPrefaceContent(locale: Locale): PrefaceContent {
  const manuscript = readPrefaceManuscript();
  return localizedPreface[locale] ?? { title: manuscript.title, body: manuscript.body };
}

export function getNarrativeChapter(key: NarrativeChapterKey, locale: Locale): NarrativeChapter {
  const source = chapterSources[key];
  const manuscript = readChapterManuscript(source.fileName);
  const localized = localizedChapterCopy[locale]?.[key];

  return {
    number: source.number[locale],
    heading: localized?.heading ?? manuscript.title,
    title: localized?.title ?? manuscript.title,
    body: localized?.body ?? manuscript.body,
    reflectionTitle: localized?.reflectionTitle ?? manuscript.reflectionTitle,
    reflection: localized?.reflection ?? manuscript.reflection,
    nextQuestionTitle: localized?.nextQuestionTitle ?? manuscript.nextQuestionTitle,
    nextQuestion: localized?.nextQuestion ?? manuscript.nextQuestion,
    continueHref: source.continueHref,
    continueLabel: source.continueLabel[locale]
  };
}
