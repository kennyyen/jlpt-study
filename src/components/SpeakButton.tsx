"use client";

import { useState } from "react";
import { clipPath } from "@/lib/audio";
import { speak, stopSpeaking, useSpeechRate, useSpeechSupported } from "@/lib/speech";

/** Playback speed of the "Slow audio" option for recorded clips (pitch is kept). */
const SLOW_PLAYBACK = 0.75;

// Only one clip plays at a time across the page.
let current: { stop: () => void } | null = null;

/**
 * 🔊 button that plays the pre-generated VOICEVOX clip for `text`; tap again to
 * stop. Falls back to the device's own voice if the clip is missing.
 */
export function SpeakButton({ text, label = "Listen", className = "" }: { text: string; label?: string; className?: string }) {
  const speechSupported = useSpeechSupported();
  const [rate] = useSpeechRate();
  const [playing, setPlaying] = useState(false);

  async function play() {
    current?.stop();
    setPlaying(true);
    let audio: HTMLAudioElement | null = null;
    const done = () => {
      setPlaying(false);
      if (current?.stop === stop) current = null;
    };
    const stop = () => {
      audio?.pause();
      stopSpeaking();
      done();
    };
    current = { stop };
    const fallback = () => {
      if (current?.stop !== stop) return;
      if (speechSupported) speak(text, rate, done);
      else done();
    };
    try {
      audio = new Audio(`/${await clipPath(text)}`);
    } catch {
      return fallback(); // No Web Crypto (e.g. plain http): use the device voice.
    }
    audio.playbackRate = rate === "slow" ? SLOW_PLAYBACK : 1;
    audio.onended = done;
    audio.onerror = fallback;
    audio.play().catch(fallback);
  }

  return (
    <button
      type="button"
      aria-label={playing ? "Stop" : label}
      title={playing ? "Stop" : label}
      onClick={(e) => {
        // Don't trigger parent controls (e.g. a <summary> that toggles open).
        e.preventDefault();
        e.stopPropagation();
        if (playing) current?.stop();
        else void play();
      }}
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full align-middle transition ${
        playing ? "bg-accent text-white" : "text-muted hover:bg-foreground/10 hover:text-foreground"
      } ${className}`}
    >
      {playing ? (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
          <rect x="6" y="6" width="12" height="12" rx="2" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M11 5 6 9H3v6h3l5 4V5z" fill="currentColor" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" strokeLinecap="round" />
        </svg>
      )}
    </button>
  );
}

/** Footer toggle between normal and slow audio. */
export function SpeechRateToggle() {
  const [rate, setRate] = useSpeechRate();
  return (
    <label className="inline-flex cursor-pointer items-center gap-2">
      <input
        type="checkbox"
        checked={rate === "slow"}
        onChange={(e) => setRate(e.target.checked ? "slow" : "normal")}
        className="accent-[var(--accent)]"
      />
      Slow audio
    </label>
  );
}
