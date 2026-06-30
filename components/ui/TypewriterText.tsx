"use client";

import { useEffect, useState } from "react";

export function TypewriterText({ phrases }: { phrases: string[] }) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [count, setCount] = useState(0);
  const phrase = phrases[phraseIndex] ?? "";

  useEffect(() => {
    const timer = window.setTimeout(
      () => {
        if (count < phrase.length) {
          setCount((value) => value + 1);
        } else {
          window.setTimeout(() => {
            setCount(0);
            setPhraseIndex((value) => (value + 1) % phrases.length);
          }, 900);
        }
      },
      count < phrase.length ? 42 : 900
    );

    return () => window.clearTimeout(timer);
  }, [count, phrase.length, phrases.length]);

  return (
    <span className="inline-flex min-h-7 items-center text-[var(--accent-2)]">
      {phrase.slice(0, count)}
      <span className="ml-1 h-[1em] w-[2px] bg-[var(--accent-2)]" aria-hidden />
    </span>
  );
}
