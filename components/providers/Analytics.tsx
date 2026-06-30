"use client";

import { useEffect } from "react";

import { analyticsConfig } from "@/lib/analytics";

export function Analytics() {
  useEffect(() => {
    if (!analyticsConfig.enabled) {
      return;
    }

    // Add a privacy-friendly analytics provider here, such as Vercel Analytics or Plausible.
  }, []);

  return null;
}
