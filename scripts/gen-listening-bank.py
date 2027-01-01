#!/usr/bin/env python3
"""Generate client/src/listeningBank.ts from scripts/listening-content*.json.

Each original lesson line becomes a DictationItem with its own TTS audio asset
(ln-<lesson>-<i>.mp3, created by gen-listening-audio.py).
"""
import glob
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CAT_LABEL = {
    "short-stories": "Short Stories",
    "conversations": "Conversations",
    "random-sentences": "Random Sentences",
    "stories-kids": "Stories for Kids",
    "toeic": "TOEIC Listening",
    "ielts": "IELTS Listening",
    "random-videos": "Random Videos",
    "news": "News",
    "ted": "TED Talks",
    "toefl": "TOEFL Listening",
    "medical": "Medical English (OET)",
    "numbers": "Numbers",
    "spelling-names": "Spelling Names",
}


def main():
    lessons = []
    for path in sorted(glob.glob(os.path.join(ROOT, "scripts", "listening-content*.json"))):
        with open(path, encoding="utf-8") as fh:
            lessons.extend(json.load(fh)["lessons"])

    imports = []
    var_of = {}
    for lesson in lessons:
        for i in range(len(lesson["lines"])):
            var = "ln_" + re.sub(r"[^a-zA-Z0-9]", "_", f"{lesson['id']}_{i}")
            var_of[(lesson["id"], i)] = var
            imports.append(f'import {var} from "./assets/ln-{lesson["id"]}-{i}.mp3";')

    out = [
        "// Bài nghe luyện gốc tự biên soạn (Short Stories/Kids/News/TED-style/IELTS/TOEFL/",
        "// Medical/Random Videos/Numbers/Spelling Names + bổ sung A1/C1/C2 cho Conversations,",
        "// Random Sentences, TOEIC). Nội dung gốc, không chép web mẫu; audio TTS thu sẵn từng part.",
        "// File sinh tự động từ scripts/listening-content*.json bằng scripts/gen-listening-bank.py.",
        'import type { DictationItem } from "./data";',
        *imports,
        "",
        "export interface ListeningLessonData {",
        "  id: string;",
        "  cat: string;",
        "  title: string;",
        "  level: string;",
        "  focus: string;",
        "  items: DictationItem[];",
        "}",
        "",
        "export const NEW_LISTENING_LESSONS: ListeningLessonData[] = [",
    ]
    for lesson in lessons:
        out.append("  {")
        out.append(f"    id: {json.dumps('new-' + lesson['id'], ensure_ascii=False)},")
        out.append(f"    cat: {json.dumps(lesson['cat'])},")
        out.append(f"    title: {json.dumps(lesson['title'], ensure_ascii=False)},")
        out.append(f"    level: {json.dumps(lesson['level'])},")
        out.append(f"    focus: {json.dumps(lesson['focus'], ensure_ascii=False)},")
        out.append("    items: [")
        for i, (en, vi) in enumerate(lesson["lines"]):
            speaker = ""
            if lesson["cat"] == "conversations":
                speaker = f', speaker: "{"Woman" if i % 2 == 0 else "Man"}"'
            out.append(
                "      { id: %s, audio: %s, text: %s, meaning: %s, focus: %s, topic: %s, level: %s%s },"
                % (
                    json.dumps(f"ln-{lesson['id']}-{i}"),
                    var_of[(lesson["id"], i)],
                    json.dumps(en, ensure_ascii=False),
                    json.dumps(vi, ensure_ascii=False),
                    json.dumps(lesson["focus"], ensure_ascii=False),
                    json.dumps(CAT_LABEL.get(lesson["cat"], lesson["cat"]), ensure_ascii=False),
                    json.dumps(lesson["level"]),
                    speaker,
                )
            )
        out.append("    ],")
        out.append("  },")
    out.append("];")
    out.append("")
    dest = os.path.join(ROOT, "client", "src", "listeningBank.ts")
    with open(dest, "w", encoding="utf-8") as fh:
        fh.write("\n".join(out))
    print(f"{dest}: {len(lessons)} lessons, {sum(len(l['lines']) for l in lessons)} items")


if __name__ == "__main__":
    main()
