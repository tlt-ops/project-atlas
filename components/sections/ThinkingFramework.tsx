import { Brain, DraftingCompass, FlaskConical, Workflow } from "lucide-react";

import { AnimatedCard } from "@/components/ui/AnimatedSection";
import type { Locale } from "@/content/types";

const steps = {
  en: [
    {
      icon: DraftingCompass,
      title: "Abstract",
      body: "Start with the structure beneath the problem: variables, constraints, patterns, and the question worth asking."
    },
    {
      icon: Workflow,
      title: "Model",
      body: "Turn the idea into a representation that can be tested, visualized, or computed."
    },
    {
      icon: FlaskConical,
      title: "Experiment",
      body: "Build small systems, observe failures, and use evidence to sharpen the next version."
    },
    {
      icon: Brain,
      title: "Humanize",
      body: "Ask how the system helps someone learn, reason, remember, or solve a meaningful problem."
    }
  ],
  zh: [
    {
      icon: DraftingCompass,
      title: "抽象",
      body: "先看问题背后的结构：变量、约束、模式，以及真正值得提出的问题。"
    },
    {
      icon: Workflow,
      title: "建模",
      body: "把想法转化为可以被测试、可视化或计算的表示。"
    },
    {
      icon: FlaskConical,
      title: "实验",
      body: "用小系统验证，观察失败，再用证据推动下一次迭代。"
    },
    {
      icon: Brain,
      title: "面向人",
      body: "追问系统如何帮助人学习、推理、记忆，或解决有意义的问题。"
    }
  ]
};

export function ThinkingFramework({ locale }: { locale: Locale }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {steps[locale].map((step, index) => {
        const Icon = step.icon;
        return (
          <AnimatedCard className="story-card p-6" delay={index * 0.04} key={step.title} variant="tilt">
            <div className="relative z-10">
              <span className="mb-8 inline-grid h-12 w-12 place-items-center rounded-lg border border-[var(--border)] bg-[var(--panel-strong)] text-[var(--accent)]">
                <Icon aria-hidden size={22} />
              </span>
              <p className="mb-2 font-mono text-xs font-bold text-[var(--accent-2)]">0{index + 1}</p>
              <h3 className="text-2xl font-semibold">{step.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{step.body}</p>
            </div>
          </AnimatedCard>
        );
      })}
    </div>
  );
}
