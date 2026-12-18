"use client";

import { useEffect, useRef, useState } from "react";
import { listeningPath } from "@/lib/audio";
import { useSpeechRate } from "@/lib/speech";
import type { ExamQuestion } from "@/lib/types";

function formatTime(s: number) {
  if (!Number.isFinite(s)) return "0:00";
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}

/**
 * Player for a listening question. With `once`, it plays a single time and
 * can't be paused or replayed, like the real test.
 */
export function ListeningPlayer({ question, once }: { question: ExamQuestion; once: boolean }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [state, setState] = useState<"ready" | "playing" | "paused" | "done" | "error">("ready");
  const [time, setTime] = useState({ now: 0, total: 0 });
  const [rate] = useSpeechRate();

  useEffect(() => {
    let cancelled = false;
    listeningPath(question).then((p) => !cancelled && setSrc(`/${p}`));
    return () => {
      cancelled = true;
    };
  }, [question]);

  const audio = ref.current;
  const locked = once && (state === "playing" || state === "done");

  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4">
      {src && (
        <audio
          ref={ref}
          src={src}
          preload="auto"
          onLoadedMetadata={(e) => setTime({ now: 0, total: e.currentTarget.duration })}
          onTimeUpdate={(e) => setTime({ now: e.currentTarget.currentTime, total: e.currentTarget.duration })}
          onEnded={() => setState("done")}
          onError={() => setState("error")}
        />
      )}
      <button
        type="button"
        disabled={!src || locked || state === "error"}
        onClick={() => {
          if (!audio) return;
          if (state === "playing") {
            audio.pause();
            setState("paused");
            return;
          }
          if (state === "done") audio.currentTime = 0;
          // Slow audio is for practice only; the mock exam plays at normal speed.
          audio.playbackRate = !once && rate === "slow" ? 0.75 : 1;
          void audio.play().then(() => setState("playing"), () => setState("error"));
        }}
        aria-label={state === "playing" ? "Pause" : state === "done" ? "Play again" : "Play"}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-white disabled:opacity-40"
      >
        {state === "playing" ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        ) : state === "done" ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
            <path d="M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </button>
      <div className="min-w-0 flex-1">
        <div className="h-2 rounded-full bg-foreground/10">
          <div className="h-2 rounded-full bg-accent" style={{ width: `${time.total ? (time.now / time.total) * 100 : 0}%` }} />
        </div>
        <div className="mt-1 flex justify-between text-xs text-muted">
          <span>
            {state === "error"
              ? "Audio unavailable"
              : once
                ? state === "done"
                  ? "Played (only once, as on the test)"
                  : "Plays only once, as on the test"
                : "Replay as often as you like"}
          </span>
          <span className="font-mono">
            {formatTime(time.now)} / {formatTime(time.total)}
          </span>
        </div>
      </div>
    </div>
  );
}
