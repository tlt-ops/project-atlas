import type { Project } from "./types";

const projectNarrativePlaceholders = {
  timeline: { en: "[Add real project date / period]", zh: "[添加真实项目日期 / 时间段]" },
  origin: {
    en: "[Add real origin: what situation, question, or need started this project]",
    zh: "[添加真实起点：是什么情境、问题或需求启动了这个项目]"
  },
  motivation: {
    en: "[Add real motivation: why this project mattered enough to build]",
    zh: "[添加真实动机：为什么这个项目值得被建造]"
  },
  coreQuestion: {
    en: "[Add real core question this project investigates]",
    zh: "[添加这个项目真正探究的核心问题]"
  },
  journey: {
    en: [
      "[Add real journey step: initial framing]",
      "[Add real journey step: prototype or experiment]",
      "[Add real journey step: testing, feedback, or revision]"
    ],
    zh: [
      "[添加真实过程：最初如何定义问题]",
      "[添加真实过程：原型或实验如何展开]",
      "[添加真实过程：测试、反馈或修改如何发生]"
    ]
  },
  turningPoint: {
    en: "[Add real turning point: the moment the project changed direction or became clearer]",
    zh: "[添加真实转折点：项目改变方向或变得清晰的时刻]"
  },
  biggestChallenge: {
    en: "[Add real biggest challenge: technical, conceptual, research, or user-facing]",
    zh: "[添加真实最大挑战：技术、概念、研究或用户层面的挑战]"
  },
  biggestGrowth: {
    en: "[Add real biggest growth: what changed in your thinking or ability]",
    zh: "[添加真实最大成长：你的思考或能力发生了什么变化]"
  },
  reflection: {
    en: "[Add real reflection: what this project now means in the larger narrative]",
    zh: "[添加真实反思：这个项目在整体叙事中意味着什么]"
  },
  futureDirection: {
    en: "[Add real future direction: next version, evaluation, or research path]",
    zh: "[添加真实未来方向：下一版、评估或研究路径]"
  },
  techStack: ["[Tech stack placeholder]"],
  github: {
    label: { en: "[Add repository link]", zh: "[添加代码仓库链接]" },
    href: "#",
    placeholder: true
  },
  demo: {
    label: { en: "[Add public project link]", zh: "[添加公开项目链接]" },
    href: "#",
    placeholder: true
  }
} satisfies Pick<
  Project,
  | "timeline"
  | "origin"
  | "motivation"
  | "coreQuestion"
  | "journey"
  | "turningPoint"
  | "biggestChallenge"
  | "biggestGrowth"
  | "reflection"
  | "futureDirection"
  | "techStack"
  | "github"
  | "demo"
>;

