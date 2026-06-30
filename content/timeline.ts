import type { TimelineItem } from "./types";

export const timelineItems: TimelineItem[] = [
  {
    id: "education-placeholder",
    date: { en: "[Education date]", zh: "[教育日期]" },
    title: { en: "Education milestone", zh: "教育里程碑" },
    description: {
      en: "[Add school, program, coursework, or academic focus here.]",
      zh: "[在这里添加学校、项目、课程或学术方向。]"
    },
    type: "education"
  },
  {
    id: "project-placeholder",
    date: { en: "[Project period]", zh: "[项目时间]" },
    title: { en: "Project milestone", zh: "项目里程碑" },
    description: {
      en: "A future place to highlight a meaningful build, prototype, or technical experiment.",
      zh: "未来用于突出重要建造、原型或技术实验的位置。"
    },
    type: "project"
  },
  {
    id: "research-placeholder",
    date: { en: "[Research period]", zh: "[研究时间]" },
    title: { en: "Research milestone", zh: "研究里程碑" },
    description: {
      en: "Use this to connect IA, EE, independent study, or research notes into a coherent story.",
      zh: "用于把 IA、EE、独立学习或研究笔记连接成连贯故事。"
    },
    type: "research"
  },
  {
    id: "award-placeholder",
    date: { en: "[Award date]", zh: "[奖项日期]" },
    title: { en: "Award or recognition", zh: "奖项或认可" },
    description: {
      en: "Add only verified honors, with accurate organization names and dates.",
      zh: "仅添加经过确认的荣誉，并确保机构名称与日期准确。"
    },
    type: "award"
  }
];
