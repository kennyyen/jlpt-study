import { correctOption, type ExamQuestion, type Level, type Listening, type QuestionType } from "@/lib/types";

export type SectionId = "vocabulary" | "grammar" | "reading" | "listening";

export const SECTIONS: { id: SectionId; ja: string; en: string }[] = [
  { id: "vocabulary", ja: "文字・語彙", en: "Vocabulary" },
  { id: "grammar", ja: "文法", en: "Grammar" },
  { id: "reading", ja: "読解", en: "Reading" },
  { id: "listening", ja: "聴解", en: "Listening" },
];

/** Question types in the order they appear on the test. */
export const QUESTION_TYPES: {
  type: QuestionType;
  section: SectionId;
  label: string;
  /** Instruction shown above the questions, in the style of the test booklet. */
  instruction: string;
  /** Time allowed per question in the mock exam. */
  seconds: number;
}[] = [
  {
    type: "kanji-reading",
    section: "vocabulary",
    label: "Kanji reading",
    instruction: "＿＿＿のことばの読み方として最もよいものを、1・2・3・4から一つえらびなさい。",
    seconds: 30,
  },
  {
    type: "orthography",
    section: "vocabulary",
    label: "Writing in kanji",
    instruction: "＿＿＿のことばを漢字で書くとき、最もよいものを、1・2・3・4から一つえらびなさい。",
    seconds: 30,
  },
  {
    type: "context",
    section: "vocabulary",
    label: "Word in context",
    instruction: "（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。",
    seconds: 45,
  },
  {
    type: "paraphrase",
    section: "vocabulary",
    label: "Paraphrase",
    instruction: "＿＿＿に意味が最も近いものを、1・2・3・4から一つえらびなさい。",
    seconds: 45,
  },
  {
    type: "usage",
    section: "vocabulary",
    label: "Usage",
    instruction: "次のことばの使い方として最もよいものを、1・2・3・4から一つえらびなさい。",
    seconds: 75,
  },
  {
    type: "grammar-form",
    section: "grammar",
    label: "Grammar form",
    instruction: "次の文の（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。",
    seconds: 60,
  },
  {
    type: "sentence-order",
    section: "grammar",
    label: "Sentence building (★)",
    instruction: "次の文の ★ に入る最もよいものを、1・2・3・4から一つえらびなさい。",
    seconds: 90,
  },
  {
    type: "reading",
    section: "reading",
    label: "Reading comprehension",
    instruction: "次の文章を読んで、質問に答えなさい。答えは、1・2・3・4から最もよいものを一つえらびなさい。",
    seconds: 180,
  },
  {
    type: "listening-task",
    section: "listening",
    label: "Task-based (課題理解)",
    instruction: "まず質問を聞いてください。それから話を聞いて、1から4の中から、最もよいものを一つえらんでください。",
    seconds: 120,
  },
  {
    type: "listening-point",
    section: "listening",
    label: "Key points (ポイント理解)",
    instruction: "まず質問を聞いて、せんたくしを読んでください。それから話を聞いて、1から4の中から、最もよいものを一つえらんでください。",
    seconds: 120,
  },
  {
    type: "listening-summary",
    section: "listening",
    label: "Overview (概要理解)",
    instruction: "せんたくしは書いてありません。まず話を聞いてください。それから、質問とせんたくしを聞いて、1から4の中から、最もよいものを一つえらんでください。",
    seconds: 100,
  },
  {
    type: "listening-utterance",
    section: "listening",
    label: "What to say (発話表現)",
    instruction: "場面の説明を聞いてください。その人は何と言いますか。1から3の中から、最もよいものを一つえらんでください。",
    seconds: 45,
  },
  {
    type: "listening-response",
    section: "listening",
    label: "Quick response (即時応答)",
    instruction: "せんたくしは書いてありません。まず文を聞いてください。それから、その返事を聞いて、1から3の中から、最もよいものを一つえらんでください。",
    seconds: 30,
  },
];

export const TYPE_INFO = Object.fromEntries(QUESTION_TYPES.map((t) => [t.type, t])) as Record<
  QuestionType,
  (typeof QUESTION_TYPES)[number]
>;

type Options = [string, string, string, string];

/** The question as a complete Japanese sentence to read aloud once the answer is shown. */
export function spokenText(q: ExamQuestion): string {
  if (q.sentence) return q.sentence;
  if (q.type === "usage") return correctOption(q);
  return q.prompt.replace(/\{\{(.+?)\}\}/g, "$1").replace("（　）", correctOption(q));
}

/**
 * Helpers that keep the question files compact. Every question has a fixed id
 * (e.g. "N3-012") that saved progress refers to, so never reuse or renumber
 * ids; give new questions the next unused number.
 */
export function questions(level: Level) {
  const q = (
    id: string,
    type: QuestionType,
    prompt: string,
    options: Options,
    explanation: string,
  ): ExamQuestion => ({ id, level, type, prompt, options, explanation });

  return {
    q,
    /**
     * A ★ sentence-building question. `pieces` are in the correct order and
     * `star` is the index of the piece that goes in the ★ slot.
     */
    order(
      id: string,
      before: string,
      pieces: [string, string, string, string],
      star: number,
      after: string,
      explanation: string,
    ) {
      const slots = pieces.map((_, i) => (i === star ? "＿★＿" : "＿＿＿")).join(" ");
      const others = pieces.filter((_, i) => i !== star);
      const sentence = `${before}${pieces.join("")}${after}`;
      return {
        ...q(id, "sentence-order", `${before} ${slots} ${after}`, [pieces[star], others[0], others[1], others[2]], `${sentence}　${explanation}`),
        sentence,
      };
    },
    /** A reading passage with one or more questions about it. */
    passage(text: string, items: { id: string; prompt: string; options: Options; explanation: string }[]) {
      return items.map((item) => ({
        ...q(item.id, "reading", item.prompt, item.options, item.explanation),
        passage: text,
      }));
    },
  };
}

/**
 * Helper for listening questions. Options keep the order they're heard in;
 * `answer` is the index of the correct one. The prompt shown after answering
 * is the spoken question.
 */
export function listeningQuestions(level: Level) {
  return (
    id: string,
    type: Extract<QuestionType, `listening-${string}`>,
    listening: Listening,
    options: string[],
    answer: number,
    explanation: string,
  ): ExamQuestion => ({ id, level, type, prompt: listening.question, options, answer, explanation, listening });
}
