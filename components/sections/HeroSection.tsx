"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

import { getProfileName } from "@/content/profile";
import { uiText } from "@/content/site";
import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n";

const NeuralConstellation = dynamic(() => import("@/components/three/NeuralConstellation"), {
  ssr: false
});

export function HeroSection({ locale }: { locale: Locale }) {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [forceMotion, setForceMotion] = useState(false);
  const [desktopCanvas, setDesktopCanvas] = useState(false);
  const profileName = getProfileName(locale);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 900px)");
    const updateDesktopCanvas = () => setDesktopCanvas(media.matches);
    setMounted(true);
    setForceMotion(new URLSearchParams(window.location.search).get("motion") === "on");
    updateDesktopCanvas();
    media.addEventListener("change", updateDesktopCanvas);
    return () => media.removeEventListener("change", updateDesktopCanvas);
  }, []);

  const enterReading = () => {
    const cover = document.querySelector("[data-landing-cover]");
    const nextSection = cover?.nextElementSibling;
    nextSection?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  return (
    <section className="book-cover relative -mt-[86px] min-h-[calc(100vh+2px)] overflow-hidden pt-[86px]" data-landing-cover>
      <div className="absolute inset-0">
        {mounted && desktopCanvas && (!reduceMotion || forceMotion) ? <NeuralConstellation /> : null}
        <div className="book-cover-atmosphere absolute inset-0" />
      </div>
      <div className="wide-container relative flex min-h-[calc(100vh-86px)] items-center justify-center py-16">
        <motion.div
          className="book-cover-copy relative z-10 mx-auto text-center"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.21, 1, 0.31, 1] }}
        >
          <h1 className="book-cover-title text-balance text-[var(--foreground)]">
            {t(uiText.home.eyebrow, locale)}
          </h1>
          <p className="book-cover-subtitle mx-auto text-pretty text-[var(--muted-strong)]">{t(uiText.home.supporting, locale)}</p>
          <p className="book-cover-author text-[var(--muted)]">{locale === "zh" ? `作者 ${profileName}` : `by ${profileName}`}</p>
          <button className="book-cover-enter focus-ring mx-auto" onClick={enterReading} type="button">
            {locale === "zh" ? "进入阅读" : "Enter Reading"}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
