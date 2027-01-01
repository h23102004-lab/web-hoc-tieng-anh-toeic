// Công cụ tra từ + thẻ lỗi + Anki, viết gốc cho web này.
// Dữ liệu nghĩa/IPA/cách dùng chỉ lấy từ 1.128 thẻ VOCAB sẵn có; từ ngoài
// ngân hàng báo rõ chưa có dữ liệu, không tự bịa nghĩa.
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Bookmark, BookmarkCheck, Check, Download, Layers, Upload, Volume2, X } from "lucide-react";
import { api } from "./api";
import { VOCAB, type Vocab } from "./data";
import { VOCAB_AUDIO } from "./vocabAudio";
import { CEFR_LABEL, vocabLevel } from "./taxonomy";

/* ---------------- Tra từ trong 1.128 thẻ ---------------- */

function normalizeWord(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’]/g, "'")
    .replace(/[^a-z'\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const VOCAB_INDEX = new Map<string, Vocab>();
for (const entry of VOCAB) {
  const key = normalizeWord(entry.word);
  if (key && !VOCAB_INDEX.has(key)) VOCAB_INDEX.set(key, entry);
}

// Từ cơ bản thường gặp trong bài đọc nhưng ngoài 1.128 thẻ TOEIC.
const COMMON_WORDS: [string, string, string, string][] = [
  ["try", "v", "thử; cố gắng", "She tried to finish the report on time."],
  ["get", "v", "nhận được; lấy", "I got your email this morning."],
  ["make", "v", "làm; tạo ra", "Please make a copy of this file."],
  ["take", "v", "lấy; mang; mất (thời gian)", "It takes ten minutes to get there."],
  ["go", "v", "đi", "We go to work by bus."],
  ["come", "v", "đến", "Please come to the office at nine."],
  ["see", "v", "nhìn thấy; gặp", "I saw the notice on the board."],
  ["know", "v", "biết", "Do you know the new schedule?"],
  ["think", "v", "nghĩ; cho rằng", "I think the plan will work."],
  ["want", "v", "muốn", "She wants a new laptop."],
  ["need", "v", "cần", "We need more time."],
  ["use", "v", "dùng; sử dụng", "Use this form to apply."],
  ["find", "v", "tìm thấy", "I cannot find my keys."],
  ["give", "v", "cho; đưa", "Please give me the report."],
  ["tell", "v", "nói; kể; bảo", "Tell me about the meeting."],
  ["ask", "v", "hỏi; yêu cầu", "Ask the manager for help."],
  ["show", "v", "cho xem; trình bày", "Show me your ticket, please."],
  ["keep", "v", "giữ; tiếp tục", "Keep the receipt for your records."],
  ["let", "v", "để cho; cho phép", "Let me check the schedule."],
  ["put", "v", "đặt; để", "Put the box on the table."],
  ["bring", "v", "mang đến", "Bring your ID card tomorrow."],
  ["write", "v", "viết", "Write your name here."],
  ["read", "v", "đọc", "Read the instructions carefully."],
  ["speak", "v", "nói", "She speaks English well."],
  ["buy", "v", "mua", "They bought new chairs."],
  ["pay", "v", "trả tiền; thanh toán", "Pay at the front desk."],
  ["open", "v/adj", "mở; đang mở", "The store opens at nine."],
  ["close", "v/adj", "đóng; gần", "The office closes at six."],
  ["call", "v/n", "gọi điện; cuộc gọi", "Call me when you arrive."],
  ["help", "v/n", "giúp đỡ; sự giúp đỡ", "Can you help me with this?"],
];
for (const [word, pos, meaning, example] of COMMON_WORDS) {
  const key = normalizeWord(word);
  if (key && !VOCAB_INDEX.has(key)) {
    VOCAB_INDEX.set(key, {
      id: `common-${word}`, word, pos, ipa: "", meaning,
      topic: "Từ cơ bản", usage: "", example, exampleVi: "", mistake: "",
    });
  }
}

const IRREGULAR: Record<string, string> = {
  went: "go", gone: "go", took: "take", taken: "take", made: "make", said: "say",
  saw: "see", seen: "see", bought: "buy", brought: "bring", thought: "think",
  taught: "teach", caught: "catch", wrote: "write", written: "write",
  spoke: "speak", spoken: "speak", chose: "choose", chosen: "choose",
  drove: "drive", driven: "drive", gave: "give", given: "give", found: "find",
  left: "leave", met: "meet", paid: "pay", sent: "send", spent: "spend",
  built: "build", kept: "keep", held: "hold", told: "tell", became: "become",
  began: "begin", begun: "begin", ran: "run", sat: "sit", stood: "stand",
  understood: "understand", children: "child", men: "man", women: "woman",
  feet: "foot", teeth: "tooth", better: "good", best: "good", worse: "bad", worst: "bad",
  was: "be", were: "be", been: "be", had: "have", did: "do", done: "do",
};

/** Các dạng gốc có thể của một từ đã biến đổi (số nhiều, -ing, -ed...). */
function stemCandidates(raw: string): string[] {
  const w = raw.toLowerCase().replace(/’/g, "'");
  const out = new Set<string>([w]);
  const base = w.replace(/'s$/, "").replace(/'$/, "");
  out.add(base);
  if (IRREGULAR[base]) out.add(IRREGULAR[base]);
  const undouble = (s: string) =>
    s.length > 2 && s[s.length - 1] === s[s.length - 2] && !"aeiou".includes(s[s.length - 1] ?? "")
      ? s.slice(0, -1)
      : s;
  if (base.endsWith("ies") && base.length > 4) out.add(`${base.slice(0, -3)}y`);
  if (base.endsWith("ied") && base.length > 4) out.add(`${base.slice(0, -3)}y`);
  if (base.endsWith("es") && base.length > 3) out.add(base.slice(0, -2));
  if (base.endsWith("s") && !base.endsWith("ss") && base.length > 2) out.add(base.slice(0, -1));
  if (base.endsWith("ing") && base.length > 4) {
    const stem = base.slice(0, -3);
    out.add(stem);
    out.add(`${stem}e`);
    out.add(undouble(stem));
    if (stem.endsWith("y")) out.add(`${stem.slice(0, -1)}ie`);
  }
  if (base.endsWith("ed") && base.length > 3) {
    const stem = base.slice(0, -2);
    out.add(stem);
    out.add(`${stem}e`);
    out.add(base.slice(0, -1));
    out.add(undouble(stem));
  }
  if (base.endsWith("ly") && base.length > 4) {
    out.add(base.slice(0, -2));
    if (base.endsWith("ily")) out.add(`${base.slice(0, -3)}y`);
  }
  if (base.endsWith("est") && base.length > 4) {
    const stem = base.slice(0, -3);
    out.add(stem);
    out.add(`${stem}e`);
    out.add(undouble(stem));
  } else if (base.endsWith("er") && base.length > 4) {
    const stem = base.slice(0, -2);
    out.add(stem);
    out.add(`${stem}e`);
    out.add(undouble(stem));
  }
  if (base.endsWith("ness") && base.length > 6) {
    out.add(base.slice(0, -4));
    if (base.endsWith("iness")) out.add(`${base.slice(0, -5)}y`);
  }
  return [...out].filter(Boolean);
}

/** Tra một từ/cụm trong 1.128 thẻ; không có thì trả null (không bịa). */
export function lookupVocab(text: string): Vocab | null {
  const key = normalizeWord(text);
  if (!key) return null;
  const exact = VOCAB_INDEX.get(key);
  if (exact) return exact;
  const tokens = key.split(" ");
  // Thử biến đổi từng token (tối đa 4 token, giới hạn tổ hợp).
  let combos: string[][] = [[]];
  for (const token of tokens) {
    const next: string[][] = [];
    for (const combo of combos) {
      for (const cand of stemCandidates(token)) {
        next.push([...combo, cand]);
        if (next.length >= 128) break;
      }
      if (next.length >= 128) break;
    }
    combos = next;
  }
  for (const combo of combos) {
    const hit = VOCAB_INDEX.get(combo.join(" "));
    if (hit) return hit;
  }
  return null;
}

/* ---------------- Popup tra từ ---------------- */

interface WordLookupCtx {
  openWord: (text: string, matched: Vocab | null) => void;
}
const WordLookupContext = createContext<WordLookupCtx | null>(null);

export function WordLookupProvider({
  pinnedIds,
  showToast,
  children,
}: {
  pinnedIds: Set<string>;
  showToast: (msg: string) => void;
  children: ReactNode;
}) {
  const queryClient = useQueryClient();
  const [selected, setSelected] = useState<{ text: string; matched: Vocab | null } | null>(null);
  const [savedNow, setSavedNow] = useState<Set<string>>(new Set());
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const pinMut = useMutation({
    mutationFn: (args: { wordId: string; pinned: boolean }) => api.togglePinWord(args),
    onSuccess: (_data, args) => {
      queryClient.invalidateQueries({ queryKey: ["state"] });
      setSavedNow((prev) => {
        const next = new Set(prev);
        if (args.pinned) next.add(args.wordId);
        else next.delete(args.wordId);
        return next;
      });
      showToast(args.pinned ? "Đã lưu từ vào SRS (ghim ôn)" : "Đã bỏ ghim từ");
    },
    onError: () => showToast("Chưa lưu được, thử lại nhé"),
  });

  const stopAudio = () => {
    audioRef.current?.pause();
    audioRef.current = null;
    window.speechSynthesis?.cancel();
  };
  const close = () => {
    stopAudio();
    setSelected(null);
  };
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  const playCardVoice = (wordId: string, part: "word" | "example") => {
    const entry = VOCAB_AUDIO[wordId];
    if (!entry) return;
    stopAudio();
    const audio = new Audio(entry.src);
    audioRef.current = audio;
    const start = part === "example" ? entry.exampleStart : 0;
    const end = part === "word" ? entry.wordEnd : Number.POSITIVE_INFINITY;
    audio.addEventListener("timeupdate", () => {
      if (audio.currentTime >= end) audio.pause();
    });
    const begin = () => {
      audio.currentTime = start;
      void audio.play().catch(() => showToast("Chưa phát được voice, bấm lại nhé"));
    };
    if (audio.readyState >= 1) begin();
    else audio.addEventListener("loadedmetadata", begin, { once: true });
  };

  const playMachineVoice = (text: string) => {
    if (!("speechSynthesis" in window)) return;
    stopAudio();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.9;
    const voice = window.speechSynthesis
      .getVoices()
      .find((v) => v.lang.toLowerCase().startsWith("en-us"));
    if (voice) utter.voice = voice;
    window.speechSynthesis.speak(utter);
  };

  const matched = selected?.matched ?? null;
  const isPinned = matched ? pinnedIds.has(matched.id) || savedNow.has(matched.id) : false;

  return (
    <WordLookupContext.Provider
      value={{ openWord: (text, hit) => setSelected({ text, matched: hit }) }}
    >
      {children}
      {selected && (
        <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={`Tra từ ${selected.text}`}>
          <button
            type="button"
            aria-label="Đóng tra từ"
            className="absolute inset-0 h-full w-full bg-black/25"
            onClick={close}
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[86vh] overflow-y-auto rounded-t-2xl bg-[var(--surface)] p-5 pb-safe shadow-xl sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[430px] sm:rounded-[var(--radius)]">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="break-words text-2xl font-bold leading-tight">
                  {matched ? matched.word : selected.text}
                </p>
                {matched ? (
                  <p className="mt-1 text-sm text-[var(--dim)]">
                    {matched.pos} · IPA Mỹ {matched.ipa} · {matched.topic}
                  </p>
                ) : (
                  <p className="mt-1 text-sm font-medium text-[var(--amber)]">
                    Chưa có trong 1.128 thẻ từ vựng
                  </p>
                )}
              </div>
              <button
                type="button"
                aria-label="Đóng tra từ"
                onClick={close}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-[var(--surface-alt)]"
              >
                <X size={22} />
              </button>
            </div>

            {matched ? (
              <div className="mt-3 grid gap-3 leading-relaxed">
                {normalizeWord(selected.text) !== normalizeWord(matched.word) && (
                  <p className="text-sm text-[var(--dim)]">
                    Đã chạm “{selected.text}” · dạng gốc trong thẻ: <strong className="text-[var(--text)]">{matched.word}</strong>
                  </p>
                )}
                <p className="text-lg font-semibold">{matched.meaning}</p>
                <div className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5">
                  <p className="text-sm font-semibold text-[var(--accent-strong)]">Collocation / cách dùng</p>
                  <p className="mt-1">{matched.usage}</p>
                </div>
                <div>
                  <p>{matched.example}</p>
                  <p className="mt-0.5 text-sm text-[var(--dim)]">{matched.exampleVi}</p>
                </div>
                <details className="group">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center text-sm font-semibold text-[var(--accent)]">
                    Lỗi hay sai với từ này
                  </summary>
                  <p className="text-sm leading-relaxed text-[var(--dim)]">{matched.mistake}</p>
                </details>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => playCardVoice(matched.id, "word")}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 font-semibold text-[var(--on-accent)]"
                  >
                    <Volume2 size={18} /> Nghe từ
                  </button>
                  <button
                    type="button"
                    onClick={() => playCardVoice(matched.id, "example")}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2 font-semibold text-[var(--accent-strong)]"
                  >
                    <Volume2 size={18} /> Nghe ví dụ
                  </button>
                  <button
                    type="button"
                    disabled={pinMut.isPending}
                    aria-pressed={isPinned}
                    onClick={() => pinMut.mutate({ wordId: matched.id, pinned: !isPinned })}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 font-semibold ${
                      isPinned
                        ? "bg-[var(--green-soft)] text-[var(--green)]"
                        : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
                    }`}
                  >
                    {isPinned ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                    {isPinned ? "Đã lưu SRS · bấm để bỏ ghim" : "Lưu vào SRS"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-3 grid gap-3 leading-relaxed">
                <p>
                  Từ này chưa có trong 1.128 thẻ nên em chưa hiện nghĩa, IPA hay collocation
                  để tránh bịa dữ liệu. Từ có gạch chấm dưới là từ/cụm đã có thẻ, chạm vào
                  sẽ hiện đầy đủ.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => playMachineVoice(selected.text)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2 font-semibold text-[var(--accent-strong)]"
                  >
                    <Volume2 size={18} /> Nghe máy đọc tạm
                  </button>
                  <button
                    type="button"
                    onClick={close}
                    className="inline-flex min-h-11 items-center rounded-full border border-[var(--border)] px-4 py-2 font-semibold"
                  >
                    Đóng
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </WordLookupContext.Provider>
  );
}

/* ---------------- Chạm từ trong văn bản ---------------- */

interface Token {
  text: string;
  start: number;
  end: number;
}

/**
 * Văn bản tiếng Anh chạm được từng từ/cụm: cụm có trong 1.128 thẻ gạch chấm,
 * chạm mở popup nghĩa/IPA Mỹ/voice/cách dùng + lưu SRS.
 */
export function TappableText({ text }: { text: string }) {
  const ctx = useContext(WordLookupContext);
  const nodes = useMemo<ReactNode[]>(() => {
    if (!ctx) return [text];
    const tokens: Token[] = [];
    // Chỉ lấy từ tiếng Anh trọn vẹn, không cắt mảnh chữ tiếng Việt có dấu.
    const re = /(?<![\p{L}\p{M}])([A-Za-z]+(?:['’][A-Za-z]+)?)(?![\p{L}\p{M}])/gu;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
      tokens.push({ text: m[0], start: m.index, end: m.index + m[0].length });
    }
    const out: ReactNode[] = [];
    let cursor = 0;
    let i = 0;
    while (i < tokens.length) {
      const token = tokens[i]!;
      if (token.start > cursor) out.push(text.slice(cursor, token.start));
      // Ưu tiên cụm dài nhất (tối đa 4 từ) có trong ngân hàng thẻ.
      let matched: Vocab | null = null;
      let span = 1;
      for (let len = Math.min(4, tokens.length - i); len >= 2; len -= 1) {
        const last = tokens[i + len - 1]!;
        const between = text.slice(token.end, last.start);
        if (!/^[ \t-]+$/.test(between)) continue;
        const phrase = tokens.slice(i, i + len).map((t) => t.text).join(" ");
        const hit = lookupVocab(phrase);
        if (hit) {
          matched = hit;
          span = len;
          break;
        }
      }
      const lastToken = tokens[i + span - 1]!;
      const shown = text.slice(token.start, lastToken.end);
      if (!matched && span === 1) matched = lookupVocab(token.text);
      if (shown.replace(/[^A-Za-z]/g, "").length < 2 && !matched) {
        out.push(shown);
      } else {
        out.push(
          <button
            key={`${token.start}-${shown}`}
            type="button"
            aria-label={`Tra từ ${shown}${matched ? "" : " (chưa có trong 1.128 thẻ)"}`}
            onClick={() => ctx.openWord(shown, matched)}
            className={`box-decoration-clone min-h-0 rounded px-0 py-0 text-left align-baseline leading-[inherit] transition hover:bg-[var(--accent-soft)] focus-visible:bg-[var(--accent-soft)] ${
              matched
                ? "underline decoration-[var(--accent)] decoration-dotted decoration-2 underline-offset-4"
                : ""
            }`}
          >
            {shown}
          </button>,
        );
      }
      cursor = lastToken.end;
      i += span;
    }
    if (cursor < text.length) out.push(text.slice(cursor));
    return out;
  }, [text, ctx]);

  return <>{nodes}</>;
}

/* ---------------- Tạo flashcard từ câu sai ---------------- */

function clip(value: string, max: number): string {
  return value.length <= max ? value : `${value.slice(0, max - 1)}…`;
}

export function MistakeCardButton({
  source,
  question,
  correctAnswer,
  userAnswer,
  explain,
  existing = false,
}: {
  source: string;
  question: string;
  correctAnswer: string;
  userAnswer: string;
  explain: string;
  /** Đã có thẻ trùng (cùng nguồn + câu hỏi) trong Ôn lỗi. */
  existing?: boolean;
}) {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState<"idle" | "created" | "existed" | "error">("idle");
  // Thẻ xuất hiện trong lúc đang làm bài (tự lưu khi chấm sai) = vừa tạo xong.
  const existedAtMount = useRef(existing);
  const justCreated = existing && !existedAtMount.current && status === "idle";
  const mut = useMutation({
    mutationFn: () =>
      api.recordMistake({
        source: clip(source, 80),
        question: clip(question, 600),
        correctAnswer: clip(correctAnswer || "(chưa có đáp án)", 600),
        userAnswer: clip(userAnswer, 600),
        explain: clip(explain, 600),
      }),
    onSuccess: (data) => {
      setStatus(data.created ? "created" : "existed");
      queryClient.invalidateQueries({ queryKey: ["state"] });
    },
    onError: () => setStatus("error"),
  });
  const done = status === "created" || status === "existed" || (existing && status === "idle");
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        type="button"
        disabled={done || mut.isPending}
        onClick={() => mut.mutate()}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
          done
            ? "bg-[var(--green-soft)] text-[var(--green)]"
            : "border border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-strong)]"
        }`}
      >
        {done ? <Check size={16} /> : <Layers size={16} />}
        {mut.isPending
          ? "Đang tạo thẻ…"
          : status === "created" || justCreated
            ? "Đã tạo flashcard ôn lỗi"
            : done
              ? "Đã có thẻ này trong Ôn lỗi"
              : "Tạo flashcard từ câu sai"}
      </button>
      {status === "error" && (
        <span role="alert" className="text-sm font-medium text-[var(--red)]">
          Chưa tạo được thẻ, chị bấm lại giúp em.
        </span>
      )}
    </span>
  );
}

/* ---------------- Anki export / import ---------------- */

export interface MistakeLike {
  source: string;
  question: string;
  correctAnswer: string;
  userAnswer: string;
  explain: string;
  resolved: boolean;
}

function slugTag(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

interface AnkiRow {
  front: string;
  backLines: string[];
  tags: string;
}

export function buildAnkiRows(scope: "all" | "vocab" | "mistakes", mistakes: MistakeLike[]): AnkiRow[] {
  const rows: AnkiRow[] = [];
  if (scope !== "mistakes") {
    for (const w of VOCAB) {
      rows.push({
        front: `${w.word} (${w.pos})`,
        backLines: [
          w.meaning,
          `IPA Mỹ: ${w.ipa}`,
          `Cách dùng: ${w.usage}`,
          `Ví dụ: ${w.example}`,
          w.exampleVi,
          `Lỗi hay sai: ${w.mistake}`,
          `Chủ đề: ${w.topic}`,
        ],
        tags: `toeic::tu-vung toeic::${slugTag(w.topic)} toeic::${CEFR_LABEL[vocabLevel(w.word)].toLowerCase()}`,
      });
    }
  }
  if (scope !== "vocab") {
    for (const m of mistakes.filter((x) => !x.resolved)) {
      rows.push({
        front: m.question,
        backLines: [
          `Đáp án đúng: ${m.correctAnswer}`,
          ...(m.userAnswer ? [`Đã chọn/gõ: ${m.userAnswer}`] : []),
          ...(m.explain ? [`Giải thích: ${m.explain}`] : []),
          `Nguồn: ${m.source}`,
        ],
        tags: `toeic::on-loi toeic::${slugTag(m.source)}`,
      });
    }
  }
  return rows;
}

export function buildAnkiText(
  scope: "all" | "vocab" | "mistakes",
  format: "tsv" | "csv",
  mistakes: MistakeLike[],
): string {
  const rows = buildAnkiRows(scope, mistakes);
  const clean = (s: string) => escapeHtml(s.replace(/[\t\r\n]+/g, " ").trim());
  if (format === "tsv") {
    const lines = ["#separator:tab", "#html:true", "#columns:Front\tBack\tTags"];
    for (const r of rows) {
      lines.push(`${clean(r.front)}\t${r.backLines.map(clean).join("<br>")}\t${r.tags}`);
    }
    return lines.join("\n");
  }
  const quote = (s: string) => `"${s.replace(/"/g, '""')}"`;
  const lines = ["#separator:comma", "#html:true", "#columns:Front,Back,Tags"];
  for (const r of rows) {
    lines.push(`${quote(clean(r.front))},${quote(r.backLines.map(clean).join("<br>"))},${quote(r.tags)}`);
  }
  return lines.join("\n");
}

/** Đọc file TSV/CSV kiểu Anki (kể cả dòng chỉ thị #separator, ô có dấu ngoặc kép). */
export function parseDelimited(text: string, delim: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  const src = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < src.length; i += 1) {
    const ch = src[i]!;
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i += 1;
        } else inQuotes = false;
      } else field += ch;
    } else if (ch === '"' && field === "") {
      inQuotes = true;
    } else if (ch === delim) {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && src[i + 1] === "\n") i += 1;
      row.push(field);
      field = "";
      if (row.some((c) => c.trim() !== "")) rows.push(row);
      row = [];
    } else field += ch;
  }
  row.push(field);
  if (row.some((c) => c.trim() !== "")) rows.push(row);
  return rows;
}

