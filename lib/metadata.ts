import type { Metadata } from "next";

import { getSiteName, pageMeta, siteConfig } from "@/content/site";
import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n";

export function buildMetadata(page: keyof typeof pageMeta, locale: Locale): Metadata {
  const meta = pageMeta[page];
  const title = t(meta.title, locale);
  const description = t(meta.description, locale);

  return {
    title,
    description,
    metadataBase: new URL(siteConfig.url),
    openGraph: {
      title,
      description,
      siteName: getSiteName(locale),
      locale,
      type: "website",
      url: siteConfig.url
    },
    twitter: {
      card: "summary_large_image",
      title,
      description
    }
  };
}
