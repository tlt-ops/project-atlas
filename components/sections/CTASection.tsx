import { ArrowUpRight } from "lucide-react";

import type { Locale } from "@/content/types";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function CTASection({
  title,
  subtitle,
  href,
  label,
  locale
}: {
  title: string;
  subtitle: string;
  href: string;
  label: string;
  locale: Locale;
}) {
  return (
    <section className="section-tight">
      <div className="container">
        <div className="surface-strong relative overflow-hidden rounded-lg p-8 sm:p-10">
          <div className="absolute inset-y-0 right-0 hidden w-1/2 opacity-60 md:block">
            <div className="h-full w-full bg-[linear-gradient(120deg,transparent,rgba(39,93,245,.16),rgba(15,159,154,.12))]" />
          </div>
          <div className="relative max-w-3xl">
            <p className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-[var(--accent-2)]">
              <ArrowUpRight aria-hidden size={16} />
              {locale === "zh" ? "下一步" : "Next step"}
            </p>
            <h2 className="text-balance text-3xl font-semibold sm:text-5xl">{title}</h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">{subtitle}</p>
            <div className="mt-8">
              <ButtonLink href={href}>{label}</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
