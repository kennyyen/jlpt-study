# JLPT Study

A web app to practice Japanese for JLPT exams — flashcards, grammar reference, and quiz engine covering N5 to N1.

## Features
- **Flashcards** — vocabulary with spaced repetition (SM-2 style Again/Hard/Good/Easy grading)
- **Grammar** — browse and search grammar points by JLPT level, with formation and examples
- **Quiz** — 10-question multiple-choice vocabulary rounds
- **Exam Practice** — original questions in the JLPT's formats (kanji reading, word usage, ★ sentence building, reading passages…) for N3 and N2, by question type or as a timed mock exam with a per-section score
- **Mistake review** — every exam answer is saved in the browser; missed questions come back in a review list (cleared after answering correctly on 2 different days), with accuracy by question type
- **Listening (聴解)** — original N3 and N2 listening questions in the five JLPT formats (task-based, key points, overview, what to say, quick response), with separate narrator, male and female voices. The transcript is shown after answering
- **Mock exam** — optionally shows the answer after each question instead of at the end. Listening recordings play only once, as on the real test
- **Audio** — 🔊 buttons play recordings made ahead of time with VOICEVOX (voices: No.7, 冥鳴ひまり, 青山龍星), with a "Slow audio" option. If a recording is missing, the device's built-in voice is used. See `scripts/audio/README.md` to regenerate audio after editing text

Content currently covers N5 through N2; N1 is planned. Progress is stored in the browser's `localStorage`, so there's no account or backend.

## Stack
- Next.js (App Router) + TypeScript
- Tailwind CSS

## Getting Started
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Adding content
- Vocabulary: `src/data/vocab.ts` (`[written form, reading, meaning]` per level)
- Grammar: `src/data/grammar.ts`
- Exam questions: `src/data/exam/` (one file per level; the first option of each question is the correct answer). Listening questions are in `listening.ts`, where `answer` gives the correct option because options keep their spoken order. Each question has a fixed id like `N3-012` that saved progress refers to — never reuse or renumber ids
- After editing any Japanese text, regenerate the audio (`scripts/audio/README.md`); `npm run build` fails if a recording is missing

A level becomes selectable in the UI as soon as it has entries.

## Deployment
Hosted on [Vercel](https://vercel.com): import this repo as a new project (no settings to change). Every push to `main` deploys to production, and every pull request gets a preview URL.
