"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Languages, Menu, Monitor, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { navigationItems } from "@/content/navigation";
import { getSiteName, localeNames, siteConfig, uiText } from "@/content/site";
import type { Locale, ThemeMode } from "@/content/types";
import { localizedPath, stripLocale, switchLocalePath, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useTheme } from "@/components/providers/ThemeProvider";

const themeIcons: Record<ThemeMode, React.ReactNode> = {
  light: <Sun aria-hidden size={17} />,
  dark: <Moon aria-hidden size={17} />,
  system: <Monitor aria-hidden size={17} />
};

export function Navbar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();
  const { mode, setMode } = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const active = stripLocale(pathname);
  const siteName = getSiteName(locale);
  const navAriaLabel = locale === "zh" ? "主导航" : "Main navigation";
  const homeAriaLabel = locale === "zh" ? "首页" : "Home";
  const openMenuLabel = locale === "zh" ? "打开菜单" : "Open menu";
  const closeMenuLabel = locale === "zh" ? "关闭菜单" : "Close menu";
  const languageToggleLabel = locale === "zh" ? "切换至英文" : "中文";

  const changeLocale = (nextLocale: Locale) => {
    window.localStorage.setItem(siteConfig.localeStorageKey, nextLocale);
    router.push(switchLocalePath(pathname, nextLocale));
  };

  const nextMode = mode === "system" ? "light" : mode === "light" ? "dark" : "system";

  const navLinks = (
    <>
      {navigationItems.map((item) => {
        const href = localizedPath(locale, item.href);
        const itemActive = active === item.href || (item.href !== "/" && active.startsWith(item.href));
        return (
          <Link
            aria-current={itemActive ? "page" : undefined}
            className={cn("nav-link", itemActive && "nav-link-active")}
            href={href}
            key={item.href}
          >
            {t(item.label, locale)}
          </Link>
        );
      })}
    </>
  );

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 px-2 pt-2 transition-all duration-300",
        scrolled ? "" : "bg-transparent"
      )}
    >
      <nav
        className={cn(
          "wide-container flex h-[64px] items-center justify-between gap-4 rounded-lg border transition-all duration-300",
          scrolled
            ? "border-[var(--border)] bg-[color-mix(in_srgb,var(--panel-strong)_84%,transparent)] px-3 shadow-lg backdrop-blur-2xl"
            : "border-transparent bg-transparent px-0"
        )}
        aria-label={navAriaLabel}
      >
        <Link className="group flex items-center gap-3" href={localizedPath(locale, "/")} aria-label={homeAriaLabel}>
          <span className="math-mark transition-transform group-hover:-rotate-6">λ</span>
          <span className="hidden text-sm font-bold text-[var(--foreground)] sm:block">{siteName}</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">{navLinks}</div>

        <div className="hidden items-center gap-2 lg:flex">
          <div className="flex rounded-lg border border-[var(--border)] bg-[var(--panel)] p-1 shadow-sm backdrop-blur" aria-label={t(uiText.common.language, locale)}>
            {(["en", "zh"] as Locale[]).map((item) => (
              <button
                aria-pressed={locale === item}
                className={cn("rounded-md px-3 py-1.5 text-xs font-bold text-[var(--muted)]", locale === item && "bg-[var(--foreground)] text-[var(--background)]")}
                key={item}
                onClick={() => changeLocale(item)}
                title={localeNames[item]}
                type="button"
              >
                {locale === "zh" ? (item === "en" ? "英" : "中") : item.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            aria-label={`${t(uiText.common.theme, locale)}: ${t(uiText.common[nextMode], locale)}`}
            className="icon-button"
            onClick={() => setMode(nextMode)}
            title={`${t(uiText.common.theme, locale)}: ${t(uiText.common[nextMode], locale)}`}
            type="button"
          >
            {themeIcons[mode]}
          </button>
        </div>

        <button className="icon-button lg:hidden" onClick={() => setOpen(true)} type="button" aria-label={openMenuLabel}>
          <Menu aria-hidden size={20} />
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50 bg-[var(--background)] px-5 py-5 lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mb-8 flex items-center justify-between">
              <Link className="flex items-center gap-3 font-bold" href={localizedPath(locale, "/")}>
                <span className="math-mark">λ</span>
                <span>{siteName}</span>
              </Link>
              <button className="icon-button" onClick={() => setOpen(false)} type="button" aria-label={closeMenuLabel}>
                <X aria-hidden size={20} />
              </button>
            </div>
            <div className="grid gap-2">
              {navigationItems.map((item) => (
                <Link
                  className="rounded-lg border border-[var(--border)] bg-[var(--panel)] px-4 py-4 text-lg font-semibold shadow-sm"
                  href={localizedPath(locale, item.href)}
                  key={item.href}
                >
                  {t(item.label, locale)}
                </Link>
              ))}
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3">
              <button className="rounded-lg border border-[var(--border)] px-4 py-3 font-bold" onClick={() => changeLocale(locale === "en" ? "zh" : "en")} type="button">
                <Languages className="mr-2 inline" aria-hidden size={17} />
                {languageToggleLabel}
              </button>
              <button className="rounded-lg border border-[var(--border)] px-4 py-3 font-bold" onClick={() => setMode(nextMode)} type="button">
                <span className="mr-2 inline-flex align-middle">{themeIcons[mode]}</span>
                {t(uiText.common[nextMode], locale)}
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
