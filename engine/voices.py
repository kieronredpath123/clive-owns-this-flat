"""Record an episode's lines with the show's own voices: python engine/voices.py <episode> [...]

Slow (roughly 7x real time on 4 cores), so the results are committed as episodes/<id>/voice/<hash>.flac
and only new or changed lines are recorded. engine/sound.py then mixes from those files.
Voices are cloned from engine/voices/<who>.flac: made-up voices (Qwen3-TTS VoiceDesign), not real people.
Needs: pip install -r requirements-voices.txt
"""
import hashlib
import json
import os
import sys
import time
from pathlib import Path

import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent
REFS = ROOT / "engine" / "voices"
BATCH = 4   # bigger batches run out of memory on 16 GB
MODEL = os.environ.get("VOICE_MODEL", "Qwen/Qwen3-TTS-12Hz-1.7B-Base")  # or a local folder


def cast():
    return json.loads((REFS / "cast.json").read_text())


def voice_of(who):
    return cast()["aliases"].get(who, who)


def clip(ep, line):
    """Where this line's recording lives: the name changes when the words or the voice change."""
    words = line.get("say", line["text"])
    key = hashlib.sha1(f"{voice_of(line['who'])}|{words}|{line.get('take', 1)}".encode()).hexdigest()[:12]
    return ROOT / "episodes" / ep / "voice" / f"{key}.flac"


def main(eps):
    todo = {}
    for ep in eps:
        for line in json.loads((ROOT / "episodes" / ep / "script.json").read_text())["lines"]:
            path = clip(ep, line)
            if voice_of(line["who"]) in cast()["words"] and not path.exists():
                todo.setdefault(voice_of(line["who"]), {})[path] = (line.get("say", line["text"]), line.get("take", 1))
    if not todo:
        return print("nothing to record")
    import torch
    from qwen_tts import Qwen3TTSModel
    model = Qwen3TTSModel.from_pretrained(MODEL, device_map="cpu", dtype=torch.float32)
    for who, lines in todo.items():
        audio, sr = sf.read(REFS / f"{who}.flac", dtype="float32")
        prompt = model.create_voice_clone_prompt(ref_audio=(audio, sr), ref_text=cast()["words"][who])
        items = sorted(lines.items(), key=lambda kv: len(kv[1][0]))   # similar lengths batch well
        for i in range(0, len(items), BATCH):
            part, t = items[i:i + BATCH], time.time()
            torch.manual_seed(100 * part[0][1][1] + i)
            # 12.5 tokens a second at about 12 letters a second, with room to spare: stops a line rambling on
            limit = int(40 + 2 * max(len(x[1][0]) for x in part))
            wavs, out_sr = model.generate_voice_clone(text=[x[1][0] for x in part], language=["English"] * len(part),
                                                      voice_clone_prompt=prompt * len(part), max_new_tokens=limit)
            for (path, _), w in zip(part, wavs):
                path.parent.mkdir(exist_ok=True)
                sf.write(path, w, out_sr)
            print(f"{who} {i + len(part)}/{len(items)}: {sum(map(len, wavs)) / out_sr:.0f}s of speech in {time.time() - t:.0f}s", flush=True)


if __name__ == "__main__":
    main(sys.argv[1:])
