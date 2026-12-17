import json
import re
import sys
from hashlib import sha256
from inspect import getsource
from pathlib import Path
from subprocess import check_output
import numpy as np
import soundfile as sf

RATE = 24000
VOICE = "af_sky"
PACE = 1.05  # speed of the voice for the whole video (1 = normal)

def clean(audio):
    # Trim silence, leaving 20 ms before speech and 60 ms after it.
    level = np.convolve(abs(audio), np.ones(240) / 240, "same")
    loud = np.flatnonzero(level > abs(audio).max() * 0.01)
    if loud.size:
        audio = audio[max(0, loud[0] - 480):loud[-1] + 1440]
    # Remove the constant offset, boost bass and soften high frequencies.
    hz = np.fft.rfftfreq(len(audio), 1 / RATE)
    bass = 0.4 / (1 + (hz / 250)**2)
    treble = 0.3 / (1 + (5000 / np.maximum(hz, 1))**2)
    spectrum = np.fft.rfft(audio - audio.mean())
    audio = np.fft.irfft(spectrum * (1 + bass - treble), len(audio))
    # Match loudness and fade both ends to avoid clicks.
    speech = audio[abs(audio) > 0.003]
    if not speech.size:
        sys.exit("Kokoro returned silent or very quiet audio.")
    rms = np.sqrt(np.mean(speech**2))
    audio = np.clip(audio * 0.1 / rms, -0.9, 0.9)
    audio[:240] *= np.linspace(0, 1, min(240, len(audio)))
    audio[-720:] *= np.linspace(1, 0, min(720, len(audio)))
    return audio

def video_length(video):
    seconds = check_output(["ffprobe", "-v", "error", "-show_entries",
                            "format=duration", "-of", "csv=p=0", video])
    return float(seconds)

def voice_shift(video, first):
    # Look for a dark caption lasting a second near the expected start.
    crop = "crop=iw/8:ih/27:iw*7/16:ih*0.917"
    filters = crop + ",signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-"
    data = check_output(["ffmpeg", "-v", "error", "-t", str(first + 4), "-i", video,
                         "-vf", filters, "-f", "null", "-"], text=True)
    frames = re.findall(r"pts_time:([\d.]+).*?YAVG=([\d.]+)", data, re.S)
    dark_start = None
    for timestamp, brightness in frames:
        time = float(timestamp)  # The previous frame lasted until now.
        if dark_start is not None and time >= dark_start + 1:
            if first - 1.5 <= dark_start <= first + 1.5:
                shift = dark_start - first
                print(f"Voice moved by {shift:.2f} s")
                return shift
        if float(brightness) >= 170:
            dark_start = None
        elif dark_start is None:
            dark_start = time
    print("Warning: first caption not found. Keeping original timing.")
    return 0

if len(sys.argv) != 3 or sys.argv[1] not in ("prepare", "merge"):
    sys.exit("Usage: python voice.py prepare|merge steps.json")
mode, path = sys.argv[1], Path(sys.argv[2])
flow = json.loads(path.read_text(encoding="utf-8"))
if not flow["steps"]:
    sys.exit("No steps in this flow.")
# A change to clean() needs fresh audio (the voice and pace are in the file name).
settings = f"{RATE}|{getsource(clean)}"
clips = []
previous = None
for step in flow["steps"]:
    if mode == "prepare":
        step.pop("start", None)
        step.pop("hold", None)
    text = step["caption"]
    if text != previous:  # Speak consecutive identical captions only once.
        key = sha256((settings + "|" + text).encode()).hexdigest()[:16]
        clip = path.with_name(f"clip_{VOICE}_{PACE}_{key}.wav")
        clips.append((step, clip))
    previous = text

if mode == "prepare":
    pipeline = None
    for step, clip in clips:
        if not clip.exists():
            if pipeline is None:  # Load Kokoro only when needed.
                from kokoro import KPipeline
                pipeline = KPipeline(lang_code="a", repo_id="hexgrad/Kokoro-82M")
            text = step["caption"]
            parts = []
            for part in pipeline(text, voice=VOICE, speed=PACE):
                parts.append(clean(part.audio.numpy()))
            if not parts:
                sys.exit(f"No speech generated for {text!r}")
            sf.write(clip, np.concatenate(parts), RATE)
        duration_ms = int(sf.info(clip).duration * 1000)
        step["hold"] = max(duration_ms + 150, 1800)
    path.write_text(json.dumps(flow, indent=2), encoding="utf-8")

elif mode == "merge":
    video = path.with_name(flow["flow"] + ".webm")
    output = path.with_name("voice.wav")
    output.unlink(missing_ok=True)
    for step, clip in clips:
        if "start" not in step or "hold" not in step or not clip.exists():
            sys.exit("Missing timing or clip. Run prepare, record, then merge.")

    shift = voice_shift(video, flow["steps"][0]["start"] / 1000)
    voice = np.zeros(int(video_length(video) * RATE))
    for step, clip in clips:
        seconds = step["start"] / 1000 + shift
        start = max(0, int(seconds * RATE))
        audio, _ = sf.read(clip, frames=max(0, len(voice) - start))
        voice[start:start + len(audio)] += audio
    sf.write(output, voice, RATE)
