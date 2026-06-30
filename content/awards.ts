import type { Award } from "./types";

export const awards: Award[] = [
  {
    id: "academic-award-placeholder",
    title: { en: "[Add verified academic award title]", zh: "[添加经过确认的学术奖项名称]" },
    organization: { en: "[Add real organization]", zh: "[添加真实机构]" },
    date: { en: "[Add real date]", zh: "[添加真实日期]" },
    category: "Academic",
    description: {
      en: "Replace this with a verified award, honor, or recognition. Do not add invented scores, ranks, or certificates.",
      zh: "请替换为经过确认的奖项、荣誉或认可。不要添加虚构分数、排名或证书。"
    },
    verification: {
      label: { en: "Verification", zh: "验证" },
      href: "#",
      placeholder: true
    },
    priority: 10,
    certificateImage: "/images/award-placeholder.svg",
    verificationLink: "#",
    placeholder: true
  },
  {
    id: "programming-award-placeholder",
    title: { en: "[Add verified programming award title]", zh: "[添加经过确认的编程奖项名称]" },
    organization: { en: "[Add real organization]", zh: "[添加真实机构]" },
    date: { en: "[Add real date]", zh: "[添加真实日期]" },
    category: "Programming",
    description: {
      en: "Use this card for a real hackathon, competition, project recognition, or technical honor.",
      zh: "此卡片可用于真实黑客松、竞赛、项目认可或技术荣誉。"
    },
    verification: {
      label: { en: "Verification", zh: "验证" },
      href: "#",
      placeholder: true
    },
    priority: 20,
    certificateImage: "/images/award-placeholder.svg",
    verificationLink: "#",
    placeholder: true
  },
  {
    id: "math-award-placeholder",
    title: { en: "[Add verified mathematics award title]", zh: "[添加经过确认的数学奖项名称]" },
    organization: { en: "[Add real organization]", zh: "[添加真实机构]" },
    date: { en: "[Add real date]", zh: "[添加真实日期]" },
    category: "Mathematics",
    description: {
      en: "Add only real mathematics achievements with accurate dates, organizations, and verification links when available.",
      zh: "仅添加真实数学成就，并在可用时附上准确日期、机构与验证链接。"
    },
    verification: {
      label: { en: "Verification", zh: "验证" },
      href: "#",
      placeholder: true
    },
    priority: 30,
    certificateImage: "/images/award-placeholder.svg",
    verificationLink: "#",
    placeholder: true
  },
  {
    id: "school-honor-placeholder",
    title: { en: "[Add verified school honor]", zh: "[添加经过确认的学校荣誉]" },
    organization: { en: "[Add real school / program]", zh: "[添加真实学校 / 项目]" },
    date: { en: "[Add real date]", zh: "[添加真实日期]" },
    category: "School",
    description: {
      en: "Use this for verified school-level honors, leadership, or academic recognition.",
      zh: "用于真实的校级荣誉、领导力经历或学术认可。"
    },
    verification: {
      label: { en: "Verification", zh: "验证" },
      href: "#",
      placeholder: true
    },
    priority: 40,
    certificateImage: "/images/award-placeholder.svg",
    verificationLink: "#",
    placeholder: true
  }
];
