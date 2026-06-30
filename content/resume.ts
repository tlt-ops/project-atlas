import { awards } from "./awards";
import { profile } from "./profile";
import { projects } from "./projects";
import { researchItems } from "./research";
import { timelineItems } from "./timeline";
import type { ResumeContent, ResumeMetric } from "./types";

export const resumeContent: ResumeContent = {
  support: {
    label: { en: "Supporting Record", zh: "支持记录" },
    title: { en: "Formal Academic Profile", zh: "正式学术档案" },
    subtitle: {
      en: "After Chapter IV, resume material remains as a quiet record for verification: useful, but secondary to the questions that shaped the work.",
      zh: "第四章之后，简历信息作为安静的核对记录保留下来：它有用，但仍然服务于那些塑造作品的问题。"
    }
  },
  download: {
    file: "/resume.pdf",
    label: { en: "Download Resume", zh: "下载简历" },
    missingTitle: {
      en: "Resume PDF has not been added yet.",
      zh: "简历 PDF 尚未添加。"
    },
    missingHelp: {
      en: "Place the final resume at public/resume.pdf when it is ready.",
      zh: "准备好后，请将最终简历放在 public/resume.pdf。"
    }
  },
  profileSummary: {
    label: profile.identity,
    title: profile.name,
    body: profile.shortPositioning,
    skillGroups: {
      en: ["Programming", "Mathematics", "Artificial Intelligence", "Research", "Writing", "Product Thinking"],
      zh: ["编程", "数学", "人工智能", "研究", "写作", "产品思维"]
    }
  },
  metrics: [
    {
      id: "projects",
      label: { en: "Project records", zh: "项目记录" },
      source: "projects",
      description: { en: "Questions prepared for real evidence.", zh: "为真实证据预留的问题记录。" }
    },
    {
      id: "research",
      label: { en: "Research notes", zh: "研究笔记" },
      source: "research",
      description: { en: "IA, EE, and inquiry records.", zh: "IA、EE 与探究记录。" }
    },
    {
      id: "awards",
      label: { en: "Recognition records", zh: "认可记录" },
      source: "awards",
      description: { en: "Reserved for verified honors only.", zh: "仅为已核实荣誉保留。" }
    }
  ],
  timeline: {
    label: { en: "Formal path", zh: "正式路径" },
    title: { en: "Resume Timeline", zh: "简历时间线" }
  }
};

export function getResumeMetricValue(metric: ResumeMetric) {
  if (metric.source === "projects") return projects.length;
  if (metric.source === "research") return researchItems.length;
  if (metric.source === "awards") return awards.length;
  return timelineItems.length;
}
