import type { ResearchItem } from "./types";

const researchScaffold = {
  status: "placeholder",
  statusLabel: { en: "[Add real research status]", zh: "[添加真实研究状态]" },
  reflection: {
    en: "[Add real reflection: why this question matters, what the method limits are, and what should improve next]",
    zh: "[添加真实反思：这个问题为什么重要、方法有什么限制、下一步如何改进]"
  },
  publication: {
    en: "[Add publication, submission, class context, or archive status]",
    zh: "[添加发表、提交、课程背景或归档状态]"
  },
  file: {
    label: { en: "Research file", zh: "研究文件" },
    href: "#",
    placeholder: true
  }
} satisfies Pick<ResearchItem, "status" | "statusLabel" | "reflection" | "publication" | "file">;

export const researchItems: ResearchItem[] = [
  {
    slug: "math-ia",
    title: { en: "Math IA", zh: "数学 IA" },
    subject: { en: "Mathematics", zh: "数学" },
    type: "IA",
    ...researchScaffold,
    abstract: {
      en: "[Abstract placeholder] Add the real mathematical context, question, method, and conclusion only when ready.",
      zh: "[摘要占位] 准备好后添加真实数学背景、问题、方法与结论。"
    },
    researchQuestion: {
      en: "[Add your actual research question here]",
      zh: "[在这里添加真实研究问题]"
    },
    methods: {
      en: "[Method placeholder: modeling, proof, simulation, statistics, or another valid approach]",
      zh: "[方法占位：建模、证明、模拟、统计或其他有效方法]"
    },
    tools: { en: ["[Tool placeholder]"], zh: ["[工具占位]"] },
    keyInsight: {
      en: "[Add real key insight after the investigation]",
      zh: "[完成探究后添加真实关键洞察]"
    },
    fileLink: "#",
    date: { en: "[Add real date]", zh: "[添加真实日期]" },
    tags: ["math", "IA", "modeling"],
    placeholder: true
  },
  {
    slug: "physics-ia",
    title: { en: "Physics IA", zh: "物理 IA" },
    subject: { en: "Physics", zh: "物理" },
    type: "IA",
    ...researchScaffold,
    abstract: {
      en: "[Abstract placeholder] Add the real experiment setup, variables, data, and evaluation later.",
      zh: "[摘要占位] 之后添加真实实验设置、变量、数据与评估。"
    },
    researchQuestion: { en: "[Add your actual research question here]", zh: "[在这里添加真实研究问题]" },
    methods: { en: "[Experiment / measurement method placeholder]", zh: "[实验 / 测量方法占位]" },
    tools: { en: ["[Sensor / analysis tool placeholder]"], zh: ["[传感器 / 分析工具占位]"] },
    keyInsight: { en: "[Add real key insight after the investigation]", zh: "[完成探究后添加真实关键洞察]" },
    fileLink: "#",
    date: { en: "[Add real date]", zh: "[添加真实日期]" },
    tags: ["physics", "IA", "experiment"],
    placeholder: true
  },
  {
    slug: "computer-science-ia",
    title: { en: "Computer Science IA", zh: "计算机科学 IA" },
    subject: { en: "Computer Science", zh: "计算机科学" },
    type: "IA",
    ...researchScaffold,
    abstract: {
      en: "[Abstract placeholder] Add the real client problem, solution architecture, testing, and evaluation later.",
      zh: "[摘要占位] 之后添加真实客户问题、解决方案架构、测试与评估。"
    },
    researchQuestion: { en: "[Add your actual research or design question here]", zh: "[在这里添加真实研究或设计问题]" },
    methods: { en: "[Software engineering method placeholder]", zh: "[软件工程方法占位]" },
    tools: { en: ["[Language / framework placeholder]"], zh: ["[语言 / 框架占位]"] },
    keyInsight: { en: "[Add real key insight after the investigation]", zh: "[完成探究后添加真实关键洞察]" },
    fileLink: "#",
    date: { en: "[Add real date]", zh: "[添加真实日期]" },
    tags: ["CS", "IA", "systems"],
    placeholder: true
  },
  {
    slug: "economics-ia",
    title: { en: "Economics IA", zh: "经济学 IA" },
    subject: { en: "Economics", zh: "经济学" },
    type: "IA",
    ...researchScaffold,
    abstract: {
      en: "[Abstract placeholder] Add the real article context, economic theory, analysis, and evaluation.",
      zh: "[摘要占位] 添加真实文章背景、经济理论、分析与评价。"
    },
    researchQuestion: { en: "[Add your actual research question here]", zh: "[在这里添加真实研究问题]" },
    methods: { en: "[Economic analysis method placeholder]", zh: "[经济分析方法占位]" },
    tools: { en: ["[Data / diagram placeholder]"], zh: ["[数据 / 图表占位]"] },
    keyInsight: { en: "[Add real key insight after the investigation]", zh: "[完成探究后添加真实关键洞察]" },
    fileLink: "#",
    date: { en: "[Add real date]", zh: "[添加真实日期]" },
    tags: ["economics", "IA", "analysis"],
    placeholder: true
  },
  {
    slug: "extended-essay",
    title: { en: "Extended Essay", zh: "拓展论文" },
    subject: { en: "[Subject placeholder]", zh: "[学科占位]" },
    type: "EE",
    ...researchScaffold,
    abstract: {
      en: "[Abstract placeholder] Add the real topic, research question, methodology, and argument after the subject is chosen.",
      zh: "[摘要占位] 选定学科后添加真实主题、研究问题、方法与论证。"
    },
    researchQuestion: { en: "[Add your actual research question here]", zh: "[在这里添加真实研究问题]" },
    methods: { en: "[Methodology placeholder]", zh: "[方法论占位]" },
    tools: { en: ["[Source / tool placeholder]"], zh: ["[资料 / 工具占位]"] },
    keyInsight: { en: "[Add real key insight after the investigation]", zh: "[完成探究后添加真实关键洞察]" },
    fileLink: "#",
    date: { en: "[Add real date]", zh: "[添加真实日期]" },
    tags: ["EE", "research", "writing"],
    placeholder: true
  }
];
