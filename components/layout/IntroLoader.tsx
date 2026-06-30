"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

import { siteConfig } from "@/content/site";
import type { Locale } from "@/content/types";

const OPENING_DURATION_MS = 7300;

const openingCopy: Record<
  Locale,
  {
    ariaLabel: string;
    skip: string;
    entry: string;
    titleFirst: string;
    titleSecond: string;
  }
> = {
  en: {
    ariaLabel: "Opening sequence. Entry 001. The day it remembered.",
    skip: "Skip Opening",
    entry: "Entry 001",
    titleFirst: "The day",
    titleSecond: "it remembered."
  },
  zh: {
    ariaLabel: "开场序列。条目 001。它记住了那一天。",
    skip: "跳过开场",
    entry: "条目 001",
    titleFirst: "它记住了",
    titleSecond: "那一天"
  }
};

export function IntroLoader({ locale }: { locale: Locale }) {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [instantExit, setInstantExit] = useState(false);
  const finishedRef = useRef(false);

  const markPlayed = useCallback(() => {
    try {
      sessionStorage.setItem(siteConfig.introStorageKey, "true");
      document.documentElement.dataset.introPlayed = "true";
    } catch {
      // Session storage can be unavailable in strict privacy modes.
    }
  }, []);

  const finishOpening = useCallback((options?: { instant?: boolean }) => {
    if (finishedRef.current) {
      return;
    }

    finishedRef.current = true;
    if (options?.instant) {
      setInstantExit(true);
    }
    markPlayed();
    setVisible(false);
  }, [markPlayed]);

  useEffect(() => {
    let played = false;

    try {
      played = sessionStorage.getItem(siteConfig.introStorageKey) === "true";
    } catch {
      // Treat unavailable session storage as a first visit.
    }

    if (played) {
      setInstantExit(true);
      setVisible(false);
      return;
    }

    if (reduceMotion) {
      finishedRef.current = true;
      setInstantExit(true);
      markPlayed();
      setVisible(false);
      return;
    }

    setVisible(true);

    const timer = window.setTimeout(() => finishOpening({ instant: true }), OPENING_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [finishOpening, markPlayed, reduceMotion]);

  useEffect(() => {
    if (!visible) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        finishOpening({ instant: true });
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [finishOpening, visible]);

  const copy = openingCopy[locale];

  if (instantExit && !visible) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          aria-label={copy.ariaLabel}
          className="opening-sequence"
          onAnimationEnd={(event) => {
            if (event.animationName === "opening-black-curtain") {
              finishOpening({ instant: true });
            }
          }}
          exit={{
            opacity: 0,
            transition: { duration: instantExit ? 0 : 0.45, ease: "easeInOut" }
          }}
          initial={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
        >
          <button
            className="focus-ring opening-skip"
            onClick={() => finishOpening({ instant: true })}
            type="button"
          >
            {copy.skip}
          </button>
          <div className="opening-stage" aria-hidden="true">
            <div className="opening-paper">
              <svg className="opening-ink" focusable="false" viewBox="0 0 760 430">
                <defs>
                  <filter id="openingInkDiffusion">
                    <feGaussianBlur in="SourceGraphic" result="softInk" stdDeviation="0.18" />
                    <feMerge>
                      <feMergeNode in="softInk" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <g filter="url(#openingInkDiffusion)">
                  <text className="opening-ink-line opening-ink-entry" x="92" y="126">
                    {copy.entry}
                  </text>
                  <text className="opening-ink-line opening-ink-title opening-ink-title-first" x="92" y="245">
                    {copy.titleFirst}
                  </text>
                  <text className="opening-ink-line opening-ink-title opening-ink-title-second" x="92" y="315">
                    {copy.titleSecond}
                  </text>
                </g>
              </svg>
              <span className="opening-paper-thickness" />
            </div>
          </div>
          <p className="sr-only">{copy.ariaLabel}</p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
