// Pre-generated VOICEVOX audio (see scripts/audio/README.md).
//
// Every clip's file name is a hash of the voice and the text, so the browser
// can find a clip from the text alone, and changing a text or a voice gives a
// new file instead of playing stale audio. Files live in public/audio.

import type { ExamQuestion, Voice } from "./types";

/** VOICEVOX style ids. Changing one means regenerating the audio. */
export const VOICES = {
  /** Words and sentences read out on the site (No.7 ノーマル). */
  read: 29,
  /** Listening narrator (No.7 アナウンス). */
  N: 30,
  /** Listening, woman (冥鳴ひまり). */
  F: 14,
  /** Listening, man (青山龍星). */
  M: 13,
} as const;

/** Credit lines required by the VOICEVOX character terms. */
export const VOICE_CREDITS = ["VOICEVOX:No.7", "VOICEVOX:冥鳴ひまり", "VOICEVOX:青山龍星"];

export interface Segment {
  style: number;
  text: string;
  /** Silence after this segment, in seconds. */
  pause: number;
}

async function hash(input: string): Promise<string> {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return [...new Uint8Array(bytes)]
    .slice(0, 8)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Path (under public/) of the clip that reads `text` aloud. */
export async function clipPath(text: string): Promise<string> {
  return `audio/r/${await hash(`${VOICES.read}|${text}`)}.mp3`;
}

const NUMBERS = ["いち", "に", "さん", "よん"];

/**
 * The audio of a listening question, in the order of the real test:
 * - 課題理解 / ポイント理解: setup and question, the talk, the question again
 * - 概要理解: setup, the talk, the question, then the options
 * - 発話表現: the situation and question, then the options
 * - 即時応答: one line, then the replies
 */
export function listeningSegments(q: ExamQuestion): Segment[] {
  const l = q.listening;
  if (!l) return [];
  const say = (who: Voice, text: string, pause = 0.6): Segment => ({ style: VOICES[who], text, pause });
  const talk = l.lines.map((line) => say(line.who, line.text));
  const options = l.spokenOptions
    ? q.options.flatMap((o, i) => [say("N", NUMBERS[i], 0.3), say(l.optionVoice ?? "N", o, 1)])
    : [];
  const end = (s: Segment[]) => (s.length ? [...s.slice(0, -1), { ...s[s.length - 1], pause: 0 }] : s);

  switch (q.type) {
    case "listening-task":
    case "listening-point":
      return end([say("N", l.setup, 0.4), say("N", l.question, 1.5), ...talk.slice(0, -1), { ...talk[talk.length - 1], pause: 1.5 }, say("N", l.question)]);
    case "listening-summary":
      return end([say("N", l.setup, 1.2), ...talk.slice(0, -1), { ...talk[talk.length - 1], pause: 1.5 }, say("N", l.question, 1.2), ...options]);
    case "listening-utterance":
      return end([say("N", l.setup, 0.4), say("N", l.question, 1.2), ...options]);
    default:
      return end([...talk.slice(0, -1), { ...talk[talk.length - 1], pause: 1.2 }, ...options]);
  }
}

/** Path (under public/) of a listening question's audio. */
export async function listeningPath(q: ExamQuestion): Promise<string> {
  return `audio/l/${q.id}-${await hash(JSON.stringify(listeningSegments(q)))}.mp3`;
}
