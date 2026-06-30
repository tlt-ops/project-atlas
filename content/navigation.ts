import type { NavigationItem } from "./types";

export const navigationItems: NavigationItem[] = [
  { label: { en: "Home", zh: "首页" }, href: "/" },
  { label: { en: "About", zh: "关于" }, href: "/about" },
  { label: { en: "Projects", zh: "项目" }, href: "/projects" },
  { label: { en: "Research", zh: "研究" }, href: "/research" },
  { label: { en: "Awards", zh: "奖项" }, href: "/awards" },
  { label: { en: "Blog", zh: "博客" }, href: "/blog" },
  { label: { en: "Resume", zh: "简历" }, href: "/resume" },
  { label: { en: "Contact", zh: "联系" }, href: "/contact" }
];
