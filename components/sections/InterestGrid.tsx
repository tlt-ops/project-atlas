import { Brain, Code2, Compass, FunctionSquare } from "lucide-react";

import { profile } from "@/content/profile";
import type { Locale } from "@/content/types";
import { tl } from "@/lib/i18n";
import { AnimatedCard } from "@/components/ui/AnimatedSection";

const icons = [Code2, FunctionSquare, Brain, Compass];

export function InterestGrid({ locale }: { locale: Locale }) {
  const descriptions = {
    en: [
      "Building systems that are clear enough to use and deep enough to study.",
      "Using abstraction, structure, and proof-like thinking as a creative language.",
      "Exploring intelligent tools that extend learning, memory, and reasoning.",
      "Designing technology around people, context, and meaningful problems."
    ],
    zh: [
      "建造既清晰可用、又值得深入研究的系统。",
      "把抽象、结构与证明式思维作为创造语言。",
      "探索能够延展学习、记忆与推理的智能工具。",
      "围绕人、情境与有意义的问题设计技术。"
    ]
  };

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {tl(profile.interests, locale).map((interest, index) => {
        const Icon = icons[index] ?? Compass;
        return (
          <AnimatedCard className="surface rounded-lg p-6" delay={index * 0.05} key={interest}>
            <Icon aria-hidden className="mb-7 text-[var(--accent)]" size={26} />
            <h3 className="text-xl font-semibold text-[var(--foreground)]">{interest}</h3>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{descriptions[locale][index]}</p>
          </AnimatedCard>
        );
      })}
    </div>
  );
}