export const projects: Project[] = [
  {
    slug: "ai-memory-trainer",
    coverImage: "/images/project-ai-memory.svg",
    title: { en: "AI Memory Trainer", zh: "人工智能记忆训练器" },
    ...projectNarrativePlaceholders,
    status: "concept",
    category: ["AI", "Social Impact", "Product"],
    shortDescription: {
      en: "A placeholder project exploring how AI can support memory and learning.",
      zh: "一个探索人工智能如何支持记忆与学习的占位项目。"
    },
    longDescription: {
      en: "This entry is intentionally marked as placeholder content. Replace it with the actual problem, users, architecture, evaluation, and impact once the project is real.",
      zh: "此条目明确为占位内容。项目真实完成后，请替换为实际问题、用户、架构、评估与影响。"
    },
    demoLink: "#",
    time: { en: "[Add real project date / period]", zh: "[添加真实项目日期 / 时间段]" },
    contribution: {
      en: "Designed the concept, built core logic, tested interactions.",
      zh: "设计概念、构建核心逻辑、测试交互。"
    },
    process: {
      en: "Frame the learning problem, prototype recall flows, test feedback loops, and refine the interface.",
      zh: "定义学习问题，原型化回忆流程，测试反馈闭环，并优化界面。"
    },
    whatILearned: {
      en: "How to connect user needs with intelligent systems.",
      zh: "如何把用户需求与智能系统连接起来。"
    },
    media: [
      {
        type: "image",
        src: "/images/project-ai-memory.svg",
        alt: { en: "AI Memory Trainer placeholder media", zh: "人工智能记忆训练器占位媒体" },
        caption: { en: "[Add real project media caption]", zh: "[添加真实项目媒体说明]" },
        placeholder: true
      }
    ],
    gallery: ["/images/project-ai-memory.svg"],
    videos: [],
    tags: ["AI", "learning", "memory", "human-centered"],
    featured: true,
    placeholder: true
  },
  {
    slug: "math-visualization-experiment",
    coverImage: "/images/project-math-visualization.svg",
    title: { en: "Math Visualization Experiment", zh: "数学可视化实验" },
    ...projectNarrativePlaceholders,
    status: "concept",
    category: ["Mathematics", "Visualization", "Design"],
    shortDescription: {
      en: "An interactive placeholder exploration of mathematical patterns.",
      zh: "一个关于数学模式交互探索的占位项目。"
    },
    longDescription: {
      en: "Use this page for a real visualization project, proof exploration, simulation, or explanatory interface.",
      zh: "可将此页替换为真实的可视化项目、证明探索、模拟或解释型界面。"
    },
    demoLink: "#",
    time: { en: "[Add real project date / period]", zh: "[添加真实项目日期 / 时间段]" },
    contribution: {
      en: "Created visual model and interaction design.",
      zh: "创建视觉模型与交互设计。"
    },
    process: {
      en: "Choose a mathematical idea, map it to a visual system, then add interaction that reveals structure.",
      zh: "选择一个数学思想，将其映射为视觉系统，再通过交互揭示结构。"
    },
    whatILearned: {
      en: "How abstraction can become visual intuition.",
      zh: "抽象如何变成视觉直觉。"
    },
    media: [
      {
        type: "image",
        src: "/images/project-math-visualization.svg",
        alt: { en: "Math Visualization Experiment placeholder media", zh: "数学可视化实验占位媒体" },
        caption: { en: "[Add real project media caption]", zh: "[添加真实项目媒体说明]" },
        placeholder: true
      }
    ],
    gallery: ["/images/project-math-visualization.svg"],
    videos: [],
    tags: ["math", "visualization", "interaction"],
    featured: true,
    placeholder: true
  },
  {
    slug: "computer-science-ia-system",
    coverImage: "/images/project-cs-ia.svg",
    title: { en: "Computer Science IA System", zh: "计算机科学 IA 系统" },
    ...projectNarrativePlaceholders,
    status: "concept",
    category: ["Computer Science", "Academic", "Research"],
    shortDescription: {
      en: "A structured system placeholder for an academic computer science project.",
      zh: "一个用于学术计算机科学项目的结构化系统占位。"
    },
    longDescription: {
      en: "Replace this with the real IA problem statement, client context, success criteria, implementation details, and testing evidence.",
      zh: "请替换为真实 IA 的问题陈述、客户背景、成功标准、实现细节与测试证据。"
    },
    demoLink: "#",
    time: { en: "[Add real project date / period]", zh: "[添加真实项目日期 / 时间段]" },
    contribution: {
      en: "Designed data model, built interface, documented process.",
      zh: "设计数据模型、构建界面、记录过程。"
    },
    process: {
      en: "Move from requirements to data structures, UI flows, testing, and documented evaluation.",
      zh: "从需求出发，推进到数据结构、界面流程、测试与记录评估。"
    },
    whatILearned: {
      en: "How software engineering turns requirements into systems.",
      zh: "软件工程如何把需求变成系统。"
    },
    media: [
      {
        type: "image",
        src: "/images/project-cs-ia.svg",
        alt: { en: "Computer Science IA System placeholder media", zh: "计算机科学 IA 系统占位媒体" },
        caption: { en: "[Add real project media caption]", zh: "[添加真实项目媒体说明]" },
        placeholder: true
      }
    ],
    gallery: ["/images/project-cs-ia.svg"],
    videos: [],
    tags: ["CS", "academic", "systems"],
    featured: true,
    placeholder: true
  },
  {
    slug: "research-question-map",
    coverImage: "/images/project-research-map.svg",
    title: { en: "Research Question Map", zh: "研究问题地图" },
    ...projectNarrativePlaceholders,
    status: "concept",
    category: ["Research", "Product", "Design"],
    shortDescription: {
      en: "A placeholder interface for organizing inquiry across math, AI, and school research.",
      zh: "用于组织数学、人工智能与校内研究问题的占位界面。"
    },
    longDescription: {
      en: "This can become a real knowledge graph, note system, literature map, or research planning tool.",
      zh: "这里可以发展为真实的知识图谱、笔记系统、文献地图或研究规划工具。"
    },
    demoLink: "#",
    time: { en: "[Add real project date / period]", zh: "[添加真实项目日期 / 时间段]" },
    contribution: {
      en: "Defined information architecture and prototype interaction patterns.",
      zh: "定义信息架构并原型化交互模式。"
    },
    process: {
      en: "Collect questions, cluster topics, identify methods, and connect evidence to claims.",
      zh: "收集问题、聚类主题、识别方法，并把证据与论点连接起来。"
    },
    whatILearned: {
      en: "How research thinking benefits from clear systems of organization.",
      zh: "研究思维如何受益于清晰的组织系统。"
    },
    media: [
      {
        type: "image",
        src: "/images/project-research-map.svg",
        alt: { en: "Research Question Map placeholder media", zh: "研究问题地图占位媒体" },
        caption: { en: "[Add real project media caption]", zh: "[添加真实项目媒体说明]" },
        placeholder: true
      }
    ],
    gallery: ["/images/project-research-map.svg"],
    videos: [],
    tags: ["research", "knowledge", "notes"],
    featured: false,
    placeholder: true
  }
];
