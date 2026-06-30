"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function AcademicCompanion() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [gaze, setGaze] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    const onMove = (event: MouseEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 8;
      const y = (event.clientY / window.innerHeight - 0.5) * 6;
      setGaze({ x, y });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduceMotion]);

  if (!mounted || reduceMotion) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed bottom-24 right-6 z-30 hidden lg:block" aria-hidden>
      <div className="relative h-24 w-20 animate-[float-y_5s_ease-in-out_infinite]">
        <svg viewBox="0 0 120 140" className="h-full w-full drop-shadow-2xl">
          <defs>
            <linearGradient id="companionBody" x1="20" x2="100" y1="20" y2="130" gradientUnits="userSpaceOnUse">
              <stop stopColor="var(--accent)" stopOpacity="0.95" />
              <stop offset="0.52" stopColor="var(--accent-2)" stopOpacity="0.86" />
              <stop offset="1" stopColor="var(--accent-3)" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path d="M60 8c25 0 44 20 44 46v28c0 27-19 50-44 50S16 109 16 82V54C16 28 35 8 60 8Z" fill="url(#companionBody)" opacity="0.9" />
          <path d="M31 83c18 12 40 12 58 0" fill="none" stroke="rgba(255,255,255,.55)" strokeLinecap="round" strokeWidth="5" />
          <circle cx={46 + gaze.x * 0.45} cy={58 + gaze.y * 0.45} r="7" fill="#fff" />
          <circle cx={75 + gaze.x * 0.45} cy={58 + gaze.y * 0.45} r="7" fill="#fff" />
          <circle cx={48 + gaze.x} cy={59 + gaze.y} r="3" fill="#101624" />
          <circle cx={77 + gaze.x} cy={59 + gaze.y} r="3" fill="#101624" />
          <path d="M30 34 18 24M90 34l12-10" stroke="var(--accent-4)" strokeLinecap="round" strokeWidth="5" />
          <path d="M44 18c10-10 23-10 32 0" fill="none" stroke="rgba(255,255,255,.58)" strokeLinecap="round" strokeWidth="4" />
        </svg>
        <div className="absolute -right-3 top-4 rounded-lg border border-[var(--border)] bg-[var(--panel)] px-2 py-1 font-mono text-[10px] text-[var(--muted-strong)] backdrop-blur">
          ∑AI
        </div>
      </div>
    </div>
  );
}
