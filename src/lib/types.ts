export const LEVELS = ["N5", "N4", "N3", "N2", "N1"] as const;
export type Level = (typeof LEVELS)[number];

export interface Word {
  id: string;
  level: Level;
  /** Written form; equals `kana` for words usually written without kanji. */
  word: string;
  kana: string;
  meaning: string;
}

export interface GrammarPoint {
  id: string;
  level: Level;
  pattern: string;
  meaning: string;
  formation: string;
  examples: { ja: string; en: string }[];
}

/** Question formats used in the JLPT language knowledge, reading and listening sections. */
export type QuestionType =
  | "kanji-reading"
  | "orthography"
  | "context"
  | "paraphrase"
  | "usage"
  | "grammar-form"
  | "sentence-order"
  | "reading"
  | "listening-task"
  | "listening-point"
  | "listening-summary"
  | "listening-utterance"
  | "listening-response";

/** Who says a line in a listening script: narrator, man, or woman. */
export type Voice = "N" | "M" | "F";

export interface Listening {
  /** Narration before the talk: where it happens and who is speaking. */
  setup: string;
  /** The question, read by the narrator. */
  question: string;
  /** The conversation or talk. */
  lines: { who: Voice; text: string }[];
  /** Options are only heard, not printed (概要理解, 発話表現, 即時応答). */
  spokenOptions?: boolean;
  /** Who says the spoken options (発話表現, 即時応答); the narrator reads the numbers. */
  optionVoice?: Voice;
}

export interface ExamQuestion {
  id: string;
  level: Level;
  type: QuestionType;
  /** Reading passage shown above the question (reading questions only). */
  passage?: string;
  /** `{{text}}` is shown underlined; （　） marks a blank. */
  prompt: string;
  /**
   * Without `answer`, there are four options, the first is correct, and they're
   * shuffled when shown. With `answer`, options keep their order (listening
   * questions, where they're heard in order) and `answer` is the correct index.
   */
  options: string[];
  answer?: number;
  explanation: string;
  /** Sentence-building questions: the completed sentence. */
  sentence?: string;
  /** Listening questions: the script the audio is made from. */
  listening?: Listening;
}

/** The correct option of a question. */
export function correctOption(q: ExamQuestion): string {
  return q.options[q.answer ?? 0];
}