function htmlToText(html: string): string {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .trim();
}

export interface AnkiImportPreview {
  totalRows: number;
  pins: { wordId: string; word: string; front: string }[];
  mistakeCards: { source: string; question: string; correctAnswer: string; userAnswer: string; explain: string }[];
  duplicates: number;
  invalid: { front: string; reason: string }[];
}

export function classifyAnkiImport(
  text: string,
  fileName: string,
  pinnedIds: Set<string>,
  existingQuestions: Set<string>,
): AnkiImportPreview {
  const directive = text.match(/^#separator:(tab|comma|semicolon)/m)?.[1];
  const body = text
    .split(/\r?\n/)
    .filter((line) => !line.startsWith("#"))
    .join("\n");
  const delim =
    directive === "tab" ? "\t" : directive === "comma" ? "," : directive === "semicolon" ? ";" :
    fileName.toLowerCase().endsWith(".csv") ? "," :
    fileName.toLowerCase().endsWith(".tsv") ? "\t" :
    (body.split("\n")[0]?.includes("\t") ? "\t" : ",");
  const rawRows = parseDelimited(body, delim);
  let frontIdx = 0;
  let backIdx = 1;
  let tagsIdx = 2;
  let start = 0;
  const header = rawRows[0]?.map((c) => c.trim().toLowerCase()) ?? [];
  const fi = header.findIndex((c) => ["front", "mặt trước", "question", "câu hỏi"].includes(c));
  const bi = header.findIndex((c) => ["back", "mặt sau", "answer", "đáp án"].includes(c));
  if (fi >= 0 && bi >= 0) {
    frontIdx = fi;
    backIdx = bi;
    tagsIdx = header.findIndex((c) => ["tags", "tag", "nhãn"].includes(c));
    start = 1;
  }
  const preview: AnkiImportPreview = {
    totalRows: Math.max(0, rawRows.length - start),
    pins: [],
    mistakeCards: [],
    duplicates: 0,
    invalid: [],
  };
  const seenPins = new Set<string>();
  const seenQuestions = new Set<string>();
  for (const raw of rawRows.slice(start)) {
    const front = htmlToText(raw[frontIdx] ?? "");
    const back = htmlToText(raw[backIdx] ?? "");
    const tags = tagsIdx >= 0 ? htmlToText(raw[tagsIdx] ?? "") : "";
    if (!front || !back) {
      preview.invalid.push({ front: front || "(trống)", reason: "Thiếu mặt trước hoặc mặt sau" });
      continue;
    }
    const frontFirstLine = front.split("\n")[0]!.trim();
    const stripped = frontFirstLine.replace(/\s*\([^)]*\)\s*$/, "").trim();
    const hit = lookupVocab(frontFirstLine) ?? lookupVocab(stripped);
    if (hit) {
      if (pinnedIds.has(hit.id) || seenPins.has(hit.id)) {
        preview.duplicates += 1;
      } else {
        seenPins.add(hit.id);
        preview.pins.push({ wordId: hit.id, word: hit.word, front: frontFirstLine });
      }
      continue;
    }
    if (existingQuestions.has(front) || seenQuestions.has(front)) {
      preview.duplicates += 1;
      continue;
    }
    if (front.length > 600 || back.length > 600) {
      preview.invalid.push({ front: frontFirstLine, reason: "Mặt trước/sau dài hơn 600 ký tự" });
      continue;
    }
    seenQuestions.add(front);
    preview.mistakeCards.push({
      source: "Nhập Anki",
      question: front,
      correctAnswer: back,
      userAnswer: "",
      explain: tags ? `Thẻ nhập từ file Anki · Tags: ${tags}`.slice(0, 600) : "Thẻ nhập từ file Anki.",
    });
  }
  return preview;
}

