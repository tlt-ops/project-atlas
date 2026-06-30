"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, FlaskConical, Rocket } from "lucide-react";

import type { Locale, TimelineItem } from "@/content/types";
import { t } from "@/lib/i18n";

const icons = {
  education: BookOpen,
  project: Rocket,
  research: FlaskConical,
  award: Award
};

export function Timeline({ items, locale }: { items: TimelineItem[]; locale: Locale }) {
  return (
    <div className="relative">
      <div className="absolute left-[18px] top-0 h-full w-px bg-[var(--border-strong)] lg:left-0 lg:right-0 lg:top-[42px] lg:mx-auto lg:h-px lg:w-full" />
      <div className="grid gap-6 lg:grid-cols-4">
        {items.map((item, index) => {
          const Icon = icons[item.type];
          return (
            <motion.article
              className="relative"
              initial={{ opacity: 0, y: 24 }}
              key={item.id}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              viewport={{ once: true, margin: "-60px" }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <span className="absolute left-0 top-5 z-10 grid h-9 w-9 place-items-center rounded-lg border border-[var(--border)] bg-[var(--panel-strong)] text-[var(--accent)] lg:left-1/2 lg:top-0 lg:-translate-x-1/2 lg:-translate-y-0">
                <Icon aria-hidden size={18} />
              </span>
              <div className="story-card ml-12 p-5 lg:ml-0 lg:mt-16">
                <div className="relative z-10">
                  <p className="text-xs font-bold uppercase text-[var(--accent-2)]">{t(item.date, locale)}</p>
                  <h3 className="mt-2 text-xl font-semibold">{t(item.title, locale)}</h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{t(item.description, locale)}</p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
