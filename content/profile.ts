import type { Locale, Profile } from "./types";
import { contactInfo } from "./contact";

export const profile: Profile = {
  name: "[YOUR NAME]",
  identity: {
    en: "Student · Builder · Researcher",
    zh: "学生 · 建造者 · 研究者"
  },
  shortPositioning: {
    en: "A student with strong curiosity, technical depth, research potential, and a genuine love for computer science.",
    zh: "一名拥有强烈好奇心、技术深度、研究潜力，并真正热爱计算机科学的学生。"
  },
  narrative: {
    en: "I explore how mathematical ideas become intelligent systems, and how intelligent systems can help people learn, think, and solve meaningful problems.",
    zh: "我探索数学思想如何变成智能系统，以及智能系统如何帮助人们学习、思考并解决有意义的问题。"
  },
  applicationPositioning: {
    en: "University application positioning: technical curiosity, disciplined inquiry, and a long-term interest in computer science research.",
    zh: "大学申请定位：技术好奇心、严谨探究，以及对计算机科学研究的长期兴趣。"
  },
  interests: {
    en: ["Computer Science", "Mathematics", "Artificial Intelligence", "Human-Centered Computing"],
    zh: ["计算机科学", "数学", "人工智能", "以人为中心的计算"]
  },
  educationPlaceholder: {
    en: "[Add school / education background here]",
    zh: "[在这里添加学校 / 教育背景]"
  },
  futureGoalsPlaceholder: {
    en: "[Add future goals here]",
    zh: "[在这里添加未来目标]"
  },
  contact: contactInfo
};

export function getProfileName(locale: Locale) {
  if (locale === "zh" && profile.name === "[YOUR NAME]") {
    return "[你的姓名]";
  }

  return profile.name;
}
