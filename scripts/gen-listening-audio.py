#!/usr/bin/env python3
"""Generate TTS audio for original listening lessons (scripts/listening-content*.json).

Audio: bundled TTS, re-encoded 64kbps mono mp3 into client/src/assets/ln-<id>-<i>.mp3
Skips files that already exist so it can be re-run safely.
"""
import glob
import hashlib
import json
import os
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "client", "src", "assets")
VOICES = [
    "avocado_v2:MAI_01",   # female US
    "avocado_v2:MAI_03",   # male US
    "avocado_v2:isabella", # female UK
    "avocado_v2:magnus",   # male UK
    "avocado_v2:vdc_5",    # female AU
    "avocado_v2:conor",    # male IE
]
SPEED = {"A1": "88", "A2": "94", "B1": "100", "B2": "100", "C1": "102", "C2": "102"}


def load_lessons():
    lessons = []
    for path in sorted(glob.glob(os.path.join(ROOT, "scripts", "listening-content*.json"))):
        with open(path, encoding="utf-8") as fh:
            lessons.extend(json.load(fh)["lessons"])
    return lessons


def jobs():
    out = []
    for lesson in load_lessons():
        seed = int(hashlib.md5(lesson["id"].encode()).hexdigest()[:6], 16)
        speed = SPEED.get(lesson["level"], "100")
        if lesson["cat"] in ("numbers", "spelling-names"):
            speed = "85"
        if lesson["cat"] == "stories-kids":
            speed = "90"
        for i, (en, _vi) in enumerate(lesson["lines"]):
            if lesson["cat"] == "conversations":
                voice = VOICES[0] if i % 2 == 0 else VOICES[1]
            else:
                voice = VOICES[seed % len(VOICES)]
            out.append((lesson["id"], i, en, voice, speed))
    return out


def make(job):
    lesson_id, i, text, voice, speed = job
    dest = os.path.join(ASSETS, f"ln-{lesson_id}-{i}.mp3")
    if os.path.exists(dest) and os.path.getsize(dest) > 3000:
        return (dest, "skip")
    tmp = dest + ".raw.mp3"
    proc = None
    for attempt, wait in enumerate([0, 8, 20, 45, 90]):
        if wait:
            time.sleep(wait)
        proc = subprocess.run(
            ["/opt/hatch/bin/tts", "speak", "--voice", voice, "--speed", speed,
             "--output", tmp, "--text-stdin"],
            input=text.encode("utf-8"), capture_output=True, timeout=180,
        )
        if proc.returncode == 0 and os.path.exists(tmp):
            break
        if b"429" not in proc.stderr and b"rate limit" not in proc.stderr.lower():
            break
    if proc is None or proc.returncode != 0 or not os.path.exists(tmp):
        return (dest, f"tts-fail {(proc.stderr if proc else b'').decode()[:200]}")
    enc = subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", tmp, "-ac", "1", "-b:a", "64k", dest],
        capture_output=True, timeout=120,
    )
    os.remove(tmp)
    if enc.returncode != 0:
        return (dest, f"ffmpeg-fail {enc.stderr.decode()[:200]}")
    return (dest, "ok")


def main():
    all_jobs = jobs()
    print(f"{len(all_jobs)} lines", flush=True)
    done = ok = skip = 0
    fails = []
    with ThreadPoolExecutor(max_workers=4) as pool:
        for dest, status in pool.map(make, all_jobs):
            done += 1
            if status == "ok":
                ok += 1
            elif status == "skip":
                skip += 1
            else:
                fails.append((dest, status))
            if done % 100 == 0:
                print(f"{done}/{len(all_jobs)} ok={ok} skip={skip} fail={len(fails)}", flush=True)
    print(f"done ok={ok} skip={skip} fail={len(fails)}")
    for dest, status in fails[:20]:
        print("FAIL", dest, status)
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
