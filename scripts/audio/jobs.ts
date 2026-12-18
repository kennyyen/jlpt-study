// Lists every audio clip the site uses, as jobs for generate.py.
//
//   npx tsx scripts/audio/jobs.ts > jobs.json   # write the job list
//   npx tsx scripts/audio/jobs.ts --check       # fail if any clip is missing
//
// Run with tsx so the "@/" imports resolve through tsconfig.json.

import { existsSync } from "node:fs";
import { EXAM_QUESTIONS, spokenText } from "@/data/exam";
import { GRAMMAR } from "@/data/grammar";
import { VOCAB } from "@/data/vocab";
import { clipPath, listeningPath, listeningSegments, VOICES } from "@/lib/audio";

interface Job {
  file: string;
  segments: { style: number; text: string; pause: number; reading?: string }[];
}

async function main() {
  const jobs = new Map<string, Job>();
  const read = async (text: string, reading?: { word: string }) => {
    const file = await clipPath(text);
    // For words, synthesize the written form (better accent) but check its reading against the kana.
    const segment = reading ? { style: VOICES.read, text: reading.word, pause: 0, reading: text } : { style: VOICES.read, text, pause: 0 };
    jobs.set(file, { file, segments: [segment] });
  };

  for (const w of VOCAB) await read(w.kana, { word: w.word });
  for (const g of GRAMMAR) for (const ex of g.examples) await read(ex.ja);
  for (const q of EXAM_QUESTIONS) {
    if (q.listening) {
      const file = await listeningPath(q);
      jobs.set(file, { file, segments: listeningSegments(q) });
    } else if (q.passage) {
      await read(q.passage);
    } else {
      await read(spokenText(q));
    }
  }

  const all = [...jobs.values()];
  if (process.argv.includes("--check")) {
    const missing = all.filter((j) => !existsSync(`public/${j.file}`));
    if (missing.length) {
      console.error(`${missing.length} of ${all.length} audio clips are missing. Generate them (see scripts/audio/README.md):`);
      for (const j of missing.slice(0, 10)) console.error(`  ${j.file}  ${j.segments.map((s) => s.text).join(" ").slice(0, 40)}`);
      process.exit(1);
    }
    console.error(`All ${all.length} audio clips are present.`);
  } else {
    process.stdout.write(JSON.stringify(all));
  }
}

main();
