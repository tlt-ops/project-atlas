import { awards } from "./awards";
import { contactContent, getContactValue } from "./contact";
import { getProfileName, profile } from "./profile";
import { projects } from "./projects";
import { researchItems } from "./research";
import { resumeContent } from "./resume";
import { contentLabel } from "./site";
import { timelineItems } from "./timeline";
import type { ChatKnowledgeSource } from "./types";

export const chatKnowledgeSources: ChatKnowledgeSource[] = [
  {
    id: "profile:overview",
    type: "profile",
    title: { en: "Profile overview", zh: "个人概览" },
    body: {
      en: [profile.name, profile.identity.en, profile.narrative.en, profile.shortPositioning.en].join("\n"),
      zh: [getProfileName("zh"), profile.identity.zh, profile.narrative.zh, profile.shortPositioning.zh].join("\n")
    },
    tags: ["profile", "identity", "narrative"],
    placeholder: profile.name.includes("[")
  },
  ...projects.map((project) => ({
    id: `project:${project.slug}`,
    type: "project" as const,
    title: project.title,
    body: {
      en: [
        `Status: ${project.status}`,
        `Timeline: ${project.timeline.en}`,
        `Categories: ${project.category.join(", ")}`,
        `Summary: ${project.shortDescription.en}`,
        `Origin: ${project.origin.en}`,
        `Motivation: ${project.motivation.en}`,
        `Core question: ${project.coreQuestion.en}`,
        `Journey: ${project.journey.en.join(" / ")}`,
        `Turning point: ${project.turningPoint.en}`,
        `Challenge: ${project.biggestChallenge.en}`,
        `Growth: ${project.biggestGrowth.en}`,
        `Reflection: ${project.reflection.en}`,
        `Future direction: ${project.futureDirection.en}`,
        `Tech stack: ${project.techStack.join(", ")}`
      ].join("\n"),
      zh: [
        `状态：${project.status}`,
        `时间线：${project.timeline.zh}`,
        `类别：${project.category.map((category) => contentLabel(category, "zh")).join("、")}`,
        `摘要：${project.shortDescription.zh}`,
        `起点：${project.origin.zh}`,
        `动机：${project.motivation.zh}`,
        `核心问题：${project.coreQuestion.zh}`,
        `过程：${project.journey.zh.join(" / ")}`,
        `转折点：${project.turningPoint.zh}`,
        `挑战：${project.biggestChallenge.zh}`,
        `成长：${project.biggestGrowth.zh}`,
        `反思：${project.reflection.zh}`,
        `未来方向：${project.futureDirection.zh}`,
        `技术栈：${project.techStack.join(", ")}`
      ].join("\n")
    },
    tags: project.tags,
    placeholder: project.placeholder
  })),
  ...researchItems.map((item) => ({
    id: `research:${item.slug}`,
    type: "research" as const,
    title: item.title,
    body: {
      en: [
        `Type: ${item.type}`,
        `Status: ${item.statusLabel.en}`,
        `Subject: ${item.subject.en}`,
        `Question: ${item.researchQuestion.en}`,
        `Abstract: ${item.abstract.en}`,
        `Methods: ${item.methods.en}`,
        `Key insight: ${item.keyInsight.en}`,
        `Reflection: ${item.reflection.en}`,
        `Publication: ${item.publication.en}`
      ].join("\n"),
      zh: [
        `类型：${item.type}`,
        `状态：${item.statusLabel.zh}`,
        `学科：${item.subject.zh}`,
        `问题：${item.researchQuestion.zh}`,
        `摘要：${item.abstract.zh}`,
        `方法：${item.methods.zh}`,
        `关键洞察：${item.keyInsight.zh}`,
        `反思：${item.reflection.zh}`,
        `归档 / 发表：${item.publication.zh}`
      ].join("\n")
    },
    tags: item.tags,
    placeholder: item.placeholder
  })),
  ...awards.map((award) => ({
    id: `award:${award.id}`,
    type: "award" as const,
    title: award.title,
    body: {
      en: [
        `Organization: ${award.organization.en}`,
        `Date: ${award.date.en}`,
        `Category: ${award.category}`,
        `Description: ${award.description.en}`,
        `Verification: ${award.verification.href}`
      ].join("\n"),
      zh: [
        `机构：${award.organization.zh}`,
        `日期：${award.date.zh}`,
        `类别：${contentLabel(award.category, "zh")}`,
        `描述：${award.description.zh}`,
        `验证：${award.verification.href}`
      ].join("\n")
    },
    tags: [award.category],
    placeholder: award.placeholder
  })),
  {
    id: "resume:overview",
    type: "resume",
    title: resumeContent.support.title,
    body: resumeContent.profileSummary.body,
    tags: ["resume", "academic-profile"],
    placeholder: true
  },
  {
    id: "contact:public",
    type: "contact",
    title: contactContent.hero.title,
    body: {
      en: contactContent.methods.map((method) => `${method.label.en}: ${method.value}`).join("\n"),
      zh: contactContent.methods.map((method) => `${method.label.zh}: ${getContactValue(method.value, "zh")}`).join("\n")
    },
    tags: ["contact"],
    placeholder: contactContent.methods.some((method) => method.placeholder)
  },
  ...timelineItems.map((item) => ({
    id: `timeline:${item.id}`,
    type: "timeline" as const,
    title: item.title,
    body: {
      en: `${item.date.en}\n${item.description.en}`,
      zh: `${item.date.zh}\n${item.description.zh}`
    },
    tags: [item.type],
    placeholder: item.description.en.includes("[") || item.title.en.includes("placeholder")
  }))
];
