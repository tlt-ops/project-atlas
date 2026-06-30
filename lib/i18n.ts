import { defaultLocale, locales } from "@/content/site";
import type { Locale, LocalizedString, LocalizedStringList } from "@/content/types";

export function isLocale(value: string | undefined): value is Locale {
  return Boolean(value && locales.includes(value as Locale));
}

export function ensureLocale(value: string | undefined): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export function t(value: LocalizedString, locale: Locale): string {
  return value[locale] ?? value[defaultLocale];
}

export function tl(value: LocalizedStringList, locale: Locale): string[] {
  return value[locale] ?? value[defaultLocale];
}

export function localizedPath(locale: Locale, href: string): string {
  if (href === "/") {
    return `/${locale}`;
  }

  if (href.startsWith(`/${locale}/`) || href === `/${locale}`) {
    return href;
  }

  const clean = href.startsWith("/") ? href : `/${href}`;
  return `/${locale}${clean}`;
}

export function switchLocalePath(pathname: string, nextLocale: Locale): string {
  const parts = pathname.split("/").filter(Boolean);

  if (isLocale(parts[0])) {
    parts[0] = nextLocale;
    return `/${parts.join("/")}`;
  }

  return localizedPath(nextLocale, pathname);
}

export function stripLocale(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (isLocale(parts[0])) {
    const rest = parts.slice(1).join("/");
    return rest ? `/${rest}` : "/";
  }
  return pathname || "/";
}
