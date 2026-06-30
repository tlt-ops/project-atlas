import type { Locale, LocalizedString } from "./types";

export const locales: Locale[] = ["en", "zh"];

export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "English",
  zh: "中文"
};

export const siteConfig = {
  name: "[YOUR NAME]",
  title: "[YOUR NAME] | Mathematics, AI, and Computer Science",
  description:
    "A personal academic website for university applications, research presentation, projects, resume, and long-term identity.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://project-atlas-xi-two.vercel.app",
  introSentence: "Where mathematics becomes intelligence.",
  themeStorageKey: "academic-ai-theme",
  localeStorageKey: "academic-ai-locale",
  introStorageKey: "academic-ai-intro-played",
  chatEnabled: process.env.NEXT_PUBLIC_ENABLE_CHAT !== "false",
  analyticsEnabled: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true"
};

export const pageMeta: Record<
  string,
  {
    title: LocalizedString;
    description: LocalizedString;
  }
> = {
  home: {
    title: {
      en: "[YOUR NAME] | Student, Builder, Researcher",
      zh: "[你的姓名] | 学生、建造者、研究者"
    },
    description: {
      en: "A cinematic academic archive of projects, research, experiments, and ideas at the intersection of mathematics and AI.",
      zh: "一个连接数学、人工智能与计算机科学的学术型个人网站。"
    }
  },
  about: {
    title: { en: "About | [YOUR NAME]", zh: "关于 | [你的姓名]" },
    description: {
      en: "A narrative profile covering interests, education, programming, mathematics, AI, and future goals.",
      zh: "关于兴趣、教育、编程、数学、人工智能和未来目标的个人叙事。"
    }
  },
  projects: {
    title: { en: "Projects | [YOUR NAME]", zh: "项目 | [你的姓名]" },
    description: {
      en: "Programming, AI, mathematics, research, product, design, and social impact project placeholders.",
      zh: "编程、人工智能、数学、研究、产品、设计与社会影响项目占位展示。"
    }
  },
  research: {
    title: { en: "Research | [YOUR NAME]", zh: "研究 | [你的姓名]" },
    description: {
      en: "Research directions, IA and EE placeholders, methods, questions, and academic notes.",
      zh: "研究方向、IA 与 EE 占位内容、方法、问题与学术笔记。"
    }
  },
  awards: {
    title: { en: "Awards | [YOUR NAME]", zh: "奖项 | [你的姓名]" },
    description: {
      en: "A structured awards and honors page with placeholders for verified achievements.",
      zh: "用于添加真实奖项与荣誉的结构化页面。"
    }
  },
  blog: {
    title: { en: "Essays & Notes | [YOUR NAME]", zh: "文章与笔记 | [你的姓名]" },
    description: {
      en: "A polished coming-soon space for future essays, research notes, and learning reflections.",
      zh: "未来用于发布文章、研究笔记与学习反思的空间。"
    }
  },
  resume: {
    title: { en: "Resume | [YOUR NAME]", zh: "简历 | [你的姓名]" },
    description: {
      en: "Resume overview, education, skills, projects, research, awards, and PDF placeholder.",
      zh: "简历概览、教育、技能、项目、研究、奖项与简历文件占位。"
    }
  },
  contact: {
    title: { en: "Contact | [YOUR NAME]", zh: "联系 | [你的姓名]" },
    description: {
      en: "Safe public contact options, placeholder social links, and a non-secret contact form.",
      zh: "安全的公开联系方式、社交链接占位与联系表单。"
    }
  }
};

export function getSiteName(locale: Locale) {
  if (locale === "zh" && siteConfig.name === "[YOUR NAME]") {
    return "[你的姓名]";
  }

  return siteConfig.name;
}

