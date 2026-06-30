import Link from "next/link";

import { navigationItems } from "@/content/navigation";
import { profile } from "@/content/profile";
import { siteConfig, uiText } from "@/content/site";
import type { Locale } from "@/content/types";
import { localizedPath, t } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="chapter-shell border-t border-[var(--border)]">
      <div className="container grid gap-10 py-16 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="math-mark">∴</span>
            <span className="font-bold">{siteConfig.name}</span>
          </div>
          <p className="max-w-md text-sm leading-7 text-[var(--muted)]">{t(uiText.footer.statement, locale)}</p>
          <p className="mt-6 max-w-sm font-mono text-xs font-bold uppercase text-[var(--accent-2)]">
            {locale === "zh" ? "数学 · 智能 · 以人为中心的系统" : "Mathematics · Intelligence · Human-centered systems"}
          </p>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold text-[var(--foreground)]">Navigation</p>
          <div className="grid grid-cols-2 gap-2 text-sm text-[var(--muted)]">
            {navigationItems.map((item) => (
              <Link className="transition hover:text-[var(--foreground)]" href={localizedPath(locale, item.href)} key={item.href}>
                {t(item.label, locale)}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold text-[var(--foreground)]">Contact</p>
          <p className="text-sm text-[var(--muted)]">{profile.contact.email}</p>
          <p className="quote-insight mt-6 text-sm">{t(uiText.footer.built, locale)}</p>
        </div>
      </div>
      <div className="hairline" />
      <div className="container flex flex-col gap-2 py-5 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
        <span>Mathematics · AI · Computer Science</span>
      </div>
    </footer>
  );
}
