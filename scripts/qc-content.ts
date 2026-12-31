// QC nội dung chạy nền trên GitHub: đếm ngân hàng, trùng lặp, trường thiếu.
// Chạy: bun scripts/qc-content.ts
import { VOCAB, DICTATION, PARTS, TENSES } from "../client/src/data";
import { VOCAB_AUDIO } from "../client/src/vocabAudio";

let failed = false;
const check = (name: string, ok: boolean, detail: string) => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}: ${detail}`);
  if (!ok) failed = true;
};

const words = VOCAB.map((v) => v.word.toLowerCase());
const dupWords = [...new Set(words.filter((w, i) => words.indexOf(w) !== i))];
check("vocab-count", VOCAB.length === 1128, `${VOCAB.length}/1128 thẻ`);
check("vocab-duplicates", dupWords.length === 0, dupWords.join(", ") || "không trùng từ");
check(
  "vocab-fields",
  VOCAB.every((v) => v.ipa && v.meaning && v.usage && v.example && v.exampleVi && v.mistake),
  "IPA/nghĩa/cách dùng/ví dụ song ngữ/lỗi hay sai",
);
check(
  "vocab-voice",
  VOCAB.every((v) => {
    const a = VOCAB_AUDIO[v.id];
    return !!a && a.wordEnd > 0 && a.exampleStart > a.wordEnd;
  }),
  `${Object.keys(VOCAB_AUDIO).length} file voice từ + ví dụ, giọng Mỹ chuẩn, có mốc phát riêng từng phần`,
);

const partCounts = PARTS.map((p) => p.groups.reduce((n, g) => n + g.questions.length, 0));
check("part-bank", partCounts.every((n) => n >= 100), `Part 1-7 = ${partCounts.join("/")}, tổng ${partCounts.reduce((a, b) => a + b, 0)}`);
const badQuestions = PARTS.flatMap((p) => p.groups.flatMap((g) => g.questions)).filter(
  (q) => !q.q || q.options.length < 3 || q.answer < 0 || q.answer >= q.options.length || !q.explain,
);
check("part-questions", badQuestions.length === 0, `${badQuestions.length} câu thiếu đáp án/giải thích`);

const dictByTopic = new Map<string, number>();
for (const d of DICTATION) dictByTopic.set(d.topic ?? "?", (dictByTopic.get(d.topic ?? "?") ?? 0) + 1);
check("dictation", DICTATION.length >= 1404, `${DICTATION.length} câu`);
check(
  "dictation-per-topic",
  [...dictByTopic.values()].every((n) => n >= 25),
  [...dictByTopic.entries()].map(([t, n]) => `${t}=${n}`).join(", "),
);
const conversations = new Map<string, number>();
for (const d of DICTATION) {
  if (d.conversationId) conversations.set(d.conversationId, (conversations.get(d.conversationId) ?? 0) + 1);
}
const shortConversations = [...conversations.entries()].filter(([, n]) => n < 25);
check(
  "dictation-conversations",
  conversations.size === 52 && shortConversations.length === 0,
  `${conversations.size} conversation, mỗi conversation ${Math.min(...conversations.values())}-${Math.max(...conversations.values())} câu`,
);
const dictIds = DICTATION.map((d) => d.id);
const dictTexts = DICTATION.map((d) => d.text.trim().toLowerCase());
check(
  "dictation-unique",
  new Set(dictIds).size === dictIds.length && new Set(dictTexts).size === dictTexts.length,
  `${dictIds.length} id, ${new Set(dictTexts).size} câu không trùng`,
);
check(
  "dictation-fields",
  DICTATION.every((d) => d.text && d.meaning && d.focus && d.audio),
  "mọi câu có transcript/nghĩa/điểm cần nghe/audio thu sẵn",
);
check("tenses", TENSES.length === 12, `${TENSES.length} thì`);

if (failed) process.exit(1);
console.log("QC nội dung đạt.");