const localizedContentLabels: Record<string, LocalizedString> = {
  AI: { en: "AI", zh: "人工智能" },
  Academic: { en: "Academic", zh: "学术" },
  academic: { en: "academic", zh: "学术" },
  analysis: { en: "analysis", zh: "分析" },
  Competition: { en: "Competition", zh: "竞赛" },
  "Computer Science": { en: "Computer Science", zh: "计算机科学" },
  CS: { en: "CS", zh: "计算机科学" },
  Design: { en: "Design", zh: "设计" },
  economics: { en: "economics", zh: "经济学" },
  experiment: { en: "experiment", zh: "实验" },
  "human-centered": { en: "human-centered", zh: "以人为中心" },
  IA: { en: "IA", zh: "IA" },
  IB: { en: "IB", zh: "IB" },
  interaction: { en: "interaction", zh: "交互" },
  knowledge: { en: "knowledge", zh: "知识" },
  learning: { en: "learning", zh: "学习" },
  Mathematics: { en: "Mathematics", zh: "数学" },
  math: { en: "math", zh: "数学" },
  memory: { en: "memory", zh: "记忆" },
  modeling: { en: "modeling", zh: "建模" },
  notes: { en: "notes", zh: "笔记" },
  Other: { en: "Other", zh: "其他" },
  physics: { en: "physics", zh: "物理" },
  Product: { en: "Product", zh: "产品" },
  Programming: { en: "Programming", zh: "编程" },
  Research: { en: "Research", zh: "研究" },
  research: { en: "research", zh: "研究" },
  SAT: { en: "SAT", zh: "SAT" },
  School: { en: "School", zh: "学校" },
  "Social Impact": { en: "Social Impact", zh: "社会影响" },
  systems: { en: "systems", zh: "系统" },
  TOEFL: { en: "TOEFL", zh: "TOEFL" },
  Visualization: { en: "Visualization", zh: "可视化" },
  visualization: { en: "visualization", zh: "可视化" },
  writing: { en: "writing", zh: "写作" }
};

export function contentLabel(value: string, locale: Locale) {
  return localizedContentLabels[value]?.[locale] ?? value;
}

