import json
import sys
from pathlib import Path
import soundfile as sf
import numpy as np

mode = sys.argv[1]
path = Path(sys.argv[2])
step_file = json.loads(path.read_text())
steps = step_file["steps"]

VOICE = "af_sky"
SPEED = 1.05
RATE = 24000
PITCH = 1.0

if mode == "prepare":
    from kokoro import KPipeline
    pipeline = KPipeline(lang_code="a")
    previous = ""
    for step in steps:
        step.pop("start", None)
        step.pop("hold", None)
        caption = step["caption"]
        if caption != previous:
            results = pipeline(caption, VOICE, SPEED / PITCH)
            audio = np.concatenate([r.audio.numpy() for r in results])
            audio = np.interp(np.arange(0, len(audio), PITCH), np.arange(len(audio)), audio)
            audio = audio / abs(audio).max() * 0.9
            clip = path.with_name(f"clip_{step['step']}.wav")
            sf.write(clip, audio, RATE)
            seconds = len(audio) / RATE
            step["hold"] = max(int(seconds * 1000) + 150, 1800)
        previous = caption
    path.write_text(json.dumps(step_file, indent=2))

if mode == "merge":
    voice = np.zeros(600 * RATE, dtype=np.float32)
    end = 0
    for step in steps:
        if "hold" in step:
            clip = path.with_name(f"clip_{step['step']}.wav")
            audio, rate = sf.read(clip)
            start = int(step["start"] / 1000 * RATE)
            end = start + len(audio)
            voice[start:end] = audio
    sf.write(path.with_name("voice.wav"), voice[:end], RATE)