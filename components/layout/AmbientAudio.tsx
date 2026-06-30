"use client";

import { Pause, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { uiText } from "@/content/site";
import type { Locale } from "@/content/types";
import { t } from "@/lib/i18n";

const STORAGE_KEY = "academic-ai-ambient-audio";

export function AmbientAudio({ locale }: { locale: Locale }) {
  const [playing, setPlaying] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);

  useEffect(() => {
    return () => {
      oscillatorsRef.current.forEach((oscillator) => oscillator.stop());
      contextRef.current?.close();
    };
  }, []);

  const stop = () => {
    gainRef.current?.gain.setTargetAtTime(0, contextRef.current?.currentTime ?? 0, 0.08);
    window.setTimeout(() => {
      oscillatorsRef.current.forEach((oscillator) => oscillator.stop());
      oscillatorsRef.current = [];
      contextRef.current?.close();
      contextRef.current = null;
      gainRef.current = null;
    }, 180);
    window.localStorage.setItem(STORAGE_KEY, "paused");
    setPlaying(false);
  };

  const start = async () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const context = new AudioContextClass();
    const gain = context.createGain();
    gain.gain.value = 0;
    gain.connect(context.destination);

    const frequencies = [110, 164.81, 220, 329.63];
    const oscillators = frequencies.map((frequency, index) => {
      const oscillator = context.createOscillator();
      const oscillatorGain = context.createGain();
      oscillator.type = index % 2 === 0 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index * 3;
      oscillatorGain.gain.value = 0.04 / frequencies.length;
      oscillator.connect(oscillatorGain);
      oscillatorGain.connect(gain);
      oscillator.start();
      return oscillator;
    });

    gain.gain.setTargetAtTime(0.18, context.currentTime, 0.9);
    contextRef.current = context;
    gainRef.current = gain;
    oscillatorsRef.current = oscillators;
    window.localStorage.setItem(STORAGE_KEY, "enabled");
    setPlaying(true);
  };

  return (
    <button
      aria-pressed={playing}
      className="fixed bottom-5 left-5 z-40 hidden rounded-lg border border-[var(--border)] bg-[var(--panel)] px-3 py-2 text-xs font-bold text-[var(--muted-strong)] shadow-lg backdrop-blur transition hover:-translate-y-1 md:inline-flex"
      onClick={() => (playing ? stop() : void start())}
      title={playing ? t(uiText.common.pauseSound, locale) : t(uiText.common.playSound, locale)}
      type="button"
    >
      {playing ? <Pause aria-hidden className="mr-2" size={15} /> : <Volume2 aria-hidden className="mr-2" size={15} />}
      {playing ? t(uiText.common.pauseSound, locale) : t(uiText.common.playSound, locale)}
    </button>
  );
}

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}