export const uiText = {
  common: {
    skipIntro: { en: "Skip intro", zh: "跳过开场" },
    viewProjects: { en: "View Projects", zh: "查看项目" },
    exploreResearch: { en: "Explore Research", zh: "探索研究" },
    downloadResume: { en: "Download Resume", zh: "下载简历" },
    resume: { en: "Resume", zh: "简历" },
    featured: { en: "Featured", zh: "精选" },
    placeholder: { en: "Placeholder content", zh: "占位内容" },
    readMore: { en: "Read more", zh: "了解更多" },
    viewDetail: { en: "View detail", zh: "查看详情" },
    all: { en: "All", zh: "全部" },
    search: { en: "Search", zh: "搜索" },
    noResults: { en: "No matching items yet.", zh: "暂时没有匹配项目。" },
    backToProjects: { en: "Back to projects", zh: "返回项目" },
    backToResearch: { en: "Back to research", zh: "返回研究" },
    theme: { en: "Theme", zh: "主题" },
    language: { en: "Language", zh: "语言" },
    system: { en: "System", zh: "系统" },
    light: { en: "Light", zh: "浅色" },
    dark: { en: "Dark", zh: "深色" },
    playSound: { en: "Enable ambient sound", zh: "开启环境声" },
    pauseSound: { en: "Pause ambient sound", zh: "暂停环境声" }
  },
  home: {
    eyebrow: { en: "Where mathematics becomes intelligence", zh: "数学成为智能的地方" },
    identity: { en: "Student · Builder · Researcher", zh: "学生 · 建造者 · 研究者" },
    headline: {
      en: "I build systems that turn curiosity into computation.",
      zh: "我建造把好奇心转化为计算的系统。"
    },
    supporting: {
      en: "A personal archive of research, projects, experiments, and ideas at the intersection of mathematics, artificial intelligence, and human-centered computing.",
      zh: "一个连接数学、人工智能与以人为中心计算的个人档案，记录研究、项目、实验与想法。"
    },
    typewriter: {
      en: ["Curiosity -> model -> system.", "Mathematics as a language for intelligence.", "Computer science as disciplined imagination."],
      zh: ["好奇心 -> 模型 -> 系统。", "数学是智能的语言。", "计算机科学是有纪律的想象力。"]
    },
    careTitle: { en: "What I Care About", zh: "我关注什么" },
    careSubtitle: {
      en: "The work begins with abstract questions, then becomes models, interfaces, experiments, and systems people can actually use.",
      zh: "思考从抽象问题开始，再逐渐成为模型、界面、实验，以及真正可使用的系统。"
    },
    thinkingTitle: { en: "How I Think", zh: "我如何思考" },
    thinkingSubtitle: {
      en: "The pattern is consistent: find structure, model it carefully, test it through computation, and ask whether it helps a person think more clearly.",
      zh: "我的思考方式保持一致：寻找结构，谨慎建模，用计算测试，再追问它是否让人思考得更清楚。"
    },
    researchTitle: { en: "Research Direction", zh: "研究方向" },
    researchSubtitle: {
      en: "A growing archive of questions, methods, and early research directions across mathematics, computing, and human-centered AI.",
      zh: "一个逐渐展开的问题、方法与早期研究方向档案，连接数学、计算与以人为中心的人工智能。"
    },
    chatTitle: { en: "Ask the Site Assistant", zh: "询问网站助手" },
    chatSubtitle: {
      en: "The assistant answers from the structured site content and stays honest when details have not been added.",
      zh: "助手只基于网站结构化内容回答；若信息尚未添加，会明确说明。"
    },
    resumeTitle: { en: "A resume that can grow with the work.", zh: "一份会随作品一起成长的简历。" },
    resumeSubtitle: {
      en: "Education, skills, projects, research, and awards are already structured for future updates.",
      zh: "教育、技能、项目、研究和奖项已经被结构化，方便未来持续更新。"
    },
    contactTitle: { en: "For admissions, research, and collaboration.", zh: "面向申请、研究与合作。" },
    contactSubtitle: {
      en: "Use the contact page for safe public contact details and a placeholder form.",
      zh: "联系页面提供安全的公开联系方式与占位表单。"
    }
  },
  about: {
    title: { en: "A student learning to turn abstraction into systems.", zh: "一个学习把抽象变成系统的学生。" },
    subtitle: {
      en: "This page is intentionally narrative: it should become a thoughtful academic profile rather than a checklist.",
      zh: "这一页刻意采用叙事结构：它应该成为有思想的学术画像，而不只是清单。"
    },
    sections: [
      {
        key: "who",
        title: { en: "Who I Am", zh: "我是谁" },
        body: {
          en: "[Write a short personal introduction here] I am a student interested in computer science, mathematics, AI, and the design of tools that help people learn and think.",
          zh: "[在这里写一段个人介绍] 我是一名对计算机科学、数学、人工智能以及帮助人们学习和思考的工具设计感兴趣的学生。"
        }
      },
      {
        key: "thinking",
        title: { en: "How I Think", zh: "我如何思考" },
        body: {
          en: "I like problems that ask for both precision and imagination: proofs, algorithms, models, interfaces, and the small decisions that make a system understandable.",
          zh: "我喜欢同时需要精确与想象力的问题：证明、算法、模型、界面，以及让系统变得可理解的细节。"
        }
      },
      {
        key: "interests",
        title: { en: "Interests", zh: "兴趣" },
        body: {
          en: "Computer Science, Mathematics, Artificial Intelligence, Human-Centered Computing, learning systems, visualization, and long-term memory tools.",
          zh: "计算机科学、数学、人工智能、以人为中心的计算、学习系统、可视化与长期记忆工具。"
        }
      },
      {
        key: "programming",
        title: { en: "Why Computer Science", zh: "为什么是计算机科学" },
        body: {
          en: "Programming is where ideas become testable. Replace this placeholder with languages, frameworks, systems, and projects you have actually built.",
          zh: "编程让想法变得可测试。请把这里替换成你真实使用过的语言、框架、系统与项目。"
        }
      },
      {
        key: "mathematics",
        title: { en: "Why Mathematics", zh: "为什么是数学" },
        body: {
          en: "Mathematics gives structure to intuition. Add specific topics only when they are truly part of your academic story.",
          zh: "数学为直觉提供结构。只有当某些主题真正属于你的学术故事时，再把它们加入这里。"
        }
      },
      {
        key: "ai",
        title: { en: "Why Artificial Intelligence", zh: "为什么是人工智能" },
        body: {
          en: "AI is treated here as a research and building discipline, not a buzzword. Add actual experiments, readings, and questions over time.",
          zh: "这里把人工智能视为研究与建造的学科，而不是流行词。未来可以添加真实实验、阅读与问题。"
        }
      },
      {
        key: "education",
        title: { en: "Education", zh: "教育" },
        body: {
          en: "[Add school / education background here] Keep school names, dates, coursework, scores, and programs accurate.",
          zh: "[在这里添加学校 / 教育背景] 学校名称、日期、课程、成绩与项目必须保持真实准确。"
        }
      },
      {
        key: "future",
        title: { en: "Future Direction", zh: "未来方向" },
        body: {
          en: "[Add future goals here] Good goals can mention research interests, fields to explore, communities to join, and problems worth studying.",
          zh: "[在这里添加未来目标] 可以写研究兴趣、想探索的领域、希望加入的社区，以及值得长期研究的问题。"
        }
      }
    ]
  },
  pages: {
    projectsTitle: { en: "Curated Work", zh: "作品与探索" },
    projectsSubtitle: {
      en: "Not just a portfolio grid: this is a growing record of systems, prototypes, mathematical explorations, and academic work that show how ideas become testable.",
      zh: "这里不只是项目网格，而是一份不断成长的记录：系统、原型、数学探索与学术作品如何让想法变得可测试。"
    },
    researchTitle: { en: "Research", zh: "研究" },
    researchSubtitle: {
      en: "A publication-style archive for questions, methods, abstracts, and future independent inquiry.",
      zh: "一个论文式研究档案，用于整理问题、方法、摘要与未来的独立探究。"
    },
    awardsTitle: { en: "Awards & Honors", zh: "奖项与荣誉" },
    awardsSubtitle: {
      en: "A careful, non-exaggerated place for verified academic, programming, mathematics, and school achievements.",
      zh: "一个克制、准确的页面，用于展示经过确认的学术、编程、数学与学校荣誉。"
    },
    blogTitle: { en: "Essays & Notes Coming Soon", zh: "文章与笔记即将上线" },
    blogSubtitle: {
      en: "A future archive for technical notes, research reflections, mathematical thinking, and build logs.",
      zh: "未来这里将整理技术笔记、研究反思、数学思考与项目日志。"
    },
    resumeTitle: { en: "Resume", zh: "简历" },
    resumeSubtitle: {
      en: "A formal application-facing summary that connects education, skills, research, projects, and verified recognition.",
      zh: "面向申请的正式总结，连接教育、技能、研究、项目与经过确认的荣誉。"
    },
    contactTitle: { en: "Contact", zh: "联系" },
    contactSubtitle: {
      en: "Public, safe contact placeholders for admissions, research, and collaboration.",
      zh: "为申请、研究与合作准备的安全公开联系方式占位。"
    }
  },
  resume: {
    missingPdf: {
      en: "Resume PDF has not been added yet.",
      zh: "简历文件尚未添加。"
    },
    pdfHelp: {
      en: "Place the final resume at public/resume.pdf when it is ready.",
      zh: "准备好后，可在这里显示最终简历文件。"
    },
    skillGroups: {
      en: ["Programming", "Mathematics", "Artificial Intelligence", "Research", "Writing", "Product Thinking"],
      zh: ["编程", "数学", "人工智能", "研究", "写作", "产品思维"]
    }
  },
  contact: {
    emailLabel: { en: "Email", zh: "邮箱" },
    phoneLabel: { en: "Optional phone", zh: "可选电话" },
    socialsLabel: { en: "Profiles", zh: "个人链接" },
    formName: { en: "Your name", zh: "你的姓名" },
    formEmail: { en: "Your email", zh: "你的邮箱" },
    formMessage: { en: "Message", zh: "留言" },
    formSubmit: { en: "Prepare message", zh: "生成留言" },
    formNotice: {
      en: "This placeholder form does not send data yet. Configure a backend or form service before public use.",
      zh: "这个占位表单暂时不会发送数据。公开使用前请配置后端或表单服务。"
    }
  },
  chat: {
    buttonLabel: { en: "Open Atlas Assistant", zh: "打开 Atlas 助手" },
    title: { en: "Atlas Assistant", zh: "Atlas 助手" },
    subtitle: { en: "A guide to this website", zh: "这个网站的阅读助手" },
    placeholder: { en: "Ask about the manuscript, projects, or research...", zh: "询问手稿、项目或研究..." },
    send: { en: "Send", zh: "发送" },
    initial: {
      en: "I can guide you through Project Atlas using only what is already published here. Ask about the manuscript, projects, research interests, resume, or how to read the site.",
      zh: "我可以只基于这个网站已经发布的内容，帮助你阅读 Project Atlas。你可以询问手稿、项目、研究兴趣、简历，或如何浏览网站。"
    },
    suggestions: [
      { en: "Introduce yourself.", zh: "请介绍你自己。" },
      { en: "What are your research interests?", zh: "你的研究兴趣是什么？" },
      { en: "Tell me about your projects.", zh: "介绍一下你的项目。" },
      { en: "Which project means the most to you?", zh: "哪个项目对你最重要？" },
      { en: "What are you currently exploring?", zh: "你现在正在探索什么？" },
      { en: "Summarize your journey in one minute.", zh: "用一分钟总结你的经历。" }
    ],
    unavailable: {
      en: "The chat is disabled in site configuration.",
      zh: "聊天功能已在站点配置中关闭。"
    }
  },
  footer: {
    statement: {
      en: "A personal academic archive for computer science, mathematics, AI, and human-centered systems.",
      zh: "一个关于计算机科学、数学、人工智能与以人为中心系统的个人学术档案。"
    },
    built: {
      en: "Built with curiosity at the intersection of mathematics and AI.",
      zh: "以好奇心建造，位于数学与人工智能的交汇处。"
    }
  }
};
