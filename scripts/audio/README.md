# Audio

The 🔊 buttons and listening questions play MP3 files in `public/audio`, made
ahead of time with [VOICEVOX](https://voicevox.hiroshiba.jp/) instead of the
device's built-in voice:

- `public/audio/r/`: words, example sentences, exam sentences and reading passages (No.7)
- `public/audio/l/`: listening questions (narrator No.7, 冥鳴ひまり, 青山龍星)

A clip's file name is a hash of its voice and text (`src/lib/audio.ts`), so
editing any text needs new audio. `npm run build` checks that every clip
exists and fails with a list of what's missing.

## Generating clips

You need Python 3.10+, ffmpeg, and the VOICEVOX CORE files in one folder:

```
DIR/
  voicevox_onnxruntime-linux-x64-1.23.2/   # VOICEVOX/onnxruntime-builder releases
  open_jtalk_dic_utf_8-1.11/               # r9y9/open_jtalk releases, v1.11.1
  models/0.vvm … 25.vvm                    # VOICEVOX/voicevox_vvm releases, 0.17.1
```

and the Python package from the VOICEVOX/voicevox_core 0.17.1 release
(`voicevox_core-0.17.1-cp310-abi3-manylinux_2_34_x86_64.whl` on Linux).
The official `download` tool from that release fetches the same files.

```
npm run audio:jobs > jobs.json
python scripts/audio/generate.py --voicevox DIR --jobs jobs.json
```

Only missing clips are generated. For vocabulary, the script synthesizes the
written word and checks VOICEVOX's reading against the kana in
`src/data/vocab.ts`; if they differ it reads the kana instead and says so.

Voices are set in `VOICES` in `src/lib/audio.ts` (VOICEVOX style ids).
Changing one regenerates every clip that uses it. Old files can be deleted.

## Terms

The VOICEVOX software and each character's voice have their own terms of use;
credit lines for the voices used are shown in the site footer
(`VOICE_CREDITS`). Check the character pages before adding a new voice.
