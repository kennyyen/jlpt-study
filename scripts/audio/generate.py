"""Generate the site's audio clips with VOICEVOX CORE.

    npx tsx scripts/audio/jobs.ts > jobs.json
    python scripts/audio/generate.py --voicevox DIR --jobs jobs.json

DIR holds the VOICEVOX CORE files (see README.md): models/*.vvm, the ONNX
Runtime folder, and the Open JTalk dictionary. Clips that already exist in
public/ are skipped, so re-running only makes what's new or changed.
Requires ffmpeg on PATH.
"""

import argparse
import io
import json
import re
import subprocess
import sys
import wave
from pathlib import Path

from voicevox_core.blocking import Onnxruntime, OpenJtalk, Synthesizer, VoiceModelFile


def katakana(s: str) -> str:
    return "".join(chr(ord(c) + 0x60) if "ぁ" <= c <= "ゖ" else c for c in s)


VOWEL = {c: v for v, row in {
    "a": "アカサタナハマヤラワガザダバパァャ", "i": "イキシチニヒミリギジヂビピィ",
    "u": "ウクスツヌフムユルグズヅブプゥュ", "e": "エケセテネヘメレゲゼデベペェ",
    "o": "オコソトノホモヨロヲゴゾドボポォョ",
}.items() for c in row}


def spoken_kana(kana: str) -> str:
    """Kana as pronounced, for comparing readings: no accent or phrase marks,
    and spelling turned into sound (けい -> ケエ, こう -> コオ, づ -> ズ), the
    way VOICEVOX writes AudioQuery.kana."""
    out = ""
    for c in re.sub(r"[^ァ-ヶー]", "", kana).translate(str.maketrans("ヅヂヲ", "ズジオ")):
        prev = VOWEL.get(out[-1]) if out else None
        if c == "ウ" and prev in ("o", "u") and out[-1] not in "ウ":
            c = "オ" if prev == "o" else c
        elif c == "イ" and prev == "e":
            c = "エ"
        out += c
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--voicevox", required=True, type=Path)
    ap.add_argument("--jobs", required=True, type=Path)
    ap.add_argument("--out", default=Path("public"), type=Path)
    args = ap.parse_args()

    jobs = json.loads(args.jobs.read_text())
    todo = [j for j in jobs if not (args.out / j["file"]).exists()]
    print(f"{len(jobs)} clips, {len(todo)} to generate", file=sys.stderr)
    if not todo:
        return

    base = args.voicevox
    ort = Onnxruntime.load_once(filename=str(next((base).glob("voicevox_onnxruntime-*/lib/libvoicevox_onnxruntime.so"))))
    synth = Synthesizer(ort, OpenJtalk(str(next(base.glob("open_jtalk_dic_utf_8-*")))))

    # Load only the model files that contain the styles we use.
    styles = {s["style"] for j in todo for s in j["segments"]}
    for path in sorted((base / "models").glob("*.vvm")):
        with VoiceModelFile.open(path) as model:
            if styles & {st.id for c in model.metas for st in c.styles}:
                synth.load_voice_model(model)

    for i, job in enumerate(todo, 1):
        frames, params = [], None
        for seg in job["segments"]:
            query = synth.create_audio_query(seg["text"], seg["style"])
            reading = seg.get("reading")
            if reading and spoken_kana(query.kana) != spoken_kana(katakana(reading)):
                # VOICEVOX would misread the written word; read the kana instead.
                print(f"  reading fix: {seg['text']} -> {reading} (was {spoken_kana(query.kana)})", file=sys.stderr)
                query = synth.create_audio_query(reading, seg["style"])
            with wave.open(io.BytesIO(synth.synthesis(query, seg["style"]))) as w:
                params = params or w.getparams()
                frames.append(w.readframes(w.getnframes()))
                frames.append(b"\0" * int(params.framerate * seg["pause"]) * params.sampwidth)

        buf = io.BytesIO()
        with wave.open(buf, "wb") as w:
            w.setparams(params)
            w.writeframes(b"".join(frames))
        out = args.out / job["file"]
        out.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(
            ["ffmpeg", "-loglevel", "error", "-y", "-f", "wav", "-i", "-", "-ac", "1", "-b:a", "48k", str(out)],
            input=buf.getvalue(),
            check=True,
        )
        if i % 25 == 0 or i == len(todo):
            print(f"  {i}/{len(todo)}", file=sys.stderr)


if __name__ == "__main__":
    main()