export function AnkiPanel({
  mistakes,
  pinnedIds,
  showToast,
}: {
  mistakes: MistakeLike[];
  pinnedIds: Set<string>;
  showToast: (msg: string) => void;
}) {
  const queryClient = useQueryClient();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [scope, setScope] = useState<"all" | "vocab" | "mistakes">("all");
  const [format, setFormat] = useState<"tsv" | "csv">("tsv");
  const [preview, setPreview] = useState<(AnkiImportPreview & { fileName: string }) | null>(null);
  const [includePins, setIncludePins] = useState(true);
  const [includeMistakes, setIncludeMistakes] = useState(true);
  const [importError, setImportError] = useState("");

  const openMistakes = mistakes.filter((m) => !m.resolved).length;
  const exportCount = buildAnkiRows(scope, mistakes).length;

  const exportFile = () => {
    const text = buildAnkiText(scope, format, mistakes);
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `anki-toeic-${scope === "vocab" ? "1128-the-tu-vung" : scope === "mistakes" ? "the-on-loi" : "tu-vung-va-on-loi"}.${format}`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Đã xuất ${exportCount} thẻ Anki (${format.toUpperCase()})`);
  };

  const importMut = useMutation({
    mutationFn: (args: {
      pinWordIds: string[];
      mistakeCards: AnkiImportPreview["mistakeCards"];
    }) => api.importAnkiCards(args),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["state"] });
      setPreview(null);
      showToast(
        `Đã nhập Anki: ghim SRS ${data.pinned} từ, thêm ${data.createdMistakes} thẻ lỗi, bỏ qua trùng ${data.alreadyPinned + data.skippedMistakes}`,
      );
    },
    onError: () => setImportError("Chưa nhập được file, chị kiểm tra lại định dạng TSV/CSV giúp em."),
  });

  const selectedPins = preview && includePins ? preview.pins : [];
  const selectedMistakes = preview && includeMistakes ? preview.mistakeCards.slice(0, 500) : [];

  return (
    <section className="rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      <h2 className="mb-1 text-lg font-bold">Anki: xuất / nhập thẻ</h2>
      <p className="mb-3.5 text-sm leading-relaxed text-[var(--dim)]">
        Xuất {VOCAB.length} thẻ từ vựng và {openMistakes} thẻ lỗi đang chờ ôn sang Anki
        (mặt trước / mặt sau / tags). Nhập file luôn xem trước rồi chị duyệt mới ghi;
        nhập chỉ ghim thêm vào SRS và thêm thẻ lỗi mới, không ghi đè tiến độ hiện có.
      </p>

      <div className="flex flex-wrap items-end gap-2.5">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Phạm vi xuất</span>
          <select
            aria-label="Phạm vi xuất Anki"
            value={scope}
            onChange={(e) => setScope(e.target.value as typeof scope)}
            className="min-h-11 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
          >
            <option value="all">Từ vựng + thẻ lỗi ({VOCAB.length + openMistakes})</option>
            <option value="vocab">Chỉ từ vựng ({VOCAB.length})</option>
            <option value="mistakes">Chỉ thẻ lỗi chờ ôn ({openMistakes})</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold">Định dạng</span>
          <select
            aria-label="Định dạng file Anki"
            value={format}
            onChange={(e) => setFormat(e.target.value as typeof format)}
            className="min-h-11 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
          >
            <option value="tsv">TSV (khuyên dùng cho Anki)</option>
            <option value="csv">CSV</option>
          </select>
        </label>
        <button
          type="button"
          onClick={exportFile}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 font-semibold text-[var(--on-accent)]"
        >
          <Download size={16} /> Xuất {exportCount} thẻ
        </button>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-semibold"
        >
          <Upload size={16} /> Chọn file Anki để xem trước
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".tsv,.csv,.txt,text/tab-separated-values,text/csv,text/plain"
          aria-label="Chọn file Anki TSV hoặc CSV để nhập"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            if (!file) return;
            setImportError("");
            void file
              .text()
              .then((text) => {
                const result = classifyAnkiImport(
                  text,
                  file.name,
                  pinnedIds,
                  new Set(mistakes.map((m) => m.question)),
                );
                if (result.totalRows === 0) {
                  setImportError("File không có dòng thẻ nào đọc được (cần cột mặt trước / mặt sau).");
                  setPreview(null);
                  return;
                }
                setIncludePins(true);
                setIncludeMistakes(true);
                setPreview({ ...result, fileName: file.name });
              })
              .catch(() => setImportError("Chưa đọc được file, chị thử lại giúp em."));
          }}
        />
      </div>
      {importError && (
        <p role="alert" className="mt-2.5 text-sm font-medium text-[var(--red)]">
          {importError}
        </p>
      )}

      {preview && (
        <div className="mt-4 rounded-[var(--radius)] bg-[var(--surface-alt)] p-4" aria-label="Xem trước nhập Anki">
          <p className="font-semibold">Xem trước: {preview.fileName}</p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            {preview.totalRows} dòng thẻ · ghim SRS mới {preview.pins.length} từ · thẻ lỗi mới{" "}
            {preview.mistakeCards.length} · trùng sẽ bỏ qua {preview.duplicates} · không hợp lệ{" "}
            {preview.invalid.length}. Chưa ghi gì vào web cho đến khi chị bấm Duyệt nhập.
          </p>
          <div className="mt-3 grid gap-2">
            <label className="flex min-h-11 items-center gap-2.5 font-medium">
              <input
                type="checkbox"
                checked={includePins}
                onChange={(e) => setIncludePins(e.target.checked)}
                className="h-5 w-5 accent-[var(--accent)]"
              />
              Ghim {preview.pins.length} từ khớp 1.128 thẻ vào SRS
            </label>
            <label className="flex min-h-11 items-center gap-2.5 font-medium">
              <input
                type="checkbox"
                checked={includeMistakes}
                onChange={(e) => setIncludeMistakes(e.target.checked)}
                className="h-5 w-5 accent-[var(--accent)]"
              />
              Thêm {Math.min(preview.mistakeCards.length, 500)} thẻ lỗi mới vào Ôn lỗi
              {preview.mistakeCards.length > 500 ? " (500 thẻ đầu mỗi lượt)" : ""}
            </label>
          </div>
          {(preview.pins.length > 0 || preview.mistakeCards.length > 0) && (
            <ul className="mt-2 grid gap-1.5 text-sm leading-relaxed">
              {preview.pins.slice(0, 4).map((p) => (
                <li key={p.wordId}>
                  <span className="font-semibold text-[var(--accent-strong)]">Ghim SRS:</span> {p.word}
                </li>
              ))}
              {preview.mistakeCards.slice(0, 4).map((m) => (
                <li key={m.question} className="break-words">
                  <span className="font-semibold text-[var(--amber)]">Thẻ lỗi:</span> {clip(m.question, 120)}
                </li>
              ))}
            </ul>
          )}
          {preview.invalid.length > 0 && (
            <ul className="mt-2 grid gap-1 text-sm text-[var(--red)]">
              {preview.invalid.slice(0, 3).map((x, i) => (
                <li key={i} className="break-words">
                  Bỏ qua “{clip(x.front, 80)}”: {x.reason}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-3.5 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={importMut.isPending || selectedPins.length + selectedMistakes.length === 0}
              onClick={() =>
                importMut.mutate({
                  pinWordIds: selectedPins.map((p) => p.wordId),
                  mistakeCards: selectedMistakes,
                })
              }
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 font-semibold text-[var(--on-accent)] disabled:opacity-55"
            >
              <Check size={16} />
              {importMut.isPending
                ? "Đang nhập…"
                : `Duyệt nhập ${selectedPins.length + selectedMistakes.length} thẻ`}
            </button>
            <button
              type="button"
              onClick={() => setPreview(null)}
              className="inline-flex min-h-11 items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-semibold"
            >
              Hủy, không nhập
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
