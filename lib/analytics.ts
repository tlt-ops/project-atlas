import { siteConfig } from "@/content/site";

export const analyticsConfig = {
  enabled: siteConfig.analyticsEnabled,
  provider: "disabled-by-default",
  notes:
    "Enable NEXT_PUBLIC_ENABLE_ANALYTICS=true and add your preferred privacy-friendly provider in components/providers/Analytics.tsx."
};
