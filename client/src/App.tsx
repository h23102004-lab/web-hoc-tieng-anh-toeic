import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import {
  BookOpen,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  ClipboardList,
  Download,
  Ear,
  Flame,
  GraduationCap,
  Headphones,
  Home,
  Layers,
  Library,
  MessageSquareText,
  Mic,
  MoreVertical,
  PenLine,
  Play,
  Pause,
  RotateCcw,
  Repeat,
  Eye,
  Bookmark,
  SkipForward,
  Search,
  Settings,
  Shapes,
  Timer,
  Trophy,
  Lightbulb,
  Pin,
  Shuffle,
  Upload,
  Video,
  Volume2,
  VolumeX,
  X,
  Plus,
  Pencil,
  Trash2,
  ListChecks,
  HelpCircle,
  SlidersHorizontal,
  LayoutGrid,
  ChevronDown,
} from "lucide-react";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { api, type ApiResponse } from "./api";
import { AnkiPanel, MistakeCardButton, TappableText, WordLookupProvider } from "./wordTools";
import { GoogleAccountCard, GoogleAccountMenu } from "./googleAuth";
import { BASIC_AUDIO } from "./audioMap";
import { SENTENCE_SECTIONS, SENTENCE_FINAL_TEST, SECTION_META, type LessonExercise } from "./sentenceBank";
import { SENTENCE_AUDIO, TENSE_EXAMPLE_AUDIO, BASIC_EXAMPLE_AUDIO, GRAMMAR_EXAMPLE_AUDIO } from "./lessonAudio";
import { VOCAB_AUDIO } from "./vocabAudio";
import { IPA_AUDIO } from "./ipaAudio";
import { NEW_LISTENING_LESSONS } from "./listeningBank";
import { PART1_THEMES } from "./partBank2";
import { WRITING_EXAM } from "./toeicBank";
import {
  CH_PART1,
  CH_PART2,
  CH_PART3,
  CH_PART4,
  CH_PART7,
  DIRECTIONS_AUDIO,
  GRAMMAR_LESSONS,
  LISTENING_THEME_NOTES,
  READING_THEME_NOTES,
} from "./chapterBank";
import type { PartGroup } from "./data";
import {
  CEFR_LABEL,
  CEFR_LEVELS,
  LECTURE_TAXONOMY,
  SRS_BOX_LABEL,
  TENSE_LEVEL,
  TOEIC_TOPICS,
  classifyTopic,
  getQuestionLevelMeta,
  grammarLessonLevel,
  taskLevel,
  vocabLevel,
  type Cefr,
  type QuestionLevelMeta,
} from "./taxonomy";
import {
  addDaysIso,
  getStreakDays,
  getVocabDueStats,
  isReviewDue,
  nextSrsResult,
} from "./srs";
import {
  BASIC_WORDS,
  DICTATION,
  FORM_COMMON,
  FORM_LABEL,
  LECTURES,
  LEVELS,
  LISTENING_CLOZE,
  LISTENING_MEANING,
  PARTS,
  READING_EXTRA,
  SOUNDS,
  SPEAKING_TASKS,
  TENSES,
  TIME_LABEL,
  VOCAB,
  VOCAB_TOPICS,
  WRITING_COACH,
  WRITING_TASKS,
  type DictationItem,
  type Mcq,
  type Part,
  type Tense,
} from "./data";

const FIELDS = actionFields<typeof Actions>();

import cuteHero from "./assets/cute-hero.webp";
import cuteGirlPurple from "./assets/cute-girl-purple.webp";
import cuteGirlHeadphones from "./assets/cute-girl-headphones.webp";
import cuteBoyWave from "./assets/cute-boy-wave.webp";
import cuteGirlFlower from "./assets/cute-girl-flower.webp";
import cuteKidQuiet from "./assets/cute-kid-quiet.webp";
import cuteThumbReading from "./assets/cute-thumb-reading.webp";
import cuteThumbSpeech from "./assets/cute-thumb-speech.webp";
import cuteThumbWriting from "./assets/cute-thumb-writing.webp";
import cuteThumbRandom from "./assets/cute-thumb-random.webp";
import cuteThumbToeic from "./assets/cute-thumb-toeic.webp";
import cuteThumbBooks from "./assets/cute-thumb-books.webp";
import cuteThumbVideo from "./assets/cute-thumb-video.webp";
import cuteThumbNews from "./assets/cute-thumb-news.webp";
import cuteThumbIdea from "./assets/cute-thumb-idea.webp";
import cuteThumbGraduation from "./assets/cute-thumb-graduation.webp";
import cuteThumbMedical from "./assets/cute-thumb-medical.webp";
import cuteThumbListening from "./assets/cute-thumb-listening.webp";
import cuteThumbNumbers from "./assets/cute-thumb-numbers.webp";
import cuteThumbMail from "./assets/cute-thumb-mail.webp";
import cuteThumbKids from "./assets/cute-thumb-kids.webp";
import cuteThumbPair from "./assets/cute-thumb-pair.webp";

type State = ApiResponse<typeof api, "getState">;


type View =
  | { name: "home"; page?: "hub" | "plan" | "roadmap" | "progress" }
  | { name: "foundation"; page?: "hub" | "sounds" | "vowels" | "consonants" | "pairs" | "ipa" | "patterns" | "words" }
  | { name: "levels"; page?: "hub" | "map" | "level1" | "level2" }
  | { name: "grammar" }
  | { name: "tense"; id: string }
  | { name: "vocab"; page?: "hub" | "list" | "word"; topic?: string; wordId?: string }
  | { name: "flashcards"; page?: "study" | "filter" }
  | { name: "vocabModes"; mode?: VocabMode }
  | { name: "translate"; tenseId?: string }
  | { name: "part"; id: string; mode?: PartMode; topic?: string; level?: string }
  | { name: "practice" }
  | { name: "todo"; page?: "list" | "form" }
  | { name: "dictation"; page?: "hub" | "conversations" | "conversation" | "transcript" | "singles" | "mistakes" | "settings" | "progress" | "topic" | "lesson"; convId?: string; topicId?: string; lessonId?: string }
  | { name: "vocabDictation"; level?: string }
  | { name: "speakingPractice" }
  | { name: "skills"; tab?: SkillTab; sub?: string; taskId?: string }
  | { name: "lectures"; id?: string }
  | { name: "chapters"; unitId?: string; scope?: "lr" | "grammar" }
  | { name: "mock" }
  | { name: "mistakes" }
  | { name: "settings"; page?: "hub" | "goal" | "backup" | "stats" };

type SkillTab = "listening" | "reading" | "speaking" | "writing";

type PartMode = "exam" | "vocab" | "cloze" | "dictation" | "translate" | "speaking" | "review";

function todaySaigon(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

const addDays = addDaysIso;
const calcStreak = getStreakDays;

function fmtDay(day: string): string {
  const [y = 1970, m = 1, d = 1] = day.split("-").map(Number);
  return `${d}/${m}/${y}`;
}

function fmtTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

const fmtNum = (n: number) => n.toLocaleString("vi-VN");

function ProgressBar({ value, tone }: { value: number; tone?: "green" | "amber" }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div
      className="sticker-progress h-2 w-full overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface-alt)]"
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Tiến độ ${pct}%`}
    >
      <div
        className="h-full rounded-full transition-all"
        style={{
          width: `${pct}%`,
          background:
            tone === "green" ? "var(--green)" : tone === "amber" ? "var(--amber)" : "var(--accent)",
        }}
      />
    </div>
  );
}

function StatusIcon({ done, started }: { done: boolean; started?: boolean }) {
  if (done)
    return <CheckCircle2 size={22} className="shrink-0 text-[var(--green)]" aria-label="Đã hoàn thành" />;
  if (started)
    return (
      <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2 border-[var(--accent)]">
        <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
      </span>
    );
  return <Circle size={22} className="shrink-0 text-[var(--border)]" aria-label="Chưa học" />;
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section
      className={`paper-card notebook-card cute-shadow min-w-0 border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-[18px] ${className}`}
    >
      {children}
    </section>
  );
}

function PrimaryBtn({
  children,
  onClick,
  disabled,
  ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      className="btn-pop inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-base font-semibold text-[var(--on-accent)] hover:bg-[var(--accent-strong)]"
    >
      {children}
    </button>
  );
}

function GhostBtn({
  children,
  onClick,
  disabled,
  ariaLabel,
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={onClick}
      className="btn-pop-soft inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-base font-semibold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
    >
      {children}
    </button>
  );
}

/** Thẻ điều hướng trắng; pastel chỉ ở vòng icon để tránh cầu vồng. */
function NavCard({
  title,
  desc,
  meta,
  icon,
  bg,
  art,
  artAlt,
  onClick,
}: {
  title: string;
  desc?: string;
  meta?: string;
  icon?: ReactNode;
  bg?: string;
  art?: string;
  artAlt?: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="paper-card-alt notebook-card btn-pop-soft cute-shadow relative flex min-h-16 w-full min-w-0 items-center gap-3 overflow-hidden border-[1.5px] border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-left transition hover:border-[var(--accent)]"
    >
      {art ? (
        <img src={art} alt={artAlt ?? ""} width={50} height={50} loading="lazy" className="art-frame h-[50px] w-[50px] shrink-0" />
      ) : icon ? (
        <span
          style={{ background: bg ?? "var(--accent-soft)" }}
          className="blob-icon flex h-11 w-11 shrink-0 items-center justify-center text-[var(--accent-strong)]"
        >
          {icon}
        </span>
      ) : null}
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 block text-base font-semibold leading-snug">{title}</span>
        {desc && <span className="line-clamp-1 mt-0.5 block text-sm leading-snug text-[var(--dim)]">{desc}</span>}
      </span>
      {meta && <span className="shrink-0 text-sm font-semibold text-[var(--accent-strong)]">{meta}</span>}
      <ChevronRight size={20} className="shrink-0 text-[var(--dim)]" aria-hidden />
    </button>
  );
}

/** Hướng dẫn/lọc phụ thu vào (?) hoặc details để màn làm bài thấy nội dung ngay. */
function HelpDetails({ label, children, defaultOpen = false }: { label: string; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen} className="cute-shadow rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-4 py-2">
      <summary className="flex min-h-11 items-center gap-2 font-semibold text-[var(--accent-strong)]">
        <HelpCircle size={18} aria-hidden /> {label}
        <ChevronRight size={16} className="ml-auto text-[var(--dim)]" aria-hidden />
      </summary>
      <div className="grid gap-3 pb-3 pt-1">{children}</div>
    </details>
  );
}

function FilterDetails({ label = "Lọc", children }: { label?: string; children: ReactNode }) {
  return (
    <details className="cute-shadow rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-4 py-2">
      <summary className="flex min-h-11 items-center gap-2 font-semibold text-[var(--accent-strong)]">
        <SlidersHorizontal size={17} aria-hidden /> {label}
        <ChevronRight size={16} className="ml-auto text-[var(--dim)]" aria-hidden />
      </summary>
      <div className="grid gap-3 pb-3 pt-1">{children}</div>
    </details>
  );
}

// Lặp voice: 1/2/3/5/10 lần hoặc 0 = vô tận (∞), dùng chung Dictation + Flashcards.
const VOICE_REPEAT_OPTIONS: [number, string][] = [
  [1, "1 lần"],
  [2, "2 lần"],
  [3, "3 lần"],
  [5, "5 lần"],
  [10, "10 lần"],
  [0, "Vô tận ∞"],
];
const fmtAudioTime = (s: number) => {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};
const voiceRepeatLabel = (n: number) =>
  VOICE_REPEAT_OPTIONS.find(([v]) => v === n)?.[1] ?? `${n} lần`;

function VoiceRepeatSelect({
  value,
  onChange,
  label = "Lặp voice",
}: {
  value: number;
  onChange: (n: number) => void;
  label?: string;
}) {
  return (
    <label
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition ${
        value !== 1
          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
      }`}
    >
      <Repeat size={15} aria-hidden />
      <span>{label}</span>
      <select
        aria-label={`${label}: chọn số lần lặp`}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`min-h-11 cursor-pointer rounded-full px-2 font-bold ${
          value !== 1
            ? "bg-[var(--surface)] text-[var(--accent-strong)]"
            : "bg-[var(--accent-soft)] text-[var(--accent-strong)]"
        }`}
      >
        {VOICE_REPEAT_OPTIONS.map(([n, text]) => (
          <option key={n} value={n}>
            {text}
          </option>
        ))}
      </select>
    </label>
  );
}

function Chip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`btn-pop-soft sticker-chip min-h-11 rounded-full border-2 px-3.5 py-1.5 text-[13px] transition ${
        active ? "font-semibold" : "font-medium"}
        ${
        active
          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
      }`}
    >
      {children}
    </button>
  );
}


// ---- Loa đọc câu điền khuyết: đọc tới chỗ trống thì chèn tiếng bíp không chữ ----
let speakToken = 0;
let beepCtx: AudioContext | null = null;

function playBeep(done: () => void) {
  try {
    beepCtx = beepCtx ?? new AudioContext();
    const ctx = beepCtx;
    void ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 880;
    const t = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.16, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.36);
    window.setTimeout(done, 520);
  } catch {
    window.setTimeout(done, 520);
  }
}

function speakSegments(segments: string[], token: number, onDone: () => void) {
  if (token !== speakToken) return;
  const [head, ...rest] = segments;
  if (head === undefined) {
    onDone();
    return;
  }
  const next = () => speakSegments(rest, token, onDone);
  if (head === "\u0001BEEP") {
    playBeep(next);
    return;
  }
  const text = head.trim();
  if (!text || !/[A-Za-z0-9]/.test(text)) {
    next();
    return;
  }
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = 0.92;
  const voice = window.speechSynthesis
    .getVoices()
    .find((v) => v.lang.toLowerCase().startsWith("en-us"));
  if (voice) utter.voice = voice;
  let advanced = false;
  const advance = () => {
    if (!advanced) {
      advanced = true;
      next();
    }
  };
  utter.onend = advance;
  utter.onerror = advance;
  window.speechSynthesis.speak(utter);
  // Phòng trường hợp trình duyệt không bắn onend.
  window.setTimeout(advance, Math.max(2500, text.length * 130));
}

// Voice từ vựng: file thu sẵn một giọng nữ Mỹ chuẩn cho đủ 1.128 thẻ.
// Mỗi file gồm từ + khoảng lặng + ví dụ; phát riêng từng phần theo mốc giây.
//
// Sửa lỗi không nghe được (báo 31/12, thẻ deadline): bản cũ chờ sự kiện
// "loadedmetadata" rồi mới gọi play(), nên trên webview di động lệnh phát bị
// tách khỏi thao tác bấm và trình duyệt chặn tiếng, nút kẹt ở "Dừng".
// Bản mới: dùng một thẻ <audio> cố định gắn vào trang, gọi play() ngay trong
// thao tác bấm, nạp trước file của thẻ đang xem, đồng bộ trạng thái Dừng giữa
// mọi hàng nút, và nếu file lỗi/bị chặn thì đọc dự phòng bằng giọng máy.
type VocabPart = "word" | "example" | "both";
interface VocabPlayback {
  wordId: string;
  part: VocabPart;
}
let vocabAudioEl: HTMLAudioElement | null = null;
let vocabPlayback: VocabPlayback | null = null;
let vocabPlaybackSeq = 0;
const vocabPlaybackListeners = new Set<() => void>();

function setVocabPlayback(next: VocabPlayback | null) {
  vocabPlayback = next;
  vocabPlaybackListeners.forEach((fn) => fn());
}

function getVocabAudioEl(): HTMLAudioElement {
  if (!vocabAudioEl) {
    const el = document.createElement("audio");
    el.preload = "auto";
    el.setAttribute("playsinline", "");
    el.setAttribute("aria-hidden", "true");
    el.style.display = "none";
    document.body.appendChild(el);
    vocabAudioEl = el;
  }
  return vocabAudioEl;
}

/** Nạp trước file voice của thẻ đang xem để bấm là phát ngay. */
function preloadVocabAudio(wordId: string) {
  const entry = VOCAB_AUDIO[wordId];
  if (!entry || vocabPlayback) return;
  const el = getVocabAudioEl();
  if (el.dataset.wordId !== wordId) {
    el.dataset.wordId = wordId;
    el.src = entry.src;
    el.load();
  }
}

function stopVocabAudio() {
  vocabPlaybackSeq += 1;
  window.speechSynthesis?.cancel();
  if (vocabAudioEl) {
    vocabAudioEl.pause();
  }
  if (vocabPlayback) setVocabPlayback(null);
}

/** Đọc dự phòng bằng giọng máy khi file thu sẵn lỗi hoặc bị webview chặn. */
function speakVocabFallback(wordId: string, part: VocabPart, seq: number, onDone?: () => void, repeatCount = 1) {
  const word = VOCAB.find((w) => w.id === wordId);
  if (!word || !("speechSynthesis" in window)) {
    if (seq === vocabPlaybackSeq) setVocabPlayback(null);
    onDone?.();
    return;
  }
  const text = part === "word" ? word.word : part === "example" ? word.example : `${word.word}. ${word.example}`;
  const voice = window.speechSynthesis
    .getVoices()
    .find((v) => v.lang.toLowerCase().startsWith("en-us"));
  let playsLeft = repeatCount === 0 ? Number.POSITIVE_INFINITY : Math.max(1, repeatCount);
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (seq === vocabPlaybackSeq) setVocabPlayback(null);
    onDone?.();
  };
  const speakOnce = () => {
    if (finished || seq !== vocabPlaybackSeq) return;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.9;
    if (voice) utter.voice = voice;
    let advanced = false;
    const advance = () => {
      if (advanced) return;
      advanced = true;
      playsLeft -= 1;
      if (playsLeft > 0 && seq === vocabPlaybackSeq) speakOnce();
      else finish();
    };
    utter.onend = advance;
    utter.onerror = advance;
    window.speechSynthesis.speak(utter);
    // Phòng trình duyệt không bắn onend: chỉ kết thúc khi máy đã ngừng đọc.
    const guard = () => {
      if (advanced || finished) return;
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.setTimeout(guard, 1000);
      } else {
        advance();
      }
    };
    window.setTimeout(guard, Math.max(4000, text.length * 200));
  };
  window.speechSynthesis.cancel();
  speakOnce();
}

function playVocabAudio(
  wordId: string,
  part: VocabPart,
  repeatCount = 1, // 1/2/3/5/10 lần; 0 = lặp vô tận
  onDone?: () => void,
  rate = 1,
): boolean {
  const entry = VOCAB_AUDIO[wordId];
  if (!entry) return false;
  stopVocabAudio();
  const seq = vocabPlaybackSeq;
  const audio = getVocabAudioEl();
  const start = part === "example" ? entry.exampleStart : 0;
  const end = part === "word" ? entry.wordEnd : Number.POSITIVE_INFINITY;
  let playsLeft = repeatCount === 0 ? Number.POSITIVE_INFINITY : Math.max(1, repeatCount);
  let transitioning = false;
  let settled = false;

  const finishAll = () => {
    if (settled || seq !== vocabPlaybackSeq) return;
    settled = true;
    audio.pause();
    setVocabPlayback(null);
    onDone?.();
  };
  const failToFallback = () => {
    if (settled || seq !== vocabPlaybackSeq) return;
    settled = true;
    audio.pause();
    speakVocabFallback(wordId, part, seq, onDone, repeatCount);
  };
  const finishOrRepeat = () => {
    if (transitioning || settled || seq !== vocabPlaybackSeq) return;
    transitioning = true;
    playsLeft -= 1;
    if (playsLeft > 0) {
      try {
        audio.currentTime = start;
      } catch {
        /* webview chưa cho tua: phát lại từ đầu file vẫn nghe được */
      }
      void audio.play().catch(failToFallback);
      window.setTimeout(() => {
        transitioning = false;
      }, 350);
    } else {
      finishAll();
    }
  };
  const onTime = () => {
    if (seq === vocabPlaybackSeq && audio.currentTime >= end) finishOrRepeat();
  };
  const onEnded = () => finishOrRepeat();
  const onError = () => failToFallback();
  audio.addEventListener("timeupdate", onTime);
  audio.addEventListener("ended", onEnded);
  audio.addEventListener("error", onError);
  // Dọn listener của lượt này khi có lượt phát mới / bấm Dừng.
  const watcher = window.setInterval(() => {
    if (seq !== vocabPlaybackSeq || settled) {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      window.clearInterval(watcher);
    }
  }, 500);

  setVocabPlayback({ wordId, part });
  audio.muted = false;
  audio.volume = 1;
  audio.playbackRate = rate;
  if (audio.dataset.wordId !== wordId || !audio.src) {
    audio.dataset.wordId = wordId;
    audio.src = entry.src;
    audio.load();
  }
  // Tua tới mốc bắt đầu nếu metadata đã sẵn (đã nạp trước); chưa sẵn thì
  // tua ngay khi metadata về, nhưng vẫn gọi play() ngay trong thao tác bấm.
  const seekToStart = () => {
    if (seq !== vocabPlaybackSeq) return;
    try {
      if (Math.abs(audio.currentTime - start) > 0.05) audio.currentTime = start;
    } catch {
      /* bỏ qua, phát từ vị trí hiện tại */
    }
  };
  if (audio.readyState >= 1) seekToStart();
  else audio.addEventListener("loadedmetadata", seekToStart, { once: true });
  void audio.play().catch(failToFallback);
  return true;
}

function useVocabPlaying(wordId: string, part: VocabPart): boolean {
  const [playing, setPlaying] = useState(
    () => vocabPlayback?.wordId === wordId && vocabPlayback?.part === part,
  );
  useEffect(() => {
    const update = () =>
      setPlaying(vocabPlayback?.wordId === wordId && vocabPlayback?.part === part);
    vocabPlaybackListeners.add(update);
    update();
    return () => {
      vocabPlaybackListeners.delete(update);
    };
  }, [wordId, part]);
  return playing;
}

function VoiceButton({
  label,
  wordId,
  part,
  primary = false,
  repeatCount = 1,
}: {
  label: string;
  wordId: string;
  part: VocabPart;
  primary?: boolean;
  repeatCount?: number;
}) {
  const playing = useVocabPlaying(wordId, part);
  return (
    <button
      type="button"
      aria-label={playing ? `Dừng ${label.toLowerCase()}` : `${label} (giọng Mỹ chuẩn${repeatCount !== 1 ? `, lặp ${voiceRepeatLabel(repeatCount).toLowerCase()}` : ""})`}
      aria-pressed={playing}
      onClick={(e) => {
        e.stopPropagation();
        if (playing) {
          stopVocabAudio();
          return;
        }
        playVocabAudio(wordId, part, repeatCount);
      }}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 font-bold ${primary ? "btn-pop bg-[var(--accent)] text-[var(--on-accent)]" : "btn-pop-soft border-2 border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-strong)]"}`}
    >
      {playing ? <Pause size={18} className="voice-playing-icon" /> : <Volume2 size={18} />}{" "}
      {playing ? "Dừng" : label}
    </button>
  );
}

/** Loa tròn 44px chỉ icon, dùng trong danh sách để không chiếm chữ. */
function VoiceIconButton({ label, wordId, part = "word" }: { label: string; wordId: string; part?: VocabPart }) {
  const playing = useVocabPlaying(wordId, part);
  return (
    <button
      type="button"
      aria-label={playing ? `Dừng ${label.toLowerCase()}` : label}
      aria-pressed={playing}
      onClick={(e) => {
        e.stopPropagation();
        if (playing) stopVocabAudio();
        else playVocabAudio(wordId, part);
      }}
      className="btn-pop-soft flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-strong)]"
    >
      {playing ? <Pause size={18} className="voice-playing-icon" /> : <Volume2 size={18} />}
    </button>
  );
}

function SpeakBlankButton({
  question,
  answerText,
  checked,
  index,
}: {
  question: string;
  answerText?: string;
  checked: boolean;
  index: number;
}) {
  const [playing, setPlaying] = useState(false);
  const hasBlank = /_{2,}/.test(question);
  const stop = () => {
    speakToken += 1;
    window.speechSynthesis?.cancel();
    setPlaying(false);
  };
  const play = () => {
    if (playing) {
      stop();
      return;
    }
    if (!("speechSynthesis" in window)) return;
    speakToken += 1;
    const token = speakToken;
    window.speechSynthesis.cancel();
    // Chưa kiểm tra: chỗ trống = tiếng bíp, không đọc đáp án.
    // Đã kiểm tra: đọc trọn câu với đáp án đúng để nghe lại.
    const segments =
      checked && answerText
        ? [question.replace(/_{2,}/g, ` ${answerText} `)]
        : question
            .split(/_{2,}/)
            .flatMap((part, i, arr) => (i < arr.length - 1 ? [part, "\u0001BEEP"] : [part]));
    setPlaying(true);
    speakSegments(segments, token, () => {
      if (token === speakToken) setPlaying(false);
    });
  };
  return (
    <button
      type="button"
      onClick={play}
      aria-pressed={playing}
      aria-label={
        playing
          ? `Dừng nghe câu ${index + 1}`
          : checked
            ? `Nghe trọn câu ${index + 1} với đáp án đúng`
            : `Nghe câu ${index + 1}, chỗ trống có tiếng bíp`
      }
      title={!hasBlank ? "Nghe câu mô tả" : checked ? "Nghe trọn câu với đáp án đúng" : "Nghe câu, chỗ trống là tiếng bíp"}
      className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border-2 px-3 py-1.5 text-sm font-semibold transition ${
        playing
          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--accent-strong)] hover:border-[var(--accent)]"
      }`}
    >
      {playing ? <Pause size={16} /> : <Volume2 size={16} />}
      {playing ? "Dừng" : "Nghe câu"}
    </button>
  );
}

function TopicLevelTags({ topic, level, levelLabel }: { topic: string; level: Cefr | null; levelLabel?: string }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      {topic && (
        <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--accent-strong)]">
          {topic}
        </span>
      )}
      <span className="rounded-full bg-[var(--amber-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--amber)]">
        {levelLabel ?? (level ? CEFR_LABEL[level] : "Chưa phân cấp")}
      </span>
    </span>
  );
}

/** Bộ lọc chủ đề + cấp dùng chung; options kèm số lượng thật. */
function TopicLevelFilter({
  topic,
  level,
  onTopic,
  onLevel,
  topicCounts,
  levelCounts,
  totalLabel,
}: {
  topic: string;
  level: string;
  onTopic: (v: string) => void;
  onLevel: (v: string) => void;
  topicCounts: Map<string, number>;
  levelCounts: Map<string, number>;
  totalLabel: string;
}) {
  return (
    <div className="grid min-w-0 gap-2.5">
      <div className="flex flex-wrap gap-1.5" aria-label="Lọc theo cấp độ">
        <Chip active={level === "Tất cả"} onClick={() => onLevel("Tất cả")}>
          Tất cả cấp · {totalLabel}
        </Chip>
        {CEFR_LEVELS.map((lv) => (
          <Chip key={lv} active={level === lv} onClick={() => onLevel(lv)}>
            {CEFR_LABEL[lv]} · {levelCounts.get(lv) ?? 0}
          </Chip>
        ))}
      </div>
      <label className="flex min-w-0 items-center gap-2 text-sm font-medium">
        <span className="shrink-0 text-[var(--dim)]">Chủ đề</span>
        <select
          aria-label="Lọc theo chủ đề công sở"
          value={topic}
          onChange={(e) => onTopic(e.target.value)}
          className="min-h-11 min-w-0 w-full flex-1 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
        >
          <option value="Tất cả">Tất cả chủ đề · {totalLabel}</option>
          {TOEIC_TOPICS.filter((t) => (topicCounts.get(t) ?? 0) > 0).map((t) => (
            <option key={t} value={t}>
              {t} · {topicCounts.get(t)}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

function countBy<T>(items: T[], key: (item: T) => string): Map<string, number> {
  const map = new Map<string, number>();
  for (const item of items) map.set(key(item), (map.get(key(item)) ?? 0) + 1);
  return map;
}

const LETTERS = ["A", "B", "C", "D"];

function McqBlock({
  mcq,
  index,
  selected,
  checked,
  onSelect,
  hideQuestion,
  hideOptions,
  speakable,
  showTags,
  mistakeSource,
  existingMistake,
  levelMeta,
  topicText,
}: {
  mcq: Mcq;
  index: number;
  selected: number | null;
  checked: boolean;
  onSelect: (i: number) => void;
  hideQuestion?: boolean;
  hideOptions?: boolean;
  /** Hiện nút loa đọc câu, chỗ trống chèn tiếng bíp (chế độ luyện, không phải thi thật). */
  speakable?: boolean;
  /** Hiện nhãn chủ đề công sở + cấp A2/B1/B2 của câu. */
  showTags?: boolean;
  /** Nguồn ghi vào Ôn lỗi khi tạo flashcard từ câu sai. */
  mistakeSource?: string;
  existingMistake?: boolean;
  levelMeta?: QuestionLevelMeta;
  topicText?: string;
}) {
  const meta = levelMeta ?? getQuestionLevelMeta({ question: mcq.q, options: mcq.options });
  return (
    <div className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-4">
      {!hideQuestion && (
        <div className="mb-3 flex items-start justify-between gap-3">
          <p className="min-w-0 font-medium leading-relaxed">
            <span className="mr-2 text-[var(--accent)]">Câu {index + 1}.</span>
            {checked ? <TappableText text={mcq.q} /> : mcq.q}
          </p>
          {speakable && (
            <SpeakBlankButton
              question={mcq.q}
              answerText={mcq.options[mcq.answer]}
              checked={checked}
              index={index}
            />
          )}
        </div>
      )}
      {showTags && (
        <p className="-mt-1 mb-3">
          <TopicLevelTags
            topic={classifyTopic(topicText ?? `${mcq.q} ${mcq.options.join(" ")}`)}
            level={meta.level}
            levelLabel={meta.label}
          />
        </p>
      )}
      <div className="grid gap-2" role="radiogroup" aria-label={`Đáp án câu ${index + 1}`}>
        {mcq.options.map((opt, i) => {
          const isSel = selected === i;
          const isRight = checked && i === mcq.answer;
          const isWrong = checked && isSel && i !== mcq.answer;
          return (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={isSel}
              aria-label={hideOptions && !checked ? `Đáp án ${LETTERS[i]} của câu ${index + 1}, nghe audio để chọn` : undefined}
              disabled={checked}
              onClick={() => onSelect(i)}
              className={`flex min-h-12 items-center gap-3 rounded-[var(--radius)] border px-4 py-2.5 text-left transition ${
                isRight
                  ? "border-[var(--green)] bg-[var(--green-soft)]"
                  : isWrong
                    ? "border-[var(--red)] bg-[var(--red-soft)]"
                    : isSel
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${
                  isSel || isRight
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]"
                    : "border-[var(--border)] text-[var(--dim)]"
                }`}
              >
                {LETTERS[i]}
              </span>
              <span className="leading-relaxed">{hideOptions && !checked ? `Đáp án ${LETTERS[i]}` : opt}</span>
              {isRight && <Check size={18} className="ml-auto shrink-0 text-[var(--green)]" />}
              {isWrong && <X size={18} className="ml-auto shrink-0 text-[var(--red)]" />}
            </button>
          );
        })}
      </div>
      {checked && (
        <p className="mt-3 rounded-[var(--radius)] bg-[var(--surface)] p-3 text-sm leading-relaxed">
          <span className={selected === mcq.answer ? "font-semibold text-[var(--green)]" : "font-semibold text-[var(--red)]"}>
            {selected === mcq.answer ? "Đúng. " : `Chưa đúng, đáp án ${LETTERS[mcq.answer]}. `}
          </span>
          <TappableText text={mcq.explain} />
        </p>
      )}
      {checked && selected !== mcq.answer && (
        <div className="mt-3">
          <MistakeCardButton
            source={mistakeSource ?? "Luyện tập"}
            question={mcq.q}
            correctAnswer={mcq.options[mcq.answer] ?? ""}
            userAnswer={selected != null ? (mcq.options[selected] ?? "") : "(chưa chọn)"}
            explain={mcq.explain}
            existing={existingMistake}
          />
        </div>
      )}
    </div>
  );
}

interface NavItem {
  label: string;
  icon: ReactNode;
  view: View;
  match: (v: View) => boolean;
}

export function App() {
  const queryClient = useQueryClient();
  const [view, setView] = useState<View>({ name: "home" });
  const [history, setHistory] = useState<View[]>([]);
  const [moreSheet, setMoreSheet] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimerRef = useRef<number | null>(null);

  const stateQuery = useQuery({ queryKey: ["state"], queryFn: () => api.getState({}) });
  const state = stateQuery.data;

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(""), 1800);
  };

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["state"] });

  const lessonMut = useMutation({
    mutationFn: (args: { lessonId: string; status: "in_progress" | "done"; score: number | null }) =>
      api.setLessonProgress({ ...args, day: todaySaigon() }),
    onSuccess: () => {
      invalidate();
      showToast("Đã lưu tiến độ");
    },
    onError: () => showToast("Chưa lưu được, thử lại nhé"),
  });

  const attemptMut = useMutation({
    mutationFn: (args: { kind: string; label: string; score: number; total: number }) =>
      api.recordAttempt({ ...args, day: todaySaigon() }),
    onSuccess: invalidate,
    onError: () => showToast("Chưa lưu được kết quả, thử lại nhé"),
  });

  const mistakeMut = useMutation({
    mutationFn: (args: {
      source: string;
      question: string;
      correctAnswer: string;
      userAnswer: string;
      explain: string;
    }) => api.recordMistake(args),
    onSuccess: invalidate,
    onError: () => {},
  });

  const go = (v: View) => {
    if (JSON.stringify(v) !== JSON.stringify(view)) {
      setHistory((h) => [...h.slice(-30), view]);
      setView(v);
    }
    setMoreSheet(false);
    window.scrollTo({ top: 0 });
  };
  // Điều hướng cấp cao nhất (cột trái/bottom nav) thay trang, không chất lịch sử;
  // chỉ bấm cấp con trong nội dung mới đẩy lịch sử để Quay lại đúng một cấp.
  const goTop = (v: View) => {
    setHistory([]);
    setView(v);
    setMoreSheet(false);
    window.scrollTo({ top: 0 });
  };
  const goBack = () => {
    const prev = history[history.length - 1];
    if (prev) {
      setView(prev);
      setHistory(history.slice(0, -1));
    }
    setMoreSheet(false);
    window.scrollTo({ top: 0 });
  };

  // Sidebar desktop: 11 mục + Cài đặt, không cuộn (Gemini audit).
  const navGroups: { title?: string; items: NavItem[] }[] = [
    {
      items: [
        { label: "Trang chính", icon: <Home size={19} />, view: { name: "home" }, match: (v) => v.name === "home" },
      ],
    },
    {
      title: "Học hôm nay",
      items: [
        { label: "Flashcards", icon: <Layers size={19} />, view: { name: "flashcards" }, match: (v) => v.name === "flashcards" },
        { label: "Dictation", icon: <Volume2 size={19} />, view: { name: "dictation" }, match: (v) => v.name === "dictation" },
        { label: "Việc cần học", icon: <CalendarCheck size={19} />, view: { name: "todo" }, match: (v) => v.name === "todo" },
      ],
    },
    {
      title: "Luyện TOEIC",
      items: [
        { label: "Luyện tập", icon: <ClipboardList size={19} />, view: { name: "practice" }, match: (v) => v.name === "practice" || v.name === "part" || v.name === "chapters" },
        { label: "Luyện đề", icon: <Timer size={19} />, view: { name: "mock" }, match: (v) => v.name === "mock" },
        { label: "Ôn lỗi sai", icon: <RotateCcw size={19} />, view: { name: "mistakes" }, match: (v) => v.name === "mistakes" },
      ],
    },
    {
      title: "Kiến thức",
      items: [
        { label: "Lộ trình & Nền tảng", icon: <GraduationCap size={19} />, view: { name: "levels" }, match: (v) => v.name === "levels" || v.name === "foundation" || v.name === "lectures" },
        { label: "Từ vựng", icon: <BookOpen size={19} />, view: { name: "vocab" }, match: (v) => v.name === "vocab" || v.name === "vocabModes" || v.name === "vocabDictation" },
        { label: "Ngữ pháp & Dịch", icon: <Library size={19} />, view: { name: "grammar" }, match: (v) => v.name === "grammar" || v.name === "tense" || v.name === "translate" },
        { label: "4 kỹ năng", icon: <Headphones size={19} />, view: { name: "skills" }, match: (v) => v.name === "skills" || v.name === "speakingPractice" },
      ],
    },
  ];
  const settingsItem: NavItem = {
    label: "Cài đặt",
    icon: <Settings size={19} />,
    view: { name: "settings" },
    match: (v) => v.name === "settings",
  };
  const navButton = (item: NavItem) => {
    const active = item.match(view);
    return (
      <button
        key={item.label}
        type="button"
        aria-current={active ? "page" : undefined}
        onClick={() => goTop(item.view)}
        className={`flex h-10 min-h-10 w-full items-center gap-2 rounded-full px-2.5 text-left text-[15.5px] leading-none transition ${
          active
            ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent-strong)]"
            : "font-medium text-[var(--text)] hover:bg-[var(--surface-alt)]"
        }`}
      >
        <span className={`flex shrink-0 ${active ? "text-[var(--accent-strong)]" : "text-[var(--accent-strong)] opacity-70"}`}>{item.icon}</span>
        <span className="min-w-0 flex-1 truncate">{item.label}</span>
      </button>
    );
  };
  const sidebar = (
    <nav aria-label="Điều hướng khóa học" className="flex h-full min-h-0 w-full flex-1 flex-col px-3 py-2.5">
      <div className="flex shrink-0 items-center gap-2 px-0.5 pb-2">
        <button type="button" onClick={() => goTop({ name: "home" })} className="flex h-10 min-h-10 w-10 shrink-0 items-center justify-center" aria-label="Về trang chính EngNote">
          <img src={cuteThumbPair} alt="Cô bé và cậu bé tóc mây vẫy tay" width={38} height={38} className="h-[38px] w-[38px] rounded-[12px] border border-[var(--border)] object-cover" />
        </button>
        <div className="min-w-0 flex-1 leading-none">
          <p className="whitespace-nowrap text-[18px] font-bold leading-tight">EngNote</p>
          <p className="whitespace-nowrap text-xs font-normal leading-tight text-[var(--dim)]">English Notebook</p>
        </div>
        <GoogleAccountMenu compact onOpenSettings={() => goTop({ name: "settings" })} />
      </div>
      {/* Menu giữa chỉ cuộn nội bộ khi màn thấp; Cài đặt neo đáy sidebar. */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-[var(--border)] pb-1.5 pt-1.5 [scrollbar-gutter:stable] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {navGroups.map((group, gi) => (
          <div key={group.title ?? `g${gi}`}>
            {group.title && (
              <p className="px-3 pb-0.5 pt-2 text-[13px] font-medium uppercase leading-tight tracking-[0.04em] text-[var(--dim)]">{group.title}</p>
            )}
            <div className="grid gap-px">{group.items.map((item) => navButton(item))}</div>
          </div>
        ))}
      </div>
      <div className="mt-auto shrink-0 border-t border-[var(--border)] pb-0.5 pt-1.5">{navButton(settingsItem)}</div>
    </nav>
  );
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <div className="mx-auto flex w-full max-w-[1260px] items-start gap-5 px-3 py-3 sm:px-5 lg:min-h-[100dvh] lg:max-w-none lg:p-0">
        {/* Sidebar desktop sticky cao hết màn hình: lăn chuột vùng phải,
            sidebar đứng yên. Ancestor không overflow hidden/transform. */}
        <aside className="sidebar-paper sticky top-0 hidden h-[100dvh] w-[224px] shrink-0 self-start overflow-hidden border-r border-[var(--border)] bg-[var(--sidebar)] lg:flex lg:flex-col">
          {sidebar}
        </aside>

        <main className="notebook-page min-w-0 flex-1 px-3.5 pb-32 pt-4 sm:px-5 lg:my-4 lg:mr-4 lg:pb-8 lg:pt-5"><div className="mx-auto w-full max-w-[960px]">
          <div className="mb-3 flex h-[52px] items-center gap-2 lg:hidden">
            <img src={cuteThumbPair} alt="Cô bé và cậu bé tóc mây vẫy tay" width={44} height={44} className="art-frame h-11 w-11 shrink-0 rounded-full" />
            <p className="leading-tight"><span className="block text-[17px] font-semibold">EngNote</span><span className="block text-xs font-semibold text-[var(--dim)]">English Notebook</span></p>
            {state && (
              <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--amber-soft)] px-2.5 py-1.5 text-sm font-semibold text-[var(--amber)]">
                <Flame size={16} /> {calcStreak(state.activity, todaySaigon())} ngày
              </span>
            )}
            <span className={state ? "shrink-0" : "ml-auto shrink-0"}>
              <GoogleAccountMenu onOpenSettings={() => goTop({ name: "settings" })} />
            </span>
          </div>

          {stateQuery.isPending && (
            <div className="grid gap-4" aria-label="Đang tải tiến độ học">
              <div className="h-36 animate-pulse rounded-[var(--radius)] bg-[var(--surface-alt)]" />
              <div className="h-56 animate-pulse rounded-[var(--radius)] bg-[var(--surface-alt)]" />
            </div>
          )}
          {stateQuery.error && (
            <Card>
              <p className="font-semibold">Chưa tải được tiến độ học.</p>
              <p className="mt-1 text-sm text-[var(--dim)]">Bấm thử lại, dữ liệu đã lưu vẫn còn nguyên.</p>
              <div className="mt-4">
                <PrimaryBtn onClick={() => stateQuery.refetch()}>Thử lại</PrimaryBtn>
              </div>
            </Card>
          )}

          {state && (
            <WordLookupProvider
              pinnedIds={new Set(state.flashcards.filter((c) => c.pinned).map((c) => c.wordId))}
              showToast={showToast}
            >
            {history.length > 0 && !(view.name === "home" && (view.page ?? "hub") === "hub") && (
              <div className="mb-2.5">
                <button
                  type="button"
                  onClick={goBack}
                  className="btn-pop-soft inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-semibold text-[var(--accent-strong)] hover:border-[var(--accent)]"
                >
                  <ChevronLeft size={18} aria-hidden /> Quay lại
                </button>
              </div>
            )}
            <ViewSwitch
              view={view}
              go={go}
              state={state}
              showToast={showToast}
              onLesson={(lessonId, status, score) => lessonMut.mutate({ lessonId, status, score })}
              onAttempt={(kind, label, score, total) => attemptMut.mutate({ kind, label, score, total })}
              onMistake={(m) => mistakeMut.mutate(m)}
            />
            </WordLookupProvider>
          )}
        </div></main>
      </div>

      {moreSheet && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-label="Mục học khác">
          <button type="button" aria-label="Đóng mục khác" className="absolute inset-0 bg-black/40" onClick={() => setMoreSheet(false)} />
          <div className="absolute inset-x-3 bottom-safe-offset-24 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow-lift)]">
            <div className="mb-2 flex items-center justify-between">
              <p className="font-bold">Khác</p>
              <button type="button" aria-label="Đóng" onClick={() => setMoreSheet(false)} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-[var(--surface-alt)]">
                <X size={20} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "Lộ trình", icon: <GraduationCap size={20} />, view: { name: "levels" } as View },
                { label: "Từ vựng", icon: <BookOpen size={20} />, view: { name: "vocab" } as View },
                { label: "Ngữ pháp & Dịch", icon: <Library size={20} />, view: { name: "grammar" } as View },
                { label: "4 kỹ năng", icon: <Headphones size={20} />, view: { name: "skills" } as View },
                { label: "Việc cần học", icon: <CalendarCheck size={20} />, view: { name: "todo" } as View },
                { label: "Cài đặt", icon: <Settings size={20} />, view: { name: "settings" } as View },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => goTop(item.view)}
                  className="flex min-h-14 items-center gap-2.5 rounded-[16px] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-left font-semibold"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent-strong)]">{item.icon}</span>
                  <span className="min-w-0">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      <nav
        aria-label="Điều hướng nhanh"
        className="fixed inset-x-0 bottom-0 z-30 rounded-t-[22px] border-t-2 border-dashed border-[var(--border)] bg-[var(--surface)] pb-safe shadow-[0_-4px_0_rgba(116,130,196,0.10)] lg:hidden"
      >
        <div className="grid grid-cols-5">
          {[
            { label: "Trang chủ", icon: <Home size={21} />, view: { name: "home" } as View, active: view.name === "home" },
            { label: "Luyện tập", icon: <ClipboardList size={21} />, view: { name: "practice" } as View, active: view.name === "practice" || view.name === "part" || view.name === "chapters" || view.name === "mock" || view.name === "mistakes" },
            { label: "Flashcards", icon: <Layers size={21} />, view: { name: "flashcards" } as View, active: view.name === "flashcards" },
            { label: "Nghe", icon: <Volume2 size={21} />, view: { name: "dictation" } as View, active: view.name === "dictation" },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              aria-current={item.active ? "page" : undefined}
              onClick={() => goTop(item.view)}
              className="flex min-h-16 min-w-0 items-center justify-center px-0.5 py-1.5"
            >
              <span className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1 text-[11.5px] font-bold leading-none whitespace-nowrap ${
                item.active ? "bg-[var(--accent-soft)] text-[var(--accent-strong)]" : "font-semibold text-[var(--dim)]"
              }`}>
                {item.icon}
                {item.label}
              </span>
            </button>
          ))}
          <button
            type="button"
            aria-expanded={moreSheet}
            onClick={() => setMoreSheet((v) => !v)}
            className="flex min-h-16 min-w-0 items-center justify-center px-0.5 py-1.5"
          >
            <span className={`flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-full px-1 py-1 text-[11.5px] font-bold leading-none whitespace-nowrap ${
              moreSheet || ["levels", "foundation", "lectures", "vocab", "vocabModes", "vocabDictation", "grammar", "tense", "translate", "skills", "speakingPractice", "todo", "settings"].includes(view.name)
                ? "bg-[var(--accent-soft)] text-[var(--accent-strong)]"
                : "font-semibold text-[var(--dim)]"
            }`}>
              <LayoutGrid size={21} />
              Khác
            </span>
          </button>
        </div>
      </nav>

      {toast && (
        <div
          role="status"
          className="pointer-events-none fixed bottom-20 right-4 z-50 flex max-w-[calc(100vw-2rem)] items-center gap-2 rounded-full bg-[var(--text)] px-4 py-2.5 text-sm font-medium text-[var(--bg)] shadow-lg lg:bottom-6"
        >
          <Check size={16} /> {toast}
        </div>
      )}
    </div>
  );
}

interface ViewProps {
  view: View;
  go: (v: View) => void;
  state: State;
  showToast: (msg: string) => void;
  onLesson: (lessonId: string, status: "in_progress" | "done", score: number | null) => void;
  onAttempt: (kind: string, label: string, score: number, total: number) => void;
  onMistake: (m: {
    source: string;
    question: string;
    correctAnswer: string;
    userAnswer: string;
    explain: string;
  }) => void;
}

function lessonMap(state: State) {
  return new Map(state.lessons.map((l) => [l.lessonId, l]));
}

function ViewSwitch(props: ViewProps) {
  const { view } = props;
  switch (view.name) {
    case "home":
      return <HomeView {...props} page={view.page ?? "hub"} />;
    case "foundation":
      return <FoundationView {...props} page={view.page ?? "hub"} />;
    case "levels":
      return <LevelsView {...props} page={view.page ?? "hub"} />;
    case "grammar":
      return <GrammarView {...props} />;
    case "tense":
      return <TenseView {...props} tenseId={view.id} />;
    case "vocab":
      return <VocabView {...props} page={view.page ?? "hub"} topicParam={view.topic} wordId={view.wordId} />;
    case "flashcards":
      return <FlashcardsView {...props} page={view.page ?? "study"} />;
    case "vocabModes":
      return <VocabModesView {...props} modeParam={view.mode} />;
    case "translate":
      return <TranslateView {...props} initialTenseId={view.tenseId} />;
    case "part":
      return <PartView {...props} partId={view.id} initialMode={view.mode} initialTopic={view.topic} initialLevel={view.level} />;
    case "practice":
      return <PracticeHubView {...props} />;
    case "todo":
      return <TodoView {...props} page={view.page ?? "list"} />;
    case "dictation":
      return <DictationView {...props} page={view.page ?? "hub"} convIdParam={view.convId} topicIdParam={view.topicId} lessonIdParam={view.lessonId} />;
    case "vocabDictation":
      return <VocabDictationView {...props} levelParam={view.level} />;
    case "speakingPractice":
      return <SpeakingPracticeView {...props} />;
    case "skills":
      return <SkillsView {...props} tab={view.tab} sub={view.sub} taskId={view.taskId} />;
    case "lectures":
      return <LecturesView {...props} lectureId={view.id} />;
    case "chapters":
      return <ChaptersView {...props} unitIdParam={view.unitId} scope={view.scope ?? "lr"} />;
    case "mock":
      return <MockView {...props} />;
    case "mistakes":
      return <MistakesView {...props} />;
    case "settings":
      return <SettingsView {...props} page={view.page ?? "hub"} />;
  }
}

/** Nhân vật nhỏ bản gọn v3: cậu bé tóc mây vẫy tay. */
function CuteMascot({ size = 72 }: { size?: number }) {
  return (
    <img
      src={cuteBoyWave}
      alt="Cậu bé tóc mây xanh vẫy tay"
      width={size}
      height={size}
      className="art-frame shrink-0"
      style={{ width: size, height: size }}
    />
  );
}

/** Trái tim nhỏ vẽ tay, dùng tiết chế cạnh nhãn. */
function HeartSticker({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className={className}>
      <path
        d="M12 20.2C6.4 16.2 3.6 12.9 3.8 9.4 4 6.7 6 4.8 8.5 5c1.5.1 2.8 1 3.5 2.2C12.7 6 14 5.1 15.5 5c2.5-.2 4.5 1.7 4.7 4.4.2 3.5-2.6 6.8-8.2 10.8Z"
        fill="var(--coral)"
        opacity="0.82"
      />
    </svg>
  );
}

function PageHead({
  title,
  sub,
  mascot = false,
  art,
  artAlt,
}: {
  crumb?: string;
  title: string;
  sub?: string;
  mascot?: boolean;
  art?: string;
  artAlt?: string;
}) {
  return (
    <header className="mb-1 flex items-start gap-3">
      <div className="min-w-0 flex-1">
        <h1 className="notebook-title text-[24px] font-bold leading-tight sm:text-[26px]">{title}</h1>
        {sub && <p className="line-clamp-1 mt-1 text-[15px] leading-snug text-[var(--dim)]">{sub}</p>}
      </div>
      {art ? (
        <img src={art} alt={artAlt ?? ""} width={84} height={84} className="art-frame h-[72px] w-[72px] shrink-0 sm:h-[84px] sm:w-[84px]" />
      ) : mascot ? (
        <CuteMascot size={64} />
      ) : null}
    </header>
  );
}

/** Trạng thái trống/hoàn thành bằng nhân vật nhỏ bản gọn v3. */
function CuteEmpty({ title, desc, celebrate = false, children }: { title: string; desc?: string; celebrate?: boolean; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 px-2 py-3 text-center">
      <img
        src={celebrate ? cuteBoyWave : cuteKidQuiet}
        alt={celebrate ? "Cậu bé tóc mây xanh vẫy tay ăn mừng" : "Em bé tóc mây nhắm mắt nghỉ ngơi"}
        width={132}
        height={132}
        loading="lazy"
        className="art-frame h-[118px] w-[118px] sm:h-[132px] sm:w-[132px]"
      />
      <p className="font-bold">{title}</p>
      {desc && <p className="max-w-md text-sm leading-relaxed text-[var(--dim)]">{desc}</p>}
      {children}
    </div>
  );
}

function HomeView({ go, state, showToast, page }: ViewProps & { page: "hub" | "plan" | "roadmap" | "progress" }) {
  const queryClient = useQueryClient();
  const [sessionMinutes, setSessionMinutes] = useState(45);
  const [addingPlan, setAddingPlan] = useState(false);
  const today = todaySaigon();
  const streak = calcStreak(state.activity, today);
  const lessons = lessonMap(state);
  const todayCards = state.activity.find((a) => a.day === today)?.cardsReviewed ?? 0;
  const knownCount = state.flashcards.filter((c) => c.known).length;
  const memoryPct = Math.round((knownCount / VOCAB.length) * 100);
  const tenseDone = TENSES.filter((t) => lessons.get(`tense-${t.id}`)?.status === "done").length;
  const partDone = PARTS.filter((p) => lessons.get(p.id)?.status === "done").length;
  const openMistakes = state.mistakes.filter((m) => !m.resolved).length;
  const cardMapHome = new Map(state.flashcards.map((c) => [c.wordId, c]));
  const dueStats = getVocabDueStats(VOCAB, state.flashcards, today);
  const dueCount = dueStats.reviewDue;
  const pinnedCount = dueStats.pinned;

  const nextTense = TENSES.find((t) => lessons.get(`tense-${t.id}`)?.status !== "done") ?? TENSES[0]!;
  const foundationDone = lessons.get("foundation")?.status === "done";

  const partAttemptStats = PARTS.map((part) => {
    const rows = state.attempts.filter((a) => a.kind === `part${part.num}`);
    const total = rows.reduce((n, a) => n + a.total, 0);
    const scoreSum = rows.reduce((n, a) => n + a.score, 0);
    return { part, total, pct: total ? Math.round((scoreSum / total) * 100) : null };
  });
  const weakest = [...partAttemptStats].filter((x) => x.pct !== null).sort((a, b) => (a.pct ?? 100) - (b.pct ?? 100))[0];
  const nextPart = PARTS.find((part) => lessons.get(part.id)?.status !== "done") ?? PARTS[0]!;
  const curriculumStep = !foundationDone
    ? { title: "Nền tảng: phát âm & cấu trúc câu", why: "Nền trước, rồi 12 thì.", view: { name: "foundation" } as View, linkView: "practice", linkId: "", linkLabel: "Nền tảng cơ bản" }
    : tenseDone < TENSES.length
      ? { title: `${nextTense.en} — ${nextTense.vi}`, why: "Học kỹ từng thì một.", view: { name: "tense", id: nextTense.id } as View, linkView: "grammar", linkId: "", linkLabel: nextTense.en }
      : { title: `Part ${nextPart.num}: ${nextPart.name}`, why: "Bài tiếp theo Part 1–7.", view: { name: "part", id: nextPart.id, mode: "exam" } as View, linkView: "part", linkId: nextPart.id, linkLabel: `Part ${nextPart.num}` };
  type PlanStep = { title: string; why: string; minutes: number; view: View; linkView: string; linkId: string; linkLabel: string };
  const allPlanSteps: PlanStep[] = [
    ...(dueStats.reviewOrPinned > 0 ? [{ title: `Ôn ${dueStats.reviewOrPinned} từ đến hạn/ghim khó (${dueCount} đến hạn · ${pinnedCount} ghim)`, why: "Ôn đúng hẹn, nhớ lâu.", minutes: sessionMinutes === 25 ? 5 : 10, view: { name: "flashcards" } as View, linkView: "flashcards", linkId: "", linkLabel: "Flashcards SRS" }] : []),
    ...(openMistakes > 0 ? [{ title: `Ôn ${openMistakes} lỗi sai chờ xử lý`, why: "Sửa lỗi cũ trước.", minutes: 5, view: { name: "mistakes" } as View, linkView: "mistakes", linkId: "", linkLabel: "Ôn lỗi sai" }] : []),
    { title: curriculumStep.title, why: curriculumStep.why, minutes: sessionMinutes === 25 ? 10 : sessionMinutes === 45 ? 20 : 25, view: curriculumStep.view, linkView: curriculumStep.linkView, linkId: curriculumStep.linkId, linkLabel: curriculumStep.linkLabel },
    { title: weakest ? `Luyện Part ${weakest.part.num} (đang yếu nhất: ${weakest.pct}%)` : "Luyện Part 1 theo Bài đầu tiên", why: weakest ? "Part đang yếu nhất." : "Lấy mốc đầu tiên.", minutes: sessionMinutes === 25 ? 5 : sessionMinutes === 45 ? 15 : 20, view: { name: "part", id: weakest?.part.id ?? "part1", mode: "exam" } as View, linkView: "part", linkId: weakest?.part.id ?? "part1", linkLabel: `Part ${weakest?.part.num ?? 1}` },
    { title: "Dictation 1 đoạn hội thoại", why: "Nghe chép, chấm từng từ.", minutes: sessionMinutes === 75 ? 15 : 5, view: { name: "dictation" } as View, linkView: "dictation", linkId: "", linkLabel: "Dictation" },
    ...(todayCards < state.dailyGoal ? [{ title: `Flashcards ${Math.max(0, state.dailyGoal - todayCards)} thẻ còn thiếu hôm nay`, why: `Mục tiêu ${state.dailyGoal} thẻ/ngày.`, minutes: 5, view: { name: "flashcards" } as View, linkView: "flashcards", linkId: "", linkLabel: "Flashcards SRS" }] : []),
    ...(sessionMinutes === 75 ? [{ title: "Dịch Việt → Anh theo cấu trúc đang học", why: "Tự đặt câu, nhớ sâu.", minutes: 10, view: { name: "translate", tenseId: nextTense.id } as View, linkView: "grammar", linkId: "", linkLabel: "Dịch Việt → Anh" }] : []),
  ];
  const planSteps: PlanStep[] = [];
  let plannedMinutes = 0;
  for (const step of allPlanSteps) {
    if (planSteps.length && plannedMinutes + step.minutes > sessionMinutes) continue;
    planSteps.push(step);
    plannedMinutes += step.minutes;
  }
  const addPlanToTodo = async () => {
    setAddingPlan(true);
    try {
      let added = 0;
      for (const step of planSteps) {
        const title = `Học hôm nay (${step.minutes} phút): ${step.title}`;
        if (state.todos.some((t) => !t.done && t.dueDay === today && t.title === title)) continue;
        await api.addTodo({ title, note: step.why, dueDay: today, dueTime: null, priority: "high", linkView: step.linkView, linkId: step.linkId, linkLabel: step.linkLabel });
        added += 1;
      }
      await queryClient.invalidateQueries({ queryKey: ["state"] });
      showToast(added ? `Đã thêm ${added} việc học hôm nay vào Todo` : "Buổi học hôm nay đã có trong Todo rồi");
    } catch {
      showToast("Chưa thêm được vào Todo, thử lại nhé");
    } finally {
      setAddingPlan(false);
    }
  };

  const roadmap = [
    {
      step: "1",
      title: "Nền tảng cơ bản",
      desc: "Phát âm, bảng âm IPA, cấu trúc câu, từ cơ bản",
      done: foundationDone,
      action: () => go({ name: "foundation" }),
      meta: foundationDone ? "Đã hoàn thành" : "Bắt đầu từ đây",
    },
    {
      step: "2",
      title: "Ngữ pháp: từng thì một",
      desc: "12 thì theo ma trận 3 thời gian × 4 dạng, luyện dịch Việt → Anh",
      done: tenseDone === TENSES.length,
      action: () => go({ name: "grammar" }),
      meta: `${tenseDone}/${TENSES.length} thì đã xong`,
    },
    {
      step: "3",
      title: "Từ vựng TOEIC + Flashcards",
      desc: `${VOCAB.length}/1.128 từ/cụm TOEIC theo ${VOCAB_TOPICS.length} chủ đề, kèm cách dùng`,
      done: knownCount === VOCAB.length,
      action: () => go({ name: "vocab" }),
      meta: `Đã thuộc ${knownCount}/${VOCAB.length} từ`,
    },
    {
      step: "4",
      title: "Bộ luyện theo chương + Part 1-7",
      desc: "Chapter 1 Listening, Chapter 2 Grammar, Chapter 3 Reading, Chapter 4 Practice Test",
      done: partDone === PARTS.length,
      action: () => go({ name: "chapters" }),
      meta: `${partDone}/${PARTS.length} phần đã xong`,
    },
    {
      step: "5",
      title: "Luyện 4 kỹ năng + Dictation",
      desc: "Listening, Reading, Speaking, Writing mức độ tăng dần",
      done: lessons.get("dictation")?.status === "done",
      action: () => go({ name: "skills" }),
      meta: "Nhiều dạng bài tập tương tác",
    },
    {
      step: "6",
      title: "Luyện đề & ôn lỗi sai",
      desc: "Practice từng phần hoặc Full test có giới hạn thời gian",
      done: false,
      action: () => go({ name: "mock" }),
      meta: openMistakes > 0 ? `${openMistakes} lỗi sai chờ ôn` : "Chưa có lỗi sai chờ ôn",
    },
  ];

  return (
    <div className="grid gap-4">
      <PageHead
        art={page === "plan" ? cuteGirlHeadphones : page === "roadmap" ? cuteBoyWave : page === "progress" ? cuteGirlFlower : undefined}
        artAlt={page === "plan" ? "Cô bé tóc mây vàng đeo tai nghe" : page === "roadmap" ? "Cậu bé tóc mây xanh vẫy tay" : "Cô bé tóc mây vàng cầm hoa"}
        title={page === "plan" ? "Buổi học hôm nay" : page === "roadmap" ? "Lộ trình học 6 bước" : page === "progress" ? "Tiến độ & kết quả" : "Hôm nay học tiếp nhé"}
        sub={page === "plan" ? undefined : page === "roadmap" ? "6 bước từ nền tảng đến luyện đề." : page === "progress" ? undefined : undefined}
      />

      {page === "hub" && (<>
      <div className="grid grid-cols-2 gap-3" aria-label="Thống kê học hôm nay">
        <div className="paper-card cute-shadow border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
          <p className="flex items-center gap-1.5 text-[15px] font-medium text-[var(--accent-strong)]">
            <BookOpen size={17} /> Từ đã học
          </p>
          <p className="mt-0.5 text-[26px] font-bold leading-tight">{fmtNum(knownCount)}<span className="text-base font-semibold text-[var(--dim)]">/{fmtNum(VOCAB.length)} từ</span></p>
        </div>
        <div className="paper-card-alt cute-shadow border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
          <p className="flex items-center gap-1.5 text-[15px] font-medium text-[var(--amber)]">
            <Layers size={17} /> Thẻ đã ôn
          </p>
          <p className="mt-0.5 text-[26px] font-bold leading-tight">
            {state.activity.reduce((n, a) => n + a.cardsReviewed, 0)}
            <span className="text-base font-semibold text-[var(--dim)]"> thẻ</span>
          </p>
        </div>
      </div>
      </>)}
      {(page === "hub" || page === "plan") && (<>
        <Card className="overflow-hidden !p-0">
          <div className="grid sm:grid-cols-[1.02fr_0.98fr] sm:items-stretch">
            <div className="min-w-0 p-5 sm:p-6">
              <p className="flex items-center gap-1.5 text-[15px] font-semibold text-[var(--teal)]">
                <HeartSticker size={15} /> {state.lessons.length === 0 ? "Bắt đầu học" : "Học tiếp bài đang dở"}
              </p>
              <h2 className="mt-1 text-[22px] font-semibold leading-snug sm:text-[24px]">
                {foundationDone ? `${nextTense.en} — ${nextTense.vi}` : "Nền tảng cơ bản: phát âm & cấu trúc câu"}
              </h2>
              <p className="line-clamp-1 mt-1.5 text-[15px] leading-snug text-[var(--dim)]">
                {foundationDone
                  ? nextTense.common
                  : "IPA · cấu trúc câu · từ cơ bản."}
              </p>
              <button
                type="button"
                onClick={() => (foundationDone ? go({ name: "tense", id: nextTense.id }) : go({ name: "foundation" }))}
                className="btn-pop mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-base font-semibold text-[var(--on-accent)] hover:bg-[var(--accent-strong)]"
              >
                <Play size={18} /> {state.lessons.length === 0 ? "Bắt đầu học" : "Học tiếp"}
              </button>
            </div>
            <img
              src={cuteHero}
              alt="Cô bé váy xanh và cậu bé đeo tai nghe học cùng nhau bên bàn nhỏ"
              width={920}
              height={690}
              className="h-52 w-full object-cover object-center sm:h-full sm:min-h-[216px]"
            />
          </div>
        </Card>
      {page === "hub" && (
        <div className="grid gap-2.5">
          <div className="flex flex-wrap gap-2" aria-label="Nhiệm vụ hôm nay">
            <button type="button" onClick={() => go({ name: "flashcards" })} className="btn-pop-soft inline-flex min-h-11 items-center gap-1.5 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--sky)] px-3.5 py-2 text-[15px] font-semibold text-[var(--accent-strong)]">
              <Layers size={15} /> Thẻ hôm nay {todayCards}/{state.dailyGoal}
            </button>
            <button type="button" onClick={() => go({ name: "flashcards" })} className="btn-pop-soft inline-flex min-h-11 items-center gap-1.5 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--butter)] px-3.5 py-2 text-[15px] font-semibold text-[var(--amber)]">
              <BookOpen size={15} /> {dueCount} từ đến hạn
            </button>
            <button type="button" onClick={() => go({ name: "mistakes" })} className="btn-pop-soft inline-flex min-h-11 items-center gap-1.5 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--lilac)] px-3.5 py-2 text-[15px] font-semibold text-[var(--coral)]">
              <RotateCcw size={15} /> {openMistakes} lỗi chờ ôn
            </button>
            <span className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-[1.5px] border-dashed border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-[15px] font-semibold text-[var(--dim)]">
              <Flame size={15} className="text-[var(--coral)]" /> Streak {streak} ngày
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <GhostBtn onClick={() => go({ name: "home", page: "plan" })}>
              <CalendarCheck size={17} /> Buổi học hôm nay <ChevronRight size={16} />
            </GhostBtn>
            <GhostBtn onClick={() => go({ name: "home", page: "progress" })}>
              <Trophy size={17} /> Tiến độ & kết quả <ChevronRight size={16} />
            </GhostBtn>
          </div>
        </div>
      )}
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-[19px] font-bold">
            <HeartSticker /> Từ vựng hôm nay
          </h2>
          <GhostBtn onClick={() => go({ name: "flashcards" })}>Ôn flashcards</GhostBtn>
        </div>
        
        <ul className="mt-2 grid gap-1 sm:grid-cols-2">
          {[
            ...VOCAB.filter((w) => {
              const c = cardMapHome.get(w.id);
              return c && ((c.dueDay !== null && c.dueDay <= today) || c.pinned);
            }),
            ...VOCAB.filter((w) => !cardMapHome.get(w.id)?.known),
          ]
            .filter((w, i, arr) => arr.findIndex((x) => x.id === w.id) === i)
            .slice(0, 3)
            .map((w) => (
              <li
                key={w.id}
                className="flex items-center gap-3 border-b border-dashed border-[var(--border)] px-1.5 py-2"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-[17px] font-bold">
                    {w.word} <span className="text-sm font-semibold text-[var(--dim)]">{w.ipa}</span>
                  </span>
                  <span className="block text-[15px] leading-snug text-[var(--dim)]">{w.meaning}</span>
                </span>
                <VoiceIconButton label={`Nghe từ ${w.word}`} wordId={w.id} />
              </li>
            ))}
        </ul>
      </Card>

      </>)}
      {page === "plan" && (<>
      <Card className="!border-[var(--accent)]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">Buổi học hôm nay · khoảng {plannedMinutes} phút</h2>
            <p className="mt-1 text-sm text-[var(--dim)]">Theo từ đến hạn, lỗi sai, lộ trình và Part yếu nhất.</p>
          </div>
          <div className="flex gap-1.5" aria-label="Chọn độ dài buổi học">
            {[25, 45, 75].map((m) => (
              <Chip key={m} active={sessionMinutes === m} onClick={() => setSessionMinutes(m)}>{m} phút</Chip>
            ))}
          </div>
        </div>
        <ol className="mt-4 grid gap-2">
          {planSteps.map((step, i) => (
            <li key={`${step.title}-${i}`} className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3 rounded-[var(--radius)] bg-[var(--surface-alt)] px-3.5 py-3 sm:flex sm:items-center">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] font-bold text-[var(--on-accent)]">{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{step.title} · {step.minutes} phút</span>
                  <span className="line-clamp-1 block text-sm text-[var(--dim)]">{step.why}</span>
              </span>
              <span className="col-span-2 justify-self-end sm:col-auto"><GhostBtn onClick={() => go(step.view)}>Bắt đầu <ChevronRight size={16} /></GhostBtn></span>
            </li>
          ))}
        </ol>
        <div className="mt-4 flex flex-wrap gap-2">
          <PrimaryBtn onClick={() => void addPlanToTodo()} disabled={addingPlan}>
            <CalendarCheck size={17} /> {addingPlan ? "Đang thêm..." : "Thêm buổi học vào Todo hôm nay"}
          </PrimaryBtn>
        </div>
      </Card>

      <Card>
        <h2 className="flex items-center gap-2 text-lg font-bold">
          <ListChecks size={20} className="text-[var(--accent)]" /> Việc cần làm hôm nay
        </h2>
        {state.todos.some((t) => !t.done && t.dueDay !== null && t.dueDay <= today) ? (
          <div className="mt-3">
            <ul className="grid gap-1.5">
              {state.todos
                .filter((t) => !t.done && t.dueDay !== null && t.dueDay <= today)
                .slice(0, 4)
                .map((t) => (
                  <li key={t.id} className="flex items-center gap-2 rounded-[var(--radius)] bg-[var(--surface-alt)] px-3 py-2 text-sm">
                    <ListChecks size={16} className="shrink-0 text-[var(--accent)]" />
                    <span className="min-w-0 flex-1 truncate font-medium">{t.title}</span>
                    {t.dueDay && t.dueDay < today && <span className="shrink-0 font-bold text-[var(--red)]">Quá hạn</span>}
                    {t.linkLabel && <span className="hidden shrink-0 text-[var(--dim)] sm:block">{t.linkLabel}</span>}
                  </li>
                ))}
            </ul>
          </div>
        ) : (
          <p className="mt-1.5 text-sm text-[var(--dim)]">Chưa có việc nào đến hạn hôm nay.</p>
        )}
      </Card>

      </>)}
      {page === "roadmap" && (<>
        
        <ol className="grid gap-2">
          {roadmap.map((item) => (
            <li key={item.step}>
              <button
                type="button"
                onClick={item.action}
                className="flex w-full items-center gap-3.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 text-left transition hover:border-[var(--accent)]"
              >
                <StatusIcon done={item.done} />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">
                    Bước {item.step}. {item.title}
                  </span>
                  <span className="block text-sm leading-relaxed text-[var(--dim)]">{item.desc}</span>
                </span>
                <span className="hidden shrink-0 text-sm font-medium text-[var(--accent)] sm:block">{item.meta}</span>
                <ChevronRight size={18} className="shrink-0 text-[var(--dim)]" />
              </button>
            </li>
          ))}
        </ol>
      </>)}
      {page === "progress" && (<>
        <Card>
          <div className="flex items-center justify-between">
            <p className="font-semibold">Mục tiêu hôm nay</p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--amber-soft)] px-3 py-1 text-sm font-semibold text-[var(--amber)]">
              <Flame size={15} /> Streak {streak} ngày
            </span>
          </div>
          <p className="mt-3 text-sm text-[var(--dim)]">
            Flashcards hôm nay: <strong className="text-[var(--text)]">{todayCards}/{state.dailyGoal} thẻ</strong>
          </p>
          <div className="mt-2">
            <ProgressBar value={(todayCards / Math.max(1, state.dailyGoal)) * 100} tone="amber" />
          </div>
          <p className="mt-3 text-sm text-[var(--dim)]">
            Ghi nhớ từ vựng: <strong className="text-[var(--text)]">{memoryPct}%</strong> ({knownCount}/{VOCAB.length} từ đã thuộc)
          </p>
          <div className="mt-2">
            <ProgressBar value={memoryPct} tone="green" />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[var(--dim)]">
            Tiến độ từ dữ liệu học thật.
          </p>
        </Card>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
            <CalendarCheck size={20} className="text-[var(--accent)]" /> 7 ngày gần nhất
          </h2>
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: 7 }, (_, i) => addDays(today, i - 6)).map((day) => {
              const act = state.activity.find((a) => a.day === day);
              const active = (act?.actions ?? 0) > 0;
              return (
                <div
                  key={day}
                  className={`rounded-[var(--radius)] px-1 py-2.5 text-center ${
                    active ? "bg-[var(--green-soft)] text-[var(--green)]" : "bg-[var(--surface-alt)] text-[var(--dim)]"
                  }`}
                >
                  <p className="text-xs font-medium">{fmtDay(day).split("/").slice(0, 2).join("/")}</p>
                  <p className="mt-0.5 text-sm font-bold">{active ? `${act?.cardsReviewed ?? 0} thẻ` : "—"}</p>
                </div>
              );
            })}
          </div>
          
        </Card>

        <Card>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
            <Trophy size={20} className="text-[var(--accent)]" /> Kết quả gần đây
          </h2>
          {state.attempts.length === 0 ? (
            <p className="text-sm leading-relaxed text-[var(--dim)]">
              Chưa có kết quả nào. Làm một bài Part, dictation hoặc luyện đề, điểm sẽ hiện ở đây.
            </p>
          ) : (
            <ul className="grid gap-2">
              {state.attempts.slice(0, 5).map((a) => (
                <li
                  key={a.id}
                  className="flex items-center gap-3 rounded-[var(--radius)] bg-[var(--surface-alt)] px-3.5 py-2.5"
                >
                  <span className="min-w-0 flex-1 truncate font-medium">{a.label}</span>
                  <span className="shrink-0 font-bold text-[var(--accent-strong)]">
                    {a.score}/{a.total}
                  </span>
                  <span className="hidden shrink-0 text-xs text-[var(--dim)] sm:block">
                    {new Date(a.createdAt).toLocaleDateString("vi-VN")}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
      </>)}
    </div>
  );
}

const MINIMAL_PAIRS: { a: string; b: string; label: string; tip: string }[] = [
  { a: "sheep", b: "ship", label: "/iː/ – /ɪ/", tip: "sheep kéo miệng ngang, âm dài; ship thả lỏng miệng, âm ngắn." },
  { a: "leave", b: "live", label: "/iː/ – /ɪ/", tip: "leave âm i dài; live âm i ngắn, đọc nhanh gọn." },
  { a: "think", b: "this", label: "/θ/ – /ð/", tip: "Cả hai đặt đầu lưỡi giữa răng; think thổi hơi không rung, this rung dây thanh." },
  { a: "bed", b: "bad", label: "/e/ – /æ/", tip: "bed miệng mở vừa; bad mở rộng miệng hơn, âm giữa a và e." },
  { a: "full", b: "fool", label: "/ʊ/ – /uː/", tip: "full âm u ngắn thả lỏng; fool chu môi, âm u dài." },
  { a: "video", b: "week", label: "/v/ – /w/", tip: "video răng trên chạm môi dưới; week chu tròn môi, không chạm răng." },
  { a: "call", b: "car", label: "/ɔː/ – /ɑː/", tip: "call môi tròn âm o dài; car mở miệng âm a dài từ cổ họng." },
  { a: "sit", b: "set", label: "/ɪ/ – /e/", tip: "sit âm i ngắn; set miệng mở hơn, âm e ngắn." },
];

function playAudioSequence(urls: string[], rate = 0.85) {
  const [head, ...rest] = urls;
  if (!head) return;
  const audio = new Audio(head);
  audio.playbackRate = rate;
  audio.onended = () => window.setTimeout(() => playAudioSequence(rest, rate), 260);
  void audio.play().catch(() => playAudioSequence(rest, rate));
}

function similarityPct(target: string, heard: string): number {
  const a = target.toLowerCase().replace(/[^a-z ]/g, "").trim();
  const b = heard.toLowerCase().replace(/[^a-z ]/g, "").trim();
  if (!a || !b) return 0;
  if (a.includes(" ") || b.includes(" ")) return wordDiff(a, b).pct;
  const dp: number[][] = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)),
  );
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i]![j] = Math.min(
        dp[i - 1]![j]! + 1,
        dp[i]![j - 1]! + 1,
        dp[i - 1]![j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }
  const dist = dp[a.length]![b.length]!;
  return Math.max(0, Math.round((1 - dist / Math.max(a.length, b.length)) * 100));
}

function IpaPractice({ state, onAttempt }: ViewProps) {
  const targets = useMemo(
    () => [
      ...MINIMAL_PAIRS.flatMap((p) => [p.a, p.b]),
      ...SOUNDS.flatMap((s) => s.example.split(",").map((w) => w.trim())),
    ].filter((w, i, arr) => arr.indexOf(w) === i && IPA_AUDIO[w]),
    [],
  );
  const [index, setIndex] = useState(0);
  const target = targets[index % targets.length] ?? "sheep";
  const sound = SOUNDS.find((s) =>
    s.example.split(",").map((w) => w.trim()).includes(target),
  );
  const pair = MINIMAL_PAIRS.find((p) => p.a === target || p.b === target);
  const [recording, setRecording] = useState(false);
  const [recordUrl, setRecordUrl] = useState<string | null>(null);
  const [transcript, setTranscript] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<{ target: string; heard: string; score: number }[]>([]);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const transcriptRef = useRef("");
  const recognitionSupported =
    typeof window !== "undefined" &&
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);
  const passed = score !== null && score >= 80;

  const start = async () => {
    setError("");
    setTranscript("");
    transcriptRef.current = "";
    setScore(null);
    setRecordUrl(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setRecordUrl(
          URL.createObjectURL(new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" })),
        );
      };
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
      if (recognitionSupported) {
        const Ctor = (
          window as unknown as {
            SpeechRecognition?: new () => unknown;
            webkitSpeechRecognition?: new () => unknown;
          }
        ).SpeechRecognition ??
          (window as unknown as { webkitSpeechRecognition?: new () => unknown })
            .webkitSpeechRecognition;
        if (Ctor) {
          const rec = new Ctor() as {
            lang: string;
            interimResults: boolean;
            continuous: boolean;
            onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
            onerror: (() => void) | null;
            start: () => void;
            stop: () => void;
          };
          rec.lang = "en-US";
          rec.interimResults = true;
          rec.continuous = true;
          rec.onresult = (e) => {
            let text = "";
            for (let i = 0; i < e.results.length; i++) {
              const alt = e.results[i]?.[0];
              if (alt) text += `${alt.transcript} `;
            }
            transcriptRef.current = text.trim();
            setTranscript(transcriptRef.current);
          };
          rec.onerror = () => {};
          try {
            rec.start();
            recognitionRef.current = rec;
          } catch {
            recognitionRef.current = null;
          }
        }
      }
    } catch {
      setError("Chưa mở được micro. Hãy cho phép trình duyệt dùng micro rồi thử lại nhé.");
    }
  };

  const stop = () => {
    recorderRef.current?.stop();
    recognitionRef.current?.stop();
    setRecording(false);
    window.setTimeout(() => {
      const current = transcriptRef.current;
      if (current) {
        const pct = similarityPct(target, current);
        setScore(pct);
        setAttempts((n) => n + 1);
        setHistory((h) => [{ target, heard: current, score: pct }, ...h].slice(0, 8));
        onAttempt("pronunciation", `Phát âm IPA: ${target}${sound ? ` ${sound.symbol}` : ""}`, pct, 100);
      }
    }, 650);
  };

  const next = () => {
    setIndex((i) => i + 1);
    setTranscript("");
    setScore(null);
    setRecordUrl(null);
    setAttempts(0);
    setError("");
  };

  return (
    <Card>
      <h2 className="mb-1 text-lg font-bold">Luyện đọc & ghi âm chấm điểm</h2>
      <p className="mb-3 flex flex-wrap items-center gap-2 text-sm text-[var(--dim)]">Nghe mẫu → ghi âm → qua từ khi đạt ngưỡng. <span className="rounded-full bg-[var(--amber-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--amber)]">Cần ≥80%</span></p>
      {!recognitionSupported && (
        <p className="mb-4 rounded-[var(--radius)] bg-[var(--amber-soft)] px-4 py-3 leading-relaxed text-[var(--amber)]">
          Trình duyệt này chưa hỗ trợ nhận diện giọng nói nên chưa chấm % tự động được.
          Vẫn ghi âm, nghe lại và so với giọng mẫu; muốn chấm tự động, mở bằng Chrome/Edge mới nhất.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-3xl font-bold">{target}</p>
        {sound && (
          <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-bold text-[var(--accent-strong)]">
            {sound.symbol}
          </span>
        )}
        {pair && (
          <span className="text-sm font-medium text-[var(--dim)]">
            Cặp dễ nhầm {pair.label}: {pair.a} – {pair.b}
          </span>
        )}
      </div>
      {(sound || pair) && (
        <p className="mt-2 leading-relaxed text-[var(--dim)]">
          Khẩu hình: {pair?.tip ?? sound?.tip}
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <GhostBtn
          onClick={() => IPA_AUDIO[target] && playAudioSequence([IPA_AUDIO[target]!], 0.8)}
          ariaLabel={`Nghe mẫu chậm từ ${target}`}
        >
          <Volume2 size={16} /> Nghe mẫu chậm
        </GhostBtn>
        {pair && (
          <GhostBtn
            onClick={() =>
              playAudioSequence(
                [IPA_AUDIO[pair.a]!, IPA_AUDIO[pair.b]!].filter(Boolean),
                0.8,
              )
            }
            ariaLabel={`Nghe so sánh ${pair.a} và ${pair.b}`}
          >
            <Volume2 size={16} /> Nghe so sánh {pair.a} – {pair.b}
          </GhostBtn>
        )}
        {!recording ? (
          <PrimaryBtn onClick={() => void start()}>
            <Mic size={17} /> {attempts > 0 && !passed ? "Đọc lại để đạt 80%" : "Ghi âm đọc từ này"}
          </PrimaryBtn>
        ) : (
          <button
            type="button"
            onClick={stop}
            className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius)] bg-[var(--red)] px-5 py-2.5 font-semibold text-white"
          >
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-white" /> Đang ghi... bấm để dừng & chấm
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-2.5 font-medium text-[var(--red)]">
          {error}
        </p>
      )}
      {recordUrl && (
        <div className="mt-4">
          <p className="mb-1.5 text-sm font-semibold">Nghe lại giọng của bạn</p>
          <audio controls src={recordUrl} className="w-full" aria-label="Bản ghi phát âm của bạn" />
        </div>
      )}
      {score !== null && (
        <div
          role="status"
          className={`mt-4 rounded-[var(--radius)] p-4 leading-relaxed ${passed ? "bg-[var(--green-soft)]" : "bg-[var(--red-soft)]"}`}
        >
          <p className={`text-lg font-bold ${passed ? "text-[var(--green)]" : "text-[var(--red)]"}`}>
            Đúng {score}%{passed ? " — đạt, qua từ tiếp theo được rồi." : " — chưa đạt 80%, cần đọc lại."}
          </p>
          <p className="mt-1.5">
            Từ mẫu: <strong>{target}</strong> · Máy nghe được:{" "}
            <strong className={passed ? "" : "text-[var(--red)]"}>{transcript || "(chưa rõ)"}</strong>
          </p>
          {!passed && (
            <p className="mt-1.5 text-sm leading-relaxed">
              Sai ở âm {sound?.symbol ?? pair?.label ?? ""} trong từ “{target}”.
              {pair ? ` Máy có thể đang nghe thành “${pair.a === target ? pair.b : pair.a}”.` : ""}{" "}
              {pair?.tip ?? sound?.tip} Nghe mẫu chậm, đọc to từng âm rồi ghi âm lại.
            </p>
          )}
          <p className="mt-1.5 text-sm text-[var(--dim)]">Đã thử {attempts} lần cho từ này.</p>
        </div>
      )}
      {!transcript && recordUrl && recognitionSupported && !recording && (
        <p className="mt-3 text-sm text-[var(--dim)]">
          Chưa nhận diện được giọng nói trong lượt này. Nghe lại bản ghi, đọc gần micro và rõ âm cuối hơn.
        </p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        <PrimaryBtn disabled={!passed && recognitionSupported} onClick={next}>
          Từ tiếp theo <ChevronRight size={16} />
        </PrimaryBtn>
        {!passed && (
          <GhostBtn onClick={next}>Bỏ qua từ này</GhostBtn>
        )}
        <label className="flex items-center gap-2 text-sm font-medium">
          <span className="text-[var(--dim)]">Chọn từ</span>
          <select
            aria-label="Chọn từ luyện phát âm"
            value={target}
            onChange={(e) => {
              setIndex(Math.max(0, targets.indexOf(e.target.value)));
              setTranscript("");
              setScore(null);
              setRecordUrl(null);
              setAttempts(0);
            }}
            className="min-h-11 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
          >
            {targets.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </label>
      </div>
      {(history.length > 0 ||
        state.attempts.some((a) => a.kind === "pronunciation")) && (
        <div className="mt-5">
          <h3 className="mb-2 font-bold">Lịch sử chấm phát âm</h3>
          <ul className="grid gap-2">
            {history.map((h, i) => (
              <li key={i} className="rounded-[var(--radius)] bg-[var(--surface-alt)] px-3.5 py-2.5">
                <strong className={h.score >= 80 ? "text-[var(--green)]" : "text-[var(--red)]"}>
                  {h.score}%
                </strong>{" "}
                · {h.target} · máy nghe: {h.heard}
              </li>
            ))}
            {state.attempts
              .filter((a) => a.kind === "pronunciation")
              .slice(0, 5)
              .map((a) => (
                <li key={a.id} className="rounded-[var(--radius)] bg-[var(--surface-alt)] px-3.5 py-2.5 text-sm">
                  <strong>{a.score}%</strong> · {a.label} ·{" "}
                  {new Date(a.createdAt).toLocaleDateString("vi-VN")}
                </li>
              ))}
          </ul>
        </div>
      )}
    </Card>
  );
}

// ---- Bài giảng nền tảng/ngữ pháp: giải thích kỹ + bài tập ngay từng phần nhỏ ----
let currentLessonAudio: HTMLAudioElement | null = null;

function ExampleAudioButton({ src, label }: { src?: string; label: string }) {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  if (!src) return null;
  return (
    <>
      <audio
        ref={audioRef}
        src={src}
        preload="none"
        onEnded={() => setPlaying(false)}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />
      <button
        type="button"
        aria-label={playing ? `Dừng nghe: ${label}` : `Nghe ví dụ: ${label}`}
        aria-pressed={playing}
        onClick={() => {
          const audio = audioRef.current;
          if (!audio) return;
          if (playing) {
            audio.pause();
            return;
          }
          if (currentLessonAudio && currentLessonAudio !== audio) currentLessonAudio.pause();
          currentLessonAudio = audio;
          audio.currentTime = 0;
          void audio.play().catch(() => setPlaying(false));
        }}
        className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition ${
          playing
            ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]"
            : "border-[var(--border)] bg-[var(--surface)] text-[var(--accent-strong)] hover:border-[var(--accent)]"
        }`}
      >
        {playing ? <Pause size={16} /> : <Volume2 size={16} />}
        {playing ? "Dừng" : "Nghe"}
      </button>
    </>
  );
}

function normalizeAnswer(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.!?]+$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function LessonExerciseBlock({
  ex,
  index,
  source,
  onResult,
  onMistake,
}: {
  ex: LessonExercise;
  index: number;
  source: string;
  onResult: (id: string, correct: boolean) => void;
  onMistake: ViewProps["onMistake"];
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [typed, setTyped] = useState("");
  const [chosen, setChosen] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [emptyError, setEmptyError] = useState("");

  const audioSrc = ex.audioKey ? (SENTENCE_AUDIO[ex.audioKey] ?? ex.audioKey) : undefined;
  const builtText = chosen.map((i) => ex.words?.[i] ?? "").join(" ");
  const userText =
    ex.kind === "build"
      ? builtText
      : ex.options
        ? selected != null
          ? (ex.options[selected] ?? "")
          : ""
        : typed.trim();

  const canCheck =
    ex.kind === "build"
      ? chosen.length === (ex.words?.length ?? 0)
      : ex.options
        ? selected != null
        : typed.trim().length > 0;

  const check = () => {
    if (!canCheck) {
      setEmptyError(
        ex.options
          ? "Chọn một đáp án trước rồi bấm Kiểm tra nhé."
          : ex.kind === "build"
            ? "Bấm đủ các mảnh để ghép trọn câu trước nhé."
            : "Gõ câu trả lời trước rồi bấm Kiểm tra nhé.",
      );
      return;
    }
    setEmptyError("");
    const isCorrect = ex.options
      ? selected === ex.answer
      : (ex.accept ?? [ex.correctText]).some(
          (a) => normalizeAnswer(a) === normalizeAnswer(userText),
        );
    setCorrect(isCorrect);
    setChecked(true);
    onResult(ex.id, isCorrect);
    if (!isCorrect) {
      onMistake({
        source,
        question: ex.prompt,
        correctAnswer: ex.correctText,
        userAnswer: userText || "(chưa trả lời)",
        explain: ex.explain,
      });
    }
  };

  const reset = () => {
    setSelected(null);
    setTyped("");
    setChosen([]);
    setChecked(false);
    setCorrect(false);
    setEmptyError("");
  };

  return (
    <div className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="min-w-0 font-medium leading-relaxed">
          <span className="mr-2 text-[var(--accent)]">Bài {index + 1} · {ex.label}.</span>
          {ex.prompt}
        </p>
        {ex.kind === "listen" && audioSrc && (
          <ExampleAudioButton src={audioSrc} label={ex.prompt} />
        )}
      </div>

      {ex.kind === "build" && ex.words && (
        <div className="mt-3 grid gap-2.5">
          <div
            className="flex min-h-12 flex-wrap items-center gap-2 rounded-[var(--radius)] border border-dashed border-[var(--border)] bg-[var(--surface)] p-2.5"
            aria-label="Câu đang ghép"
          >
            {chosen.length === 0 && (
              <span className="px-1 text-sm text-[var(--dim)]">Bấm các mảnh bên dưới theo đúng thứ tự</span>
            )}
            {chosen.map((wordIdx, pos) => (
              <button
                key={`${wordIdx}-${pos}`}
                type="button"
                disabled={checked}
                aria-label={`Bỏ mảnh ${ex.words?.[wordIdx] ?? ""}`}
                onClick={() => setChosen(chosen.filter((_, j) => j !== pos))}
                className="min-h-11 rounded-full bg-[var(--accent-soft)] px-3.5 py-1.5 font-medium text-[var(--accent-strong)]"
              >
                {ex.words?.[wordIdx]}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {ex.words.map((w, i) =>
              chosen.includes(i) ? null : (
                <button
                  key={`${w}-${i}`}
                  type="button"
                  disabled={checked}
                  aria-label={`Thêm mảnh ${w}`}
                  onClick={() => setChosen([...chosen, i])}
                  className="btn-pop-soft min-h-11 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-medium hover:border-[var(--accent)]"
                >
                  {w}
                </button>
              ),
            )}
          </div>
        </div>
      )}

      {ex.options && (
        <div className="mt-3 grid gap-2" role="radiogroup" aria-label={`Đáp án bài ${index + 1}`}>
          {ex.options.map((opt, i) => {
            const isSel = selected === i;
            const isRight = checked && i === ex.answer;
            const isWrong = checked && isSel && i !== ex.answer;
            return (
              <button
                key={`${opt}-${i}`}
                type="button"
                role="radio"
                aria-checked={isSel}
                disabled={checked}
                onClick={() => setSelected(i)}
                className={`flex min-h-12 items-center gap-3 rounded-[var(--radius)] border px-4 py-2.5 text-left transition ${
                  isRight
                    ? "border-[var(--green)] bg-[var(--green-soft)]"
                    : isWrong
                      ? "border-[var(--red)] bg-[var(--red-soft)]"
                      : isSel
                        ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                        : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${
                    isSel || isRight
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]"
                      : "border-[var(--border)] text-[var(--dim)]"
                  }`}
                >
                  {LETTERS[i]}
                </span>
                <span className="leading-relaxed">{opt}</span>
                {isRight && <Check size={18} className="ml-auto shrink-0 text-[var(--green)]" />}
                {isWrong && <X size={18} className="ml-auto shrink-0 text-[var(--red)]" />}
              </button>
            );
          })}
        </div>
      )}

      {!ex.options && ex.kind !== "build" && (
        <label className="mt-3 block">
          <span className="sr-only">Câu trả lời bài {index + 1}</span>
          <input
            {...FIELDS.recordMistake.userAnswer}
            value={typed}
            disabled={checked}
            onChange={(e) => setTyped(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !checked) check();
            }}
            placeholder="Gõ câu trả lời bằng tiếng Anh…"
            aria-label={`Câu trả lời bài ${index + 1}: ${ex.prompt}`}
            className="min-h-12 w-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-base"
          />
        </label>
      )}

      {emptyError && (
        <p role="alert" className="mt-2 text-sm font-medium text-[var(--red)]">
          {emptyError}
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {!checked ? (
          <PrimaryBtn onClick={check}>Kiểm tra</PrimaryBtn>
        ) : (
          <GhostBtn onClick={reset}>
            <RotateCcw size={16} /> Làm lại bài này
          </GhostBtn>
        )}
      </div>

      {checked && (
        <div
          role="status"
          className={`mt-3 rounded-[var(--radius)] p-3.5 leading-relaxed ${
            correct ? "bg-[var(--green-soft)]" : "bg-[var(--red-soft)]"
          }`}
        >
          <p className={`font-semibold ${correct ? "text-[var(--green)]" : "text-[var(--red)]"}`}>
            {correct ? "Đúng rồi." : `Chưa đúng. Đáp án đúng: ${ex.correctText}`}
          </p>
          <p className="mt-1 text-[15px]">{ex.explain}</p>
          {!correct && (
            <p className="mt-1 text-sm text-[var(--dim)]">Câu này đã lưu vào Ôn lại lỗi sai để ôn sau.</p>
          )}
          {correct && (
            <button
              type="button"
              onClick={() =>
                onMistake({
                  source,
                  question: ex.prompt,
                  correctAnswer: ex.correctText,
                  userAnswer: userText || "(đúng nhưng chưa chắc)",
                  explain: ex.explain,
                })
              }
              className="btn-pop-soft mt-2.5 inline-flex min-h-11 items-center gap-1.5 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-sm font-medium text-[var(--accent-strong)]"
            >
              Chưa chắc, lưu ôn
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function SentencePatternsLesson(props: ViewProps) {
  const { go, state, onLesson, onAttempt, onMistake } = props;
  const [results, setResults] = useState<Record<string, boolean>>({});
  const recordedScoreRef = useRef<number | null>(null);
  const prog = lessonMap(state).get("foundation-patterns");
  const allExercises = useMemo(
    () => [...SENTENCE_SECTIONS.flatMap((s) => s.exercises), ...SENTENCE_FINAL_TEST],
    [],
  );
  const doneCount = allExercises.filter((e) => e.id in results).length;
  const correctCount = allExercises.filter((e) => results[e.id]).length;
  const finalDone = SENTENCE_FINAL_TEST.filter((e) => e.id in results).length;
  const finalCorrect = SENTENCE_FINAL_TEST.filter((e) => results[e.id]).length;
  const sectionExercises = SENTENCE_SECTIONS.flatMap((sec) => sec.exercises);
  const sectionCorrect = sectionExercises.filter((e) => results[e.id]).length;
  const sectionPct = Math.round((sectionCorrect / sectionExercises.length) * 100);
  const openLessonMistakes = state.mistakes.filter(
    (m) => !m.resolved && m.source.startsWith("Cấu trúc câu"),
  ).length;
  const passed =
    sectionPct >= 80 &&
    finalCorrect / SENTENCE_FINAL_TEST.length >= 0.75 &&
    openLessonMistakes === 0;

  useEffect(() => {
    if (prog?.status !== "done") onLesson("foundation-patterns", "in_progress", prog?.score ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (
      finalDone === SENTENCE_FINAL_TEST.length &&
      recordedScoreRef.current !== finalCorrect
    ) {
      recordedScoreRef.current = finalCorrect;
      const pct = Math.round((finalCorrect / SENTENCE_FINAL_TEST.length) * 100);
      onAttempt("grammar", "Cấu trúc câu cơ bản — kiểm tra cuối bài", finalCorrect, SENTENCE_FINAL_TEST.length);
      onLesson("foundation-patterns", passed ? "done" : "in_progress", pct);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finalDone, finalCorrect, passed]);

  const onResult = (id: string, correct: boolean) =>
    setResults((r) => ({ ...r, [id]: correct }));

  const currentIndex = SENTENCE_SECTIONS.findIndex(
    (sec) => sec.exercises.filter((e) => e.id in results).length < sec.exercises.length,
  );
  const currentSection = currentIndex >= 0 ? SENTENCE_SECTIONS[currentIndex]! : null;
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const goSection = (idx: number) => {
    const sec = SENTENCE_SECTIONS[idx];
    scrollTo(sec ? `sentence-section-${sec.id}` : "sentence-final-test");
  };

  return (
    <div className="grid gap-4">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <details className="group relative">
            <summary
              aria-label="Mở mục lục 12 phần"
              className="btn-pop-soft inline-flex min-h-11 items-center gap-1.5 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-semibold text-[var(--accent-strong)]"
            >
              Mục lục
              <ChevronRight size={16} className="text-[var(--dim)] transition group-open:rotate-90" aria-hidden />
            </summary>
            <nav
              aria-label="Mục lục các phần"
              className="absolute left-0 top-full z-30 mt-2 grid max-h-[70dvh] w-[min(420px,calc(100vw-3rem))] overflow-y-auto rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-lift)]"
            >
              {SENTENCE_SECTIONS.map((sec, idx) => {
                const done = sec.exercises.filter((e) => e.id in results).length;
                const isCurrent = currentSection?.id === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={(e) => {
                      e.currentTarget.closest("details")?.removeAttribute("open");
                      goSection(idx);
                    }}
                    className={`flex min-h-11 items-center gap-2 border-b border-[var(--border)] px-4 py-2 text-left last:border-b-0 hover:bg-[var(--surface-alt)] ${
                      isCurrent ? "font-semibold text-[var(--accent-strong)]" : "font-medium"
                    }`}
                  >
                    <span className="min-w-0 flex-1">{sec.title}</span>
                    <span className="shrink-0 text-sm tabular-nums text-[var(--dim)]">
                      {done === sec.exercises.length ? "✓" : `${done}/${sec.exercises.length}`}
                    </span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={(e) => {
                  e.currentTarget.closest("details")?.removeAttribute("open");
                  scrollTo("sentence-final-test");
                }}
                className="flex min-h-11 items-center gap-2 px-4 py-2 text-left font-semibold text-[var(--accent-strong)] hover:bg-[var(--surface-alt)]"
              >
                <span className="min-w-0 flex-1">Kiểm tra cuối bài</span>
                <span className="shrink-0 text-sm tabular-nums text-[var(--dim)]">
                  {finalDone}/{SENTENCE_FINAL_TEST.length}
                </span>
              </button>
            </nav>
          </details>
          <button
            type="button"
            aria-label="Phần trước"
            disabled={currentIndex <= 0}
            onClick={() => goSection(currentIndex - 1)}
            className="btn-pop-soft inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--accent-strong)] disabled:opacity-40"
          >
            <ChevronLeft size={18} aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Phần sau"
            disabled={!currentSection}
            onClick={() => goSection(currentIndex + 1)}
            className="btn-pop-soft inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--accent-strong)] disabled:opacity-40"
          >
            <ChevronRight size={18} aria-hidden />
          </button>
          <span className="order-last w-full text-sm tabular-nums text-[var(--dim)] sm:order-none sm:w-auto sm:min-w-0 sm:flex-1">
            {SENTENCE_SECTIONS.length} phần · {doneCount}/{allExercises.length} bài · đúng {correctCount}
            {prog?.status === "done" && prog.score != null ? ` · cuối bài ${prog.score}%` : ""}
          </span>
          <PrimaryBtn
            onClick={() =>
              scrollTo(currentSection ? `sentence-section-${currentSection.id}` : "sentence-final-test")
            }
          >
            Học tiếp
          </PrimaryBtn>
        </div>
        <div className="mt-2">
          <ProgressBar value={(doneCount / allExercises.length) * 100} tone="green" />
        </div>
      </div>

      {SENTENCE_SECTIONS.map((section) => {
        const done = section.exercises.filter((e) => e.id in results).length;
        return (
          <Card key={section.id} className="scroll-mt-4">
            <div id={`sentence-section-${section.id}`} className="scroll-mt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl font-semibold">{section.title}</h2>
                <span className="text-sm text-[var(--dim)]">
                  {done}/{section.exercises.length} bài
                </span>
              </div>
              <p className="mt-2.5 rounded-[var(--radius)] bg-[var(--accent-soft)] px-4 py-3 font-mono text-[15px] font-semibold leading-relaxed text-[var(--accent-strong)]">
                {section.formula}
              </p>
              {SECTION_META[section.id] && (
                <div className="mt-3 grid gap-1.5 text-[15px] leading-relaxed">
                  <p><span className="font-semibold">Mục tiêu:</span> {SECTION_META[section.id]!.goal}</p>
                  <p><span className="font-semibold">Bản chất:</span> {SECTION_META[section.id]!.essence}</p>
                </div>
              )}

              <h3 className="mb-1.5 mt-5 font-semibold">Khi nào dùng?</h3>
              <ul className="grid gap-1.5 leading-relaxed">
                {section.when.map((w) => (
                  <li key={w} className="flex gap-2">
                    <Check size={17} className="mt-1 shrink-0 text-[var(--green)]" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>

              {SECTION_META[section.id] && (
                <>
                  <h3 className="mb-1.5 mt-5 font-semibold">Khi nào không dùng?</h3>
                  <ul className="grid gap-1.5 leading-relaxed">
                    {SECTION_META[section.id]!.notUse.map((w) => (
                      <li key={w} className="flex gap-2">
                        <X size={17} className="mt-1 shrink-0 text-[var(--red)]" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <h3 className="mb-2 mt-5 font-semibold">Từng thành phần</h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {section.parts.map((part) => (
                  <div key={part.label} className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5">
                    <p className="font-semibold text-[var(--accent-strong)]">{part.label}</p>
                    <p className="mt-0.5 text-[15px] leading-relaxed">{part.desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="mb-2 mt-5 font-semibold">Ví dụ</h3>
              <div className="grid gap-2.5">
                {section.examples.map((ex, exIdx) => (
                  <div
                    key={ex.audioKey}
                    className="flex items-start justify-between gap-3 rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5"
                  >
                    <div className="min-w-0">
                      <p className="font-medium leading-relaxed"><span className="mr-2 rounded-full bg-[var(--surface)] px-2 py-0.5 text-xs font-semibold text-[var(--accent-strong)]">{exIdx < 2 ? "A2" : exIdx === 2 ? "B1" : "B2"}</span>{ex.en}</p>
                      <p className="mt-0.5 text-[15px] text-[var(--dim)]">{ex.vi}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--accent-strong)]">{ex.note}</p>
                    </div>
                    <ExampleAudioButton src={SENTENCE_AUDIO[ex.audioKey]} label={ex.en} />
                  </div>
                ))}
              </div>

              <h3 className="mb-2 mt-5 font-semibold text-[var(--red)]">Lỗi người Việt hay sai</h3>
              <div className="grid gap-2.5">
                {section.mistakes.map((m) => (
                  <div key={m.wrong} className="rounded-[var(--radius)] bg-[var(--red-soft)] p-3.5 leading-relaxed">
                    <p>
                      <span className="line-through opacity-70">{m.wrong}</span>
                    </p>
                    <p className="font-semibold text-[var(--green)]">{m.right}</p>
                    <p className="mt-1 text-[15px]">{m.note}</p>
                  </div>
                ))}
              </div>

              <h3 className="mb-2 mt-5 font-semibold">{section.compare.title}</h3>
              <div className="grid gap-2.5">
                {section.compare.rows.map((row) => (
                  <div key={row.a} className="rounded-[var(--radius)] border border-[var(--border)] p-3.5 leading-relaxed">
                    <p className="grid gap-1 sm:grid-cols-2 sm:gap-3">
                      <span className="font-medium">{row.a}</span>
                      <span className="font-medium">{row.b}</span>
                    </p>
                    <p className="mt-1.5 text-[15px] text-[var(--dim)]">{row.note}</p>
                  </div>
                ))}
              </div>

              {SECTION_META[section.id] && (
                <>
                  <h3 className="mb-1.5 mt-5 font-semibold">Ứng dụng TOEIC & giao tiếp</h3>
                  <ul className="grid gap-1.5 leading-relaxed">
                    {SECTION_META[section.id]!.toeic.map((w) => (
                      <li key={w} className="flex gap-2">
                        <Check size={17} className="mt-1 shrink-0 text-[var(--green)]" />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <h3 className="mb-3 mt-6 font-semibold">Bài tập · {section.exercises.length} câu</h3>
              <div className="grid gap-3">
                {section.exercises.map((ex, i) => (
                  <LessonExerciseBlock
                    key={ex.id}
                    ex={ex}
                    index={i}
                    source={`Cấu trúc câu: ${section.title}`}
                    onResult={onResult}
                    onMistake={onMistake}
                  />
                ))}
              </div>
            </div>
          </Card>
        );
      })}

      <Card className="scroll-mt-4">
        <div id="sentence-final-test" className="scroll-mt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-semibold">Kiểm tra cuối bài</h2>
            <span className="text-sm text-[var(--dim)]">
              Đã làm {finalDone}/{SENTENCE_FINAL_TEST.length} câu
            </span>
          </div>
          <p className="mt-1 text-[15px] text-[var(--dim)]">Đạt bài: ≥80% bài tập phần · ≥75% cuối bài · hết lỗi đỏ.</p>
          <div className="mt-3">
            <ProgressBar value={(finalDone / SENTENCE_FINAL_TEST.length) * 100} tone="amber" />
          </div>
          <div className="mt-4 grid gap-3">
            {SENTENCE_FINAL_TEST.map((ex, i) => (
              <LessonExerciseBlock
                key={ex.id}
                ex={ex}
                index={i}
                source="Cấu trúc câu: kiểm tra cuối bài"
                onResult={onResult}
                onMistake={onMistake}
              />
            ))}
          </div>
          {finalDone === SENTENCE_FINAL_TEST.length && (
            <div role="status" className="mt-4 rounded-[var(--radius)] bg-[var(--accent-soft)] p-4 leading-relaxed">
              <p className="font-bold">
                Kết quả kiểm tra cuối bài: đúng {finalCorrect}/{SENTENCE_FINAL_TEST.length} câu (
                {Math.round((finalCorrect / SENTENCE_FINAL_TEST.length) * 100)}%).
              </p>
              <p className="mt-1 text-[15px]">
                {passed
                  ? "Đã đạt bài. Học tiếp Ngữ pháp 12 thì nhé."
                  : `Chưa đạt: bài tập phần ${sectionPct}% (cần ≥80%), cuối bài ${Math.round((finalCorrect / SENTENCE_FINAL_TEST.length) * 100)}% (cần ≥75%), lỗi đỏ chưa xử lý ${openLessonMistakes}. Làm lại phần yếu và ôn lỗi sai rồi kiểm tra lại.`}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <PrimaryBtn onClick={() => go({ name: "grammar" })}>
                  Học tiếp: Ngữ pháp 12 thì
                </PrimaryBtn>
                <GhostBtn onClick={() => go({ name: "mistakes" })}>
                  <RotateCcw size={16} /> Ôn lại lỗi sai
                </GhostBtn>
              </div>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

function FoundationPractice({
  title,
  desc,
  exercises,
  source,
  onMistake,
  onAttempt,
}: {
  title: string;
  desc: string;
  exercises: LessonExercise[];
  source: string;
  onMistake: ViewProps["onMistake"];
  onAttempt: ViewProps["onAttempt"];
}) {
  const [results, setResults] = useState<Record<string, boolean>>({});
  const recordedRef = useRef(false);
  const done = exercises.filter((e) => e.id in results).length;
  const correct = exercises.filter((e) => results[e.id]).length;
  useEffect(() => {
    if (done === exercises.length && exercises.length > 0 && !recordedRef.current) {
      recordedRef.current = true;
      onAttempt("foundation", source, correct, exercises.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, correct]);
  return (
    <Card>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-bold">{title}</h2>
        <span className="text-sm text-[var(--dim)]">
          Đã làm {done}/{exercises.length} · đúng {correct}
        </span>
      </div>
      <p className="mt-1 text-[15px] text-[var(--dim)]">{desc}</p>
      <div className="mt-3">
        <ProgressBar value={exercises.length ? (done / exercises.length) * 100 : 0} tone="green" />
      </div>
      <div className="mt-4 grid gap-3">
        {exercises.map((ex, i) => (
          <LessonExerciseBlock
            key={ex.id}
            ex={ex}
            index={i}
            source={source}
            onResult={(id, ok) => setResults((r) => ({ ...r, [id]: ok }))}
            onMistake={onMistake}
          />
        ))}
      </div>
      {done === exercises.length && (
        <p role="status" className="mt-4 rounded-[var(--radius)] bg-[var(--accent-soft)] p-3.5 font-medium leading-relaxed">
          Xong phần luyện này: đúng {correct}/{exercises.length} câu. Câu sai đã lưu vào Ôn lại lỗi sai.
        </p>
      )}
    </Card>
  );
}

function soundExercises(kind: "Nguyên âm" | "Phụ âm"): LessonExercise[] {
  const sounds = SOUNDS.filter((s) => s.kind === kind);
  return sounds.slice(0, 8).flatMap((s, i) => {
    const words = s.example.split(",").map((w) => w.trim());
    const target = words[0] ?? "";
    const others = [sounds[(i + 1) % sounds.length], sounds[(i + 3) % sounds.length]]
      .map((x) => x?.example.split(",")[0]?.trim() ?? "")
      .filter((w) => w && w !== target);
    const options = [target, ...others];
    const rotate = i % options.length;
    const rotated = [...options.slice(rotate), ...options.slice(0, rotate)];
    if (!target || !IPA_AUDIO[target]) return [];
    return [
      {
        id: `sound-${kind}-${s.symbol}`,
        kind: "listen" as const,
        label: "Nghe chọn từ",
        prompt: `Nghe từ rồi chọn từ đúng. Gợi ý: từ này chứa âm ${s.symbol}.`,
        audioKey: IPA_AUDIO[target],
        options: rotated,
        answer: rotated.indexOf(target),
        correctText: target,
        explain: `${target} chứa âm ${s.symbol}. ${s.tip}`,
      },
    ];
  });
}

function pairExercises(): LessonExercise[] {
  return MINIMAL_PAIRS.flatMap((pair, i) => {
    const target = i % 2 === 0 ? pair.a : pair.b;
    const options = i % 2 === 0 ? [pair.a, pair.b] : [pair.b, pair.a];
    if (!IPA_AUDIO[target]) return [];
    return [
      {
        id: `pair-${pair.a}-${pair.b}`,
        kind: "listen" as const,
        label: "Nghe phân biệt",
        prompt: `Nghe rồi chọn từ đúng trong cặp ${pair.label}.`,
        audioKey: IPA_AUDIO[target],
        options,
        answer: options.indexOf(target),
        correctText: target,
        explain: pair.tip,
      },
    ];
  });
}

function basicWordExercises(): LessonExercise[] {
  const pick = (word: string) => BASIC_WORDS.find((w) => w.word === word) ?? BASIC_WORDS[0]!;
  const meaningOptions = (word: string) => {
    const idx = BASIC_WORDS.findIndex((w) => w.word === word);
    const opts = [0, 5, 9].map((off) => BASIC_WORDS[(idx + off) % BASIC_WORDS.length]?.meaning ?? "");
    return opts;
  };
  const exercises: LessonExercise[] = [];
  for (const word of ["work", "ready", "office", "important"]) {
    const w = pick(word);
    const options = meaningOptions(word);
    exercises.push({
      id: `basic-meaning-${word}`,
      kind: "choice",
      label: "Chọn nghĩa",
      prompt: `“${w.word}” (${w.pos}) nghĩa là gì? Ví dụ: ${w.example}`,
      options,
      answer: 0,
      correctText: w.meaning,
      explain: `${w.word} = ${w.meaning}. ${w.example} — ${w.exampleVi}`,
    });
  }
  for (const word of ["learn", "busy", "team"]) {
    const w = pick(word);
    const options = meaningOptions(word);
    exercises.push({
      id: `basic-listen-${word}`,
      kind: "listen",
      label: "Nghe chọn nghĩa",
      prompt: "Nghe từ rồi chọn nghĩa đúng.",
      audioKey: BASIC_AUDIO[word],
      options,
      answer: 0,
      correctText: `${w.word} = ${w.meaning}`,
      explain: `Từ vừa nghe là ${w.word} = ${w.meaning}. Ví dụ: ${w.example}`,
    });
  }
  exercises.push(
    {
      id: "basic-fill-send",
      kind: "fill",
      label: "Điền từ",
      prompt: "Please ___ me the file. (gửi)",
      accept: ["send"],
      correctText: "send",
      explain: "send me the file = gửi file cho tôi.",
    },
    {
      id: "basic-fill-meeting",
      kind: "fill",
      label: "Điền từ",
      prompt: "The ___ starts at nine. (cuộc họp)",
      accept: ["meeting"],
      correctText: "meeting",
      explain: "The meeting starts at nine = Cuộc họp bắt đầu lúc chín giờ.",
    },
    {
      id: "basic-translate-ready",
      kind: "translate",
      label: "Dịch Việt → Anh",
      prompt: "Video đã sẵn sàng.",
      accept: ["The video is ready", "The video is ready."],
      correctText: "The video is ready.",
      explain: "S + be + tính từ: The video is ready.",
    },
  );
  return exercises;
}

function FoundationView(props: ViewProps & { page: "hub" | "sounds" | "vowels" | "consonants" | "pairs" | "ipa" | "patterns" | "words" }) {
  const { go, state, page } = props;

  return (
    <div className={`mx-auto grid w-full gap-4 ${page === "hub" || page === "sounds" ? "max-w-[960px]" : "max-w-[760px]"}`}>
      <PageHead
        crumb="Lộ trình · Bước 1 · Nền tảng"
        title={page === "sounds" ? "Phát âm & bảng âm IPA" : page === "vowels" ? "Nguyên âm IPA" : page === "consonants" ? "Phụ âm IPA" : page === "pairs" ? "Cặp âm dễ nhầm" : page === "ipa" ? "Luyện phát âm IPA" : page === "patterns" ? "Cấu trúc câu cơ bản" : page === "words" ? "Từ vựng cơ bản" : "Nền tảng cơ bản"}
        sub={undefined}
      />
      {page === "hub" && (
        <nav className="grid gap-2.5" aria-label="Phần nền tảng">
          <NavCard title="Phát âm & bảng âm IPA" desc="Nguyên âm · phụ âm · cặp âm" icon={<Volume2 size={20} />} bg="var(--sky)" onClick={() => go({ name: "foundation", page: "sounds" })} />
          <NavCard title="Cấu trúc câu cơ bản" desc={`${SENTENCE_SECTIONS.length} phần · bài tập từng phần`} icon={<Shapes size={20} />} bg="var(--mint)" onClick={() => go({ name: "foundation", page: "patterns" })} />
          <NavCard title="Từ vựng cơ bản" desc="16 từ nền · có bài tập" icon={<BookOpen size={20} />} bg="var(--butter)" onClick={() => go({ name: "foundation", page: "words" })} />
          <NavCard title="Bài giảng video" desc="Slide, giọng giảng, phụ đề song ngữ" icon={<Video size={20} />} bg="var(--lilac)" onClick={() => go({ name: "lectures" })} />
          <NavCard title="Lộ trình 2 cấp độ" desc="Cấp 1 → Cấp 2" icon={<GraduationCap size={20} />} bg="var(--mint)" onClick={() => go({ name: "levels" })} />
        </nav>
      )}
      {page === "sounds" && (
        <nav className="grid gap-2.5" aria-label="Nhóm âm IPA">
          <NavCard title="Nguyên âm IPA" desc={`${SOUNDS.filter((x) => x.kind === "Nguyên âm").length} âm IPA, bấm loa nghe chậm 3 từ ví dụ`} icon={<Volume2 size={20} />} bg="var(--sky)" onClick={() => go({ name: "foundation", page: "vowels" })} />
          <NavCard title="Phụ âm IPA" desc={`${SOUNDS.filter((x) => x.kind === "Phụ âm").length} âm IPA, bấm loa nghe chậm 3 từ ví dụ`} icon={<Volume2 size={20} />} bg="var(--lilac)" onClick={() => go({ name: "foundation", page: "consonants" })} />
          <NavCard title="Cặp âm dễ nhầm" desc={`${MINIMAL_PAIRS.length} cặp âm hay nhầm, nghe phân biệt chấm ngay`} icon={<Ear size={20} />} bg="var(--butter)" onClick={() => go({ name: "foundation", page: "pairs" })} />
          <NavCard title="Luyện phát âm IPA" desc="Nghe, đọc theo và chấm % giống âm mẫu" icon={<Mic size={20} />} bg="var(--mint)" onClick={() => go({ name: "foundation", page: "ipa" })} />
        </nav>
      )}

      {(page === "vowels" || page === "consonants") && (
        <>
          <Card>
            <h2 className="mb-1 text-lg font-semibold">Bảng âm IPA</h2>
            <p className="mb-4 text-[15px] text-[var(--dim)]">Bấm loa nghe, đọc theo khẩu hình.</p>
            
            <div className="grid gap-3">
              {([page === "vowels" ? "Nguyên âm" : "Phụ âm"] as const).map((kind) => {
                const kindSounds = SOUNDS.filter((s) => s.kind === kind);
                return (
                  <div key={kind}>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {kindSounds.map((s) => {
                        const words = s.example.split(",").map((w) => w.trim());
                        return (
                          <div key={s.symbol} className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xl font-bold text-[var(--accent-strong)]">{s.symbol}</span>
                              <button
                                type="button"
                                aria-label={`Nghe âm ${s.symbol}: ${s.example}`}
                                onClick={() =>
                                  playAudioSequence(
                                    words.map((w) => IPA_AUDIO[w]!).filter(Boolean),
                                    0.8,
                                  )
                                }
                                className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm font-semibold text-[var(--accent-strong)] transition hover:border-[var(--accent)]"
                              >
                                <Volume2 size={16} /> Nghe âm
                              </button>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {words.map((w) => (
                                <button
                                  key={w}
                                  type="button"
                                  aria-label={`Nghe từ ${w}`}
                                  onClick={() => IPA_AUDIO[w] && playAudioSequence([IPA_AUDIO[w]!], 0.8)}
                                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-medium transition hover:border-[var(--accent)]"
                                >
                                  <Volume2 size={14} className="text-[var(--accent)]" /> {w}
                                </button>
                              ))}
                            </div>
                            <p className="mt-1.5 text-sm text-[var(--dim)]">{s.exampleVi}</p>
                            <p className="mt-1 text-sm leading-relaxed">{s.tip}</p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
          <FoundationPractice
            title="Bài tập: nghe chọn từ"
            desc="Nghe rồi chọn đúng từ."
            exercises={soundExercises(page === "vowels" ? "Nguyên âm" : "Phụ âm")}
            source={page === "vowels" ? "IPA: nguyên âm" : "IPA: phụ âm"}
            onMistake={props.onMistake}
            onAttempt={props.onAttempt}
          />
        </>
      )}
      {page === "pairs" && (
        <>
          <Card>
            <h2 className="mb-1 text-lg font-semibold">Cặp âm dễ nhầm</h2>
            <p className="mb-4 text-[15px] text-[var(--dim)]">Nghe so sánh hai từ, để ý khẩu hình.</p>
            
            <div className="grid gap-2.5 sm:grid-cols-2">
              {MINIMAL_PAIRS.map((pair) => (
                <div key={`${pair.a}-${pair.b}`} className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5">
                  <p className="font-bold text-[var(--accent-strong)]">{pair.label}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {[pair.a, pair.b].map((w) => (
                      <button
                        key={w}
                        type="button"
                        aria-label={`Nghe từ ${w}`}
                        onClick={() => IPA_AUDIO[w] && playAudioSequence([IPA_AUDIO[w]!], 0.8)}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-semibold transition hover:border-[var(--accent)]"
                      >
                        <Volume2 size={14} className="text-[var(--accent)]" /> {w}
                      </button>
                    ))}
                    <button
                      type="button"
                      aria-label={`Nghe so sánh ${pair.a} và ${pair.b}`}
                      onClick={() =>
                        playAudioSequence([IPA_AUDIO[pair.a]!, IPA_AUDIO[pair.b]!].filter(Boolean), 0.8)
                      }
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-sm font-semibold text-[var(--on-accent)]"
                    >
                      <Volume2 size={15} /> Nghe so sánh
                    </button>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">{pair.tip}</p>
                </div>
              ))}
            </div>
          </Card>
          <FoundationPractice
            title="Bài tập: nghe phân biệt"
            desc="Nghe một từ, chọn đúng từ đó."
            exercises={pairExercises()}
            source="IPA: cặp âm dễ nhầm"
            onMistake={props.onMistake}
            onAttempt={props.onAttempt}
          />
        </>
      )}
      {page === "ipa" && <IpaPractice {...props} />}

      {page === "patterns" && <SentencePatternsLesson {...props} />}

      {page === "words" && (
        <>
          <Card>
            <h2 className="mb-1 text-lg font-semibold">Từ vựng cơ bản</h2>
            <p className="mb-4 text-[15px] text-[var(--dim)]">16 từ nền · nghe từ, nghe ví dụ.</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {BASIC_WORDS.map((w) => (
                <div key={w.word} className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="min-w-0">
                      <span className="font-bold">{w.word}</span>{" "}
                      <span className="text-sm italic text-[var(--dim)]">({w.pos})</span>{" "}
                      <span className="text-[var(--accent-strong)]">{w.meaning}</span>
                    </p>
                    <ExampleAudioButton src={BASIC_AUDIO[w.word]} label={`từ ${w.word}`} />
                  </div>
                  <div className="mt-2 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[15px] leading-relaxed">{w.example}</p>
                      <p className="text-sm text-[var(--dim)]">{w.exampleVi}</p>
                    </div>
                    <ExampleAudioButton src={BASIC_EXAMPLE_AUDIO[w.word]} label={w.example} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <FoundationPractice
            title="Bài tập: 16 từ cơ bản"
            desc="Chọn nghĩa · điền từ · dịch."
            exercises={basicWordExercises()}
            source="Từ vựng cơ bản"
            onMistake={props.onMistake}
            onAttempt={props.onAttempt}
          />
        </>
      )}

      {page === "hub" && (
      <div className="flex flex-wrap gap-2">
        <PrimaryBtn
          onClick={() => go({ name: "grammar" })}
        >
          Học tiếp: Ngữ pháp & Dịch
        </PrimaryBtn>
      </div>
      )}
    </div>
  );
}

function GrammarView({ go, state }: ViewProps) {
  const [level, setLevel] = useState("Tất cả");
  const lessons = lessonMap(state);
  const times = ["present", "past", "future"] as const;
  const forms = ["simple", "continuous", "perfect", "perfectContinuous"] as const;
  const doneCount = TENSES.filter((t) => lessons.get(`tense-${t.id}`)?.status === "done").length;

  return (
    <div className="grid gap-5">
      <PageHead
        art={cuteThumbWriting}
        artAlt="Cậu bé tóc mây cầm bút chì và giấy"
        crumb="Kiến thức · Ngữ pháp TOEIC"
        title="Ngữ pháp: 12 thì"
        sub="3 thời gian × 4 dạng · học từng thì một."
      />
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Ngữ pháp và dịch">
        <Chip active onClick={() => {}}>12 thì</Chip>
        <Chip active={false} onClick={() => go({ name: "translate" })}>Dịch Việt → Anh</Chip>
        <Chip active={false} onClick={() => go({ name: "chapters", scope: "grammar" })}>Chuyên đề Part 5-6</Chip>
      </div>
      <div className="flex flex-wrap gap-2" aria-label="Lọc thì theo cấp độ">
        <Chip active={level === "Tất cả"} onClick={() => setLevel("Tất cả")}>
          Tất cả cấp · 12 thì
        </Chip>
        {CEFR_LEVELS.map((lv) => {
          const items = TENSES.filter((t) => (TENSE_LEVEL[t.id] ?? "B1") === lv);
          const done = items.filter((t) => lessons.get(`tense-${t.id}`)?.status === "done").length;
          return (
            <Chip key={lv} active={level === lv} onClick={() => setLevel(lv)}>
              {CEFR_LABEL[lv]} · {done}/{items.length} thì
            </Chip>
          );
        })}
      </div>
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-bold">Ma trận 12 thì</h2>
          <span className="text-sm font-medium text-[var(--dim)]">Đã xong {doneCount}/12 thì</span>
        </div>
        <div className="mt-3">
          <ProgressBar value={(doneCount / 12) * 100} tone="green" />
        </div>
        <div className="mt-4 grid gap-3">
          {forms.map((form) => (
            <div key={form}>
              <p className="mb-1.5 text-sm leading-relaxed">
                <strong className="text-[var(--accent-strong)]">Dạng {FORM_LABEL[form]}.</strong>{" "}
                <span className="text-[var(--dim)]">{FORM_COMMON[form]}</span>
              </p>
              <div className="grid gap-2 sm:grid-cols-3">
                {times.map((time) => {
                  const tense = TENSES.find((t) => t.time === time && t.form === form)!;
                  if (level !== "Tất cả" && (TENSE_LEVEL[tense.id] ?? "B1") !== level) return null;
                  const prog = lessons.get(`tense-${tense.id}`);
                  return (
                    <button
                      key={tense.id}
                      type="button"
                      onClick={() => go({ name: "tense", id: tense.id })}
                      className="flex items-center gap-2.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 text-left transition hover:border-[var(--accent)]"
                    >
                      <StatusIcon done={prog?.status === "done"} started={prog?.status === "in_progress"} />
                      <span className="min-w-0">
                        <span className="block truncate font-semibold">{tense.en}</span>
                        <span className="block text-sm text-[var(--dim)]">
                          {TIME_LABEL[time]} {FORM_LABEL[form].toLowerCase()} ·{" "}
                          {CEFR_LABEL[TENSE_LEVEL[tense.id] ?? "B1"]} · {tense.practice.length} câu luyện
                          {prog?.score != null ? ` · ${prog.score}%` : ""}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function TenseView(props: ViewProps & { tenseId: string }) {
  const { go, state, onLesson, onAttempt, onMistake } = props;
  const tense: Tense = TENSES.find((t) => t.id === props.tenseId) ?? TENSES[0]!;
  const idx = TENSES.findIndex((t) => t.id === tense.id);
  const prev = TENSES[idx - 1];
  const next = TENSES[idx + 1];
  const prog = lessonMap(state).get(`tense-${tense.id}`);
  const [answers, setAnswers] = useState<(number | null)[]>(tense.practice.map(() => null));
  const recordedRef = useRef(false);

  useEffect(() => {
    setAnswers(tense.practice.map(() => null));
    recordedRef.current = false;
    if (prog?.status !== "done") onLesson(`tense-${tense.id}`, "in_progress", prog?.score ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tense.id]);

  const score = tense.practice.filter((q, i) => answers[i] === q.answer).length;
  const answeredCount = answers.filter((a) => a !== null).length;
  const allAnswered = answeredCount === tense.practice.length;

  useEffect(() => {
    if (allAnswered && !recordedRef.current) {
      recordedRef.current = true;
      const pct = Math.round((score / tense.practice.length) * 100);
      onLesson(`tense-${tense.id}`, score === tense.practice.length ? "done" : "in_progress", pct);
      onAttempt("grammar", `${tense.en} — luyện tập`, score, tense.practice.length);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allAnswered, score]);

  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5">
      <PageHead
        crumb={`Ngữ pháp · Thì ${idx + 1}/12`}
        title={`${tense.en} — ${tense.vi}`}
        sub={undefined}
      />
      <p>
        <span className="rounded-full bg-[var(--butter)] px-3 py-1 text-xs font-bold text-[var(--amber)]">{CEFR_LABEL[TENSE_LEVEL[tense.id] ?? "B1"]}</span>
      </p>

      <Card>
        <h2 className="mb-2 text-lg font-bold">Khi nào dùng thì này?</h2>
        <p className="leading-relaxed">{tense.use}</p>
        {(prev || next) && (
          <div className="mt-3.5 grid gap-2 sm:grid-cols-2">
            {prev && (
              <div className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5 leading-relaxed">
                <p className="text-sm font-semibold text-[var(--dim)]">So với bài trước · {prev.en}</p>
                <p className="mt-0.5 text-[15px]">{prev.use}</p>
              </div>
            )}
            {next && (
              <div className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5 leading-relaxed">
                <p className="text-sm font-semibold text-[var(--dim)]">Bài tiếp theo · {next.en}</p>
                <p className="mt-0.5 text-[15px]">{next.use}</p>
              </div>
            )}
          </div>
        )}
      </Card>

      <Card>
        <h2 className="mb-3 text-lg font-bold">Cấu trúc câu</h2>
        <div className="grid gap-2">
          {[
            ["Khẳng định", tense.formula.aff],
            ["Phủ định", tense.formula.neg],
            ["Câu hỏi", tense.formula.ques],
          ].map(([label, formula]) => (
            <div key={label} className="flex flex-col gap-0.5 rounded-[var(--radius)] bg-[var(--surface-alt)] px-4 py-3 sm:flex-row sm:items-center sm:gap-4">
              <span className="w-28 shrink-0 text-sm font-semibold text-[var(--dim)]">{label}</span>
              <span className="font-mono text-[15px] font-semibold text-[var(--accent-strong)]">{formula}</span>
            </div>
          ))}
        </div>
        <p className="mt-3.5 rounded-[var(--radius)] bg-[var(--accent-soft)] p-3.5 leading-relaxed">
          {tense.common}
        </p>
        <p className="mb-2 mt-4 text-sm font-semibold">Từ dấu hiệu — thấy các từ này trong câu là nghĩ tới thì này trước</p>
        <div className="flex flex-wrap gap-1.5">
          {tense.signals.map((s) => (
            <span key={s} className="rounded-full bg-[var(--surface-alt)] px-3 py-1 text-sm font-medium">{s}</span>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="mb-3 text-lg font-semibold">Ví dụ</h2>
        <div className="grid gap-2.5">
          {tense.examples.map((ex) => (
            <div key={ex.en} className="flex items-start justify-between gap-3 rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5">
              <div className="min-w-0">
                <p className="font-medium leading-relaxed">{ex.en}</p>
                <p className="mt-0.5 text-[15px] text-[var(--dim)]">{ex.vi}</p>
              </div>
              <ExampleAudioButton src={TENSE_EXAMPLE_AUDIO[ex.en]} label={ex.en} />
            </div>
          ))}
        </div>
        <h3 className="mb-2 mt-5 font-bold text-[var(--red)]">Lỗi hay sai</h3>
        {tense.mistakes.map((m) => (
          <div key={m.wrong} className="rounded-[var(--radius)] bg-[var(--red-soft)] p-3.5 leading-relaxed">
            <p><span className="line-through opacity-70">{m.wrong}</span></p>
            <p className="font-semibold text-[var(--green)]">{m.right}</p>
            <p className="mt-1 text-sm">{m.note}</p>
          </div>
        ))}
      </Card>

      <Card>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-lg font-bold">Bài tập ngay sau ví dụ</h2>
          <span className="text-sm text-[var(--dim)]">Đã làm {answeredCount}/{tense.practice.length} · đúng {score}</span>
        </div>
        <p className="mb-3 mt-1 text-sm leading-relaxed text-[var(--dim)]">
          Chọn đáp án là chấm ngay kèm giải thích vì sao đúng/sai. Câu sai tự lưu vào Ôn lại lỗi sai.
        </p>

        <div className="grid gap-3">
          {tense.practice.map((q, i) => (
            <McqBlock
              key={q.q}
              mcq={q}
              index={i}
              selected={answers[i] ?? null}
              checked={answers[i] !== null}
              speakable
              mistakeSource={`Ngữ pháp: ${tense.vi}`}
              existingMistake={state.mistakes.some((m) => m.question === q.q)}
              onSelect={(v) => {
                if (answers[i] !== null) return;
                setAnswers((a) => a.map((x, j) => (j === i ? v : x)));
                if (v !== q.answer) {
                  onMistake({
                    source: tense.en,
                    question: q.q,
                    correctAnswer: q.options[q.answer] ?? "",
                    userAnswer: q.options[v] ?? "",
                    explain: q.explain,
                  });
                }
              }}
            />
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {allAnswered ? (
            <>
              <p role="status" className="font-semibold">
                Đúng {score}/{tense.practice.length} câu.
                {score === tense.practice.length ? " Bài này đã hoàn thành." : " Câu sai đã lưu vào Ôn lại lỗi sai."}
              </p>
              <GhostBtn
                onClick={() => {
                  setAnswers(tense.practice.map(() => null));
                  recordedRef.current = false;
                }}
              >
                <RotateCcw size={16} /> Làm lại
              </GhostBtn>
            </>
          ) : (
            <p className="text-sm text-[var(--dim)]">Làm hết {tense.practice.length} câu để ghi điểm bài này.</p>
          )}
          <GhostBtn onClick={() => go({ name: "translate", tenseId: tense.id })}>
            <MessageSquareText size={16} /> Dịch Việt → Anh thì này
          </GhostBtn>
        </div>
      </Card>

      <div className="flex flex-wrap items-center gap-2">
        <GhostBtn disabled={!prev} onClick={() => prev && go({ name: "tense", id: prev.id })}>
          <ChevronLeft size={17} /> Bài trước
        </GhostBtn>
        <PrimaryBtn
          onClick={() => {
            onLesson(`tense-${tense.id}`, "done", prog?.score ?? null);
            if (next) go({ name: "tense", id: next.id });
            else go({ name: "grammar" });
          }}
        >
          <Check size={17} /> Hoàn thành & học bài tiếp theo
        </PrimaryBtn>
        <GhostBtn disabled={!next} onClick={() => next && go({ name: "tense", id: next.id })}>
          Bài tiếp <ChevronRight size={17} />
        </GhostBtn>
      </div>
    </div>
  );
}

function VocabView({ go, state, page, topicParam, wordId }: ViewProps & { page: "hub" | "list" | "word"; topicParam?: string; wordId?: string }) {
  const queryClient = useQueryClient();
  const today = todaySaigon();
  const [topic, setTopic] = useState(topicParam ?? "Tất cả");
  useEffect(() => { if (page === "list") setTopic(topicParam ?? "Tất cả"); }, [page, topicParam]);
  const [level, setLevel] = useState("Tất cả");
  const [onlyPinned, setOnlyPinned] = useState(false);
  const [onlyDue, setOnlyDue] = useState(false);
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(20);
  const cardMap = new Map(state.flashcards.map((c) => [c.wordId, c]));

  const reviewMut = useMutation({
    mutationFn: (args: { wordId: string; known: boolean }) =>
      api.reviewFlashcard({
        wordId: args.wordId,
        known: args.known,
        grade: args.known ? "good" : "forgot",
        day: today,
        dueDay: nextSrsResult(cardMap.get(args.wordId)?.box ?? 0, args.known ? "good" : "forgot", today).dueDay,
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });
  const pinMut = useMutation({
    mutationFn: (args: { wordId: string; pinned: boolean }) => api.togglePinWord(args),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  const isDue = (wordId: string) => isReviewDue(cardMap.get(wordId), today);
  const filtered = (page === "word" ? VOCAB.filter((w) => w.id === wordId) : VOCAB).filter(
    (w) =>
      (topic === "Tất cả" || w.topic === topic) &&
      (level === "Tất cả" || vocabLevel(w.word) === level) &&
      (!onlyPinned || cardMap.get(w.id)?.pinned) &&
      (!onlyDue || isDue(w.id)) &&
      (query.trim() === "" ||
        w.word.toLowerCase().includes(query.toLowerCase()) ||
        w.meaning.toLowerCase().includes(query.toLowerCase())),
  );
  const vocabStats = getVocabDueStats(VOCAB, state.flashcards, today);
  const knownCount = vocabStats.known;
  const pinnedCount = vocabStats.pinned;
  const dueCount = vocabStats.reviewDue;
  const topicCounts = countBy(VOCAB, (w) => w.topic);
  const levelCounts = countBy(topic === "Tất cả" ? VOCAB : VOCAB.filter((w) => w.topic === topic), (w) => vocabLevel(w.word));

  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4">
      <PageHead
        art={page === "hub" ? cuteGirlFlower : undefined}
        artAlt="Cô bé tóc mây vàng cầm hoa"
        crumb="Kiến thức · Từ vựng TOEIC"
        title={page === "word" ? (VOCAB.find((w) => w.id === wordId)?.word ?? "Chi tiết từ") : page === "list" ? (topic !== "Tất cả" ? topic : "Danh sách từ vựng") : "Từ vựng TOEIC"}
        sub={page === "list" && topic !== "Tất cả" ? `${filtered.length} từ trong chủ đề` : `${fmtNum(VOCAB.length)} thẻ · thuộc ${knownCount} · đến hạn ${dueCount}`}
      />
      {page === "hub" && (
        <nav className="grid gap-2.5" aria-label="Mục từ vựng">
          <NavCard title="Nhiều cách học từ vựng" desc="Trắc nghiệm, điền khuyết, gõ từ, ghép nghĩa, dịch" icon={<Shuffle size={20} />} bg="var(--butter)" onClick={() => go({ name: "vocabModes" })} />
          <NavCard title="Tìm & xem tất cả từ" desc={`${fmtNum(VOCAB.length)} từ/cụm`} icon={<Search size={20} />} bg="var(--sky)" onClick={() => go({ name: "vocab", page: "list" })} />
          <h2 className="mt-2 text-lg font-bold">Chủ đề</h2><div className="grid gap-2.5 sm:grid-cols-2">
          {VOCAB_TOPICS.map((t) => {
            const items = VOCAB.filter((w) => w.topic === t);
            const known = items.filter((w) => cardMap.get(w.id)?.known).length;
            return (
              <NavCard key={t} title={t} desc={`Đã thuộc ${known}/${items.length} từ`} meta={`${items.length} từ`} icon={<BookOpen size={20} />} onClick={() => go({ name: "vocab", page: "list", topic: t })} />
            );
          })}
          </div>
        </nav>
      )}
      {page === "list" && (<>
      <div className="flex min-w-0 flex-col gap-2.5 sm:flex-row sm:items-center">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Tìm từ vựng</span>
          <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--dim)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm từ hoặc nghĩa"
            className="min-h-11 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-10 pr-3"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          <PrimaryBtn onClick={() => go({ name: "flashcards" })}>
            <Layers size={17} /> {dueCount > 0 ? `Ôn ${dueCount} từ đến hạn` : "Flashcards SRS"}
          </PrimaryBtn>
          <GhostBtn onClick={() => go({ name: "vocabModes" })}>
            <Shuffle size={16} /> Nhiều cách học
          </GhostBtn>
        </div>
      </div>
      <FilterDetails label={topic !== "Tất cả" || level !== "Tất cả" ? `Lọc · ${topic} · ${level}` : "Lọc"}>
        <TopicLevelFilter
          topic={topic}
          level={level}
          onTopic={setTopic}
          onLevel={setLevel}
          topicCounts={topicCounts}
          levelCounts={levelCounts}
          totalLabel={`${topic === "Tất cả" ? VOCAB.length : VOCAB.filter((w) => w.topic === topic).length} từ`}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <Chip active={onlyDue} onClick={() => setOnlyDue((v) => !v)}>
            Đến hạn ôn hôm nay · {dueCount}
          </Chip>
          <Chip active={onlyPinned} onClick={() => setOnlyPinned((v) => !v)}>
            Từ khó đã ghim · {pinnedCount}
          </Chip>
        </div>
      </FilterDetails>
      </>)}

      {(page === "list" || page === "word") && (filtered.length === 0 ? (
        <Card>
          <p className="font-semibold">Không tìm thấy từ nào khớp.</p>
          <p className="mt-1 text-sm text-[var(--dim)]">Thử từ khóa ngắn hơn hoặc chọn chủ đề Tất cả.</p>
        </Card>
      ) : (
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2.5">
          {filtered.slice(0, visibleCount).map((w) => {
            const card = cardMap.get(w.id);
            const open = page === "word";
            return (
              <div key={w.id} className="cute-shadow min-w-0 rounded-[var(--radius)] border-2 border-[var(--border)] bg-[var(--surface)]">
                <div className="flex w-full min-w-0 items-center gap-2 px-3 py-2.5">
                <button
                  type="button"
                  onClick={() => { if (page !== "word") go({ name: "vocab", page: "word", wordId: w.id, topic: w.topic }); }}
                  className="flex min-w-0 flex-1 items-center gap-3 px-1 py-1 text-left"
                >
                  <StatusIcon done={card?.known ?? false} started={!!card && !card.known} />
                  <span className="min-w-0 flex-1">
                    <span className="font-bold">{w.word}</span>{" "}
                    <span className="text-sm text-[var(--dim)]">{w.ipa} (Mỹ)</span>{" "}
                    <span className="text-sm italic text-[var(--dim)]">({w.pos})</span>
                    <span className="block text-sm leading-snug text-[var(--dim)]">
                      {w.meaning}
                    </span>
                  </span>
                  {page !== "word" && <ChevronRight size={18} className="shrink-0 text-[var(--dim)]" />}
                </button>
                <VoiceIconButton label={`Nghe từ ${w.word}`} wordId={w.id} />
                <button
                  type="button"
                  aria-label={card?.pinned ? `Bỏ ghim từ ${w.word}` : `Ghim từ khó ${w.word}`}
                  aria-pressed={!!card?.pinned}
                  disabled={pinMut.isPending}
                  onClick={() => pinMut.mutate({ wordId: w.id, pinned: !card?.pinned })}
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 ${card?.pinned ? "border-[var(--amber)] bg-[var(--amber-soft)] text-[var(--amber)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--dim)]"}`}
                >
                  <Pin size={17} />
                </button>
                </div>
                {open && (
                  <div className="grid gap-2.5 border-t border-[var(--border)] px-4 py-4 leading-relaxed">
                    <p><strong>Cách dùng:</strong> {w.usage}</p>
                    <p className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-3">
                      {w.example}
                      <span className="block text-sm text-[var(--dim)]">{w.exampleVi}</span>
                    </p>
                    <p className="text-sm"><strong className="text-[var(--red)]">Lỗi hay sai:</strong> {w.mistake}</p>
                    <div className="flex flex-wrap gap-2">
                      <VoiceButton primary label="Nghe từ" wordId={w.id} part="word" />
                      <VoiceButton label="Nghe ví dụ" wordId={w.id} part="example" />
                      <PrimaryBtn
                        disabled={reviewMut.isPending}
                        onClick={() => reviewMut.mutate({ wordId: w.id, known: true })}
                      >
                        <Check size={16} /> Đã thuộc từ này
                      </PrimaryBtn>
                      <GhostBtn
                        disabled={reviewMut.isPending}
                        onClick={() => reviewMut.mutate({ wordId: w.id, known: false })}
                      >
                        Chưa thuộc, ôn lại sau
                      </GhostBtn>
                      <GhostBtn
                        disabled={pinMut.isPending}
                        ariaLabel={card?.pinned ? `Bỏ ghim từ ${w.word}` : `Ghim từ khó ${w.word}`}
                        onClick={() => pinMut.mutate({ wordId: w.id, pinned: !card?.pinned })}
                      >
                        <Pin size={16} /> {card?.pinned ? "Đã ghim từ khó" : "Ghim từ khó"}
                      </GhostBtn>
                      <span className="inline-flex items-center text-sm text-[var(--dim)]">
                        {CEFR_LABEL[vocabLevel(w.word)]}
                        {card
                          ? ` · ${SRS_BOX_LABEL[card.box] ?? ""} · đã ôn ${card.reviews} lần${card.dueDay ? ` · hẹn ôn ${fmtDay(card.dueDay)}` : ""}`
                          : " · chưa ôn lần nào"}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          {filtered.length > visibleCount && (
            <GhostBtn onClick={() => setVisibleCount((n) => n + 60)}>
              Hiện thêm từ ({visibleCount}/{filtered.length})
            </GhostBtn>
          )}
        </div>
      ))}
    </div>
  );
}

function FlashcardsView({ go, state, showToast, page }: ViewProps & { page: "study" | "filter" }) {
  const queryClient = useQueryClient();
  const today = todaySaigon();
  const cardMap = useMemo(() => new Map(state.flashcards.map((c) => [c.wordId, c])), [state.flashcards]);
  const todayCards = state.activity.find((a) => a.day === today)?.cardsReviewed ?? 0;

  const [topic, setTopic] = useState("Tất cả");
  const [level, setLevel] = useState("Tất cả");
  const [onlyPinned, setOnlyPinned] = useState(false);
  const flashStats = getVocabDueStats(VOCAB, state.flashcards, today);
  const pinnedCount = flashStats.pinned;
  const dueCount = flashStats.reviewDue;
  const deck = useMemo(() => {
    const inScope = VOCAB.filter(
      (w) =>
        (topic === "Tất cả" || w.topic === topic) &&
        (level === "Tất cả" || vocabLevel(w.word) === level) &&
        (!onlyPinned || cardMap.get(w.id)?.pinned),
    );
    const due = inScope.filter((w) => {
      const c = cardMap.get(w.id);
      return !c || !c.known || isReviewDue(c, today);
    });
    const pinned = inScope.filter((w) => cardMap.get(w.id)?.pinned && !due.includes(w));
    const rest = inScope.filter((w) => !due.includes(w) && !pinned.includes(w));
    return [...due, ...pinned, ...rest];
  }, [cardMap, today, topic, level, onlyPinned]);

  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionDone, setSessionDone] = useState(0);
  const [autoVoice, setAutoVoice] = useState(() => {
    try { return window.localStorage.getItem("flashcard-auto-voice") !== "off"; } catch { return true; }
  });
  const [loopVoice, setLoopVoice] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem("flashcard-loop-voice");
      if (saved === null || saved === "off") return 1;
      if (saved === "on") return 0; // bản cũ: bật = lặp vô tận
      const n = Number(saved);
      return VOICE_REPEAT_OPTIONS.some(([v]) => v === n) ? n : 1;
    } catch { return 1; }
  });
  const word = deck[Math.min(index, deck.length - 1)] ?? VOCAB[0]!;
  const autoVoiceReady = useRef(false);
  const loopVoiceRef = useRef(loopVoice);
  loopVoiceRef.current = loopVoice;
  useEffect(() => {
    preloadVocabAudio(word.id);
  }, [word.id]);
  useEffect(() => {
    try { window.localStorage.setItem("flashcard-auto-voice", autoVoice ? "on" : "off"); } catch { /* bỏ qua */ }
    if (!autoVoice) { stopVocabAudio(); return; }
    // Lần mở đầu trình duyệt có thể chặn tự phát; từ thẻ thứ hai (sau thao tác) tự đọc từ.
    if (!autoVoiceReady.current) { autoVoiceReady.current = true; return; }
    // Đổi mức lặp không tự phát lại: mức mới áp dụng từ lượt nghe sau.
    if (!flipped) playVocabAudio(word.id, "word", loopVoiceRef.current);
  }, [autoVoice, word.id, flipped]);

  const pinMut = useMutation({
    mutationFn: (pinned: boolean) => api.togglePinWord({ wordId: word.id, pinned }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });
  const reviewMut = useMutation({
    mutationFn: (grade: "forgot" | "hard" | "good" | "easy") =>
      api.reviewFlashcard({
        wordId: word.id,
        known: grade !== "forgot",
        grade,
        day: today,
        dueDay: nextSrsResult(cardMap.get(word.id)?.box ?? 0, grade, today).dueDay,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["state"] });
      setSessionDone((n) => n + 1);
      setFlipped(false);
      setIndex((i) => (i + 1 >= deck.length ? 0 : i + 1));
    },
    onError: () => showToast("Chưa lưu được thẻ, thử lại nhé"),
  });

  return (
    <div className="mx-auto grid w-full max-w-2xl min-w-0 gap-4">
      <PageHead
        art={cuteGirlPurple}
        artAlt="Cô bé tóc mây tím cầm quả dâu"
        crumb="Ôn tập · Flashcards"
        title={page === "filter" ? "Lọc thẻ & thống kê trí nhớ" : "Flashcards ôn đến hạn"}
        sub={`${todayCards}/${state.dailyGoal} thẻ hôm nay · ${dueCount} ôn lại đến hạn · ${flashStats.unseen + flashStats.learning} từ mới/đang học`}
      />
      {page === "study" && (<>
      {deck.length === 0 && (
        <Card className="">
          <CuteEmpty
            title="Chưa có thẻ nào trong bộ lọc này"
            desc={onlyPinned
              ? "Ghim từ khó ở danh sách từ vựng hoặc nút Ghim trên thẻ, rồi quay lại ôn riêng."
              : "Chọn chủ đề hoặc cấp khác để lấy thẻ mới."}
          />
        </Card>
      )}
      <ProgressBar value={(todayCards / Math.max(1, state.dailyGoal)) * 100} tone="amber" />

      {deck.length > 0 && (<>
      <div className="flex flex-nowrap items-center gap-2" aria-label="Voice flashcard">
        <VoiceButton primary label="Nghe từ" wordId={word.id} part="word" repeatCount={loopVoice} />
        <VoiceButton label="Nghe ví dụ" wordId={word.id} part="example" repeatCount={loopVoice} />
        <details className="relative">
          <summary aria-label="Cài đặt voice flashcard" className="btn-pop-soft flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--accent-strong)]">
            <Settings size={19} aria-hidden />
          </summary>
          <div className="absolute right-0 z-20 mt-2 grid w-64 gap-2 rounded-[16px] border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[var(--shadow-lift)]">
            <Chip active={autoVoice} onClick={() => setAutoVoice((v) => !v)}>
              <Volume2 size={15} /> Tự phát voice {autoVoice ? "bật" : "tắt"}
            </Chip>
            <Chip active={topic !== "Tất cả" || level !== "Tất cả" || onlyPinned} onClick={() => go({ name: "flashcards", page: "filter" })}>
              <Layers size={15} /> Lọc thẻ & thống kê
            </Chip>
            <VoiceRepeatSelect
              value={loopVoice}
              onChange={(n) => {
                setLoopVoice(n);
                try { window.localStorage.setItem("flashcard-loop-voice", String(n)); } catch { /* bỏ qua */ }
                stopVocabAudio();
              }}
            />
          </div>
        </details>
      </div>
      <div className="flip-scene h-[360px]">
        <div className={`flip-inner ${flipped ? "flipped" : ""}`}>
          <button type="button" tabIndex={flipped ? -1 : 0} aria-hidden={flipped} aria-label={`Lật thẻ xem nghĩa từ ${word.word}`} onClick={() => setFlipped(true)} className={`flip-face notebook-lines paper-card flex w-full flex-col items-center justify-center gap-2 border-2 border-[var(--border)] bg-[var(--surface)] p-6 text-center ${flipped ? "pointer-events-none" : ""}`}>
            <TopicLevelTags topic={word.topic} level={vocabLevel(word.word)} />
            {cardMap.get(word.id)?.pinned && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--amber-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--amber)]">
                <Pin size={12} /> Từ khó đã ghim
              </span>
            )}
            <span className="rounded-full bg-[var(--accent-soft)] px-5 py-1.5 text-4xl font-bold text-[var(--accent-strong)]">{word.word}</span>
            <span className="text-[var(--dim)]">{word.ipa} (IPA Mỹ) · ({word.pos})</span>
          </button>
          <div
            role="button"
            tabIndex={flipped ? 0 : -1}
            aria-hidden={!flipped}
            aria-label={`Lật lại mặt trước thẻ ${word.word}`}
            onClick={(e) => {
              if ((e.target as HTMLElement).closest("button, a, input, select, textarea")) return;
              setFlipped(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlipped(false); }
            }}
            className={`flip-face flip-back notebook-lines paper-card-alt cursor-pointer border-2 border-[var(--accent)] bg-[var(--surface)] p-5 pl-11 leading-relaxed ${flipped ? "" : "pointer-events-none"}`}
          >
            <p className="text-xl font-bold">
              {word.word} <span className="text-base font-semibold text-[var(--accent-strong)]">— {word.meaning}</span>
            </p>
            <p className="mt-2.5"><strong>Cách dùng:</strong> {word.usage}</p>
            <p className="mt-2.5 rounded-[var(--radius)] bg-[var(--surface-alt)] p-3">
              {word.example}
              <span className="block text-sm text-[var(--dim)]">{word.exampleVi}</span>
            </p>
            <p className="mt-2.5 text-sm"><strong className="text-[var(--red)]">Lỗi hay sai:</strong> {word.mistake}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <GhostBtn
          disabled={pinMut.isPending}
          ariaLabel={cardMap.get(word.id)?.pinned ? `Bỏ ghim từ ${word.word}` : `Ghim từ khó ${word.word}`}
          onClick={() => pinMut.mutate(!cardMap.get(word.id)?.pinned)}
        >
          <Pin size={16} /> {cardMap.get(word.id)?.pinned ? "Bỏ ghim" : "Ghim từ khó"}
        </GhostBtn>
        {flipped && (
          <span className="text-sm text-[var(--dim)]">
            {SRS_BOX_LABEL[cardMap.get(word.id)?.box ?? 0]}
            {cardMap.get(word.id)?.dueDay ? ` · hẹn ôn ${fmtDay(cardMap.get(word.id)!.dueDay!)}` : ""}
          </span>
        )}
      </div>
      {!flipped ? (
        <p className="text-center text-sm font-semibold text-[var(--dim)]">Nhớ nghĩa rồi chạm vào thẻ để lật, sau đó tự chấm mức nhớ.</p>
      ) : (
      <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
        {(
          [
            ["forgot", "Quên", "border-[var(--red)] bg-[var(--red-soft)] text-[var(--red)]"],
            ["hard", "Khó", "border-[var(--amber)] bg-[var(--amber-soft)] text-[var(--amber)]"],
            ["good", "Nhớ", "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-strong)]"],
            ["easy", "Rất nhớ", "border-[var(--green)] bg-[var(--green-soft)] text-[var(--green)]"],
          ] as const
        ).map(([grade, label, cls]) => {
          const next = nextSrsResult(cardMap.get(word.id)?.box ?? 0, grade, today);
          const sub = `ôn lại ${fmtDay(next.dueDay)} · ${next.intervalDays} ngày`;
          return (
          <button
            key={grade}
            type="button"
            disabled={reviewMut.isPending || deck.length === 0}
            onClick={() => reviewMut.mutate(grade)}
            aria-label={`${label} từ ${word.word}, ${sub}`}
            className={`btn-pop-soft min-h-12 rounded-[var(--radius)] border-2 px-1.5 py-2 font-bold sm:px-3 sm:py-2.5 ${cls}`}
          >
            {label}
            <span className="block text-[11px] font-medium leading-tight opacity-80">{sub}</span>
          </button>
          );
        })}
      </div>
      )}
      <p className="text-center text-sm text-[var(--dim)]">
        Thẻ {Math.min(index + 1, deck.length)}/{deck.length} · đã ôn {sessionDone}
      </p>
      </>)}
      </>)}
      {page === "filter" && (
      <Card>
        <h2 className="mb-2.5 font-bold">Lọc thẻ theo bài học chủ đề & cấp độ</h2>
        <TopicLevelFilter
          topic={topic}
          level={level}
          onTopic={(v) => { setTopic(v); setIndex(0); setFlipped(false); }}
          onLevel={(v) => { setLevel(v); setIndex(0); setFlipped(false); }}
          topicCounts={countBy(VOCAB, (w) => w.topic)}
          levelCounts={countBy(topic === "Tất cả" ? VOCAB : VOCAB.filter((w) => w.topic === topic), (w) => vocabLevel(w.word))}
          totalLabel={`${topic === "Tất cả" ? VOCAB.length : VOCAB.filter((w) => w.topic === topic).length} từ`}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <Chip active={onlyPinned} onClick={() => { setOnlyPinned((v) => !v); setIndex(0); }}>
            Chỉ từ khó đã ghim · {pinnedCount}
          </Chip>
          <GhostBtn onClick={() => go({ name: "vocabModes" })}>
            <Shuffle size={16} /> Đổi cách học từ
          </GhostBtn>
          <GhostBtn onClick={() => go({ name: "settings" })}>
            <Download size={16} /> Anki xuất / nhập thẻ
          </GhostBtn>
        </div>
        <h3 className="mb-2 mt-4 font-bold">Thống kê trí nhớ</h3>
        <div className="grid gap-2">
          {SRS_BOX_LABEL.map((label, box) => {
            const count =
              box === 0
                ? VOCAB.filter((w) => (cardMap.get(w.id)?.box ?? 0) === 0).length
                : state.flashcards.filter((c) => c.box === box).length;
            return (
              <div key={label} className="flex items-center gap-3 text-sm">
                <span className="w-36 shrink-0 font-medium sm:w-44">{label}</span>
                <span className="min-w-0 flex-1">
                  <ProgressBar value={(count / VOCAB.length) * 100} tone={box >= 3 ? "green" : "amber"} />
                </span>
                <span className="w-14 shrink-0 text-right font-semibold">{count} từ</span>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[var(--dim)]">
          Lịch hẹn sắp tới:{" "}
          {[1, 2, 3, 7, 14, 30]
            .map((d) => {
              const day = addDays(today, d);
              const count = state.flashcards.filter((c) => c.dueDay === day).length;
              return `${fmtDay(day)}: ${count} từ`;
            })
            .join(" · ")}
          .
        </p>
        <div className="mt-4">
          <PrimaryBtn onClick={() => go({ name: "flashcards", page: "study" })}>Ôn thẻ với bộ lọc này</PrimaryBtn>
        </div>
      </Card>
      )}
      <div className="flex justify-center">
        <GhostBtn onClick={() => go({ name: "vocab" })}>
          <BookOpen size={16} /> Xem danh sách từ vựng
        </GhostBtn>
      </div>
    </div>
  );
}

type VocabMode = "meaning" | "cloze" | "type" | "match" | "translate";

function shuffled<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

function VocabModesView({ go, state, onAttempt, onMistake, modeParam }: ViewProps & { modeParam?: VocabMode }) {
  const queryClient = useQueryClient();
  const today = todaySaigon();
  const [mode, setMode] = useState<VocabMode>(modeParam ?? "meaning");
  useEffect(() => { if (modeParam) setMode(modeParam); }, [modeParam]);
  const [topic, setTopic] = useState("Tất cả");
  const [level, setLevel] = useState("Tất cả");
  const [scope, setScope] = useState<"all" | "due" | "pinned" | "mistakes">("all");
  const [round, setRound] = useState(1);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [typed, setTyped] = useState("");
  const [typedResult, setTypedResult] = useState<null | { ok: boolean; pct: number }>(null);
  const [score, setScore] = useState(0);
  const [matchWord, setMatchWord] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [matchWrong, setMatchWrong] = useState<string | null>(null);
  const cardMap = new Map(state.flashcards.map((c) => [c.wordId, c]));
  const mistakeWords = new Set(
    state.mistakes
      .filter((m) => m.source.startsWith("Từ vựng") && !m.resolved)
      .map((m) => m.correctAnswer.toLowerCase()),
  );

  const pool = VOCAB.filter((w) => {
    const c = cardMap.get(w.id);
    const due = !c || !c.known || isReviewDue(c, today);
    return (
      (topic === "Tất cả" || w.topic === topic) &&
      (level === "Tất cả" || vocabLevel(w.word) === level) &&
      (scope === "all" ||
        (scope === "due" && due) ||
        (scope === "pinned" && c?.pinned) ||
        (scope === "mistakes" && mistakeWords.has(w.word.toLowerCase())))
    );
  });
  const roundSize = mode === "match" ? 6 : 10;
  const items = useMemo(
    () => shuffled(pool, round * 7 + mode.length).slice(0, roundSize),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [round, mode, topic, level, scope],
  );
  const item = items[Math.min(index, Math.max(0, items.length - 1))];
  const options = useMemo(() => {
    if (!item) return [];
    const others = shuffled(
      VOCAB.filter((w) => w.id !== item.id),
      round * 13 + index,
    ).slice(0, 3);
    return shuffled([item, ...others], round * 17 + index);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item?.id, round, index]);
  const matchMeanings = useMemo(
    () => shuffled(items, round * 19),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [round, mode, topic, level, scope],
  );

  const reviewMut = useMutation({
    mutationFn: (args: { wordId: string; ok: boolean }) =>
      api.reviewFlashcard({
        wordId: args.wordId,
        known: args.ok,
        grade: args.ok ? "good" : "forgot",
        day: today,
        dueDay: nextSrsResult(cardMap.get(args.wordId)?.box ?? 0, args.ok ? "good" : "forgot", today).dueDay,
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });
  const pinMut = useMutation({
    mutationFn: (wordId: string) => api.togglePinWord({ wordId, pinned: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  const resetRound = (nextMode?: VocabMode) => {
    if (nextMode) setMode(nextMode);
    setRound((r) => r + 1);
    setIndex(0);
    setSelected(null);
    setTyped("");
    setTypedResult(null);
    setScore(0);
    setMatched(new Set());
    setMatchWord(null);
    setMatchWrong(null);
  };

  const record = (word: (typeof VOCAB)[number], ok: boolean, userAnswer: string) => {
    if (ok) setScore((s) => s + 1);
    reviewMut.mutate({ wordId: word.id, ok });
    if (!ok) {
      onMistake({
        source: `Từ vựng · ${word.topic} · ${vocabLevel(word.word)}`,
        question: `${word.word} (${word.pos}) nghĩa là gì? Ví dụ: ${word.example}`,
        correctAnswer: word.word,
        userAnswer,
        explain: `${word.word} = ${word.meaning}. Cách dùng: ${word.usage}. Lỗi hay sai: ${word.mistake}`,
      });
    }
  };

  const nextItem = () => {
    if (index + 1 >= items.length) {
      onAttempt("vocab", `Từ vựng · ${mode} · ${topic} · ${level}`, score, items.length);
      resetRound();
    } else {
      setIndex(index + 1);
      setSelected(null);
      setTyped("");
      setTypedResult(null);
    }
  };

  const speakWord = (word: (typeof VOCAB)[number]) => {
    playVocabAudio(word.id, "word");
  };

  const clozeSentence = item
    ? item.example.replace(new RegExp(item.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), "___")
    : "";

  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5">
      <PageHead
        crumb="Từ vựng · Nhiều cách học"
        title={modeParam ? ({ meaning: "Trắc nghiệm nghĩa", cloze: "Điền khuyết vào câu", type: "Gõ từ theo nghĩa", match: "Ghép nghĩa", translate: "Dịch ví dụ Việt → Anh" } as Record<VocabMode, string>)[mode] : "Học từ vựng nhiều cách"}
        sub={undefined}
      />
      {!modeParam && (
        <nav className="grid gap-2.5 sm:grid-cols-2" aria-label="Chọn cách học từ vựng">
          <NavCard title="Trắc nghiệm nghĩa" desc="Chọn nghĩa đúng của từ" icon={<CheckCircle2 size={20} />} bg="var(--sky)" onClick={() => go({ name: "vocabModes", mode: "meaning" })} />
          <NavCard title="Điền khuyết vào câu" desc="Điền từ còn thiếu trong câu ví dụ" icon={<PenLine size={20} />} bg="var(--mint)" onClick={() => go({ name: "vocabModes", mode: "cloze" })} />
          <NavCard title="Gõ từ theo nghĩa" desc="Nhìn nghĩa tiếng Việt, gõ từ tiếng Anh" icon={<MessageSquareText size={20} />} bg="var(--butter)" onClick={() => go({ name: "vocabModes", mode: "type" })} />
          <NavCard title="Ghép nghĩa" desc="Ghép từ tiếng Anh với nghĩa tiếng Việt" icon={<Shuffle size={20} />} bg="var(--lilac)" onClick={() => go({ name: "vocabModes", mode: "match" })} />
          <NavCard title="Dịch ví dụ Việt → Anh" desc="Dịch câu ví dụ, chấm theo từng từ" icon={<Library size={20} />} bg="var(--accent-soft)" onClick={() => go({ name: "vocabModes", mode: "translate" })} />
        </nav>
      )}
      {modeParam && (<>

      <FilterDetails label={topic !== "Tất cả" || level !== "Tất cả" || scope !== "all" ? `Lọc · ${topic} · ${level}` : "Lọc"}>
        <TopicLevelFilter
          topic={topic}
          level={level}
          onTopic={(v) => {
            setTopic(v);
            resetRound();
          }}
          onLevel={(v) => {
            setLevel(v);
            resetRound();
          }}
          topicCounts={countBy(VOCAB, (w) => w.topic)}
          levelCounts={countBy(topic === "Tất cả" ? VOCAB : VOCAB.filter((w) => w.topic === topic), (w) => vocabLevel(w.word))}
          totalLabel={`${topic === "Tất cả" ? VOCAB.length : VOCAB.filter((w) => w.topic === topic).length} từ`}
        />
        <div className="mt-3 flex flex-wrap gap-2" aria-label="Chọn nhóm từ để ôn">
          {(
            [
              ["all", "Tất cả từ"],
              ["due", "Đến hạn ôn"],
              ["pinned", "Từ khó đã ghim"],
              ["mistakes", "Ôn lỗi từ vựng"],
            ] as const
          ).map(([value, label]) => (
            <Chip
              key={value}
              active={scope === value}
              onClick={() => {
                setScope(value);
                resetRound();
              }}
            >
              {label}
            </Chip>
          ))}
        </div>
        <p className="text-sm text-[var(--dim)]">{pool.length} từ · lượt {roundSize} từ · điểm {score}</p>
      </FilterDetails>

      {items.length === 0 || !item ? (
        <Card>
          <p className="font-semibold">Chưa có từ nào trong nhóm này.</p>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            {scope === "pinned"
              ? "Ghim từ khó ở danh sách từ vựng hoặc Flashcards, rồi quay lại ôn riêng."
              : scope === "mistakes"
                ? "Chưa có lỗi từ vựng nào đang chờ ôn. Làm sai ở các cách học trên sẽ tự gom vào đây."
                : "Chọn chủ đề, cấp hoặc nhóm khác."}
          </p>
        </Card>
      ) : mode === "match" ? (
        <Card>
          <h2 className="mb-1 text-lg font-bold">Ghép từ với nghĩa đúng</h2>
          <p className="mb-4 text-sm text-[var(--dim)]">
            Bấm một từ tiếng Anh rồi bấm nghĩa tiếng Việt của nó. Ghép đúng {matched.size}/{items.length} cặp.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid content-start gap-2">
              {items.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  disabled={matched.has(w.id)}
                  aria-pressed={matchWord === w.id}
                  onClick={() => {
                    setMatchWord(w.id);
                    setMatchWrong(null);
                  }}
                  className={`min-h-12 rounded-[var(--radius)] border px-3 py-2.5 text-left font-semibold transition ${
                    matched.has(w.id)
                      ? "border-[var(--green)] bg-[var(--green-soft)] text-[var(--green)]"
                      : matchWord === w.id
                        ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                        : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
                  }`}
                >
                  {w.word} <span className="text-sm font-normal text-[var(--dim)]">({w.pos})</span>
                </button>
              ))}
            </div>
            <div className="grid content-start gap-2">
              {matchMeanings.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  disabled={matched.has(w.id) || !matchWord}
                  onClick={() => {
                    const chosen = items.find((x) => x.id === matchWord);
                    if (!chosen) return;
                    if (chosen.id === w.id) {
                      const next = new Set(matched).add(w.id);
                      setMatched(next);
                      setMatchWord(null);
                      record(w, true, w.meaning);
                      if (next.size >= items.length) {
                        onAttempt("vocab", `Từ vựng · ghép nghĩa · ${topic} · ${level}`, items.length, items.length);
                      }
                    } else {
                      setMatchWrong(w.id);
                      record(chosen, false, w.meaning);
                    }
                  }}
                  className={`min-h-12 rounded-[var(--radius)] border px-3 py-2.5 text-left transition ${
                    matched.has(w.id)
                      ? "border-[var(--green)] bg-[var(--green-soft)] text-[var(--green)]"
                      : matchWrong === w.id
                        ? "border-[var(--red)] bg-[var(--red-soft)] text-[var(--red)]"
                        : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
                  }`}
                >
                  {w.meaning}
                </button>
              ))}
            </div>
          </div>
          {matchWrong && (
            <p role="alert" className="mt-3 font-medium text-[var(--red)]">
              Chưa đúng cặp này. Từ đó đã lưu vào Ôn lỗi, thử nghĩa khác.
            </p>
          )}
          {matched.size >= items.length && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <p role="status" className="font-bold text-[var(--green)]">
                Ghép xong {items.length}/{items.length} cặp.
              </p>
              <PrimaryBtn onClick={() => resetRound()}>Lượt ghép mới</PrimaryBtn>
            </div>
          )}
        </Card>
      ) : (
        <Card>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <TopicLevelTags topic={item.topic} level={vocabLevel(item.word)} />
            <span className="text-sm font-semibold text-[var(--dim)]">
              Từ {index + 1}/{items.length}
            </span>
          </div>

          {mode === "meaning" && (
            <>
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-3xl font-bold">{item.word}</p>
                <span className="text-[var(--dim)]">
                  {item.ipa} · ({item.pos})
                </span>
                <GhostBtn onClick={() => speakWord(item)} ariaLabel={`Nghe phát âm từ ${item.word}`}>
                  <Volume2 size={16} /> Nghe phát âm
                </GhostBtn>
                <GhostBtn onClick={() => pinMut.mutate(item.id)} ariaLabel={`Ghim từ khó ${item.word}`}>
                  <Pin size={16} /> Ghim từ khó
                </GhostBtn>
              </div>
              <p className="mb-3 mt-2 font-medium">Từ này nghĩa là gì?</p>
              <div className="grid gap-2" role="radiogroup" aria-label="Chọn nghĩa đúng">
                {options.map((opt, i) => {
                  const isSel = selected === i;
                  const isRight = selected !== null && opt.id === item.id;
                  const isWrong = isSel && opt.id !== item.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={isSel}
                      disabled={selected !== null}
                      onClick={() => {
                        setSelected(i);
                        record(item, opt.id === item.id, opt.meaning);
                      }}
                      className={`flex min-h-12 items-center gap-3 rounded-[var(--radius)] border px-4 py-2.5 text-left transition ${
                        isRight
                          ? "border-[var(--green)] bg-[var(--green-soft)]"
                          : isWrong
                            ? "border-[var(--red)] bg-[var(--red-soft)]"
                            : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
                      }`}
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold">
                        {LETTERS[i]}
                      </span>
                      {opt.meaning}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {mode === "cloze" && (
            <>
              <div className="flex items-start justify-between gap-3">
                <p className="text-lg font-medium leading-relaxed">{clozeSentence}</p>
                <SpeakBlankButton
                  question={clozeSentence}
                  answerText={item.word}
                  checked={selected !== null}
                  index={index}
                />
              </div>
              <p className="mb-3 mt-1.5 text-sm text-[var(--dim)]">
                Chọn từ điền vào chỗ trống. Bấm Nghe câu: tới chỗ trống có tiếng bíp.
              </p>
              <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Chọn từ điền vào chỗ trống">
                {options.map((opt, i) => {
                  const isSel = selected === i;
                  const isRight = selected !== null && opt.id === item.id;
                  const isWrong = isSel && opt.id !== item.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={isSel}
                      disabled={selected !== null}
                      onClick={() => {
                        setSelected(i);
                        record(item, opt.id === item.id, opt.word);
                      }}
                      className={`min-h-12 rounded-[var(--radius)] border px-4 py-2.5 text-left font-semibold transition ${
                        isRight
                          ? "border-[var(--green)] bg-[var(--green-soft)]"
                          : isWrong
                            ? "border-[var(--red)] bg-[var(--red-soft)]"
                            : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
                      }`}
                    >
                      {LETTERS[i]}. {opt.word}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {(mode === "type" || mode === "translate") && (
            <>
              {mode === "type" ? (
                <>
                  <p className="text-lg font-medium leading-relaxed">
                    Nghĩa: <strong>{item.meaning}</strong> ({item.pos})
                  </p>
                  <p className="mt-1 text-sm text-[var(--dim)]">
                    Gợi ý: {item.ipa} · bắt đầu bằng chữ “{item.word[0]}” · {item.word.length} chữ cái.
                    Cách dùng: {item.usage}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-lg font-medium leading-relaxed">
                    Dịch sang tiếng Anh: <strong>{item.exampleVi}</strong>
                  </p>
                  <p className="mt-1 text-sm text-[var(--dim)]">
                    Câu mẫu dùng từ “{item.word}” ({item.meaning}). Gõ cả câu, đúng từ 70% số từ là qua.
                  </p>
                </>
              )}
              <label className="mt-3.5 block">
                <span className="mb-1.5 block text-sm font-semibold">
                  {mode === "type" ? "Từ tiếng Anh" : "Câu tiếng Anh của bạn"}
                </span>
                <input
                  {...FIELDS.recordMistake.userAnswer}
                  value={typed}
                  disabled={typedResult !== null}
                  onChange={(e) => setTyped(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && typed.trim() && !typedResult) {
                      const ok =
                        mode === "type"
                          ? typed.trim().toLowerCase() === item.word.toLowerCase()
                          : wordDiff(item.example, typed).pct >= 70;
                      const pct = mode === "type" ? (ok ? 100 : 0) : wordDiff(item.example, typed).pct;
                      setTypedResult({ ok, pct });
                      record(item, ok, typed.trim());
                    }
                  }}
                  placeholder={mode === "type" ? "Type the word..." : "Type your sentence..."}
                  aria-label={mode === "type" ? "Gõ từ tiếng Anh" : "Gõ câu dịch tiếng Anh"}
                  className="min-h-12 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5"
                />
              </label>
              {!typedResult && (
                <div className="mt-3">
                  <PrimaryBtn
                    disabled={!typed.trim()}
                    onClick={() => {
                      const ok =
                        mode === "type"
                          ? typed.trim().toLowerCase() === item.word.toLowerCase()
                          : wordDiff(item.example, typed).pct >= 70;
                      const pct = mode === "type" ? (ok ? 100 : 0) : wordDiff(item.example, typed).pct;
                      setTypedResult({ ok, pct });
                      record(item, ok, typed.trim());
                    }}
                  >
                    Kiểm tra
                  </PrimaryBtn>
                </div>
              )}
            </>
          )}

          {(selected !== null || typedResult) && (
            <div role="status" className="mt-4 rounded-[var(--radius)] bg-[var(--surface-alt)] p-4 leading-relaxed">
              <p className="font-bold">
                {item.word} {item.ipa} ({item.pos}) — {item.meaning}
              </p>
              <p className="mt-1.5">
                <strong>Cách dùng / collocation:</strong> {item.usage}
              </p>
              <p className="mt-1.5">
                <strong>Ví dụ:</strong> {item.example}
                <span className="block text-sm text-[var(--dim)]">{item.exampleVi}</span>
              </p>
              <p className="mt-1.5 text-sm">
                <strong className="text-[var(--red)]">Lỗi hay sai:</strong> {item.mistake}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <PrimaryBtn onClick={nextItem}>
                  {index + 1 >= items.length ? "Hoàn thành lượt & học lượt mới" : "Từ tiếp theo"}
                  <ChevronRight size={16} />
                </PrimaryBtn>
                <GhostBtn onClick={() => speakWord(item)} ariaLabel={`Nghe phát âm từ ${item.word}`}>
                  <Volume2 size={16} /> Nghe phát âm
                </GhostBtn>
                <GhostBtn onClick={() => pinMut.mutate(item.id)} ariaLabel={`Ghim từ khó ${item.word}`}>
                  <Pin size={16} /> Ghim từ khó
                </GhostBtn>
              </div>
            </div>
          )}
        </Card>
      )}
      </>)}
    </div>
  );
}

function TranslateView(props: ViewProps & { initialTenseId?: string }) {
  const { go, onAttempt, onMistake, showToast } = props;
  const [tenseId, setTenseId] = useState(props.initialTenseId ?? "all");
  useEffect(() => { if (props.initialTenseId) { setTenseId(props.initialTenseId); setIndex(0); } }, [props.initialTenseId]);
  const pool = useMemo(
    () =>
      TENSES.filter((t) => tenseId === "all" || t.id === tenseId).flatMap((t) =>
        t.translations.map((item) => ({ ...item, tense: t })),
      ),
    [tenseId],
  );
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ correct: boolean; feedback: string; sample: string } | null>(null);
  const [showSample, setShowSample] = useState(false);
  const item = pool[Math.min(index, pool.length - 1)] ?? pool[0]!;

  const gradeMut = useMutation({
    mutationFn: () =>
      api.gradeTranslation({
        vietnamese: item.vi,
        student: text.trim(),
        structure: `${item.tense.en} (${item.tense.formula.aff})`,
        sample: item.sample,
      }),
    onSuccess: (r) => {
      setResult(r);
      onAttempt("translate", `Dịch Việt → Anh: ${item.tense.en}`, r.correct ? 1 : 0, 1);
      if (!r.correct) {
        onMistake({
          source: `Dịch Việt → Anh · ${item.tense.en}`,
          question: item.vi,
          correctAnswer: r.sample,
          userAnswer: text.trim(),
          explain: r.feedback,
        });
      }
    },
    onError: () => {
      setResult({
        correct: false,
        feedback: "Chưa chấm tự động được lúc này. Đối chiếu với câu mẫu bên dưới.",
        sample: item.sample,
      });
      showToast("Chấm tự động chưa chạy, đã hiện câu mẫu");
    },
  });

  const next = () => {
    setIndex((i) => (i + 1) % pool.length);
    setText("");
    setResult(null);
    setShowSample(false);
    setError("");
  };

  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5">
      <PageHead
        crumb="Kiến thức · Luyện dịch"
        title={props.initialTenseId ? `Dịch Việt → Anh · ${tenseId === "all" ? "Tất cả các thì" : TENSES.find((t) => t.id === tenseId)?.vi ?? ""}` : "Dịch Việt → Anh"}
        sub={undefined}
      />
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Ngữ pháp và dịch">
        <Chip active={false} onClick={() => go({ name: "grammar" })}>12 thì</Chip>
        <Chip active onClick={() => {}}>Dịch Việt → Anh</Chip>
        <Chip active={false} onClick={() => go({ name: "chapters", scope: "grammar" })}>Chuyên đề Part 5-6</Chip>
      </div>
      {!props.initialTenseId && (
        <nav className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Chọn thì để luyện dịch">
          <NavCard title="Tất cả các thì" desc="Trộn câu dịch của cả 12 thì" icon={<Shuffle size={20} />} bg="var(--accent-soft)" onClick={() => go({ name: "translate", tenseId: "all" })} />
          {TENSES.map((t) => (
            <NavCard key={t.id} title={t.vi} desc={`${t.en} · ${t.formula.aff}`} meta={`${t.translations.length} câu`} icon={<MessageSquareText size={20} />} onClick={() => go({ name: "translate", tenseId: t.id })} />
          ))}
        </nav>
      )}
      {props.initialTenseId && (<>

      <Card>
        <p className="text-sm font-semibold text-[var(--accent-strong)]">
          {item.tense.en} · {item.tense.formula.aff}
        </p>
        <p className="mt-2 text-lg font-medium leading-relaxed">{item.vi}</p>
        <p className="mt-1 text-sm text-[var(--dim)]">Gợi ý: {item.hint}</p>
        <label className="mt-4 block">
          <span className="mb-1.5 block text-sm font-semibold">Câu tiếng Anh</span>
          <textarea
            {...FIELDS.gradeTranslation.student}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError("");
            }}
            rows={3}
            placeholder="Write your sentence here..."
            className="w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3.5 leading-relaxed"
          />
        </label>
        {error && <p role="alert" className="mt-1.5 text-sm font-medium text-[var(--red)]">{error}</p>}
        <div className="mt-3.5 flex flex-wrap gap-2">
          <PrimaryBtn
            disabled={gradeMut.isPending}
            onClick={() => {
              if (!text.trim()) {
                setError("Viết câu dịch trước rồi bấm Kiểm tra.");
                return;
              }
              gradeMut.mutate();
            }}
          >
            {gradeMut.isPending ? "Đang chấm..." : "Kiểm tra"}
          </PrimaryBtn>
          <GhostBtn onClick={() => setShowSample((s) => !s)}>
            {showSample ? "Ẩn câu mẫu" : "Xem câu mẫu"}
          </GhostBtn>
          <GhostBtn onClick={next}>
            Câu tiếp theo <ChevronRight size={16} />
          </GhostBtn>
        </div>
        {showSample && !result && (
          <p className="mt-3.5 rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5">
            <strong>Câu mẫu:</strong> {item.sample}
          </p>
        )}
        {result && (
          <div
            role="status"
            className={`mt-3.5 rounded-[var(--radius)] p-4 leading-relaxed ${result.correct ? "bg-[var(--green-soft)]" : "bg-[var(--amber-soft)]"}`}
          >
            <p className={`font-bold ${result.correct ? "text-[var(--green)]" : "text-[var(--amber)]"}`}>
              {result.correct ? "Đúng rồi." : "Chưa đúng, sửa một chút."}
            </p>
            <p className="mt-1">{result.feedback}</p>
            <p className="mt-2"><strong>Câu mẫu:</strong> {result.sample}</p>
          </div>
        )}
        <p className="mt-3.5 text-sm text-[var(--dim)]">Câu {Math.min(index + 1, pool.length)}/{pool.length} trong nhóm này.</p>
      </Card>
      </>)}
    </div>
  );
}


// Theme Notes Part 1 theo cấu trúc sách luyện TOEIC: House / Workplace /
// Businesses / Public Places, Words & Expressions kèm cách dùng, ảnh người
// thật, bài đúng/sai từng câu trước khi vào mini-test 4 đáp án nghe như thi.
// ---------- Luyện tập đa kỹ năng theo Part + Todo list ----------
// Mỗi Part luyện liên kết nhiều kỹ năng trên cùng dữ liệu của Part đó:
// từ vựng/cụm, nghe, điền khuyết, dictation, trắc nghiệm thi thật, dịch,
// nói/ghi âm, ôn lỗi. Ghi rõ kỹ năng chính/phụ cho từng chế độ.

const MODE_DEFS: { id: PartMode; label: string; main: string; sub: string }[] = [
  { id: "exam", label: "Thi thật trắc nghiệm", main: "Kỹ năng chính của Part", sub: "Bấm giờ tự quản · transcript sau khi nộp" },
  { id: "vocab", label: "Từ vựng / cụm từ", main: "Từ vựng trong Part", sub: "Cách dùng · ví dụ · ghim ôn SRS" },
  { id: "cloze", label: "Đục lỗ điền từ", main: "Ngữ pháp + từ vựng", sub: "Nghe/đọc ngữ cảnh rồi chọn từ" },
  { id: "dictation", label: "Nghe điền / Dictation", main: "Nghe chi tiết", sub: "Chấm diff từng từ · gợi ý dần" },
  { id: "translate", label: "Dịch Việt → Anh", main: "Dịch cấu trúc câu", sub: "Từ vựng của Part · chấm AI" },
  { id: "speaking", label: "Nói / ghi âm", main: "Phát âm câu mẫu", sub: "Chấm % từ nhận diện đúng · đọc lại tới 80%" },
  { id: "review", label: "Ôn lỗi của Part", main: "Ôn lỗi sai", sub: "Câu sai đã lưu · làm lại" },
];

function partSentences(part: Part): { text: string; audio?: string; groupId: string }[] {
  const out: { text: string; audio?: string; groupId: string }[] = [];
  for (const g of part.groups) {
    const source = g.transcript ?? g.passage ?? "";
    const cleaned = source
      .replace(/^(Woman|Man):/gm, "")
      .replace(/\b[A-D]\.\s/g, "")
      .replace(/\(\d\)\s*___/g, "___");
    for (const raw of cleaned.split(/(?<=[.!?])\s+/)) {
      const text = raw.trim().replace(/\s+/g, " ");
      const words = text.split(/\s+/).filter(Boolean);
      if (words.length >= 5 && words.length <= 22 && /^[A-Z"']/.test(text) && !text.includes("___")) {
        out.push({ text, audio: g.audio, groupId: g.id });
      }
    }
    if (part.num <= 2) {
      for (const q of g.questions) {
        const correct = q.options[q.answer];
        if (correct && correct.split(/\s+/).length >= 4) {
          out.push({ text: correct, audio: g.audio, groupId: g.id });
        }
      }
    }
  }
  const seen = new Set<string>();
  return out.filter((s) => {
    if (seen.has(s.text)) return false;
    seen.add(s.text);
    return true;
  });
}

function partVocab(part: Part) {
  const haystack = part.groups
    .map((g) => `${g.transcript ?? ""} ${g.passage ?? ""} ${g.questions.map((q) => `${q.q} ${q.options.join(" ")}`).join(" ")}`)
    .join(" ")
    .toLowerCase();
  return VOCAB.filter((w) => {
    const needle = w.word.toLowerCase();
    return new RegExp(`\\b${needle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`).test(haystack);
  });
}

// Audio chế độ thi: nghe đúng một lượt, không tua/lặp; nộp bài xong mới mở controls.
function ExamAudio({ src, label, unlocked }: { src: string; label: string; unlocked: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [played, setPlayed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    setPlayed(false);
    setPlaying(false);
    setProgress(0);
  }, [src]);
  if (unlocked) {
    return <audio controls preload="none" src={src} className="w-full" aria-label={label} />;
  }
  return (
    <div className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-3">
      <audio
        ref={audioRef}
        preload="none"
        src={src}
        aria-label={label}
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          if (el.duration > 0) setProgress((el.currentTime / el.duration) * 100);
        }}
        onEnded={() => setPlaying(false)}
      />
      <div className="flex flex-wrap items-center gap-3">
        <PrimaryBtn
          disabled={played}
          onClick={() => {
            setPlaying(true);
            void audioRef.current?.play().then(() => setPlayed(true)).catch(() => { setPlaying(false); setPlayed(false); });
          }}
        >
          <Play size={17} /> {played ? (playing ? "Đang phát (1 lượt thi)" : "Đã nghe 1 lượt") : "Nghe 1 lượt như phòng thi"}
        </PrimaryBtn>
        <span className="text-sm text-[var(--dim)]">
          Chế độ thi: không tua, không nghe lại. Nộp bài xong mở lại để đối chiếu transcript.
        </span>
      </div>
      <div className="mt-2.5">
        <ProgressBar value={progress} />
      </div>
    </div>
  );
}

function RecordSentence({ sentence, onAttempt }: { sentence: string; onAttempt: ViewProps["onAttempt"] }) {
  const [recording, setRecording] = useState(false);
  const [recordUrl, setRecordUrl] = useState<string | null>(null);
  const [heard, setHeard] = useState("");
  const heardRef = useRef("");
  const [error, setError] = useState("");
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);
  const supported =
    typeof window !== "undefined" && ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);
  const diff = heard ? wordDiff(sentence, heard) : null;

  useEffect(() => {
    setHeard("");
    heardRef.current = "";
    setRecordUrl(null);
    setError("");
  }, [sentence]);

  const start = async () => {
    setError("");
    setHeard("");
    heardRef.current = "";
    setRecordUrl(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setRecordUrl(URL.createObjectURL(new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" })));
      };
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
      if (supported) {
        const Ctor = (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
          .SpeechRecognition ??
          (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;
        if (Ctor) {
          const rec = new Ctor() as {
            lang: string; interimResults: boolean; continuous: boolean;
            onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
            onerror: (() => void) | null; start: () => void; stop: () => void;
          };
          rec.lang = "en-US";
          rec.interimResults = true;
          rec.continuous = true;
          rec.onresult = (e) => {
            let text = "";
            for (let i = 0; i < e.results.length; i++) {
              const alt = e.results[i]?.[0];
              if (alt) text += `${alt.transcript} `;
            }
            heardRef.current = text.trim();
            setHeard(heardRef.current);
          };
          rec.onerror = () => {};
          try {
            rec.start();
            recognitionRef.current = rec;
          } catch {
            recognitionRef.current = null;
          }
        }
      }
    } catch {
      setError("Chưa mở được micro. Hãy cho phép trình duyệt dùng micro rồi thử lại nhé.");
    }
  };

  const stop = () => {
    recorderRef.current?.stop();
    recognitionRef.current?.stop();
    setRecording(false);
    window.setTimeout(() => {
      const current = heardRef.current;
      if (current) {
        const result = wordDiff(sentence, current);
        onAttempt("speaking-practice", `Luyện nói Part: ${sentence.slice(0, 40)}...`, result.pct, 100);
      }
    }, 600);
  };

  return (
    <div className="mt-4">
      {!supported && (
        <p className="mb-3 rounded-[var(--radius)] bg-[var(--amber-soft)] px-3.5 py-2.5 text-sm text-[var(--amber)]">
          Trình duyệt chưa hỗ trợ nhận diện giọng nói. Vẫn ghi âm/nghe lại được; chấm % tự động cần Chrome/Edge mới.
          Điểm % ở đây là tỉ lệ từ máy nhận diện khớp câu mẫu, không phải điểm phát âm từng âm vị.
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {!recording ? (
          <PrimaryBtn onClick={() => void start()}>
            <Mic size={17} /> Ghi âm đọc câu này
          </PrimaryBtn>
        ) : (
          <button
            type="button"
            onClick={stop}
            className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius)] bg-[var(--red)] px-5 py-2.5 font-semibold text-white"
          >
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-white" /> Đang ghi... bấm để dừng
          </button>
        )}
      </div>
      {error && <p role="alert" className="mt-2 font-medium text-[var(--red)]">{error}</p>}
      {recordUrl && (
        <div className="mt-3">
          <p className="mb-1.5 text-sm font-semibold">Nghe lại giọng của bạn</p>
          <audio controls src={recordUrl} className="w-full" aria-label="Bản ghi giọng nói" />
        </div>
      )}
      {heard && diff && (
        <div role="status" className="mt-3 rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5 leading-relaxed">
          <p className={`font-bold ${diff.pct >= 80 ? "text-[var(--green)]" : "text-[var(--red)]"}`}>
            Máy nhận diện khớp {diff.pct}% số từ{diff.pct >= 80 ? " — đạt ngưỡng 80%." : " — chưa đạt 80%, đọc lại từ tô đỏ rồi ghi âm lại."}
          </p>
          <p className="mt-1.5 text-sm text-[var(--dim)]">Máy nghe được: {heard}</p>
          <p className="mt-2 text-lg">
            {diff.words.map((w, i) => (
              <span key={i} className={diff.matched[i] ? "text-[var(--green)]" : "font-semibold text-[var(--red)] underline decoration-2"}>
                {w}{" "}
              </span>
            ))}
          </p>
        </div>
      )}
    </div>
  );
}

function PartModePractice(props: ViewProps & { part: Part; mode: PartMode }) {
  const { part, mode, go, state, onAttempt, onMistake } = props;
  const sentences = useMemo(() => partSentences(part), [part]);
  const vocab = useMemo(() => partVocab(part), [part]);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [typedTranslate, setTypedTranslate] = useState("");
  const [checked, setChecked] = useState(false);
  const [hint, setHint] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [gradeResult, setGradeResult] = useState<{ correct: boolean; feedback: string; sample: string } | null>(null);
  const [grading, setGrading] = useState(false);

  useEffect(() => {
    setIndex(0);
    setTyped("");
    setTypedTranslate("");
    setChecked(false);
    setHint(0);
    setSelected(null);
    setGradeResult(null);
  }, [part.id, mode]);

  const def = MODE_DEFS.find((m) => m.id === mode) ?? MODE_DEFS[0]!;
  const next = (total: number) => {
    setIndex((i) => (i + 1) % Math.max(1, total));
    setTyped("");
    setTypedTranslate("");
    setChecked(false);
    setHint(0);
    setSelected(null);
    setGradeResult(null);
  };

  const header = (
    <div className="mb-3">
      <h2 className="text-lg font-bold">{def.label} — Part {part.num}</h2>
      <p className="mt-0.5 text-sm text-[var(--dim)]">
        Kỹ năng chính: <strong className="text-[var(--text)]">{def.main}</strong> · Phụ: {def.sub}
      </p>
    </div>
  );

  if (mode === "vocab") {
    const words = vocab.slice(0, 40);
    return (
      <Card>
        {header}
        <p className="mb-3 text-sm text-[var(--dim)]">{vocab.length} từ hay gặp ở Part {part.num}.</p>
        <div className="mb-4 flex flex-wrap gap-2">
          <PrimaryBtn onClick={() => go({ name: "flashcards" })}>Ôn flashcards SRS</PrimaryBtn>
          <GhostBtn onClick={() => go({ name: "vocabModes" })}>Nhiều cách học từ vựng</GhostBtn>
          <GhostBtn onClick={() => go({ name: "vocabDictation" })}>Nghe viết từ vựng</GhostBtn>
        </div>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {words.map((w) => (
            <li key={w.id} className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5">
              <p className="font-bold">{w.word} <span className="text-sm font-normal text-[var(--dim)]">{w.pos} · {w.ipa}</span></p>
              <p className="mt-0.5 font-medium">{w.meaning}</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">Cách dùng: {w.usage}</p>
              <p className="mt-1 text-sm leading-relaxed">{w.example}</p>
              <p className="text-sm text-[var(--dim)]">{w.exampleVi}</p>
              <p className="mt-1 text-sm text-[var(--amber)]">Lỗi hay sai: {w.mistake}</p>
            </li>
          ))}
        </ul>
        {words.length === 0 && <p className="text-sm text-[var(--dim)]">Chưa trích được từ vựng cho Part này, vào mục Từ vựng TOEIC học theo chủ đề.</p>}
      </Card>
    );
  }

  if (mode === "review") {
    const mine = state.mistakes.filter((m) => m.source.startsWith(`Part ${part.num}`) && !m.resolved);
    return (
      <Card>
        {header}
        {mine.length === 0 ? (
          <p className="leading-relaxed text-[var(--dim)]">
            Chưa có lỗi sai nào của Part {part.num} đang chờ ôn. Làm một bài thi thật, câu sai sẽ tự gom vào đây.
          </p>
        ) : (
          <ul className="grid gap-2.5">
            {mine.map((m) => (
              <li key={m.id} className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5 leading-relaxed">
                <p className="font-medium">{m.question}</p>
                <p className="mt-1 text-sm"><span className="text-[var(--red)]">Đã chọn: {m.userAnswer}</span> · <span className="font-semibold text-[var(--green)]">Đúng: {m.correctAnswer}</span></p>
                <p className="mt-1 text-sm text-[var(--dim)]">{m.explain}</p>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          <PrimaryBtn onClick={() => go({ name: "mistakes" })}>Mở Ôn lại lỗi sai</PrimaryBtn>
          <GhostBtn onClick={() => go({ name: "grammar" })}>Ôn ngữ pháp liên quan</GhostBtn>
        </div>
      </Card>
    );
  }

  if (mode === "translate") {
    const items = vocab.length > 0 ? vocab : VOCAB.slice(0, 20);
    const item = items[index % items.length]!;
    return (
      <Card>
        {header}
        <p className="text-sm font-semibold text-[var(--accent-strong)]">Câu {index % items.length + 1}/{items.length} · từ khóa: {item.word} ({item.meaning})</p>
        <p className="mt-2 text-lg font-medium leading-relaxed">Dịch sang tiếng Anh: “{item.exampleVi}”</p>
        <p className="mt-1 text-sm text-[var(--dim)]">Cách dùng cần nhớ: {item.usage}</p>
        <label className="mt-4 block text-sm font-semibold" htmlFor="part-translate-input">Câu dịch của bạn</label>
        <textarea
          id="part-translate-input"
          {...FIELDS.gradeTranslation.student}
          value={typedTranslate}
          onChange={(e) => setTypedTranslate(e.target.value)}
          rows={3}
          className="mt-1.5 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3"
          placeholder="Write your English sentence here..."
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <PrimaryBtn
            disabled={!typedTranslate.trim() || grading}
            onClick={async () => {
              setGrading(true);
              try {
                const result = await api.gradeTranslation({
                  vietnamese: item.exampleVi,
                  student: typedTranslate.trim(),
                  structure: item.usage,
                  sample: item.example,
                });
                setGradeResult(result);
                onAttempt(`part${part.num}-translate`, `Dịch Part ${part.num}: ${item.word}`, result.correct ? 1 : 0, 1);
                if (!result.correct) {
                  onMistake({ source: `Part ${part.num}: Dịch`, question: item.exampleVi, correctAnswer: result.sample, userAnswer: typedTranslate.trim(), explain: result.feedback });
                }
              } catch {
                setGradeResult({ correct: false, feedback: "Chưa chấm tự động được, đối chiếu câu mẫu.", sample: item.example });
              } finally {
                setGrading(false);
              }
            }}
          >
            {grading ? "Đang chấm..." : "Chấm câu dịch"}
          </PrimaryBtn>
          <GhostBtn onClick={() => next(items.length)}>Câu tiếp theo <ChevronRight size={16} /></GhostBtn>
          <GhostBtn onClick={() => go({ name: "translate" })}>Luyện dịch theo thì</GhostBtn>
        </div>
        {gradeResult && (
          <div role="status" className="mt-4 rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5 leading-relaxed">
            <p className={`font-bold ${gradeResult.correct ? "text-[var(--green)]" : "text-[var(--red)]"}`}>
              {gradeResult.correct ? "Đúng rồi." : "Chưa đúng."} {gradeResult.feedback}
            </p>
            <p className="mt-1.5">Câu mẫu: <strong>{gradeResult.sample}</strong></p>
          </div>
        )}
      </Card>
    );
  }

  const sentence = sentences[index % Math.max(1, sentences.length)];
  if (!sentence) {
    return (
      <Card>
        {header}
        <p className="text-[var(--dim)]">Part này chưa trích được câu mẫu cho chế độ này. Chọn chế độ khác.</p>
      </Card>
    );
  }

  if (mode === "speaking") {
    return (
      <Card>
        {header}
        <p className="text-sm font-semibold text-[var(--accent-strong)]">Câu {index % sentences.length + 1}/{sentences.length}</p>
        <p className="mt-2 text-xl font-medium leading-relaxed">{sentence.text}</p>
        {sentence.audio && part.num <= 4 && (
          <div className="mt-3">
            <p className="mb-1.5 text-sm font-semibold">Nghe câu mẫu trong bài nghe gốc</p>
            <audio controls preload="none" src={sentence.audio} className="w-full" aria-label="Audio câu mẫu" />
          </div>
        )}
        <RecordSentence sentence={sentence.text} onAttempt={onAttempt} />
        <div className="mt-4 flex flex-wrap gap-2">
          <GhostBtn onClick={() => next(sentences.length)}>Câu tiếp theo <ChevronRight size={16} /></GhostBtn>
          <GhostBtn onClick={() => go({ name: "speakingPractice" })}>Luyện nói & chữa âm đầy đủ</GhostBtn>
        </div>
      </Card>
    );
  }

  if (mode === "dictation") {
    const words = sentence.text.replace(/[.,!?;:"']/g, "").split(/\s+/).filter(Boolean);
    const diff = checked ? wordDiff(sentence.text, typed) : null;
    return (
      <Card>
        {header}
        <p className="text-sm font-semibold text-[var(--accent-strong)]">Câu {index % sentences.length + 1}/{sentences.length}</p>
        {sentence.audio && part.num <= 4 ? (
          <div className="mt-3">
            <p className="mb-1.5 flex items-center gap-2 text-sm font-semibold">
              <Headphones size={16} className="text-[var(--accent)]" /> Nghe bài gốc rồi chép lại câu được hỏi trong transcript
            </p>
            <audio controls preload="none" src={sentence.audio} className="w-full" aria-label="Audio dictation" />
            <p className="mt-1.5 text-sm text-[var(--dim)]">Câu cần chép là một câu trong bài nghe; dùng gợi ý dần nếu chưa bắt được.</p>
          </div>
        ) : (
          <p className="mt-2 leading-relaxed text-[var(--dim)]">Part đọc: nghe loa đọc câu (bấm Nghe câu), không nhìn chữ, rồi gõ lại.</p>
        )}
        <div className="mt-3 flex flex-wrap gap-2">
          <SpeakBlankButton question={sentence.text} checked index={index} />
          <GhostBtn disabled={hint >= 3} onClick={() => setHint((h) => Math.min(3, h + 1))}>
            <Lightbulb size={16} /> Gợi ý {hint}/3
          </GhostBtn>
        </div>
        {hint >= 1 && <p className="mt-2 text-sm">Gợi ý 1: Câu có {words.length} từ, bắt đầu bằng “{words[0]}”.</p>}
        {hint >= 2 && <p className="mt-1 text-sm">Gợi ý 2: Nửa đầu câu là “{words.slice(0, Math.ceil(words.length / 2)).join(" ")} …”</p>}
        {hint >= 3 && <p className="mt-1 text-sm">Gợi ý 3: Từ cuối câu là “{words[words.length - 1]}”.</p>}
        <label className="mt-4 block text-sm font-semibold" htmlFor="part-dictation-input">Câu nghe được</label>
        <textarea
          id="part-dictation-input"
          {...FIELDS.recordMistake.userAnswer}
          value={typed}
          onChange={(e) => setTyped(e.target.value)}
          rows={3}
          className="mt-1.5 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3"
          placeholder="Type what you hear..."
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {!checked ? (
            <PrimaryBtn
              disabled={!typed.trim()}
              onClick={() => {
                setChecked(true);
                const result = wordDiff(sentence.text, typed);
                onAttempt(`part${part.num}-dictation`, `Dictation Part ${part.num}`, result.pct, 100);
                if (result.pct < 100) {
                  onMistake({ source: `Part ${part.num}: Dictation`, question: `Nghe chép câu trong bài: ${sentence.text}`, correctAnswer: sentence.text, userAnswer: typed.trim(), explain: `Đúng ${result.pct}% số từ. Nghe lại và chú ý từ tô đỏ.` });
                }
              }}
            >
              Kiểm tra diff từng từ
            </PrimaryBtn>
          ) : (
            <GhostBtn onClick={() => next(sentences.length)}>Câu tiếp theo <ChevronRight size={16} /></GhostBtn>
          )}
          <GhostBtn onClick={() => go({ name: "dictation" })}>Dictation đầy đủ theo topic/cấp</GhostBtn>
        </div>
        {checked && diff && (
          <div role="status" className="mt-4 rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5 leading-relaxed">
            <p className={`font-bold ${diff.pct >= 80 ? "text-[var(--green)]" : "text-[var(--red)]"}`}>Đúng {diff.pct}% số từ.</p>
            <p className="mt-2 text-lg">
              {diff.words.map((w, i) => (
                <span key={i} className={diff.matched[i] ? "text-[var(--green)]" : "font-semibold text-[var(--red)] underline decoration-2"}>
                  {w}{" "}
                </span>
              ))}
            </p>
            <p className="mt-2 text-sm text-[var(--dim)]">Transcript đầy đủ: <TappableText text={sentence.text} /></p>
            {diff.pct < 100 && (
              <div className="mt-3">
                <MistakeCardButton
                  source={`Part ${part.num}: Dictation`}
                  question={`Nghe chép câu trong bài: ${sentence.text}`}
                  correctAnswer={sentence.text}
                  userAnswer={typed.trim()}
                  explain={`Đúng ${diff.pct}% số từ. Nghe lại và chú ý từ tô đỏ.`}
                  existing={state.mistakes.some((m) => m.source === `Part ${part.num}: Dictation` && m.question === `Nghe chép câu trong bài: ${sentence.text}`)}
                />
              </div>
            )}
          </div>
        )}
      </Card>
    );
  }

  // cloze: đục lỗ một từ khóa trong câu của Part
  const clozeWords = sentence.text.split(/\s+/);
  const candidates = clozeWords
    .map((w, i) => ({ w: w.replace(/[^A-Za-z'-]/g, ""), i }))
    .filter((x) => x.w.length >= 5);
  const target = candidates[index % Math.max(1, candidates.length)] ?? { w: clozeWords[0] ?? "", i: 0 };
  const distractors = vocab
    .map((v) => v.word)
    .filter((w) => w.toLowerCase() !== target.w.toLowerCase() && !w.includes(" "))
    .slice(index % 7, (index % 7) + 3);
  while (distractors.length < 3) distractors.push(["however", "therefore", "available", "require"][distractors.length]!);
  const options = [...distractors.slice(0, 3)];
  options.splice(index % 4, 0, target.w);
  const answer = index % 4;
  const blanked = clozeWords.map((w, i) => (i === target.i ? "___" : w)).join(" ");
  return (
    <Card>
      {header}
      <p className="text-sm font-semibold text-[var(--accent-strong)]">Câu {index % sentences.length + 1}/{sentences.length}</p>
      {sentence.audio && part.num <= 4 && (
        <div className="mt-3">
          <audio controls preload="none" src={sentence.audio} className="w-full" aria-label="Audio câu đục lỗ" />
        </div>
      )}
      <p className="mt-3 text-lg font-medium leading-relaxed">{blanked}</p>
      <div className="mt-3">
        <SpeakBlankButton question={blanked} checked={checked} answerText={target.w} index={index} />
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Chọn từ điền vào chỗ trống">
        {options.map((opt, i) => (
          <button
            key={`${opt}-${i}`}
            type="button"
            role="radio"
            aria-checked={selected === i}
            onClick={() => setSelected(i)}
            className={`min-h-11 rounded-[var(--radius)] border px-4 py-2.5 text-left font-medium transition ${
              checked && i === answer
                ? "border-[var(--green)] bg-[var(--green-soft)]"
                : checked && selected === i
                  ? "border-[var(--red)] bg-[var(--red-soft)]"
                  : selected === i
                    ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
            }`}
          >
            {LETTERS[i]}. {opt}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {!checked ? (
          <PrimaryBtn
            disabled={selected === null}
            onClick={() => {
              setChecked(true);
              onAttempt(`part${part.num}-cloze`, `Đục lỗ Part ${part.num}`, selected === answer ? 1 : 0, 1);
              if (selected !== answer) {
                onMistake({ source: `Part ${part.num}: Đục lỗ`, question: blanked, correctAnswer: target.w, userAnswer: selected !== null ? (options[selected] ?? "") : "", explain: `Câu gốc: ${sentence.text}` });
              }
            }}
          >
            Kiểm tra
          </PrimaryBtn>
        ) : (
          <GhostBtn onClick={() => next(sentences.length)}>Câu tiếp theo <ChevronRight size={16} /></GhostBtn>
        )}
      </div>
      {checked && (
        <p role="status" className="mt-3 leading-relaxed">
          <span className={`font-bold ${selected === answer ? "text-[var(--green)]" : "text-[var(--red)]"}`}>
            {selected === answer ? "Đúng rồi. " : `Chưa đúng, đáp án là “${target.w}”. `}
          </span>
          Câu gốc: <TappableText text={sentence.text} />
        </p>
      )}
      {checked && selected !== answer && (
        <div className="mt-3">
          <MistakeCardButton
            source={`Part ${part.num}: Đục lỗ`}
            question={blanked}
            correctAnswer={target.w}
            userAnswer={selected !== null ? (options[selected] ?? "") : ""}
            explain={`Câu gốc: ${sentence.text}`}
            existing={state.mistakes.some((m) => m.source === `Part ${part.num}: Đục lỗ` && m.question === blanked)}
          />
        </div>
      )}
    </Card>
  );
}


function PracticeHubView({ go, state }: ViewProps) {
  const [topic, setTopic] = useState("Tất cả");
  const [level, setLevel] = useState("Tất cả");
  const lessons = lessonMap(state);
  const totalQuestions = PARTS.reduce((n, p) => n + p.groups.reduce((m, g) => m + g.questions.length, 0), 0);
  return (
    <div className="mx-auto grid w-full max-w-4xl gap-5">
      <PageHead
        art={cuteThumbToeic}
        artAlt="Cậu bé đeo tai nghe cầm cặp đi làm"
        crumb="Luyện tập"
        title="Luyện tập"
        sub={`${fmtNum(totalQuestions)} câu · Part 1–7`}
      />
      <div className="flex gap-2" role="tablist" aria-label="Luyện tập theo Part hoặc chương">
        <Chip active onClick={() => {}}>Theo Part</Chip>
        <Chip active={false} onClick={() => go({ name: "chapters" })}>Theo chương</Chip>
      </div>
      <FilterDetails label={topic !== "Tất cả" || level !== "Tất cả" ? `Lọc · ${topic} · ${level}` : "Lọc"}>
      <div className="flex flex-wrap gap-2" aria-label="Lọc Part theo chủ đề và cấp độ">
        <label className="flex min-w-0 flex-1 items-center gap-2 text-sm font-semibold">
          <span className="shrink-0 text-[var(--dim)]">Chủ đề</span>
          <select aria-label="Lọc theo chủ đề" value={topic} onChange={(e) => setTopic(e.target.value)} className="min-h-11 min-w-0 flex-1 rounded-full border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2">
            <option value="Tất cả">Tất cả chủ đề</option>
            {TOEIC_TOPICS.slice(0, 8).map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <span className="shrink-0 text-[var(--dim)]">Cấp</span>
          <select aria-label="Lọc theo cấp độ" value={level} onChange={(e) => setLevel(e.target.value)} className="min-h-11 rounded-full border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2">
            <option value="Tất cả">Tất cả</option>
            {CEFR_LEVELS.map((l) => <option key={l} value={l}>{CEFR_LABEL[l]}</option>)}
          </select>
        </label>
      </div>
      </FilterDetails>
      <section className="grid gap-2.5 sm:grid-cols-2" aria-label="Part 1 đến 7">
        {PARTS.map((part) => {
          const count = part.groups.reduce((n, g) => n + g.questions.length, 0);
          const cap = part.num === 1 ? 4 : part.num === 2 || part.num === 5 ? 8 : 6;
          const baiCount = Math.ceil(count / cap);
          const doneBai = Array.from({ length: baiCount }, (_, i) => lessons.get(`${part.id}-bai-${i + 1}`)?.status === "done").filter(Boolean).length;
          return (
            <NavCard
              key={part.id}
              title={`Part ${part.num}: ${part.name}`}
              desc={part.vi}
              meta={`${doneBai}/${baiCount} Bài`}
              icon={part.skill === "Nghe" ? <Headphones size={20} /> : <BookOpen size={20} />}
              onClick={() => go({ name: "part", id: part.id, topic, level })}
            />
          );
        })}
      </section>
    </div>
  );
}

const TODO_LINKS: { value: string; label: string; view: View }[] = [
  { value: "", label: "Không gắn bài học", view: { name: "home" } },
  ...PARTS.map((p) => ({ value: `part:${p.id}`, label: `Part ${p.num}: ${p.name}`, view: { name: "part", id: p.id } as View })),
  { value: "practice", label: "Luyện tập đa kỹ năng", view: { name: "practice" } },
  { value: "vocab", label: "Từ vựng TOEIC", view: { name: "vocab" } },
  { value: "flashcards", label: "Flashcards SRS", view: { name: "flashcards" } },
  { value: "grammar", label: "Ngữ pháp 12 thì", view: { name: "grammar" } },
  { value: "dictation", label: "Dictation", view: { name: "dictation" } },
  { value: "mock", label: "Luyện đề", view: { name: "mock" } },
  { value: "mistakes", label: "Ôn lỗi sai", view: { name: "mistakes" } },
  { value: "chapters", label: "Bộ luyện theo chương", view: { name: "chapters" } },
];

function TodoView({ go, state, showToast, page }: ViewProps & { page: "list" | "form" }) {
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["state"] });
  const today = todaySaigon();
  const [period, setPeriod] = useState<"day" | "week" | "month">("day");
  const [mobileBoardTab, setMobileBoardTab] = useState<"todo" | "done">("todo");
  const [anchor, setAnchor] = useState(today);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [dueDay, setDueDay] = useState(today);
  const [dueTime, setDueTime] = useState("");
  const [priority, setPriority] = useState<"low" | "normal" | "high">("normal");
  const [linkValue, setLinkValue] = useState("");
  const [formError, setFormError] = useState("");

  const saveMut = useMutation({
    mutationFn: async () => {
      const link = TODO_LINKS.find((l) => l.value === linkValue);
      const [linkView = "", linkId = ""] = linkValue.includes(":") ? linkValue.split(":") : [linkValue, ""];
      const payload = {
        title: title.trim(),
        note: note.trim(),
        dueDay: dueDay || null,
        dueTime: dueTime || null,
        priority,
        linkView,
        linkId,
        linkLabel: linkValue ? (link?.label ?? "") : "",
      };
      return editingId !== null
        ? await api.updateTodo({ id: editingId, ...payload })
        : await api.addTodo(payload);
    },
    onSuccess: () => {
      invalidate();
      showToast(editingId !== null ? "Đã sửa việc" : "Đã thêm việc");
      setEditingId(null);
      setTitle("");
      setNote("");
      setDueTime("");
      setPriority("normal");
      setLinkValue("");
      setFormError("");
      go({ name: "todo", page: "list" });
    },
    onError: () => setFormError("Chưa lưu được việc, thử lại."),
  });
  const toggleMut = useMutation({
    mutationFn: (args: { id: number; done: boolean }) => api.toggleTodo({ ...args, day: today }),
    onSuccess: invalidate,
    onError: () => showToast("Chưa cập nhật được, thử lại nhé"),
  });
  const deleteMut = useMutation({
    mutationFn: (id: number) => api.deleteTodo({ id }),
    onSuccess: () => {
      invalidate();
      showToast("Đã xóa việc");
    },
    onError: () => showToast("Chưa xóa được, thử lại nhé"),
  });

  const parseDay = (day: string) => new Date(`${day}T00:00:00Z`);
  const mondayOf = (day: string) => {
    const d = parseDay(day);
    const offset = (d.getUTCDay() + 6) % 7;
    return addDays(day, -offset);
  };
  const monthStart = `${anchor.slice(0, 8)}01`;
  const monthEndDate = parseDay(monthStart);
  monthEndDate.setUTCMonth(monthEndDate.getUTCMonth() + 1);
  monthEndDate.setUTCDate(0);
  const monthEnd = monthEndDate.toISOString().slice(0, 10);
  const range =
    period === "day"
      ? { start: anchor, end: anchor, label: `Ngày ${fmtDay(anchor)}${anchor === today ? " · hôm nay" : ""}` }
      : period === "week"
        ? {
            start: mondayOf(anchor),
            end: addDays(mondayOf(anchor), 6),
            label: `Tuần ${fmtDay(mondayOf(anchor))} – ${fmtDay(addDays(mondayOf(anchor), 6))}`,
          }
        : {
            start: monthStart,
            end: monthEnd,
            label: `Tháng ${Number(anchor.slice(5, 7))}/${anchor.slice(0, 4)}`,
          };
  const inRange = (t: State["todos"][number]) =>
    t.dueDay !== null && t.dueDay >= range.start && t.dueDay <= range.end;
  const periodTodos = state.todos.filter(inRange);
  const overdueTodos = state.todos.filter((t) => !t.done && t.dueDay !== null && t.dueDay < today);
  const noDateTodos = state.todos.filter((t) => !t.done && t.dueDay === null);
  const rangeIncludesToday = range.start <= today && today <= range.end;
  const sortTodos = (a: State["todos"][number], b: State["todos"][number]) => {
    const pa = a.priority === "high" ? 0 : a.priority === "normal" ? 1 : 2;
    const pb = b.priority === "high" ? 0 : b.priority === "normal" ? 1 : 2;
    return (
      pa - pb ||
      (a.dueDay ?? "9999-12-31").localeCompare(b.dueDay ?? "9999-12-31") ||
      (a.dueTime ?? "").localeCompare(b.dueTime ?? "")
    );
  };
  const todoColumn = [
    ...periodTodos.filter((t) => !t.done),
    ...(rangeIncludesToday ? overdueTodos.filter((t) => !inRange(t)) : []),
    ...noDateTodos,
  ].sort(sortTodos);
  const doneColumn = periodTodos.filter((t) => t.done).sort(sortTodos);
  const periodDone = doneColumn.length;
  const periodTotal = periodTodos.length;
  const dueToday = state.todos.filter((t) => !t.done && t.dueDay === today).length;

  const movePeriod = (dir: 1 | -1) => {
    if (period === "day") setAnchor(addDays(anchor, dir));
    else if (period === "week") setAnchor(addDays(anchor, dir * 7));
    else {
      const d = parseDay(monthStart);
      d.setUTCMonth(d.getUTCMonth() + dir);
      setAnchor(d.toISOString().slice(0, 10));
    }
  };
  const selectDay = (day: string) => {
    setAnchor(day);
    if (editingId === null) setDueDay(day);
  };

  const startEdit = (t: State["todos"][number]) => {
    setEditingId(t.id);
    setTitle(t.title);
    setNote(t.note);
    setDueDay(t.dueDay ?? today);
    setDueTime(t.dueTime ?? "");
    setPriority(t.priority);
    setLinkValue(t.linkId ? `${t.linkView}:${t.linkId}` : t.linkView);
    go({ name: "todo", page: "form" });
  };

  const openLink = (t: State["todos"][number]) => {
    if (t.linkView === "part" && t.linkId) go({ name: "part", id: t.linkId });
    else if (t.linkView === "practice") go({ name: "practice" });
    else if (t.linkView === "vocab") go({ name: "vocab" });
    else if (t.linkView === "flashcards") go({ name: "flashcards" });
    else if (t.linkView === "grammar") go({ name: "grammar" });
    else if (t.linkView === "dictation") go({ name: "dictation" });
    else if (t.linkView === "mock") go({ name: "mock" });
    else if (t.linkView === "mistakes") go({ name: "mistakes" });
    else if (t.linkView === "chapters") go({ name: "chapters" });
  };

  const renderTodo = (t: State["todos"][number]) => {
    const isOverdue = !t.done && t.dueDay !== null && t.dueDay < today;
    return (
      <li
        key={t.id}
        className={`paper-card-alt cute-shadow border-[1.5px] bg-[var(--surface)] p-3.5 ${
          isOverdue ? "border-[var(--red)]" : "border-[var(--border)]"
        }`}
      >
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={t.done}
            aria-label={`Tick hoàn thành việc ${t.title}`}
            onChange={(e) => toggleMut.mutate({ id: t.id, done: e.target.checked })}
            className="mt-0.5 h-7 w-7 shrink-0 cursor-pointer accent-[var(--teal)]"
          />
          <div className="min-w-0 flex-1">
            <p className={`font-semibold leading-relaxed ${t.done ? "text-[var(--dim)] line-through" : ""}`}>
              {t.title}
            </p>
            {t.note && <p className="mt-0.5 text-sm text-[var(--dim)]">{t.note}</p>}
            <p className="mt-1.5 flex flex-wrap gap-1.5 text-xs font-medium">
              <span
                className={`rounded-full px-2.5 py-1 ${
                  t.priority === "high"
                    ? "bg-[var(--red-soft)] text-[var(--red)]"
                    : t.priority === "low"
                      ? "bg-[var(--surface-alt)] text-[var(--dim)]"
                      : "bg-[var(--amber-soft)] text-[var(--amber)]"
                }`}
              >
                Ưu tiên {t.priority === "high" ? "cao" : t.priority === "low" ? "thấp" : "thường"}
              </span>
              {t.dueDay ? (
                <span
                  className={`rounded-full px-2.5 py-1 ${
                    isOverdue ? "bg-[var(--red-soft)] font-bold text-[var(--red)]" : "bg-[var(--surface-alt)]"
                  }`}
                >
                  {isOverdue ? "Quá hạn " : "Hạn "}
                  {fmtDay(t.dueDay)}
                  {t.dueTime ? ` ${t.dueTime}` : ""}
                </span>
              ) : (
                <span className="rounded-full bg-[var(--surface-alt)] px-2.5 py-1">Chưa đặt ngày</span>
              )}
              {t.linkLabel && (
                <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[var(--accent-strong)]">
                  {t.linkLabel}
                </span>
              )}
            </p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2 pl-9">
          {t.linkView && (
            <GhostBtn onClick={() => openLink(t)}>
              Mở bài học <ChevronRight size={16} />
            </GhostBtn>
          )}
          <GhostBtn onClick={() => startEdit(t)} ariaLabel={`Sửa việc ${t.title}`}>
            <Pencil size={16} /> Sửa
          </GhostBtn>
          <GhostBtn onClick={() => deleteMut.mutate(t.id)} ariaLabel={`Xóa việc ${t.title}`}>
            <Trash2 size={16} /> Xóa
          </GhostBtn>
        </div>
      </li>
    );
  };

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(mondayOf(anchor), i));
  const monthDays: (string | null)[] = [
    ...Array.from({ length: (parseDay(monthStart).getUTCDay() + 6) % 7 }, () => null),
    ...Array.from({ length: Number(monthEnd.slice(8, 10)) }, (_, i) => addDays(monthStart, i)),
  ];
  const dayCounts = (day: string) => {
    const items = state.todos.filter((t) => t.dueDay === day);
    return { todo: items.filter((t) => !t.done).length, done: items.filter((t) => t.done).length };
  };

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-5">
      <PageHead
        art={cuteGirlHeadphones}
        artAlt="Cô bé tóc mây vàng đeo tai nghe"
        crumb="Todo list học"
        title={page === "form" ? (editingId !== null ? "Sửa việc học" : "Thêm việc học mới") : "Việc cần học"}
        sub={undefined}
      />
      {page === "list" && (<>
      <div><PrimaryBtn onClick={() => { setEditingId(null); setTitle(""); setNote(""); setDueTime(""); setPriority("normal"); setLinkValue(""); setFormError(""); go({ name: "todo", page: "form" }); }}><Plus size={17} /> Thêm việc</PrimaryBtn></div>

      {(overdueTodos.length > 0 || dueToday > 0) && (
        <p className="w-fit rounded-full bg-[var(--amber-soft)] px-3.5 py-2 text-[15px] font-semibold text-[var(--amber)]">
          {overdueTodos.length > 0 ? `${overdueTodos.length} quá hạn` : ""}{overdueTodos.length > 0 && dueToday > 0 ? " · " : ""}{dueToday > 0 ? `${dueToday} đến hạn hôm nay` : ""}
        </p>
      )}

      <Card>
        <div className="flex flex-wrap items-center gap-2" aria-label="Chọn kỳ todo">
          {(
            [
              ["day", "Ngày"],
              ["week", "Tuần"],
              ["month", "Tháng"],
            ] as const
          ).map(([p, label]) => (
            <Chip key={p} active={period === p} onClick={() => setPeriod(p)}>
              {label}
            </Chip>
          ))}
          <span className="mx-1 hidden h-6 w-px bg-[var(--border)] sm:block" />
          <GhostBtn onClick={() => movePeriod(-1)} ariaLabel="Kỳ trước">
            <ChevronLeft size={16} /> Trước
          </GhostBtn>
          <GhostBtn
            onClick={() => {
              setAnchor(today);
              if (editingId === null) setDueDay(today);
            }}
          >
            Hôm nay
          </GhostBtn>
          <GhostBtn onClick={() => movePeriod(1)} ariaLabel="Kỳ sau">
            Sau <ChevronRight size={16} />
          </GhostBtn>
          <strong className="ml-auto">{range.label}</strong>
        </div>
        <div className="mt-2">
          <ProgressBar value={periodTotal ? (periodDone / periodTotal) * 100 : 0} tone="green" />
        </div>

        {period === "week" && (
          <div className="mt-4 grid grid-cols-7 gap-1.5" aria-label="Các ngày trong tuần">
            {weekDays.map((day, i) => {
              const c = dayCounts(day);
              return (
                <button
                  key={day}
                  type="button"
                  aria-label={`Xem ngày ${fmtDay(day)}, ${c.todo} việc cần làm, ${c.done} việc đã làm`}
                  onClick={() => {
                    selectDay(day);
                    setPeriod("day");
                  }}
                  className={`min-h-16 rounded-[var(--radius)] border p-1.5 text-center transition ${
                    day === today
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
                  }`}
                >
                  <span className="block text-[11px] font-semibold text-[var(--dim)]">
                    {["T2", "T3", "T4", "T5", "T6", "T7", "CN"][i]}
                  </span>
                  <span className="block font-bold">{Number(day.slice(8, 10))}</span>
                  <span className="block text-[11px] leading-tight">
                    {c.todo > 0 && <span className="font-semibold text-[var(--amber)]">{c.todo} cần</span>}
                    {c.todo > 0 && c.done > 0 ? " · " : ""}
                    {c.done > 0 && <span className="font-semibold text-[var(--green)]">{c.done} xong</span>}
                    {c.todo === 0 && c.done === 0 ? <span className="text-[var(--dim)]">—</span> : null}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {period === "month" && (
          <div className="mt-4" aria-label={`Lịch ${range.label}`}>
            <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-semibold text-[var(--dim)]">
              {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((d) => (
                <span key={d} className="py-1">{d}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1.5">
              {monthDays.map((day, i) =>
                day === null ? (
                  <span key={`blank-${i}`} />
                ) : (
                  (() => {
                    const c = dayCounts(day);
                    return (
                      <button
                        key={day}
                        type="button"
                        aria-label={`Xem ngày ${fmtDay(day)}, ${c.todo} việc cần làm, ${c.done} việc đã làm`}
                        aria-current={day === today ? "date" : undefined}
                        onClick={() => {
                          selectDay(day);
                          setPeriod("day");
                        }}
                        className={`min-h-14 rounded-[var(--radius)] border p-1 text-center transition sm:min-h-16 ${
                          day === today
                            ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                            : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
                        }`}
                      >
                        <span className="block font-bold">{Number(day.slice(8, 10))}</span>
                        <span className="block text-[10px] leading-tight sm:text-[11px]">
                          {c.todo > 0 && <span className="font-semibold text-[var(--amber)]">{c.todo} cần</span>}
                          {c.todo > 0 && c.done > 0 ? " · " : ""}
                          {c.done > 0 && <span className="font-semibold text-[var(--green)]">{c.done} xong</span>}
                        </span>
                      </button>
                    );
                  })()
                ),
              )}
            </div>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-2 gap-2 md:hidden" role="tablist" aria-label="Chuyển bảng Cần làm và Đã làm">
        <Chip active={mobileBoardTab === "todo"} onClick={() => setMobileBoardTab("todo")}>
          Cần làm ({todoColumn.length})
        </Chip>
        <Chip active={mobileBoardTab === "done"} onClick={() => setMobileBoardTab("done")}>
          Đã làm ({doneColumn.length})
        </Chip>
      </div>

      <div className="grid items-start gap-4 md:grid-cols-2" aria-label="Bảng theo dõi todo">
        <section className={`paper-card cute-shadow border-[1.5px] border-[var(--amber)] bg-[var(--butter)] p-3.5 pt-5 ${mobileBoardTab === "todo" ? "block" : "hidden md:block"}`}>
          <h2 className="flex items-center justify-between font-bold">
            Cần làm
            <span className="rounded-full bg-[var(--amber-soft)] px-2.5 py-0.5 text-sm text-[var(--amber)]">
              {todoColumn.length} việc
            </span>
          </h2>
          {todoColumn.length === 0 ? (
            <CuteEmpty celebrate title="Hết việc cần làm trong kỳ này" desc="Thêm việc học mới hoặc chuyển kỳ khác để xếp lịch tiếp." />
          ) : (
            <ul className="mt-3 grid gap-2.5">{todoColumn.map(renderTodo)}</ul>
          )}
        </section>
        <section className={`paper-card-alt cute-shadow border-[1.5px] border-[var(--green)] bg-[var(--mint)] p-3.5 pt-5 ${mobileBoardTab === "done" ? "block" : "hidden md:block"}`}>
          <h2 className="flex items-center justify-between font-bold">
            Đã làm
            <span className="rounded-full bg-[var(--green-soft)] px-2.5 py-0.5 text-sm text-[var(--green)]">
              {doneColumn.length} việc
            </span>
          </h2>
          {doneColumn.length === 0 ? (
            <CuteEmpty title="Chưa có việc nào hoàn thành" desc="Tick một việc ở cột Cần làm, việc sẽ chuyển sang đây." />
          ) : (
            <ul className="mt-3 grid gap-2.5">{doneColumn.map(renderTodo)}</ul>
          )}
        </section>
      </div>

      </>)}
      {page === "form" && (
      <Card key={editingId ?? "new-todo"}>
        <div className="grid gap-3">
          <div>
            <label className="text-sm font-semibold" htmlFor="todo-title">Tên việc *</label>
            <input
              id="todo-title"
              {...FIELDS.addTodo.title}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
              placeholder="Ví dụ: Làm Part 1 Bài 3 + ôn 20 từ đến hạn"
            />
          </div>
          <div>
            <label className="text-sm font-semibold" htmlFor="todo-note">Ghi chú</label>
            <input
              id="todo-note"
              {...FIELDS.addTodo.note}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="mt-1 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
              placeholder="Mục tiêu điểm, số câu, chủ đề..."
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold" htmlFor="todo-day">Ngày hạn</label>
              <input
                id="todo-day"
                type="date"
                aria-label="Ngày hạn"
                value={dueDay}
                onChange={(e) => setDueDay(e.target.value)}
                className="mt-1 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
              />
            </div>
            <div>
              <label className="text-sm font-semibold" htmlFor="todo-time">Giờ hạn</label>
              <input
                id="todo-time"
                type="time"
                aria-label="Giờ hạn"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                className="mt-1 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
              />
            </div>
            <div>
              <label className="text-sm font-semibold" htmlFor="todo-priority">Ưu tiên</label>
              <select
                id="todo-priority"
                aria-label="Ưu tiên"
                value={priority}
                onChange={(e) => setPriority(e.target.value as "low" | "normal" | "high")}
                className="mt-1 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
              >
                <option value="high">Cao — làm trước</option>
                <option value="normal">Thường</option>
                <option value="low">Thấp — khi rảnh</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold" htmlFor="todo-link">Gắn bài học / Part / chủ đề</label>
              <select
                id="todo-link"
                aria-label="Gắn bài học, Part hoặc chủ đề"
                value={linkValue}
                onChange={(e) => setLinkValue(e.target.value)}
                className="mt-1 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
              >
                {TODO_LINKS.map((l) => (
                  <option key={l.value || "none"} value={l.value}>{l.label}</option>
                ))}
              </select>
            </div>
          </div>
          {formError && <p role="alert" className="font-medium text-[var(--red)]">{formError}</p>}
          <div className="flex flex-wrap gap-2">
            <PrimaryBtn
              disabled={saveMut.isPending}
              onClick={() => {
                if (!title.trim()) {
                  setFormError("nhập tên việc.");
                  return;
                }
                saveMut.mutate();
              }}
            >
              <Plus size={17} /> {editingId !== null ? "Lưu thay đổi" : "Thêm việc"}
            </PrimaryBtn>
            {editingId !== null && (
              <GhostBtn onClick={() => { setEditingId(null); setTitle(""); setNote(""); go({ name: "todo", page: "list" }); }}>Hủy sửa</GhostBtn>
            )}
          </div>
        </div>
      </Card>
      )}
    </div>
  );
}

function Part1ThemeNotes(props: { onLesson: ViewProps["onLesson"]; state: State }) {
  const [themeIdx, setThemeIdx] = useState(0);
  const [marks, setMarks] = useState<Record<string, boolean>>({});
  const theme = PART1_THEMES[themeIdx] ?? PART1_THEMES[0]!;
  const total = theme.photos.reduce((n, ph) => n + ph.statements.length, 0);
  const doneCount = theme.photos.reduce(
    (n, ph, pi) => n + ph.statements.filter((_, si) => marks[`${themeIdx}-${pi}-${si}`] !== undefined).length, 0);
  const correct = theme.photos.reduce(
    (n, ph, pi) => n + ph.statements.filter((st, si) => marks[`${themeIdx}-${pi}-${si}`] === st.isTrue).length, 0);
  return (
    <Card>
      <h2 className="font-bold">Theme Notes — học theo bối cảnh trước khi nghe thi</h2>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Nhìn ảnh người thật, đánh dấu ✓ đúng / ✗ sai cho từng câu mô tả. Học Words &amp; Expressions bên cạnh rồi làm mini-test 4 đáp án ở dưới.
      </p>
      <div className="mt-3 flex flex-wrap gap-2" aria-label="Chọn theme Part 1">
        {PART1_THEMES.map((t, i) => (
          <Chip key={t.title} active={themeIdx === i} onClick={() => setThemeIdx(i)}>
            {t.title}
          </Chip>
        ))}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-[1fr_240px]">
        <div className="grid gap-4">
          {theme.photos.map((photo, pi) => (
            <div key={pi} className="grid gap-3 sm:grid-cols-2">
              <img src={photo.image} alt={photo.imageAlt} className="max-h-[45vh] w-full rounded-[var(--radius)] bg-[var(--surface-alt)] object-contain sm:max-h-[460px]" />
              <div className="grid content-start gap-2.5">
                {photo.statements.map((st, si) => {
                  const key = `${themeIdx}-${pi}-${si}`;
                  const mark = marks[key];
                  return (
                    <div key={si} className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-3">
                      <p className="font-medium">{st.text}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <SpeakBlankButton question={st.text} checked index={pi * 10 + si} />
                        <Chip active={mark === true} onClick={() => setMarks((m) => ({ ...m, [key]: true }))}>✓ Đúng</Chip>
                        <Chip active={mark === false} onClick={() => setMarks((m) => ({ ...m, [key]: false }))}>✗ Sai</Chip>
                      </div>
                      {mark !== undefined && (
                        <p role="status" className={`mt-2 text-sm font-medium ${mark === st.isTrue ? "text-[var(--green)]" : "text-[var(--red)]"}`}>
                          {mark === st.isTrue ? "Đúng rồi. " : `Chưa đúng — câu này ${st.isTrue ? "đúng" : "sai"}. `}
                          {st.explain}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-[var(--radius)] bg-[var(--accent-soft)] p-3.5">
          <h3 className="font-bold">Words &amp; Expressions</h3>
          <ul className="mt-2 grid gap-2 text-sm">
            {theme.words.map((w) => (
              <li key={w.en}>
                <span className="font-semibold">{w.en}</span> — {w.vi}
                <span className="block text-[var(--dim)]">{w.usage}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p role="status" className="mt-3 text-sm font-medium">
        Theme này: đã làm {doneCount}/{total} câu · đúng {correct}/{total}.
        {doneCount === total && total > 0 ? " Xong Theme Notes, kéo xuống làm Bài mini-test nghe 4 đáp án như thi." : ""}
      </p>
      {doneCount === total && total > 0 && (
        <GhostBtn onClick={() => props.onLesson(`part1-theme-${themeIdx + 1}`, "done", Math.round((correct / total) * 100))}>
          Lưu kết quả theme này
        </GhostBtn>
      )}
    </Card>
  );
}

function PartView(props: ViewProps & { partId: string; initialMode?: PartMode; initialTopic?: string; initialLevel?: string }) {
  const { go, state, onLesson, onAttempt, onMistake } = props;
  const part: Part = PARTS.find((p) => p.id === props.partId) ?? PARTS[0]!;
  const totalQuestions = part.groups.reduce((n, g) => n + g.questions.length, 0);
  const [topic, setTopic] = useState(props.initialTopic ?? "Tất cả");
  const [level, setLevel] = useState(props.initialLevel ?? "Tất cả");
  const [mode, setMode] = useState<PartMode>(props.initialMode ?? "exam");
  const groupText = (g: (typeof part.groups)[number]) =>
    `${g.passage ?? ""} ${g.transcript ?? ""} ${g.questions.map((q) => `${q.q} ${q.options.join(" ")}`).join(" ")}`;
  const allQuestions = part.groups.flatMap((g) => g.questions);
  const questionMeta = (g: (typeof part.groups)[number], q: Mcq) =>
    getQuestionLevelMeta({ partNum: part.num, passage: g.passage, transcript: part.num <= 2 ? undefined : g.transcript, question: q.q, options: q.options });
  const topicCounts = countBy(part.groups.flatMap((g) => g.questions.map((q) => ({ g, q }))), ({ g, q }) => classifyTopic(groupText(g) || `${q.q} ${q.options.join(" ")}`));
  const levelCounts = countBy(
    part.groups.flatMap((g) => g.questions.map((q) => questionMeta(g, q).level ?? "unknown")),
    (lv) => lv,
  );
  const filteredGroups = part.groups.filter((g) => {
    const text = groupText(g);
    return (
      (topic === "Tất cả" || classifyTopic(text) === topic) &&
      (level === "Tất cả" || g.questions.some((q) => questionMeta(g, q).level === level))
    );
  });
  // Chia thành nhiều Bài tăng dần A2 → B1 → B2 theo từng Part,
  // mỗi Bài vừa sức một lượt học, có điểm riêng từng Bài.
  const sets = useMemo(() => {
    const rank = (lv: string | null) => (lv === "A2" ? 0 : lv === "B1" ? 1 : lv === "B2" ? 2 : 1);
    const groupLevel = (g: (typeof part.groups)[number]) =>
      Math.max(...g.questions.map((q) => rank(questionMeta(g, q).level)));
    const sorted = [...filteredGroups].sort((a, b) => groupLevel(a) - groupLevel(b));
    const cap = part.num === 1 ? 4 : part.num === 2 || part.num === 5 ? 8 : 6;
    const result: (typeof part.groups)[] = [];
    let current: typeof part.groups = [];
    let count = 0;
    for (const g of sorted) {
      if (count > 0 && count + g.questions.length > cap) {
        result.push(current);
        current = [];
        count = 0;
      }
      current.push(g);
      count += g.questions.length;
    }
    if (current.length) result.push(current);
    return result;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [part, topic, level]);
  const setLevelLabel = (set: typeof part.groups) => {
    const levels = set.flatMap((g) => g.questions.map((q) => questionMeta(g, q).level));
    const uniq = [...new Set(levels.filter(Boolean))].sort();
    return uniq.length ? `≈ ${uniq.join("–")}` : "Chưa phân cấp";
  };
  const [setIndex, setSetIndex] = useState(0);
  const [activeQ, setActiveQ] = useState(0);
  const [examMode, setExamMode] = useState(true);
  const activeGroups = sets[Math.min(setIndex, Math.max(sets.length - 1, 0))] ?? [];
  const questions = useMemo(
    () => activeGroups.flatMap((g) => g.questions.map((q) => ({ group: g, q }))),
    [activeGroups],
  );
  const [answers, setAnswers] = useState<(number | null)[]>(questions.map(() => null));
  const [checked, setChecked] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const prog = lessonMap(state).get(part.id);
  const score = questions.filter(({ q }, i) => answers[i] === q.answer).length;

  useEffect(() => {
    setSetIndex(0);
    setExamMode(true);
    setTopic(props.initialTopic ?? "Tất cả");
    setLevel(props.initialLevel ?? "Tất cả");
    setMode(props.initialMode ?? "exam");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [part.id, props.initialMode, props.initialTopic, props.initialLevel]);

  useEffect(() => {
    setAnswers(questions.map(() => null));
    setChecked(false);
    setShowTranscript(false);
    setActiveQ(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [part.id, setIndex, topic, level]);

  const safeActiveQ = Math.min(activeQ, Math.max(questions.length - 1, 0));
  const activeItem = questions[safeActiveQ];
  const submitPart = () => {
    setChecked(true);
    const pct = Math.round((score / questions.length) * 100);
    if (topic === "Tất cả" && level === "Tất cả") {
      const currentBai = Math.min(setIndex, Math.max(sets.length - 1, 0)) + 1;
      onLesson(`${part.id}-bai-${currentBai}`, "done", pct);
      const allBaiDone = sets.every((_, i) => i + 1 === currentBai || lessonMap(state).get(`${part.id}-bai-${i + 1}`)?.status === "done");
      if (allBaiDone) onLesson(part.id, "done", pct);
      else onLesson(part.id, "in_progress", pct);
    }
    onAttempt(`part${part.num}`, `Part ${part.num}: ${part.name}`, score, questions.length);
    questions.forEach(({ q }, i) => {
      if (answers[i] !== q.answer) {
        onMistake({
          source: `Part ${part.num}: ${part.name}`,
          question: q.q,
          correctAnswer: q.options[q.answer] ?? "",
          userAnswer: answers[i] != null ? (q.options[answers[i]!] ?? "") : "(chưa chọn)",
          explain: q.explain,
        });
      }
    });
  };
  if (!props.initialMode) {
    return (
      <div className="mx-auto grid w-full max-w-3xl gap-4">
        <PageHead
          crumb={`TOEIC ${part.skill} · Part ${part.num}`}
          title={`Part ${part.num}: ${part.name}`}
          sub={`${part.vi} · ${totalQuestions} câu`}
        />
        <nav className="grid gap-2.5 sm:grid-cols-2" aria-label={`Chế độ luyện Part ${part.num}`}>
          {MODE_DEFS.map((m) => (
            <NavCard
              key={m.id}
              title={m.label}
              desc={m.sub}
              icon={part.skill === "Nghe" ? <Headphones size={20} /> : <BookOpen size={20} />}
              bg={m.id === "exam" ? "var(--accent-soft)" : undefined}
              onClick={() => go({ name: "part", id: part.id, mode: m.id, topic, level })}
            />
          ))}
        </nav>
        <FilterDetails label={topic !== "Tất cả" || level !== "Tất cả" ? `Lọc · ${topic} · ${level}` : "Lọc"}>
          <TopicLevelFilter
            topic={topic}
            level={level}
            onTopic={(v) => { setTopic(v); setSetIndex(0); }}
            onLevel={(v) => { setLevel(v); setSetIndex(0); }}
            topicCounts={topicCounts}
            levelCounts={levelCounts}
            totalLabel={`${totalQuestions} câu`}
          />
        </FilterDetails>
      </div>
    );
  }
  return (
    <div className="mx-auto grid w-full max-w-[760px] gap-4">
      <PageHead
        crumb={`TOEIC ${part.skill} · Part ${part.num}`}
        title={`Part ${part.num}: ${part.name}`}
        sub={undefined}
      />
      {mode !== "exam" && (
        <div><GhostBtn onClick={() => go({ name: "part", id: part.id, topic, level })}>Chế độ luyện khác</GhostBtn></div>
      )}
      {mode !== "exam" ? (
        <PartModePractice {...props} part={part} mode={mode} />
      ) : (
      <>
      <HelpDetails label={part.num === 1 ? "Theme Notes, lọc & lời dẫn" : "Lọc & hướng dẫn"}>
        {part.num === 1 && <Part1ThemeNotes onLesson={onLesson} state={state} />}
        <TopicLevelFilter
          topic={topic}
          level={level}
          onTopic={(v) => { setTopic(v); setSetIndex(0); }}
          onLevel={(v) => { setLevel(v); setSetIndex(0); }}
          topicCounts={topicCounts}
          levelCounts={levelCounts}
          totalLabel={`${totalQuestions} câu`}
        />
        {part.num <= 4 && DIRECTIONS_AUDIO[`dir-part${part.num}`] && (
          <audio controls preload="none" src={DIRECTIONS_AUDIO[`dir-part${part.num}`]} className="w-full" aria-label={`Audio lời dẫn Part ${part.num}`} />
        )}
        <p className="text-sm text-[var(--dim)]">{part.tip}</p>
      </HelpDetails>
      {filteredGroups.length === 0 && (
        <Card>
          <p className="font-semibold">Chưa có câu nào khớp bộ lọc này ở Part {part.num}.</p>
          <p className="mt-1 text-sm text-[var(--dim)]">Chọn chủ đề hoặc cấp khác.</p>
        </Card>
      )}
      <div className="flex flex-wrap items-center gap-2" aria-label="Chọn bài luyện">
        <label className="flex items-center gap-2 text-sm font-semibold">
          <span className="text-[var(--dim)]">Bài</span>
          <select
            aria-label={`Chọn bài Part ${part.num}`}
            value={Math.min(setIndex, Math.max(sets.length - 1, 0))}
            onChange={(e) => setSetIndex(Number(e.target.value))}
            className="min-h-11 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-bold"
          >
            {sets.map((set, i) => {
              const baiProg = lessonMap(state).get(`${part.id}-bai-${i + 1}`);
              return (
                <option key={i} value={i}>
                  Bài {i + 1}/{sets.length} · {setLevelLabel(set)} · {set.reduce((n, g) => n + g.questions.length, 0)} câu{baiProg?.status === "done" ? ` · ✓ ${baiProg.score ?? ""}%` : ""}
                </option>
              );
            })}
          </select>
        </label>
        {part.num <= 4 && (
          <Chip active={examMode} onClick={() => setExamMode((v) => !v)}>
            {examMode ? "Thi thật · nghe 1 lượt" : "Học · nghe lại thoải mái"}
          </Chip>
        )}
        <span className="text-sm font-semibold text-[var(--dim)]">{answers.filter((a) => a !== null).length}/{questions.length}</span>
        <GhostBtn onClick={() => go({ name: "part", id: part.id, topic, level })}>Chế độ khác</GhostBtn>
      </div>
      {prog?.status === "done" && (
        <p className="rounded-[var(--radius)] bg-[var(--green-soft)] px-4 py-3 font-medium text-[var(--green)]">
          Đã hoàn thành phần này{prog.score != null ? ` · điểm tốt nhất ${prog.score}%` : ""}. Làm lại để nâng điểm vẫn được.
        </p>
      )}

      {questions.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5" aria-label="Nhảy tới câu trong bài">
          {questions.map(({ q }, i) => (
            <button
              key={`${q.q}-${i}`}
              type="button"
              aria-label={`Câu ${i + 1}${answers[i] !== null && answers[i] !== undefined ? " đã chọn" : ""}`}
              aria-current={i === safeActiveQ ? "true" : undefined}
              onClick={() => { setActiveQ(i); setShowTranscript(false); }}
              className={`flex h-11 w-11 items-center justify-center rounded-full border-2 text-sm font-bold ${i === safeActiveQ ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]" : answers[i] !== null && answers[i] !== undefined ? "border-[var(--green)] bg-[var(--green-soft)] text-[var(--green)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--dim)]"}`}
            >
              {answers[i] !== null && answers[i] !== undefined && i !== safeActiveQ ? "✓" : i + 1}
            </button>
          ))}
        </div>
      )}
      {activeItem && (
        <Card key={activeItem.group.id}>
          {activeItem.group.image && (
            <img
              src={activeItem.group.image}
              alt={activeItem.group.imageAlt ?? "Tranh minh họa cho câu hỏi Part 1"}
              className="mb-4 aspect-[4/3] w-full rounded-[var(--radius)] bg-[var(--surface-alt)] object-contain"
            />
          )}
          {activeItem.group.audio && (
            <div className="mb-4">
              {examMode && part.num <= 4 ? (
                <ExamAudio key={activeItem.group.id} src={activeItem.group.audio} label={`Audio Part ${part.num}`} unlocked={checked} />
              ) : (
                <audio key={activeItem.group.id} controls preload="none" src={activeItem.group.audio} className="w-full" aria-label={`Audio Part ${part.num}`} />
              )}
            </div>
          )}
          {activeItem.group.passage && (
            <div className="mb-4 max-h-[42vh] overflow-y-auto whitespace-pre-line rounded-[var(--radius)] bg-[var(--surface-alt)] p-4 leading-[1.75] lg:max-h-none lg:overflow-visible">
              {examMode && !checked ? activeItem.group.passage : <TappableText text={activeItem.group.passage} />}
            </div>
          )}
          <McqBlock
            mcq={activeItem.q}
            index={safeActiveQ}
            selected={answers[safeActiveQ] ?? null}
            checked={checked}
            hideQuestion={part.num <= 2}
            hideOptions={part.num <= 2 && examMode}
            speakable={part.num >= 5}
            showTags
            levelMeta={questionMeta(activeItem.group, activeItem.q)}
            topicText={groupText(activeItem.group)}
            mistakeSource={`Part ${part.num}: ${part.name}`}
            existingMistake={state.mistakes.some((m) => m.source === `Part ${part.num}: ${part.name}` && m.question === activeItem.q.q)}
            onSelect={(v) => setAnswers((a) => a.map((x, j) => (j === safeActiveQ ? v : x)))}
          />
          {activeItem.group.transcript && checked && (
            <div className="mt-4">
              <GhostBtn onClick={() => setShowTranscript((v) => !v)}>
                {showTranscript ? "Ẩn transcript" : "Xem transcript bài nghe"}
              </GhostBtn>
              {showTranscript && (
                <p className="mt-2.5 rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5 leading-relaxed">
                  <TappableText text={activeItem.group.transcript} />
                </p>
              )}
            </div>
          )}
        </Card>
      )}

      <div className="sticky bottom-16 z-20 flex flex-wrap items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-2 shadow-[var(--shadow-lift)] lg:bottom-4">
        <GhostBtn disabled={safeActiveQ === 0} onClick={() => { setActiveQ(Math.max(0, safeActiveQ - 1)); setShowTranscript(false); }}>
          <ChevronLeft size={16} /> Câu trước
        </GhostBtn>
        <GhostBtn disabled={safeActiveQ >= questions.length - 1} onClick={() => { setActiveQ(Math.min(questions.length - 1, safeActiveQ + 1)); setShowTranscript(false); }}>
          Câu tiếp <ChevronRight size={16} />
        </GhostBtn>
        {!checked ? (
          <PrimaryBtn disabled={answers.some((a) => a === null)} onClick={submitPart}>
            Nộp bài & xem giải thích
          </PrimaryBtn>
        ) : (
          <>
            <p role="status" className="font-bold">
              Điểm: {score}/{questions.length} ({Math.round((score / questions.length) * 100)}%)
            </p>
            <GhostBtn onClick={() => { setAnswers(questions.map(() => null)); setChecked(false); setShowTranscript(false); setActiveQ(0); }}>
              <RotateCcw size={16} /> Làm lại
            </GhostBtn>
          </>
        )}
        {setIndex > 0 && (
          <GhostBtn onClick={() => setSetIndex((i) => Math.max(0, i - 1))}>
            <ChevronLeft size={16} /> Bài trước
          </GhostBtn>
        )}
        {setIndex < sets.length - 1 && (
          <GhostBtn onClick={() => setSetIndex((i) => Math.min(sets.length - 1, i + 1))}>
            Bài tiếp theo <ChevronRight size={16} />
          </GhostBtn>
        )}
        {part.num < 7 && (
          <GhostBtn onClick={() => go({ name: "part", id: `part${part.num + 1}` })}>
            Sang Part {part.num + 1} <ChevronRight size={16} />
          </GhostBtn>
        )}
        {part.num === 7 && (
          <PrimaryBtn onClick={() => go({ name: "mock" })}>
            <ClipboardList size={16} /> Vào luyện đề
          </PrimaryBtn>
        )}
      </div>
      {!checked && answers.some((a) => a === null) && (
        <p className="text-sm text-[var(--dim)]">Chọn đủ {questions.length} câu rồi bấm Nộp bài.</p>
      )}
      </>
      )}
    </div>
  );
}


// ---------- Bộ luyện theo chương (Chapter 1-4) ----------
interface ChapterUnit {
  id: string;
  chapter: string;
  title: string;
  vi: string;
  groups: PartGroup[];
  directions?: string;
  hideOptions?: boolean;
  themeNotes?: { title: string; points: string[] }[];
  grammarLesson?: (typeof GRAMMAR_LESSONS)[number];
}

function chapterUnits(): ChapterUnit[] {
  const listening: ChapterUnit[] = [
    { id: "ch1-part1", chapter: "Chapter 1 · Listening", title: "Part 1: Photographs", vi: "Nghe mô tả tranh — Theme Notes + Mini-Test 6 tranh", groups: CH_PART1, directions: "dir-part1", hideOptions: true, themeNotes: LISTENING_THEME_NOTES["part1"] },
    { id: "ch1-part2", chapter: "Chapter 1 · Listening", title: "Part 2: Questions and Responses", vi: "Hỏi đáp — Theme Notes + Mini-Test 25 câu", groups: CH_PART2, directions: "dir-part2", hideOptions: true, themeNotes: LISTENING_THEME_NOTES["part2"] },
    { id: "ch1-part3", chapter: "Chapter 1 · Listening", title: "Part 3: Short Conversations", vi: "Hội thoại ngắn — Theme Notes + Mini-Test 6 hội thoại", groups: CH_PART3, directions: "dir-part3", themeNotes: LISTENING_THEME_NOTES["part3"] },
    { id: "ch1-part4", chapter: "Chapter 1 · Listening", title: "Part 4: Short Talks", vi: "Bài nói ngắn — Theme Notes + Mini-Test 5 bài nói", groups: CH_PART4, directions: "dir-part4", themeNotes: LISTENING_THEME_NOTES["part4"] },
  ];
  const grammar: ChapterUnit[] = GRAMMAR_LESSONS.map((lesson) => ({
    id: lesson.id,
    chapter: "Chapter 2 · Grammar Part 5-6",
    title: `Bài ${lesson.num}: ${lesson.title}`,
    vi: `${lesson.vi} — Grammar Notes + Mini-Test Part 5 (10 câu) + Part 6 (4 chỗ trống)`,
    groups: [{ id: `${lesson.id}-mini`, questions: lesson.mini }, lesson.passage6],
    grammarLesson: lesson,
  }));
  const review = (id: string, title: string, lessons: typeof GRAMMAR_LESSONS, step: number): ChapterUnit => ({
    id,
    chapter: "Chapter 2 · Grammar Part 5-6",
    title,
    vi: "Đề ôn trộn các bài ngữ pháp, làm như Part 5 thật",
    groups: [
      {
        id: `${id}-group`,
        questions: lessons.flatMap((l) => l.mini.filter((_, i) => i % step === 0)),
      },
    ],
  });
  const reading: ChapterUnit[] = [
    { id: "ch3-part7", chapter: "Chapter 3 · Reading", title: "Part 7: Reading Comprehension", vi: "Đọc hiểu — Theme Notes + Mini-Test đoạn đơn, đoạn đôi, đoạn ba", groups: CH_PART7, themeNotes: READING_THEME_NOTES },
  ];
  return [
    ...listening,
    ...grammar.slice(0, 5),
    review("g-review-1", "Review Test 1 (Bài 1-5)", GRAMMAR_LESSONS.slice(0, 5), 2),
    ...grammar.slice(5),
    review("g-review-2", "Review Test 2 (Bài 6-10)", GRAMMAR_LESSONS.slice(5), 2),
    review("g-final", "Final Test (Bài 1-10)", GRAMMAR_LESSONS, 3),
    ...reading,
  ];
}

function MiniTestRunner(props: ViewProps & { unit: ChapterUnit }) {
  const { unit, state, onAttempt, onMistake, onLesson } = props;
  const questions = useMemo(
    () => unit.groups.flatMap((g) => g.questions.map((q) => ({ group: g, q }))),
    [unit],
  );
  const [mode, setMode] = useState<"drill" | "exam">("exam");
  const [answers, setAnswers] = useState<(number | null)[]>(questions.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const recordedRef = useRef(false);
  const score = questions.filter(({ q }, i) => answers[i] === q.answer).length;
  const allAnswered = answers.every((a) => a !== null);
  const finished = mode === "exam" ? submitted : allAnswered;

  const record = () => {
    if (recordedRef.current) return;
    recordedRef.current = true;
    const pct = Math.round((score / questions.length) * 100);
    onLesson(unit.id, "done", pct);
    onAttempt("mini-test", `${unit.chapter} · ${unit.title}`, score, questions.length);
    questions.forEach(({ q }, i) => {
      if (answers[i] !== q.answer) {
        onMistake({
          source: `${unit.title}`,
          question: q.q,
          correctAnswer: q.options[q.answer] ?? "",
          userAnswer: answers[i] != null ? (q.options[answers[i]!] ?? "") : "(chưa chọn)",
          explain: q.explain,
        });
      }
    });
  };

  useEffect(() => {
    if (mode === "drill" && allAnswered) record();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, allAnswered]);

  const reset = (nextMode: "drill" | "exam") => {
    setMode(nextMode);
    setAnswers(questions.map(() => null));
    setSubmitted(false);
    setShowTranscript(false);
    recordedRef.current = false;
  };

  let qIndex = -1;
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2" aria-label="Chọn chế độ làm bài">
        <Chip active={mode === "drill"} onClick={() => reset("drill")}>
          Drill · chấm ngay
        </Chip>
        <Chip active={mode === "exam"} onClick={() => reset("exam")}>
          Exam · nộp mới xem đáp án
        </Chip>
        <span className="text-sm text-[var(--dim)]">
          {questions.length} câu · đã chọn {answers.filter((a) => a !== null).length}/{questions.length}
          {mode === "drill" && ` · đúng ${score}`}
        </span>
      </div>

      {unit.directions && DIRECTIONS_AUDIO[unit.directions] && (
        <HelpDetails label="Lời dẫn đầu phần thi">
          <audio controls preload="none" src={DIRECTIONS_AUDIO[unit.directions]} className="w-full" aria-label="Audio lời dẫn phần thi" />
        </HelpDetails>
      )}

      {unit.groups.map((group) => (
        <Card key={group.id}>
          {group.image && (
            <img src={group.image} alt={group.imageAlt ?? "Tranh Part 1"} className="mb-4 max-h-[45vh] w-full rounded-[var(--radius)] bg-[var(--surface-alt)] object-contain sm:max-h-[460px]" />
          )}
          {group.audio && (
            <div className="mb-4">
              
              <audio controls preload="none" src={group.audio} className="w-full" aria-label={`Audio ${unit.title}`} />
            </div>
          )}
          {group.passage && (
            <div className="mb-4 whitespace-pre-line rounded-[var(--radius)] bg-[var(--surface-alt)] p-4 leading-[1.75]">{finished || mode === "drill" ? <TappableText text={group.passage} /> : group.passage}</div>
          )}
          <div className="grid gap-3">
            {group.questions.map((q) => {
              qIndex += 1;
              const i = qIndex;
              const checked = mode === "exam" ? submitted : answers[i] !== null;
              return (
                <McqBlock
                  key={`${group.id}-${i}`}
                  mcq={q}
                  index={i}
                  selected={answers[i] ?? null}
                  checked={checked}
                  hideQuestion={unit.hideOptions}
                  hideOptions={unit.hideOptions}
                  speakable={mode === "drill" && !unit.hideOptions}
                  showTags={!unit.hideOptions}
                  mistakeSource={unit.title}
                  existingMistake={state.mistakes.some((m) => m.source === unit.title && m.question === q.q)}
                  onSelect={(v) => setAnswers((a) => a.map((x, j) => (j === i ? v : x)))}
                />
              );
            })}
          </div>
          {group.transcript && finished && (
            <div className="mt-4">
              <GhostBtn onClick={() => setShowTranscript((s) => !s)}>
                {showTranscript ? "Ẩn transcript" : "Xem transcript bài nghe"}
              </GhostBtn>
              {showTranscript && (
                <p className="mt-2.5 rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5 leading-relaxed"><TappableText text={group.transcript} /></p>
              )}
            </div>
          )}
        </Card>
      ))}

      <div className="flex flex-wrap items-center gap-3">
        {mode === "exam" && !submitted ? (
          <>
            <PrimaryBtn
              disabled={!allAnswered}
              onClick={() => {
                setSubmitted(true);
                record();
              }}
            >
              Nộp bài & xem đáp án, giải thích
            </PrimaryBtn>
            {!allAnswered && <span className="text-sm text-[var(--dim)]">Chọn đủ {questions.length} câu rồi nộp.</span>}
          </>
        ) : finished ? (
          <>
            <p role="status" className="font-bold">
              Điểm: {score}/{questions.length} câu đúng ({Math.round((score / questions.length) * 100)}%). Câu sai đã lưu vào Ôn lại lỗi sai.
            </p>
            <GhostBtn onClick={() => reset(mode)}>
              <RotateCcw size={16} /> Làm lại
            </GhostBtn>
          </>
        ) : null}
      </div>
    </div>
  );
}

function ChaptersView(props: ViewProps & { unitIdParam?: string; scope?: "lr" | "grammar" }) {
  const { go, state } = props;
  const units = useMemo(chapterUnits, []);
  const unitId = props.unitIdParam ?? null;
  const [chTopic, setChTopic] = useState("Tất cả");
  const [chLevel, setChLevel] = useState("Tất cả");
  const unitTopic = (u: ChapterUnit) =>
    classifyTopic(u.groups.flatMap((g) => [g.passage ?? "", g.transcript ?? "", ...g.questions.map((q) => q.q)]).join(" "));
  const unitMeta = (u: ChapterUnit) =>
    u.grammarLesson
      ? getQuestionLevelMeta({ manualLevel: grammarLessonLevel(u.grammarLesson.num) })
      : getQuestionLevelMeta({
          passage: u.groups.map((g) => g.passage ?? "").join(" "),
          transcript: u.hideOptions ? undefined : u.groups.map((g) => g.transcript ?? "").join(" "),
          question: u.groups.flatMap((g) => g.questions.map((q) => q.q)).join(" "),
          options: u.groups.flatMap((g) => g.questions.flatMap((q) => q.options)),
          partNum: u.hideOptions ? 1 : undefined,
        });
  const unitLevel = (u: ChapterUnit) => unitMeta(u).level ?? "unknown";
  const unit = units.find((u) => u.id === unitId) ?? null;
  const lessons = lessonMap(state);
  const totalQuestions = PARTS.reduce((n, p) => n + p.groups.reduce((m, g) => m + g.questions.length, 0), 0);

  if (unit) {
    return (
      <div className="mx-auto grid w-full max-w-[760px] gap-4">
        <PageHead crumb={unit.chapter} title={unit.title} sub={unit.vi} />
        {unit.themeNotes && (
          <HelpDetails label="Giải thích kỹ">
          <div className="grid gap-3">
            {unit.themeNotes.map((note) => (
              <Card key={note.title}>
                <h3 className="mb-2 font-bold text-[var(--accent-strong)]">{note.title}</h3>
                <ul className="grid gap-1.5 leading-relaxed">
                  {note.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <Check size={17} className="mt-1 shrink-0 text-[var(--green)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
          </HelpDetails>
        )}
        {unit.grammarLesson && (
          <HelpDetails label="Giải thích kỹ">
          <div className="grid gap-3">
            {unit.grammarLesson.notes.map((note) => (
              <Card key={note.point}>
                <p className="font-semibold leading-relaxed">{note.point}</p>
                <p className="mt-2 rounded-[var(--radius)] bg-[var(--accent-soft)] px-3.5 py-2.5 font-medium text-[var(--accent-strong)]">{note.structure}</p>
                <div className="mt-2.5 flex items-start justify-between gap-3">
                  <p className="min-w-0 leading-relaxed">
                    {note.example} <span className="text-[var(--dim)]">— {note.exampleVi}</span>
                  </p>
                  <ExampleAudioButton src={GRAMMAR_EXAMPLE_AUDIO[note.example]} label={note.example} />
                </div>
                <p className="mt-2.5 rounded-[var(--radius)] bg-[var(--amber-soft)] p-3 text-[15px] leading-relaxed">
                  <strong>Bẫy hay gặp:</strong> {note.trap}
                </p>
              </Card>
            ))}
          </div>
          </HelpDetails>
        )}
        <MiniTestRunner {...props} unit={unit} />
      </div>
    );
  }

  const scope = props.scope ?? "lr";
  const chapters = scope === "grammar" ? ["Chapter 2 · Grammar Part 5-6"] : ["Chapter 1 · Listening", "Chapter 3 · Reading"];
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5">
      <PageHead
        crumb="TOEIC Listening & Reading"
        title={scope === "grammar" ? "Chuyên đề Part 5-6" : "Bộ luyện theo chương"}
        sub={scope === "grammar" ? "Chapter 2 · Grammar Part 5-6" : `${fmtNum(totalQuestions)} câu · Listening, Reading`}
      />
      {scope === "lr" && (
      <div className="flex gap-2" role="tablist" aria-label="Luyện tập theo Part hoặc chương">
        <Chip active={false} onClick={() => go({ name: "practice" })}>Theo Part</Chip>
        <Chip active onClick={() => {}}>Theo chương</Chip>
      </div>
      )}
      <FilterDetails label={chTopic !== "Tất cả" || chLevel !== "Tất cả" ? `Lọc · ${chTopic} · ${chLevel}` : "Lọc"}>
        <TopicLevelFilter
          topic={chTopic}
          level={chLevel}
          onTopic={setChTopic}
          onLevel={setChLevel}
          topicCounts={countBy(units, unitTopic)}
          levelCounts={countBy(units, unitLevel)}
          totalLabel={`${units.length} bài`}
        />
      </FilterDetails>
      {chapters.map((chapter) => (
        <section key={chapter} className="grid gap-2.5">
          <h2 className="text-lg font-bold">{chapter}</h2>
          {units
            .filter((u) => u.chapter === chapter)
            .filter((u) => (chTopic === "Tất cả" || unitTopic(u) === chTopic) && (chLevel === "Tất cả" || unitLevel(u) === chLevel))
            .map((u) => {
              const prog = lessons.get(u.id);
              const count = u.groups.reduce((n, g) => n + g.questions.length, 0);
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => go({ name: "chapters", unitId: u.id })}
                  className="flex min-h-14 items-center gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition hover:border-[var(--accent)]"
                >
                  <StatusIcon done={prog?.status === "done"} started={prog?.status === "in_progress"} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold">{u.title}</span>
                    <span className="line-clamp-2 block text-sm leading-relaxed text-[var(--dim)]">{u.vi}</span>
                    <span className="mt-1.5 block">
                      <TopicLevelTags
                        topic={classifyTopic(
                          u.groups
                            .flatMap((g) => [g.passage ?? "", g.transcript ?? "", ...g.questions.map((q) => q.q)])
                            .join(" "),
                        )}
                        level={unitMeta(u).level}
                        levelLabel={unitMeta(u).label}
                      />
                    </span>
                  </span>
                  <span className="shrink-0 text-sm font-semibold text-[var(--accent-strong)]">
                    {count} câu{prog?.score != null ? ` · ${prog.score}%` : ""}
                  </span>
                  <ChevronRight size={18} className="shrink-0 text-[var(--dim)]" />
                </button>
              );
            })}
        </section>
      ))}
      {scope === "lr" && (
      <section className="grid gap-2.5">
        <h2 className="text-lg font-bold">Chapter 4 · Practice Test</h2>
        <Card>
          <p className="text-sm text-[var(--dim)]">200 câu · Listening 45′ · Reading 75′</p>
          <div className="mt-4">
            <PrimaryBtn onClick={() => go({ name: "mock" })}>
              <ClipboardList size={17} /> Vào Luyện đề
            </PrimaryBtn>
          </div>
        </Card>
      </section>
      )}
    </div>
  );
}

type DictationPracticeMode = "full" | "fill-medium" | "fill-hard";
type AlignToken = {
  kind: "correct" | "wrong" | "missing" | "extra";
  target?: string;
  typed?: string;
};

function alignWords(target: string, typed: string) {
  const norm = (s: string) =>
    s
      .toLowerCase()
      .replace(/[’]/g, "'")
      .replace(/n't\b/g, " not")
      .replace(/'re\b/g, " are")
      .replace(/'ve\b/g, " have")
      .replace(/'ll\b/g, " will")
      .replace(/'d\b/g, " would")
      .replace(/'m\b/g, " am")
      .replace(/[-]/g, " ")
      .replace(/[.,!?;:'"]/g, "")
      .split(/\s+/)
      .filter(Boolean);
  const t = norm(target);
  const u = norm(typed);
  const targetWords = target.split(/\s+/).filter(Boolean);
  const dp: number[][] = Array.from({ length: t.length + 1 }, () =>
    new Array(u.length + 1).fill(0),
  );
  for (let i = 0; i <= t.length; i++) dp[i]![0] = i * 10;
  for (let j = 0; j <= u.length; j++) dp[0]![j] = j * 11;
  for (let i = 1; i <= t.length; i++) {
    for (let j = 1; j <= u.length; j++) {
      dp[i]![j] = Math.min(
        dp[i - 1]![j - 1]! + (t[i - 1] === u[j - 1] ? 0 : 10),
        dp[i - 1]![j]! + 10,
        dp[i]![j - 1]! + 11,
      );
    }
  }
  const tokens: AlignToken[] = [];
  let i = t.length;
  let j = u.length;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && t[i - 1] === u[j - 1] && dp[i]![j] === dp[i - 1]![j - 1]) {
      tokens.unshift({ kind: "correct", target: targetWords[i - 1], typed: u[j - 1] });
      i--; j--;
    } else if (i > 0 && j > 0 && dp[i]![j] === dp[i - 1]![j - 1]! + 10) {
      tokens.unshift({ kind: "wrong", target: targetWords[i - 1], typed: u[j - 1] });
      i--; j--;
    } else if (i > 0 && dp[i]![j] === dp[i - 1]![j]! + 10) {
      tokens.unshift({ kind: "missing", target: targetWords[i - 1] });
      i--;
    } else if (j > 0) {
      tokens.unshift({ kind: "extra", typed: u[j - 1] });
      j--;
    } else break;
  }
  const correct = tokens.filter((x) => x.kind === "correct").length;
  const pct = Math.round((correct / Math.max(1, t.length, u.length)) * 100);
  return {
    tokens,
    pct,
    correct,
    wrong: tokens.filter((x) => x.kind === "wrong").length,
    missing: tokens.filter((x) => x.kind === "missing").length,
    extra: tokens.filter((x) => x.kind === "extra").length,
    total: t.length,
  };
}

function wordDiff(target: string, typed: string) {
  const r = alignWords(target, typed);
  return {
    words: target.split(/\s+/),
    matched: r.tokens.filter((x) => x.target).map((x) => x.kind === "correct"),
    pct: r.pct,
  };
}

function DictationReadAloud({ label }: { label: string }) {
  const [recording, setRecording] = useState(false);
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setUrl(URL.createObjectURL(new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" })));
        setRecording(false);
      };
      recorderRef.current = recorder;
      recorder.start();
      setRecording(true);
      setError("");
    } catch {
      setError("Trình duyệt chưa cấp quyền micro nên chưa ghi âm đọc lại được.");
    }
  };
  return (
    <div className="mt-3 rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5">
      <p className="text-sm font-semibold">Đọc lại câu này (shadowing)</p>
      <p className="mt-0.5 text-sm text-[var(--dim)]">Nghe voice, đọc to theo đúng nhịp rồi ghi âm nghe lại giọng của bạn.</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {recording ? (
          <PrimaryBtn onClick={() => recorderRef.current?.stop()}>
            <Pause size={16} /> Dừng ghi âm
          </PrimaryBtn>
        ) : (
          <GhostBtn onClick={() => void start()}>
            <Mic size={16} /> Ghi âm đọc lại
          </GhostBtn>
        )}
      </div>
      {error && <p role="alert" className="mt-2 text-sm font-medium text-[var(--red)]">{error}</p>}
      {url && <audio controls src={url} className="mt-2.5 w-full" aria-label={`Bản ghi đọc lại ${label}`} />}
    </div>
  );
}

function DictationItemPractice({
  item,
  speed,
  onSpeed,
  label,
  mode,
  repeatCount,
  onRepeatCount,
  showTranscript,
  autoNext,
  marked,
  existingMistakeQuestions,
  onResult,
  onNext,
  onMarkReview,
  compact = false,
}: {
  item: DictationItem;
  speed: number;
  onSpeed?: (n: number) => void;
  label: string;
  mode: DictationPracticeMode;
  repeatCount: number; // 1, 2, 3, 5, 10 lần; 0 = lặp vô tận
  onRepeatCount: (n: number) => void;
  showTranscript: boolean;
  autoNext: boolean;
  marked: boolean;
  existingMistakeQuestions?: Set<string>;
  onResult: (item: DictationItem, pct: number, typed: string) => void;
  onNext?: () => void;
  onMarkReview: (item: DictationItem) => void;
  compact?: boolean;
}) {
  const [text, setText] = useState("");
  const [fillValues, setFillValues] = useState<Record<number, string>>({});
  const [error, setError] = useState("");
  const [hint, setHint] = useState(0);
  const [nextWordHints, setNextWordHints] = useState(0);
  const [result, setResult] = useState<ReturnType<typeof alignWords> | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [showAnswerImmediately, setShowAnswerImmediately] = useState(() => {
    try { return window.localStorage.getItem("dictation-show-answer-immediately") !== "off"; } catch { return true; }
  });
  const [showFullAnswer, setShowFullAnswer] = useState(false);
  const [fixedWords, setFixedWords] = useState<Set<string>>(new Set());
  const [playsLeft, setPlaysLeft] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const playerRef = useRef<HTMLDivElement | null>(null);
  const rateRef = useRef(speed);
  useEffect(() => {
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setMenuOpen(false);
    rateRef.current = speed;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item.id]);
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (playerRef.current && !playerRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);
  const [micListening, setMicListening] = useState(false);
  const [micError, setMicError] = useState("");
  const micRef = useRef<{ stop: () => void } | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const remainingRef = useRef(1);
  const autoNextTimerRef = useRef<number | null>(null);
  useEffect(() => () => {
    if (autoNextTimerRef.current !== null) window.clearTimeout(autoNextTimerRef.current);
  }, [item.id]);
  const words = item.text.replace(/[.,!?;:""]/g, "").split(/\s+/).filter(Boolean);
  const displayWords = item.text.split(/\s+/).filter(Boolean);
  const skeleton = words.map((w) => w[0] + "•".repeat(Math.max(0, w.length - 1))).join("  ");
  const half = words.slice(0, Math.ceil(words.length / 2)).join(" ");
  const blankIndices = displayWords
    .map((_, i) => i)
    .filter((i) => (mode === "fill-medium" ? i % 3 === 2 : mode === "fill-hard" ? i % 2 === 1 : false));
  useEffect(() => {
    remainingRef.current = repeatCount === 0 ? Number.POSITIVE_INFINITY : repeatCount;
    setPlaysLeft(repeatCount);
  }, [repeatCount, item.id]);
  const typedSentence =
    mode === "full"
      ? text
      : displayWords.map((w, i) => (blankIndices.includes(i) ? (fillValues[i] ?? "") : w)).join(" ");

  const play = (rate: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    remainingRef.current = repeatCount === 0 ? Number.POSITIVE_INFINITY : repeatCount;
    setPlaysLeft(repeatCount);
    rateRef.current = rate;
    audio.loop = repeatCount === 0;
    audio.playbackRate = rate;
    audio.currentTime = 0;
    setCurrentTime(0);
    void audio.play().catch(() => setError("Chưa phát được voice, bấm Nghe lại."));
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      return;
    }
    if (remainingRef.current <= 0) {
      remainingRef.current = repeatCount === 0 ? Number.POSITIVE_INFINITY : repeatCount;
      setPlaysLeft(repeatCount);
      audio.currentTime = 0;
    }
    rateRef.current = speed;
    audio.loop = repeatCount === 0;
    audio.playbackRate = speed;
    void audio.play().catch(() => setError("Chưa phát được voice, bấm Nghe lại."));
  };

  const seek = (value: number) => {
    const audio = audioRef.current;
    setCurrentTime(value);
    if (audio) audio.currentTime = value;
  };

  const changeVolume = (value: number) => {
    setVolume(value);
    setMuted(value === 0);
    const audio = audioRef.current;
    if (audio) {
      audio.volume = value;
      audio.muted = value === 0;
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    const audio = audioRef.current;
    if (audio) audio.muted = next;
  };

  const check = () => {
    if (mode === "full" && !text.trim()) {
      setError("Gõ lại câu nghe được trước rồi bấm Kiểm tra.");
      return;
    }
    if (mode !== "full" && blankIndices.some((i) => !(fillValues[i] ?? "").trim())) {
      setError("Điền hết các ô trống trước rồi bấm Kiểm tra.");
      return;
    }
    const r = alignWords(item.text, typedSentence);
    if (result) {
      const prevBad = new Set(
        result.tokens.filter((t) => t.kind === "wrong" || t.kind === "missing").map((t) => (t.target ?? "").toLowerCase()),
      );
      setFixedWords(
        new Set(
          r.tokens
            .filter((t) => t.kind === "correct" && prevBad.has((t.target ?? "").toLowerCase()))
            .map((t) => (t.target ?? "").toLowerCase()),
        ),
      );
    }
    setResult(r);
    setError("");
    onResult(item, r.pct, typedSentence.trim());
    if (autoNext && r.pct >= 80 && onNext) {
      if (autoNextTimerRef.current !== null) window.clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = window.setTimeout(onNext, 1400);
    }
  };

  const giveUp = () => {
    setRevealed(true);
    setShowFullAnswer(true);
    if (!result || result.pct < 80) {
      onResult(item, result?.pct ?? 0, typedSentence.trim());
    }
  };

  const nextHintWords = result
    ? result.tokens.filter((t) => t.kind === "wrong" || t.kind === "missing").map((t) => t.target ?? "")
    : [];

  const toggleMic = () => {
    if (micListening) {
      micRef.current?.stop();
      setMicListening(false);
      return;
    }
    const Ctor = (
      window as unknown as {
        SpeechRecognition?: new () => unknown;
        webkitSpeechRecognition?: new () => unknown;
      }
    ).SpeechRecognition ??
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;
    if (!Ctor) {
      setMicError("Trình duyệt này chưa hỗ trợ nhập bằng giọng nói, chị gõ tay giúp em nhé.");
      return;
    }
    const rec = new Ctor() as {
      lang: string;
      interimResults: boolean;
      continuous: boolean;
      onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
      onerror: (() => void) | null;
      onend: (() => void) | null;
      start: () => void;
      stop: () => void;
    };
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.continuous = false;
    rec.onresult = (e) => {
      let heard = "";
      for (let i = 0; i < e.results.length; i++) {
        const alt = e.results[i]?.[0];
        if (alt) heard += `${alt.transcript} `;
      }
      const clean = heard.trim();
      if (clean) {
        setText((prev) => (prev.trim() ? `${prev.trim()} ${clean}` : clean));
        setError("");
      }
    };
    rec.onerror = () => {
      setMicListening(false);
      setMicError("Chưa nghe được giọng nói, chị thử lại hoặc gõ tay nhé.");
    };
    rec.onend = () => setMicListening(false);
    try {
      rec.start();
      micRef.current = rec;
      setMicError("");
      setMicListening(true);
    } catch {
      setMicError("Chưa mở được micro, chị kiểm tra quyền micro rồi thử lại nhé.");
    }
  };

  const hintButton = (
    <GhostBtn
      disabled={hint >= 3}
      onClick={() => setHint((h) => Math.min(3, h + 1))}
      ariaLabel={`Xem gợi ý ${Math.min(3, hint + 1)} cho ${label}`}
    >
      <Lightbulb size={16} /> Gợi ý {hint}/3
    </GhostBtn>
  );

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        {!compact && (
          <>
            <span className="flex items-center gap-1.5 text-sm font-semibold">
              <Headphones size={16} className="text-[var(--accent)]" /> {label}
            </span>
            <TopicLevelTags topic={item.topic ?? "Công việc & văn phòng"} level={(item.level as Cefr) ?? "B1"} />
          </>
        )}
        {marked && (
          <span className="rounded-full bg-[var(--amber-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--amber)]">
            Đã đánh dấu ôn lại
          </span>
        )}
        <span className="ml-auto">{hintButton}</span>
      </div>
      <div ref={playerRef} className="relative">
        <div className="flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--border)] bg-[var(--accent-soft)] py-1.5 pl-1.5 pr-1 sm:gap-2 sm:pl-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? `Tạm dừng audio ${label}` : `Phát audio ${label}`}
            className="btn-pop flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--on-accent)]"
          >
            {playing ? <Pause size={19} aria-hidden /> : <Play size={19} aria-hidden />}
          </button>
          <span className="shrink-0 text-[13px] font-semibold tabular-nums text-[var(--accent-strong)] sm:text-sm" aria-label={`Đã phát ${fmtAudioTime(currentTime)} trên ${fmtAudioTime(duration)}`}>
            {fmtAudioTime(currentTime)} / {fmtAudioTime(duration)}
          </span>
          <input
            type="range"
            min={0}
            max={duration > 0 ? duration : 0}
            step={0.1}
            value={Math.min(currentTime, duration > 0 ? duration : currentTime)}
            onChange={(e) => seek(Number(e.target.value))}
            aria-label={`Tua audio ${label}`}
            className="h-11 min-w-[52px] flex-1 cursor-pointer accent-[var(--accent)]"
          />
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Bật tiếng" : "Tắt tiếng"}
            aria-pressed={muted}
            className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--accent-strong)] hover:bg-[var(--surface)] min-[420px]:flex"
          >
            {muted ? <VolumeX size={19} aria-hidden /> : <Volume2 size={19} aria-hidden />}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Mở menu nghe lại, lặp voice và tốc độ phát"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--accent-strong)] hover:bg-[var(--surface)] ${menuOpen ? "bg-[var(--surface)]" : ""}`}
          >
            <MoreVertical size={20} aria-hidden />
          </button>
        </div>
        {menuOpen && (
          <div
            role="menu"
            aria-label="Tùy chọn phát audio"
            className="cute-shadow-lift absolute right-0 top-full z-30 mt-2 w-[268px] max-w-[calc(100vw-3rem)] rounded-[20px] border-[1.5px] border-[var(--border)] bg-[var(--surface)] p-2.5"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => { setMenuOpen(false); play(speed); }}
              className="flex min-h-11 w-full items-center gap-2.5 rounded-[14px] px-3 py-2 text-left font-bold text-[var(--text)] hover:bg-[var(--surface-alt)]"
            >
              <Volume2 size={17} className="text-[var(--accent-strong)]" aria-hidden /> Nghe lại
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => { setMenuOpen(false); play(0.75); }}
              className="flex min-h-11 w-full items-center gap-2.5 rounded-[14px] px-3 py-2 text-left font-bold text-[var(--text)] hover:bg-[var(--surface-alt)]"
            >
              <RotateCcw size={17} className="text-[var(--accent-strong)]" aria-hidden /> Nghe chậm 0.75x
            </button>
            <p className="mt-1.5 flex items-center gap-1.5 px-3 text-sm font-bold text-[var(--dim)]">
              <Repeat size={15} aria-hidden /> Lặp voice
            </p>
            <div className="mt-1 flex flex-wrap gap-1.5 px-1" aria-label="Chọn số lần lặp voice">
              {VOICE_REPEAT_OPTIONS.map(([n, text]) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={repeatCount === n}
                  aria-label={`Lặp voice ${text.toLowerCase()}`}
                  onClick={() => {
                    onRepeatCount(n);
                    remainingRef.current = n === 0 ? Number.POSITIVE_INFINITY : n;
                    setPlaysLeft(n);
                    if (audioRef.current) audioRef.current.loop = n === 0;
                    setMenuOpen(false);
                  }}
                  className={`min-h-11 rounded-full border-2 px-3 py-1.5 text-sm font-bold transition ${repeatCount === n ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"}`}
                >
                  {text}
                </button>
              ))}
            </div>
            <p className="mt-2.5 px-3 text-sm font-bold text-[var(--dim)]">Tốc độ phát</p>
            <div className="mt-1 flex flex-wrap gap-1.5 px-1" aria-label="Chọn tốc độ phát">
              {[0.75, 0.9, 1, 1.15, 1.3].map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={speed === s}
                  aria-label={`Tốc độ phát ${s}x`}
                  onClick={() => {
                    onSpeed?.(s);
                    rateRef.current = s;
                    if (audioRef.current) audioRef.current.playbackRate = s;
                    setMenuOpen(false);
                  }}
                  className={`min-h-11 rounded-full border-2 px-3 py-1.5 text-sm font-bold transition ${speed === s ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"}`}
                >
                  {s}x
                </button>
              ))}
            </div>
            <label className="mt-2.5 flex items-center gap-2 px-3 text-sm font-bold text-[var(--dim)]">
              {muted ? <VolumeX size={16} aria-hidden /> : <Volume2 size={16} aria-hidden />}
              Âm lượng
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => changeVolume(Number(e.target.value))}
                aria-label="Âm lượng audio"
                className="h-11 min-w-0 flex-1 cursor-pointer accent-[var(--accent)]"
              />
            </label>
          </div>
        )}
        <audio
          ref={audioRef}
          key={item.id}
          preload="metadata"
          src={item.audio}
          loop={repeatCount === 0}
          className="hidden"
          aria-label={`Audio ${label}`}
          onPlay={(e) => {
            setPlaying(true);
            e.currentTarget.playbackRate = rateRef.current;
            if (remainingRef.current <= 0) remainingRef.current = repeatCount === 0 ? Number.POSITIVE_INFINITY : repeatCount;
          }}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
          onDurationChange={(e) => setDuration(e.currentTarget.duration || 0)}
          onEnded={(e) => {
            if (repeatCount === 0) return;
            remainingRef.current -= 1;
            setPlaysLeft(Math.max(0, remainingRef.current));
            if (remainingRef.current > 0) {
              e.currentTarget.currentTime = 0;
              void e.currentTarget.play();
            } else {
              setPlaying(false);
            }
          }}
        />
      </div>
      {showTranscript && (
        <p className="mt-2 rounded-[var(--radius)] bg-[var(--accent-soft)] px-3.5 py-2.5 leading-relaxed">
          <strong>Transcript:</strong> <TappableText text={item.text} />
          <span className="block text-sm text-[var(--dim)]">{item.meaning}</span>
        </p>
      )}
      {playsLeft > 0 && repeatCount !== 1 && (
        <span role="status" className="sr-only">Còn {playsLeft} lượt phát</span>
      )}
      {hint >= 1 && (
        <p className="mt-2.5 rounded-[var(--radius)] bg-[var(--amber-soft)] px-3.5 py-2.5 leading-relaxed">
          <strong>Gợi ý 1:</strong> Câu có {words.length} từ · chữ cái đầu:{" "}
          <span className="font-mono font-semibold">{skeleton}</span>
        </p>
      )}
      {hint >= 2 && (
        <p className="mt-2 rounded-[var(--radius)] bg-[var(--amber-soft)] px-3.5 py-2.5 leading-relaxed">
          <strong>Gợi ý 2 (nghĩa):</strong> {item.meaning}
        </p>
      )}
      {hint >= 3 && (
        <p className="mt-2 rounded-[var(--radius)] bg-[var(--amber-soft)] px-3.5 py-2.5 leading-relaxed">
          <strong>Gợi ý 3:</strong> Nửa đầu câu là “{half} …” · Điểm cần chú ý: {item.focus}
        </p>
      )}

      {mode === "full" ? (
        <>
        <div className="mt-4 flex items-start gap-2">
        <label className="block min-w-0 flex-1">
          <span className="sr-only">Câu nghe được</span>
          <textarea
            {...FIELDS.recordMistake.userAnswer}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                check();
              }
            }}
            rows={3}
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="off"
            placeholder="Type what you hear..."
            aria-label={`Gõ lại ${label}`}
            className="w-full rounded-[var(--radius)] border-2 border-[var(--accent)] bg-[var(--surface)] p-4 text-lg leading-relaxed shadow-[0_3px_0_rgba(71,105,170,0.14)]"
          />
        </label>
        <button
          type="button"
          onClick={toggleMic}
          aria-label={micListening ? "Dừng nhập bằng giọng nói" : "Nói để nhập đáp án"}
          title={micListening ? "Đang nghe... bấm để dừng" : "Nói để nhập"}
          className={`btn-pop-soft flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 ${micListening ? "border-[var(--red)] bg-[var(--red-soft)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--accent-strong)]"}`}
        >
          <Mic size={19} className={micListening ? "voice-playing-icon text-[var(--red)]" : undefined} aria-hidden />
        </button>
        </div>
        {micListening && <p role="status" className="mt-1.5 text-sm font-semibold text-[var(--red)]">Đang nghe... bấm mic để dừng</p>}
        {micError && (
          <p role="alert" className="mt-1.5 text-sm font-medium text-[var(--red)]">{micError}</p>
        )}
        </>
      ) : (
        <div className="mt-3.5">
          <p className="mb-1.5 text-sm font-semibold">
            Điền từ còn thiếu ({mode === "fill-medium" ? "mức vừa" : "mức khó"} · {blankIndices.length} ô trống)
          </p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3.5 text-lg leading-relaxed">
            {displayWords.map((w, i) =>
              blankIndices.includes(i) ? (
                <input
                  key={i}
                  value={fillValues[i] ?? ""}
                  onChange={(e) => {
                    setFillValues((v) => ({ ...v, [i]: e.target.value }));
                    setError("");
                  }}
                  aria-label={`Điền từ còn thiếu thứ ${blankIndices.indexOf(i) + 1} trong ${label}`}
                  placeholder="____"
                  className="min-h-11 w-28 rounded-[var(--radius)] border-b-2 border-dashed border-[var(--amber)] bg-[var(--amber-soft)] px-2 py-1 text-center font-semibold"
                />
              ) : (
                <span key={i}>{w}</span>
              ),
            )}
          </div>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-1.5 text-sm font-medium text-[var(--red)]">
          {error}
        </p>
      )}
      {result && (
        <div role="status" aria-live="polite" className={`mt-3 rounded-[var(--radius)] border-2 p-3.5 leading-relaxed ${result.pct >= 80 ? "border-[var(--green)] bg-[var(--green-soft)]" : "border-[var(--amber)] bg-[var(--amber-soft)]"}`}>
          <p className={`flex flex-wrap items-center gap-2 font-bold ${result.pct >= 80 ? "text-[var(--green)]" : "text-[var(--amber)]"}`}>
            {result.pct >= 80 ? <CheckCircle2 size={19} aria-hidden /> : <span aria-hidden>⚠</span>}
            {result.pct >= 100 ? "Đúng hết" : result.pct >= 80 ? "Đúng" : "Chưa đúng"} · {result.pct}% · {result.correct}/{result.total} từ
            <span className="text-sm font-semibold text-[var(--dim)]">
              Sai {result.wrong} · Thiếu {result.missing} · Thừa {result.extra}
            </span>
          </p>
          {(showAnswerImmediately || showFullAnswer || revealed) && (
            <p className="mt-2 flex flex-wrap items-end gap-x-2 gap-y-2 text-lg leading-relaxed" aria-label="Đáp án che sao theo từng từ">
              {(() => {
                let hintShown = 0;
                return result.tokens.map((t, i) => {
                  const stars = "*".repeat(Math.max(1, (t.target ?? "").replace(/[.,!?;:"]/g, "").length));
                  if (t.kind === "correct") {
                    const wasFixed = fixedWords.has((t.target ?? "").toLowerCase());
                    return (
                      <span key={i} className={wasFixed ? "font-extrabold text-[var(--green)] underline decoration-2 underline-offset-4" : "font-semibold text-[var(--green)]"} aria-label={wasFixed ? `${t.target} (đã sửa đúng)` : undefined}>
                        {t.target}
                      </span>
                    );
                  }
                  if (t.kind === "extra") return <span key={i} className="font-semibold text-[var(--amber)] line-through decoration-2" aria-label={`từ thừa ${t.typed}`}>+{t.typed}</span>;
                  hintShown += 1;
                  const revealWord = showFullAnswer || revealed || hintShown <= nextWordHints;
                  if (revealWord) return <span key={i} className="font-bold text-[var(--green)]">{t.target}</span>;
                  if (t.kind === "wrong")
                    return (
                      <span key={i} className="inline-flex flex-col items-center leading-tight">
                        <span className="text-base font-semibold text-[var(--red)] line-through decoration-2">{t.typed}</span>
                        <span aria-label="từ sai, đáp án đang che sao" className="tracking-wider text-[var(--dim)]">{stars}</span>
                      </span>
                    );
                  return (
                    <span key={i} className="inline-flex flex-col items-center leading-tight">
                      <span className="text-xs font-bold text-[var(--amber)]">thiếu</span>
                      <span aria-label="từ còn thiếu, đáp án đang che sao" className="tracking-wider text-[var(--amber)]">{stars}</span>
                    </span>
                  );
                });
              })()}
            </p>
          )}
          {result.pct < 80 && <p className="mt-1.5 text-sm text-[var(--dim)]">Sửa ngay trong ô trên rồi bấm Kiểm tra lại, kết quả cập nhật tại chỗ.</p>}
        </div>
      )}
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
        <label className="flex min-h-11 cursor-pointer items-center gap-2 font-medium">
          <input
            type="checkbox"
            aria-label="Hiện đáp án ngay"
            checked={showAnswerImmediately}
            onChange={(e) => {
              setShowAnswerImmediately(e.target.checked);
              try { window.localStorage.setItem("dictation-show-answer-immediately", e.target.checked ? "on" : "off"); } catch { /* bỏ qua */ }
            }}
            className="h-5 w-5 accent-[var(--accent)]"
          />
          Hiện đáp án ngay
        </label>
        <label className="flex min-h-11 cursor-pointer items-center gap-2 font-medium">
          <input
            type="checkbox"
            aria-label="Hiện toàn bộ đáp án"
            checked={showFullAnswer}
            onChange={(e) => setShowFullAnswer(e.target.checked)}
            className="h-5 w-5 accent-[var(--accent)]"
          />
          Hiện toàn bộ đáp án
        </label>
      </div>
      <div className="sticky bottom-20 z-20 mt-4 flex flex-wrap items-center gap-2 rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-2 shadow-[var(--shadow-lift)] backdrop-blur lg:bottom-4">
        <PrimaryBtn onClick={check}>{result ? "Kiểm tra lại" : "Kiểm tra"}</PrimaryBtn>
        {onNext && (
          <GhostBtn onClick={onNext}>
            Bỏ qua <SkipForward size={16} />
          </GhostBtn>
        )}
      </div>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {result && result.pct < 80 && nextHintWords.length > nextWordHints && (
          <GhostBtn onClick={() => setNextWordHints((n) => n + 1)}>
            <Lightbulb size={16} /> Gợi ý từ tiếp theo
          </GhostBtn>
        )}
        {!revealed && (
          <GhostBtn onClick={giveUp}>
            <Eye size={16} /> Hiện đáp án
          </GhostBtn>
        )}
        <GhostBtn onClick={() => onMarkReview(item)} ariaLabel={`Đánh dấu ôn lại ${label}`}>
          <Bookmark size={16} /> {marked ? "Đã đánh dấu ôn" : "Đánh dấu ôn lại"}
        </GhostBtn>
      </div>
      {nextWordHints > 0 && nextHintWords.length > 0 && (
        <p role="status" className="mt-2.5 rounded-[var(--radius)] bg-[var(--amber-soft)] px-3.5 py-2.5 leading-relaxed">
          <strong>Từ gợi ý tiếp theo:</strong> {nextHintWords.slice(0, nextWordHints).join(" · ")}
          <span className="block text-sm">Sửa/điền tiếp vào ô trên rồi bấm Kiểm tra lại.</span>
        </p>
      )}
      {result && (revealed || showFullAnswer || result.pct >= 80 || showTranscript) && (
        <div className="mt-4 rounded-[var(--radius)] bg-[var(--surface-alt)] p-4 leading-relaxed">
          <p className="text-sm font-semibold text-[var(--dim)]">Transcript · chạm từ gạch chấm để tra nghĩa</p>
          <p className="text-lg leading-relaxed"><TappableText text={item.text} /></p>
          <p className="mt-2 text-sm text-[var(--dim)]">Nghĩa: {item.meaning}</p>
          <p className="text-sm text-[var(--dim)]">Điểm cần chú ý: {item.focus}</p>
          <DictationReadAloud label={label} />
        </div>
      )}
      {result && result.pct < 80 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {!revealed && (
            <GhostBtn onClick={() => play(0.75)}>
              <RotateCcw size={16} /> Nghe chậm & sửa lại
            </GhostBtn>
          )}
          <MistakeCardButton
            source="Dictation"
            question={`Nghe chép (${item.topic ?? ""} · ${item.level ?? ""}): ${item.meaning}`}
            correctAnswer={item.text}
            userAnswer={typedSentence.trim()}
            explain={`Đúng ${result.pct}% số từ. Điểm cần chú ý: ${item.focus}.`}
            existing={existingMistakeQuestions?.has(`Nghe chép (${item.topic ?? ""} · ${item.level ?? ""}): ${item.meaning}`)}
          />
        </div>
      )}
      {revealed && !result && (
        <div role="status" className="mt-4 rounded-[var(--radius)] bg-[var(--surface-alt)] p-4 leading-relaxed">
          <p className="text-sm font-semibold text-[var(--dim)]">Đáp án · chạm từ gạch chấm để tra nghĩa</p>
          <p className="text-lg leading-relaxed"><TappableText text={item.text} /></p>
          <p className="mt-2 text-sm text-[var(--dim)]">Nghĩa: {item.meaning}</p>
          <p className="text-sm text-[var(--dim)]">Điểm cần chú ý: {item.focus}</p>
          <DictationReadAloud label={label} />
          <div className="mt-3">
            <MistakeCardButton
              source="Dictation"
              question={`Nghe chép (${item.topic ?? ""} · ${item.level ?? ""}): ${item.meaning}`}
              correctAnswer={item.text}
              userAnswer={typedSentence.trim()}
              explain={`Chưa chép đúng câu này. Điểm cần chú ý: ${item.focus}.`}
              existing={existingMistakeQuestions?.has(`Nghe chép (${item.topic ?? ""} · ${item.level ?? ""}): ${item.meaning}`)}
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ---- Nghe luyện theo chủ đề & cấp độ A1-C2 (cấu trúc tham khảo English Listening Practice,
// nội dung gốc + map toàn bộ Dictation/nghe viết từ vựng hiện có, số lesson/parts thật) ----
const LISTENING_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const LISTENING_CATS: { id: string; title: string; video?: boolean; art: string; artAlt: string }[] = [
  { id: "short-stories", title: "Short Stories", art: cuteThumbReading, artAlt: "Cô bé tóc mây đọc sách" },
  { id: "conversations", title: "Conversations", art: cuteThumbPair, artAlt: "Cô bé và cậu bé tóc mây trò chuyện" },
  { id: "random-sentences", title: "Random Sentences", art: cuteThumbRandom, artAlt: "Cô bé tóc mây với bong bóng thoại" },
  { id: "stories-kids", title: "Stories for Kids", video: true, art: cuteThumbKids, artAlt: "Cô bé tóc mây đỏ cầm quả dâu" },
  { id: "toeic", title: "TOEIC Listening", art: cuteThumbToeic, artAlt: "Cậu bé đeo tai nghe cầm cặp đi làm" },
  { id: "ielts", title: "IELTS Listening", art: cuteThumbGraduation, artAlt: "Cô bé tóc mây hồng đội mũ tốt nghiệp" },
  { id: "random-videos", title: "Random Videos", video: true, art: cuteThumbVideo, artAlt: "Cậu bé tóc mây cầm máy ảnh" },
  { id: "news", title: "News", video: true, art: cuteThumbNews, artAlt: "Cô bé tóc mây cầm tờ báo cuộn" },
  { id: "ted", title: "TED Talks", video: true, art: cuteThumbIdea, artAlt: "Cậu bé tóc mây cầm bóng đèn ý tưởng" },
  { id: "toefl", title: "TOEFL Listening", art: cuteThumbBooks, artAlt: "Cô bé tóc mây ôm chồng sách" },
  { id: "medical", title: "Medical English (OET)", art: cuteThumbMedical, artAlt: "Em bé tóc mây xanh cầm bảng kẹp trái tim" },
  { id: "ipa", title: "IPA", art: cuteThumbListening, artAlt: "Cô bé tóc mây đeo tai nghe xanh" },
  { id: "numbers", title: "Numbers", art: cuteThumbNumbers, artAlt: "Em bé tóc mây tím với bàn tính" },
  { id: "spelling-names", title: "Spelling Names", art: cuteThumbWriting, artAlt: "Cậu bé tóc mây cầm bút chì và giấy" },
];

interface ListeningLesson {
  id: string;
  cat: string;
  title: string;
  level: string;
  items: DictationItem[];
}

function chunkItems<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function buildListeningLessons(
  conversations: { id: string; title: string; topic: string; level: string; lines: DictationItem[] }[],
): ListeningLesson[] {
  const lessons: ListeningLesson[] = [];
  const byLevel = (a: ListeningLesson, b: ListeningLesson) =>
    LISTENING_LEVELS.indexOf(a.level) - LISTENING_LEVELS.indexOf(b.level) || a.title.localeCompare(b.title);

  // Conversations: 52 đoạn hiện có (25 câu) + lesson gốc A1/C1/C2.
  for (const c of conversations) {
    lessons.push({ id: `conv-${c.id}`, cat: "conversations", title: c.title, level: c.level, items: c.lines });
  }
  // Random Sentences: toàn bộ 1.404 câu chia set 20 theo cấp + câu gốc A1/C1/C2.
  for (const level of ["A2", "B1", "B2"]) {
    const items = DICTATION.filter((d) => d.level === level);
    chunkItems(items, 20).forEach((set, i) => {
      lessons.push({
        id: `rand-map-${level}-${i + 1}`,
        cat: "random-sentences",
        title: `Random Sentences · ${level} · Set ${i + 1}`,
        level,
        items: set,
      });
    });
  }
  // TOEIC Listening: toàn bộ câu theo chủ đề TOEIC × cấp, set 25 câu.
  for (const topic of TOEIC_TOPICS) {
    for (const level of ["A2", "B1", "B2"]) {
      const items = DICTATION.filter((d) => d.topic === topic && d.level === level);
      chunkItems(items, 25).forEach((set, i) => {
        lessons.push({
          id: `toeic-map-${topic}-${level}-${i + 1}`,
          cat: "toeic",
          title: `${topic} · ${level}${chunkItems(items, 25).length > 1 ? ` · Set ${i + 1}` : ""}`,
          level,
          items: set,
        });
      });
    }
  }
  // IPA: nghe viết từ vựng A1-C2 hiện có, set 20 từ (audio từ + câu ví dụ).
  for (const level of LISTENING_LEVELS) {
    const words = dictationWords(level).filter((w) => w.wordAudio ?? (w.vocabId ? VOCAB_AUDIO[w.vocabId]?.src : undefined));
    chunkItems(words, 20).forEach((set, i) => {
      lessons.push({
        id: `ipa-map-${level}-${i + 1}`,
        cat: "ipa",
        title: `IPA · ${level} · Set ${i + 1}`,
        level,
        items: set.map((w) => ({
          id: `ipa-${level}-${w.id}`,
          audio: w.wordAudio ?? (w.vocabId ? (VOCAB_AUDIO[w.vocabId]?.src ?? "") : ""),
          text: `${w.word}. ${w.example}`,
          meaning: w.exampleVi,
          focus: `IPA ${w.ipa || w.pos} · ${w.word}: ${w.meaning}`,
          topic: "IPA",
          level,
        })),
      });
    });
  }
  // Lesson gốc mới (Short Stories/Kids/News/TED-style/IELTS/TOEFL/Medical/Videos/
  // Numbers/Spelling + bổ sung cấp thiếu cho Conversations/Random/TOEIC).
  for (const l of NEW_LISTENING_LESSONS) {
    lessons.push({ id: l.id, cat: l.cat, title: l.title, level: l.level, items: l.items });
  }
  return lessons.sort((a, b) =>
    LISTENING_CATS.findIndex((c) => c.id === a.cat) - LISTENING_CATS.findIndex((c) => c.id === b.cat) || byLevel(a, b),
  );
}

function listeningLevelsLabel(lessons: ListeningLesson[]): string {
  const present = LISTENING_LEVELS.filter((lv) => lessons.some((l) => l.level === lv));
  if (present.length === 0) return "—";
  if (present.length === 1) return present[0] ?? "—";
  const first = present[0] ?? "";
  const last = present[present.length - 1] ?? "";
  const contiguous =
    LISTENING_LEVELS.indexOf(last) - LISTENING_LEVELS.indexOf(first) === present.length - 1;
  return contiguous ? `${first}-${last}` : present.join(", ");
}

/** Thumbnail cô bé cậu bé bản gọn v3 cho từng chủ đề nghe luyện. */
function ListeningTopicArt({ cat, size = "md" }: { cat: (typeof LISTENING_CATS)[number]; size?: "sm" | "md" | "lg" }) {
  return (
    <span className="relative block shrink-0">
      <img
        src={cat.art}
        alt={cat.artAlt}
        width={size === "lg" ? 112 : size === "sm" ? 52 : 96}
        height={size === "lg" ? 112 : size === "sm" ? 52 : 96}
        loading="lazy"
        className={`art-frame ${size === "lg" ? "h-24 w-24 sm:h-28 sm:w-28" : size === "sm" ? "h-[52px] w-[52px]" : "h-20 w-20 min-[420px]:h-24 min-[420px]:w-24"}`}
      />
      {cat.video && (
        <span className="absolute -right-1.5 -top-1.5 inline-flex items-center gap-1 rounded-full bg-[var(--coral)] px-2 py-0.5 text-[11px] font-bold text-white shadow-[0_2px_0_rgba(71,105,170,0.18)]">
          <Play size={11} /> Video
        </span>
      )}
    </span>
  );
}

function DictationView({ go, state, onLesson, onAttempt, onMistake, showToast, page, convIdParam, topicIdParam, lessonIdParam }: ViewProps & { page: "hub" | "conversations" | "conversation" | "transcript" | "singles" | "mistakes" | "settings" | "progress" | "topic" | "lesson"; convIdParam?: string; topicIdParam?: string; lessonIdParam?: string }) {
  const queryClient = useQueryClient();
  const mode: "singles" | "conversations" | "mistakes" = page === "singles" ? "singles" : page === "mistakes" ? "mistakes" : "conversations";
  const savedPrefs = (() => {
    try { return JSON.parse(window.localStorage.getItem("dictation-prefs") ?? "{}") as Record<string, unknown>; }
    catch { return {} as Record<string, unknown>; }
  })();
  const [practiceMode, setPracticeMode] = useState<DictationPracticeMode>(
    savedPrefs.practiceMode === "fill-medium" || savedPrefs.practiceMode === "fill-hard" ? savedPrefs.practiceMode : "full",
  );
  const [topic, setTopic] = useState(typeof savedPrefs.topic === "string" ? savedPrefs.topic : "Tất cả");
  const [level, setLevel] = useState(typeof savedPrefs.level === "string" ? savedPrefs.level : "Tất cả");
  const [speed, setSpeed] = useState(typeof savedPrefs.speed === "number" ? savedPrefs.speed : 1);
  const [pinnedConvIds, setPinnedConvIds] = useState<Set<string>>(() => {
    try { return new Set(JSON.parse(window.localStorage.getItem("dictation-pinned-convs") ?? "[]") as string[]); }
    catch { return new Set(); }
  });
  const [lastConvId, setLastConvId] = useState<string | null>(() => {
    try { return window.localStorage.getItem("dictation-last-conv"); } catch { return null; }
  });
  const [convTab, setConvTab] = useState<"practice" | "transcript">("practice");
  const togglePinConv = (id: string) => {
    setPinnedConvIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      try { window.localStorage.setItem("dictation-pinned-convs", JSON.stringify([...next])); } catch { /* bỏ qua */ }
      return next;
    });
  };
  const rememberConv = (id: string) => {
    setLastConvId(id);
    try { window.localStorage.setItem("dictation-last-conv", id); } catch { /* bỏ qua */ }
  };
  const [repeatCount, setRepeatCountState] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem("dictation-repeat-voice");
      if (saved === null) return 1;
      const n = Number(saved);
      return VOICE_REPEAT_OPTIONS.some(([v]) => v === n) ? n : 1;
    } catch { return 1; }
  });
  const setRepeatCount = (n: number) => {
    setRepeatCountState(n);
    try { window.localStorage.setItem("dictation-repeat-voice", String(n)); } catch { /* bỏ qua */ }
  };
  const [autoNext, setAutoNext] = useState(savedPrefs.autoNext === true);
  const [convQuery, setConvQuery] = useState("");
  const [showTranscript, setShowTranscript] = useState(savedPrefs.showTranscript === true);
  useEffect(() => {
    try {
      window.localStorage.setItem("dictation-prefs", JSON.stringify({ practiceMode, topic, level, speed, autoNext, showTranscript }));
    } catch { /* bỏ qua */ }
  }, [practiceMode, topic, level, speed, autoNext, showTranscript]);
  const [index, setIndex] = useState(0);
  const [convId, setConvId] = useState<string | null>(null);
  const [lineIndex, setLineIndex] = useState(0);
  const [checkedLines, setCheckedLines] = useState<Set<string>>(new Set());
  const [markedIds, setMarkedIds] = useState<Set<string>>(new Set());
  const doneIds = new Set(
    state.lessons
      .filter((l) => l.lessonId.startsWith("dict-") && l.status === "done")
      .map((l) => l.lessonId.slice(5)),
  );
  const resolveMut = useMutation({
    mutationFn: (id: number) => api.resolveMistake({ id, resolved: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  const singles = DICTATION.filter((d) => !d.conversationId);
  const convLines = DICTATION.filter((d) => d.conversationId);
  const conversations = useMemo(() => {
    const map = new Map<string, DictationItem[]>();
    for (const line of convLines) {
      const arr = map.get(line.conversationId!) ?? [];
      arr.push(line);
      map.set(line.conversationId!, arr);
    }
    return [...map.entries()].map(([id, lines]) => ({
      id,
      title: lines[0]?.conversationTitle ?? id,
      topic: lines[0]?.topic ?? "",
      level: (lines[0]?.level as Cefr) ?? "B1",
      lines: [...lines].sort((a, b) => (a.lineIndex ?? 0) - (b.lineIndex ?? 0)),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const mistakeTexts = new Set(
    state.mistakes
      .filter((m) => m.source === "Dictation" && !m.resolved)
      .map((m) => m.correctAnswer),
  );
  const mistakeItems = DICTATION.filter((d) => mistakeTexts.has(d.text));

  const pool =
    mode === "mistakes"
      ? mistakeItems
      : singles.filter(
          (d) =>
            (topic === "Tất cả" || d.topic === topic) &&
            (level === "Tất cả" || d.level === level),
        );
  const item = pool[Math.min(index, Math.max(0, pool.length - 1))];
  const filteredConvs = conversations.filter(
    (c) =>
      (topic === "Tất cả" || c.topic === topic) &&
      (level === "Tất cả" || c.level === level) &&
      (convQuery.trim() === "" || c.title.toLowerCase().includes(convQuery.toLowerCase()) || c.topic.toLowerCase().includes(convQuery.toLowerCase())),
  );
  const recentConv =
    conversations.find((c) => c.id === lastConvId && c.lines.some((l) => !doneIds.has(l.id))) ??
    conversations.find((c) => {
      const done = c.lines.filter((l) => doneIds.has(l.id)).length;
      return done > 0 && done < c.lines.length;
    });
  const activeConv =
    conversations.find((c) => c.id === (convIdParam ?? convId)) ?? filteredConvs[0] ?? null;
  const activeLine = activeConv
    ? activeConv.lines[Math.min(lineIndex, activeConv.lines.length - 1)]
    : null;

  const topicCounts = countBy(DICTATION, (d) => d.topic ?? "");
  const levelCounts = countBy(DICTATION, (d) => d.level ?? "");
  const topicProgress = TOEIC_TOPICS.map((t) => {
    const items = DICTATION.filter((d) => d.topic === t);
    return { topic: t, total: items.length, done: items.filter((d) => doneIds.has(d.id)).length };
  }).filter((r) => r.total > 0);

  const recordResult = (it: DictationItem, pct: number, typed: string) => {
    onAttempt(
      "dictation",
      `Dictation · ${it.topic ?? ""} · ${it.level ?? ""}${it.conversationTitle ? ` · ${it.conversationTitle}` : ""}`,
      Math.round(pct / 10),
      10,
    );
    if (pct >= 80) {
      onLesson(`dict-${it.id}`, "done", pct);
      const nextDone = new Set(doneIds);
      nextDone.add(it.id);
      onLesson(
        "dictation",
        nextDone.size >= 12 ? "done" : "in_progress",
        Math.min(100, Math.round((nextDone.size / 12) * 100)),
      );
      const open = state.mistakes.find(
        (m) => m.source === "Dictation" && !m.resolved && m.correctAnswer === it.text,
      );
      if (open) resolveMut.mutate(open.id);
    } else {
      onLesson(`dict-${it.id}`, "in_progress", pct);
      onMistake({
        source: "Dictation",
        question: `Nghe chép (${it.topic ?? ""} · ${it.level ?? ""}): ${it.meaning}`,
        correctAnswer: it.text,
        userAnswer: typed,
        explain: `Đúng ${pct}% số từ. Điểm cần chú ý: ${it.focus}.`,
      });
    }
    setCheckedLines((prev) => new Set(prev).add(it.id));
  };

  const markReview = (it: DictationItem) => {
    setMarkedIds((prev) => new Set(prev).add(it.id));
    onMistake({
      source: "Dictation",
      question: `Đánh dấu ôn lại (${it.topic ?? ""} · ${it.level ?? ""}): ${it.meaning}`,
      correctAnswer: it.text,
      userAnswer: "",
      explain: `Câu được đánh dấu ôn lại. Điểm cần chú ý: ${it.focus}.`,
    });
    showToast("Đã đánh dấu câu này để ôn lại");
  };


  // Nghe luyện theo chủ đề & cấp độ
  const listeningLessons = useMemo(() => buildListeningLessons(conversations), [conversations]);
  const activeCat = LISTENING_CATS.find((c) => c.id === topicIdParam) ?? null;
  const activeLesson = listeningLessons.find((l) => l.id === lessonIdParam) ?? null;
  const [topicQuery, setTopicQuery] = useState("");
  const [topicLevel, setTopicLevel] = useState("All levels");
  const [openSections, setOpenSections] = useState<Set<number>>(new Set([0]));
  const [lessonTab, setLessonTab] = useState<"dictation" | "transcript">("dictation");
  const [partIndex, setPartIndex] = useState(0);
  const [fullAudioPlaying, setFullAudioPlaying] = useState(false);
  const fullAudioRef = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    setTopicQuery("");
    setTopicLevel("All levels");
    setOpenSections(new Set([0]));
  }, [topicIdParam]);
  useEffect(() => {
    setLessonTab("dictation");
    setPartIndex(0);
    setFullAudioPlaying(false);
    fullAudioRef.current?.pause();
  }, [lessonIdParam]);
  const topicLessons = activeCat
    ? listeningLessons.filter(
        (l) =>
          l.cat === activeCat.id &&
          (topicLevel === "All levels" || l.level === topicLevel) &&
          (topicQuery.trim() === "" || l.title.toLowerCase().includes(topicQuery.trim().toLowerCase())),
      )
    : [];
  const topicSections = chunkItems(topicLessons, 20);
  const lessonPart = activeLesson
    ? activeLesson.items[Math.min(partIndex, activeLesson.items.length - 1)]
    : null;
  const playFullAudio = () => {
    if (!activeLesson) return;
    if (fullAudioPlaying) {
      fullAudioRef.current?.pause();
      setFullAudioPlaying(false);
      return;
    }
    const queue = activeLesson.items.map((it) => it.audio).filter(Boolean);
    let idx = 0;
    const audio = fullAudioRef.current ?? new Audio();
    fullAudioRef.current = audio;
    audio.playbackRate = speed;
    const playNext = () => {
      const src = queue[idx];
      if (!src) {
        setFullAudioPlaying(false);
        return;
      }
      idx += 1;
      audio.src = src;
      audio.playbackRate = speed;
      void audio.play().catch(() => setFullAudioPlaying(false));
    };
    audio.onended = playNext;
    setFullAudioPlaying(true);
    playNext();
  };

  const itemProps = {
    speed,
    onSpeed: setSpeed,
    mode: practiceMode,
    repeatCount,
    onRepeatCount: setRepeatCount,
    showTranscript,
    autoNext,
    onResult: recordResult,
    onMarkReview: markReview,
    existingMistakeQuestions: new Set(
      state.mistakes.filter((m) => m.source === "Dictation").map((m) => m.question),
    ),
  };

  return (
    <div className={`mx-auto grid w-full min-w-0 gap-4 ${page === "hub" || page === "topic" ? "max-w-5xl" : "max-w-3xl"}`}>
      <PageHead
        art={page === "hub" ? cuteThumbPair : undefined}
        artAlt="Cô bé và cậu bé tóc mây trò chuyện"
        crumb="Luyện nghe · Dictation"
        title={page === "topic" ? (activeCat?.title ?? "Nghe luyện") : page === "lesson" ? (activeLesson?.title ?? "Bài nghe luyện") : page === "conversations" ? `Danh sách ${conversations.length} conversation` : page === "conversation" || page === "transcript" ? (activeConv ? activeConv.title : "Conversation") : page === "singles" ? "Dictation câu đơn" : page === "mistakes" ? "Ôn câu sai Dictation" : page === "settings" ? "Cài đặt Dictation" : page === "progress" ? "Tiến độ theo chủ đề" : "Dictation nghe chép"}
        sub={page === "hub" ? `${fmtNum(DICTATION.length)} câu · đã qua ${doneIds.size}` : page === "conversations" ? "Mỗi đoạn 25 câu" : page === "lesson" && activeLesson ? `${activeLesson.items.length} parts` : page === "topic" && activeCat ? `${listeningLessons.filter((l) => l.cat === activeCat.id).length} lessons · Levels: ${listeningLevelsLabel(listeningLessons.filter((l) => l.cat === activeCat.id))}` : undefined}
      />
      {page === "hub" && (
        <nav className="grid gap-2.5" aria-label="Chọn dạng dictation">
          <button
            type="button"
            onClick={() => go({ name: "dictation", page: "conversations" })}
            className="paper-card btn-pop-soft cute-shadow flex min-h-24 items-center gap-4 border-[1.5px] border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 text-left transition hover:border-[var(--accent)]"
          >
            <img src={cuteThumbPair} alt="Cô bé và cậu bé tóc mây trò chuyện" width={76} height={76} className="art-frame h-[68px] w-[68px] shrink-0 sm:h-[76px] sm:w-[76px]" />
            <span className="min-w-0 flex-1">
              <span className="block text-lg font-bold">Hội thoại</span>
              <span className="block text-sm text-[var(--dim)]">{conversations.length} đoạn × 25 câu</span>
            </span>
            <ChevronRight size={22} className="shrink-0 text-[var(--dim)]" />
          </button>
          <div className="grid gap-2.5 sm:grid-cols-3">
            <NavCard title="Câu đơn" desc={`${singles.length} câu`} art={cuteThumbRandom} artAlt="Cô bé tóc mây với bong bóng thoại" onClick={() => go({ name: "dictation", page: "singles" })} />
            <NavCard title="Ôn câu sai" desc={`${mistakeItems.length} câu`} art={cuteKidQuiet} artAlt="Em bé tóc mây nhắm mắt nghỉ ngơi" onClick={() => go({ name: "dictation", page: "mistakes" })} />
            <NavCard title="Tiến độ" desc={`Đã qua ${doneIds.size}/${fmtNum(DICTATION.length)}`} art={cuteBoyWave} artAlt="Cậu bé tóc mây xanh vẫy tay" onClick={() => go({ name: "dictation", page: "progress" })} />
          </div>
          <div>
            <GhostBtn onClick={() => go({ name: "dictation", page: "settings" })}>
              <Settings size={17} /> Cài đặt · {practiceMode === "full" ? "Chép cả câu" : practiceMode === "fill-medium" ? "Điền từ vừa" : "Điền từ khó"} · {speed}x · Lặp {voiceRepeatLabel(repeatCount)}
            </GhostBtn>
          </div>
        </nav>
      )}
      {page === "hub" && (
        <section aria-label="Nghe luyện theo chủ đề và cấp độ" className="grid gap-3">
          <h2 className="flex items-center gap-2 text-lg font-bold"><HeartSticker /> Nghe luyện theo chủ đề &amp; cấp độ</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {LISTENING_CATS.map((cat) => {
              const catLessons = listeningLessons.filter((l) => l.cat === cat.id);
              const parts = catLessons.reduce((sum, l) => sum + l.items.length, 0);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => go({ name: "dictation", page: "topic", topicId: cat.id })}
                  aria-label={`${cat.title}, ${catLessons.length} lessons, Levels ${listeningLevelsLabel(catLessons)}`}
                  className="paper-card gingham-card btn-pop-soft cute-shadow flex items-center gap-3.5 border-[1.5px] border-[var(--border)] bg-[var(--surface)] p-3 text-left transition hover:border-[var(--accent)]"
                >
                  <ListeningTopicArt cat={cat} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[16.5px] font-bold leading-snug">{cat.title}</span>
                    <span className="mt-1 block text-sm text-[var(--dim)]">Levels: {listeningLevelsLabel(catLessons)}</span>
                    <span className="block text-sm text-[var(--dim)]">{fmtNum(catLessons.length)} lessons · {fmtNum(parts)} parts</span>
                  </span>
                  <ChevronRight size={20} className="shrink-0 text-[var(--dim)]" aria-hidden />
                </button>
              );
            })}
          </div>
        </section>
      )}
      {page === "topic" && activeCat && (
        <div className="grid gap-3">
          <div className="paper-card notebook-card washi cute-shadow flex items-center gap-4 border-[1.5px] border-[var(--border)] bg-[var(--surface)] p-3.5 pt-6">
            <ListeningTopicArt cat={activeCat} size="lg" />
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 font-bold"><HeartSticker size={14} /> {activeCat.title}</p>
              <p className="mt-0.5 text-sm text-[var(--dim)]">
                Levels: {listeningLevelsLabel(listeningLessons.filter((l) => l.cat === activeCat.id))} · {listeningLessons.filter((l) => l.cat === activeCat.id).length} lessons
              </p>
              <p className="text-sm text-[var(--dim)]">Chọn Section rồi mở lesson để nghe chép từng part.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="relative min-w-0 flex-1 basis-56">
              <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--dim)]" aria-hidden />
              <input
                value={topicQuery}
                onChange={(e) => setTopicQuery(e.target.value)}
                placeholder="Search lessons..."
                aria-label={`Tìm lesson trong ${activeCat.title}`}
                className="min-h-11 w-full rounded-full border-2 border-[var(--border)] bg-[var(--surface)] py-2.5 pl-10 pr-4 font-medium"
              />
            </label>
            <label className="inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-sm font-semibold">
              <select
                aria-label="Lọc lesson theo cấp độ"
                value={topicLevel}
                onChange={(e) => setTopicLevel(e.target.value)}
                className="min-h-11 cursor-pointer rounded-full bg-[var(--accent-soft)] px-2 font-bold text-[var(--accent-strong)]"
              >
                <option value="All levels">All levels</option>
                {LISTENING_LEVELS.map((lv) => (
                  <option key={lv} value={lv}>{lv}</option>
                ))}
              </select>
            </label>
          </div>
          <p role="status" className="text-sm font-medium text-[var(--dim)]">
            {topicLessons.length} lessons{topicLevel !== "All levels" ? ` · cấp ${topicLevel}` : ""}{topicQuery.trim() ? ` · khớp “${topicQuery.trim()}”` : ""}
          </p>
          {topicSections.length === 0 && (
            <Card>
              <p className="font-medium">Chưa có lesson khớp bộ lọc này. Thử xóa từ khóa hoặc chọn All levels.</p>
            </Card>
          )}
          {topicSections.map((section, si) => {
            const open = openSections.has(si);
            return (
              <section key={si} className="cute-shadow overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() =>
                    setOpenSections((prev) => {
                      const next = new Set(prev);
                      if (next.has(si)) next.delete(si); else next.add(si);
                      return next;
                    })
                  }
                  className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left font-bold"
                >
                  <span className="flex-1">Section {si + 1}</span>
                  <span className="text-sm font-semibold text-[var(--dim)]">{section.length} lessons</span>
                  <ChevronDown size={20} className={`shrink-0 text-[var(--dim)] transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
                </button>
                {open && (
                  <div className="grid gap-2.5 border-t border-[var(--border)] p-3 sm:grid-cols-2 lg:grid-cols-3">
                    {section.map((lesson, li) => {
                      const num = si * 20 + li + 1;
                      const done = lesson.items.filter((it) => doneIds.has(it.id)).length;
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => go({ name: "dictation", page: "lesson", topicId: activeCat.id, lessonId: lesson.id })}
                          aria-label={`Lesson ${num}: ${lesson.title}, ${lesson.items.length} parts, Vocab level ${lesson.level}`}
                          className="btn-pop-soft flex min-h-16 items-center gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 text-left transition hover:border-[var(--accent)]"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] font-bold text-[var(--accent-strong)]">{num}</span>
                          <span className="min-w-0 flex-1">
                            <span className="line-clamp-2 block font-bold leading-snug">{lesson.title}</span>
                            <span className="mt-0.5 block text-sm text-[var(--dim)]">
                              {lesson.items.length} parts · Vocab level: {lesson.level}
                              {done > 0 ? ` · đã qua ${done}/${lesson.items.length}` : ""}
                            </span>
                          </span>
                          {done === lesson.items.length && lesson.items.length > 0 && (
                            <CheckCircle2 size={20} className="shrink-0 text-[var(--green)]" aria-label="Đã hoàn thành" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
      {page === "lesson" && activeLesson && lessonPart && (
        <div className="grid gap-3">
          {(() => {
            const lessonCat = LISTENING_CATS.find((c) => c.id === activeLesson.cat);
            return lessonCat ? (
              <div className="flex items-center gap-3 px-1 py-1">
                <ListeningTopicArt cat={lessonCat} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="font-bold leading-snug">{lessonCat.title}</p>
                  <p className="mt-0.5 text-sm font-medium text-[var(--dim)]">
                    Part {Math.min(partIndex, activeLesson.items.length - 1) + 1}/{activeLesson.items.length}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-bold text-[var(--accent-strong)]">
                  Vocab {activeLesson.level}
                </span>
              </div>
            ) : null;
          })()}
          <div className="inline-flex w-fit items-center gap-1 rounded-full bg-[var(--surface-alt)] p-1" role="tablist" aria-label="Chế độ bài nghe luyện">
            <Chip active={lessonTab === "dictation"} onClick={() => setLessonTab("dictation")}>Dictation</Chip>
            <Chip active={lessonTab === "transcript"} onClick={() => setLessonTab("transcript")}>Full transcript</Chip>
          </div>
          {lessonTab === "dictation" ? (
            <Card>
              <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-2.5">
                <GhostBtn
                  disabled={partIndex <= 0}
                  onClick={() => setPartIndex((i) => Math.max(0, i - 1))}
                  ariaLabel="Part trước"
                >
                  <ChevronLeft size={17} /> Trước
                </GhostBtn>
                <span className="font-bold" aria-label={`Part ${Math.min(partIndex, activeLesson.items.length - 1) + 1} trên ${activeLesson.items.length}`}>
                  {Math.min(partIndex, activeLesson.items.length - 1) + 1}/{activeLesson.items.length}
                </span>
                <GhostBtn
                  disabled={partIndex >= activeLesson.items.length - 1}
                  onClick={() => setPartIndex((i) => Math.min(activeLesson.items.length - 1, i + 1))}
                  ariaLabel="Part tiếp theo"
                >
                  Tiếp <ChevronRight size={17} />
                </GhostBtn>
              </div>
              <DictationItemPractice
                key={lessonPart.id}
                compact
                {...itemProps}
                item={lessonPart}
                label={`Part ${Math.min(partIndex, activeLesson.items.length - 1) + 1}`}
                marked={markedIds.has(lessonPart.id)}
                onNext={
                  partIndex < activeLesson.items.length - 1
                    ? () => setPartIndex((i) => Math.min(activeLesson.items.length - 1, i + 1))
                    : undefined
                }
              />
            </Card>
          ) : (
            <Card>
              <ol className="grid gap-3">
                {activeLesson.items.map((it, i) => (
                  <li key={it.id} className="border-b border-[var(--border)] pb-3 last:border-b-0 last:pb-0">
                    <p className="leading-relaxed">
                      <span className="mr-2 font-bold text-[var(--accent-strong)]">{i + 1}.</span>
                      {it.speaker && <strong>{it.speaker}: </strong>}
                      <TappableText text={it.text} />
                    </p>
                    <p className="mt-0.5 text-sm text-[var(--dim)]">{it.meaning}</p>
                  </li>
                ))}
              </ol>
            </Card>
          )}
          <details className="cute-shadow rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-4 py-2">
            <summary className="flex min-h-11 items-center gap-2 font-semibold text-[var(--accent-strong)]">
              <Headphones size={18} aria-hidden /> Full Audio &amp; Plain Transcript
              <ChevronDown size={17} className="ml-auto text-[var(--dim)]" aria-hidden />
            </summary>
            <div className="grid gap-3 pb-3 pt-1">
              <div>
                <GhostBtn onClick={playFullAudio} ariaLabel={fullAudioPlaying ? "Dừng nghe toàn bài" : "Nghe toàn bài nối tiếp các part"}>
                  {fullAudioPlaying ? <Pause size={17} /> : <Play size={17} />}
                  {fullAudioPlaying ? "Dừng Full Audio" : `Nghe Full Audio (${activeLesson.items.length} parts)`}
                </GhostBtn>
              </div>
              <div className="leading-relaxed">
                {activeLesson.items.map((it, i) => (
                  <p key={it.id} className="mb-2">
                    {it.speaker && <strong>{it.speaker}: </strong>}
                    {it.text}
                    <span className="block text-sm text-[var(--dim)]">{it.meaning}</span>
                  </p>
                ))}
              </div>
            </div>
          </details>
        </div>
      )}
      {page === "settings" && (
        <Card>
        <div className="grid gap-3.5">
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Chế độ chép dictation">
            <span className="mr-1 text-sm font-semibold text-[var(--dim)]">Chế độ</span>
            {(
              [
                ["full", "Chép cả câu"],
                ["fill-medium", "Điền từ · vừa"],
                ["fill-hard", "Điền từ · khó"],
              ] as [DictationPracticeMode, string][]
            ).map(([m, label]) => (
              <Chip key={m} active={practiceMode === m} onClick={() => setPracticeMode(m)}>
                {label}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Tốc độ phát">
            <span className="mr-1 text-sm font-semibold text-[var(--dim)]">Tốc độ</span>
            {[0.75, 0.9, 1, 1.15, 1.3].map((s) => (
              <Chip key={s} active={speed === s} onClick={() => setSpeed(s)}>
                {s}x
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1.5" aria-label="Lặp voice">
            <span className="mr-1 inline-flex items-center gap-1 text-sm font-semibold text-[var(--dim)]">
              <Repeat size={15} /> Lặp voice
            </span>
            {VOICE_REPEAT_OPTIONS.map(([n, label]) => (
              <Chip key={n} active={repeatCount === n} onClick={() => setRepeatCount(n)}>
                {label}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5" aria-label="Tùy chọn dictation">
            <Chip active={showTranscript} onClick={() => setShowTranscript((v) => !v)}>
              Transcript {showTranscript ? "bật" : "tắt"}
            </Chip>
            <Chip active={autoNext} onClick={() => setAutoNext((v) => !v)}>
              Tự chuyển câu {autoNext ? "bật" : "tắt"}
            </Chip>
          </div>
          {(
            <TopicLevelFilter
              topic={topic}
              level={level}
              onTopic={(v) => {
                setTopic(v);
                setIndex(0);
                setConvId(null);
                setLineIndex(0);
              }}
              onLevel={(v) => {
                setLevel(v);
                setIndex(0);
                setConvId(null);
                setLineIndex(0);
              }}
              topicCounts={topicCounts}
              levelCounts={levelCounts}
              totalLabel={`${DICTATION.length} câu`}
            />
          )}
        </div>
        </Card>
      )}
      {page === "conversations" && (
        <>
          <label className="relative block">
            <span className="sr-only">Tìm đoạn hội thoại</span>
            <Search size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--dim)]" />
            <input value={convQuery} onChange={(e) => setConvQuery(e.target.value)} placeholder="Tìm đoạn hoặc chủ đề" className="min-h-11 w-full rounded-full border border-[var(--border)] bg-[var(--surface)] py-2.5 pl-10 pr-3" />
          </label>
          {recentConv && !convQuery && (
            <NavCard title={`Học tiếp: ${recentConv.title}`} desc={`${recentConv.lines.filter((l) => doneIds.has(l.id)).length}/25 câu`} icon={<Play size={20} />} bg="var(--mint)" onClick={() => { setConvId(recentConv.id); setConvTab("practice"); rememberConv(recentConv.id); go({ name: "dictation", page: "conversation", convId: recentConv.id }); }} />
          )}
          <div className="flex flex-wrap gap-2" aria-label="Lọc conversation">
            <label className="flex min-w-0 flex-1 items-center gap-2 text-sm font-semibold">
              <span className="shrink-0 text-[var(--dim)]">Chủ đề</span>
              <select aria-label="Lọc conversation theo chủ đề" value={topic} onChange={(e) => { setTopic(e.target.value); setLineIndex(0); }} className="min-h-11 min-w-0 flex-1 rounded-full border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2">
                <option value="Tất cả">Tất cả chủ đề</option>
                {TOEIC_TOPICS.filter((t) => conversations.some((c) => c.topic === t)).map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold">
              <span className="shrink-0 text-[var(--dim)]">Cấp</span>
              <select aria-label="Lọc conversation theo cấp độ" value={level} onChange={(e) => { setLevel(e.target.value); setLineIndex(0); }} className="min-h-11 rounded-full border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2">
                <option value="Tất cả">Tất cả</option>
                {CEFR_LEVELS.map((lv) => <option key={lv} value={lv}>{CEFR_LABEL[lv]}</option>)}
              </select>
            </label>
          </div>
          {filteredConvs.length === 0 ? (
            <Card>
              <p className="font-semibold">Chưa có đoạn hội thoại nào khớp bộ lọc này.</p>
              <p className="mt-1 text-sm text-[var(--dim)]">Chọn chủ đề hoặc cấp khác.</p>
            </Card>
          ) : (
                    <div className="grid gap-2 sm:grid-cols-2" aria-label="Danh sách đoạn hội thoại">
                      {[...filteredConvs]
                        .sort((a, b) => a.topic.localeCompare(b.topic, "vi") || Number(pinnedConvIds.has(b.id)) - Number(pinnedConvIds.has(a.id)) || a.level.localeCompare(b.level) || a.title.localeCompare(b.title, "vi"))
                        .flatMap((c, ci, arr) => [
                          ...(ci === 0 || arr[ci - 1]?.topic !== c.topic
                            ? [<h3 key={`h-${c.topic}`} className="mt-2 font-bold text-[var(--accent-strong)] sm:col-span-2">{c.topic}</h3>]
                            : []),
                          c,
                        ])
                        .map((c) => {
                        if (!("lines" in c)) return c;
                        const done = c.lines.filter((l) => doneIds.has(l.id)).length;
                        return (
                          <div
                            key={c.id}
                            className={`relative rounded-[var(--radius)] border p-3.5 transition ${
                              activeConv?.id === c.id
                                ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                                : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]"
                            }`}
                          >
                          <button
                            type="button"
                            aria-current={activeConv?.id === c.id ? "true" : undefined}
                            onClick={() => {
                              setConvId(c.id);
                              setLineIndex(0);
                              setConvTab("practice");
                              rememberConv(c.id);
                              go({ name: "dictation", page: "conversation", convId: c.id });
                            }}
                            className="block w-full pr-12 text-left"
                          >
                            <span className="flex items-center justify-between gap-2">
                              <strong>{c.title}</strong>
                              <span className="text-sm font-semibold text-[var(--dim)]">
                                {done}/{c.lines.length} câu
                              </span>
                            </span>
                            <span className="mt-1.5 block">
                              <TopicLevelTags topic="" level={c.level} />
                            </span>
                            <span className="mt-2 block">
                              <ProgressBar value={(done / c.lines.length) * 100} tone="green" />
                            </span>
                          </button>
                          <button
                            type="button"
                            aria-label={pinnedConvIds.has(c.id) ? `Bỏ ghim đoạn ${c.title}` : `Ghim đoạn ${c.title}`}
                            aria-pressed={pinnedConvIds.has(c.id)}
                            onClick={() => togglePinConv(c.id)}
                            className={`absolute right-2.5 top-2.5 flex h-11 w-11 items-center justify-center rounded-full border-2 ${pinnedConvIds.has(c.id) ? "border-[var(--amber)] bg-[var(--amber-soft)] text-[var(--amber)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--dim)]"}`}
                          >
                            <Pin size={17} />
                          </button>
                          </div>
                        );
                      })}
                    </div>
          )}
        </>
      )}
      {page === "conversation" && (
        <>
              {activeConv && activeLine && (
                <Card>
                  <div className="mb-4 flex gap-2" role="tablist" aria-label="Luyện nghe hoặc transcript">
                    <Chip active={convTab === "practice"} onClick={() => setConvTab("practice")}>Luyện nghe</Chip>
                    <Chip active={convTab === "transcript"} onClick={() => setConvTab("transcript")}>Transcript</Chip>
                    <button
                      type="button"
                      aria-label={pinnedConvIds.has(activeConv.id) ? `Bỏ ghim đoạn ${activeConv.title}` : `Ghim đoạn ${activeConv.title}`}
                      aria-pressed={pinnedConvIds.has(activeConv.id)}
                      onClick={() => togglePinConv(activeConv.id)}
                      className={`ml-auto flex h-11 w-11 items-center justify-center rounded-full border-2 ${pinnedConvIds.has(activeConv.id) ? "border-[var(--amber)] bg-[var(--amber-soft)] text-[var(--amber)]" : "border-[var(--border)] bg-[var(--surface)] text-[var(--dim)]"}`}
                    >
                      <Pin size={17} />
                    </button>
                  </div>
                  {convTab === "transcript" ? (
                    showTranscript || activeConv.lines.every((l) => checkedLines.has(l.id) || doneIds.has(l.id)) ? (
                      <div>
                        {activeConv.lines.map((line) => (
                          <p key={line.id} className="mt-2 leading-relaxed">
                            <strong className="text-[var(--accent-strong)]">{line.lineIndex}. {line.speaker}:</strong>{" "}
                            <TappableText text={line.text} />
                            <span className="block text-sm text-[var(--dim)]">{line.meaning}</span>
                          </p>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-[var(--dim)]">Làm xong 25 câu hoặc bật “Hiện transcript” trong Cài đặt Dictation để xem trọn đoạn.</p>
                    )
                  ) : (<>
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    <label className="flex items-center gap-2 text-sm font-medium">
                      <span className="text-[var(--dim)]">Câu</span>
                      <select
                        aria-label="Chọn câu trong conversation"
                        value={Math.min(lineIndex, activeConv.lines.length - 1)}
                        onChange={(e) => setLineIndex(Number(e.target.value))}
                        className="min-h-11 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2"
                      >
                        {activeConv.lines.map((l, i) => (
                          <option key={l.id} value={i}>
                            Câu {i + 1}/25
                            {doneIds.has(l.id) ? " · đã qua" : checkedLines.has(l.id) ? " · đã làm" : ""}
                          </option>
                        ))}
                      </select>
                    </label>
                    <span className="text-sm font-semibold text-[var(--dim)]">
                      Đã qua {activeConv.lines.filter((l) => doneIds.has(l.id)).length}/25 câu
                    </span>
                  </div>
                  <ProgressBar
                    value={(activeConv.lines.filter((l) => doneIds.has(l.id)).length / activeConv.lines.length) * 100}
                    tone="green"
                  />
                  <div className="mt-5">
                    <DictationItemPractice
                      key={`${activeLine.id}-${practiceMode}`}
                      item={activeLine}
                      label={`Câu ${activeLine.lineIndex}/25`}
                      marked={markedIds.has(activeLine.id)}
                      onNext={
                        lineIndex < activeConv.lines.length - 1
                          ? () => setLineIndex(lineIndex + 1)
                          : undefined
                      }
                      {...itemProps}
                    />
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <GhostBtn disabled={lineIndex === 0} onClick={() => setLineIndex(lineIndex - 1)}>
                      <ChevronLeft size={16} /> Câu trước
                    </GhostBtn>
                    <GhostBtn
                      disabled={lineIndex >= activeConv.lines.length - 1}
                      onClick={() => setLineIndex(lineIndex + 1)}
                    >
                      Câu tiếp <ChevronRight size={16} />
                    </GhostBtn>
                  </div>
                  </>)}
                </Card>
              )}
        </>
      )}
      {page === "transcript" && activeConv && (
        <Card>
          <h2 className="text-lg font-bold">Transcript · {activeConv.title}</h2>
                      {showTranscript ||
                      activeConv.lines.every((l) => checkedLines.has(l.id) || doneIds.has(l.id)) ? (
                        activeConv.lines.map((line) => (
                          <p key={line.id} className="mt-2 leading-relaxed">
                            <strong className="text-[var(--accent-strong)]">
                              {line.lineIndex}. {line.speaker}:
                            </strong>{" "}
                            <TappableText text={line.text} />
                            <span className="block text-sm text-[var(--dim)]">{line.meaning}</span>
                          </p>
                        ))
                      ) : (
                        <p className="text-sm text-[var(--dim)]">
                          Làm xong 25 câu hoặc bật “Hiện transcript” trong Cài đặt Dictation để xem trọn đoạn.
                        </p>
                      )}

        </Card>
      )}
      {(page === "singles" || page === "mistakes") && (
        <>
      {mode !== "conversations" && (
        <Card>
          {pool.length === 0 ? (
            mode === "mistakes" ? (
              <CuteEmpty
                celebrate
                title="Chưa có câu dictation nào đang sai cần ôn"
                desc="Câu dưới 80% tự gom vào đây."
              />
            ) : (
              <>
                <p className="font-semibold">Chưa có câu nào khớp bộ lọc này.</p>
                <p className="mt-1 text-sm text-[var(--dim)]">Chọn chủ đề hoặc cấp khác.</p>
              </>
            )
          ) : (
            item && (
              <>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <label className="flex items-center gap-2 text-sm font-medium">
                    <span className="text-[var(--dim)]">Chọn câu</span>
                    <select
                      aria-label="Chọn câu dictation"
                      value={Math.min(index, pool.length - 1)}
                      onChange={(e) => setIndex(Number(e.target.value))}
                      className="min-h-11 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2"
                    >
                      {pool.map((d, i) => (
                        <option key={d.id} value={i}>
                          Câu {i + 1}/{pool.length}
                          {d.conversationTitle ? ` · ${d.conversationTitle}` : ` · ${d.topic ?? ""}`}
                          {doneIds.has(d.id) ? " · đã qua" : ""}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <DictationItemPractice
                  key={`${item.id}-${practiceMode}`}
                  item={item}
                  label={`Câu ${Math.min(index + 1, pool.length)}/${pool.length}${doneIds.has(item.id) ? " · đã qua" : ""}`}
                  marked={markedIds.has(item.id)}
                  onNext={index < pool.length - 1 ? () => setIndex(index + 1) : undefined}
                  {...itemProps}
                />
                <div className="mt-4 flex flex-wrap gap-2">
                  <GhostBtn disabled={index === 0} onClick={() => setIndex(index - 1)}>
                    <ChevronLeft size={16} /> Câu trước
                  </GhostBtn>
                  <GhostBtn
                    disabled={index >= pool.length - 1}
                    onClick={() => setIndex(index + 1)}
                  >
                    Câu tiếp <ChevronRight size={16} />
                  </GhostBtn>
                  <GhostBtn
                    onClick={() => setIndex(Math.floor(Math.random() * pool.length))}
                    ariaLabel="Chọn câu dictation ngẫu nhiên"
                  >
                    <Shuffle size={16} /> Câu ngẫu nhiên
                  </GhostBtn>
                </div>
              </>
            )
          )}
        </Card>
      )}

        </>
      )}
      {page === "progress" && (
        <Card>
        <div className="grid gap-3 sm:grid-cols-2">
          {topicProgress.map((row) => (
            <div key={row.topic}>
              <div className="mb-1 flex items-baseline justify-between gap-2 text-sm">
                <span className="font-medium">{row.topic}</span>
                <span className="shrink-0 font-semibold text-[var(--dim)]">
                  {row.done}/{row.total} câu
                </span>
              </div>
              <ProgressBar value={row.total ? (row.done / row.total) * 100 : 0} tone="green" />
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {CEFR_LEVELS.map((lv) => {
            const items = DICTATION.filter((d) => d.level === lv);
            const done = items.filter((d) => doneIds.has(d.id)).length;
            return (
              <span
                key={lv}
                className="rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-semibold"
              >
                {CEFR_LABEL[lv]}: {done}/{items.length} câu
              </span>
            );
          })}
        </div>
        </Card>
      )}
    </div>
  );
}

function SkillsView(props: ViewProps & { tab?: SkillTab; sub?: string; taskId?: string }) {
  const { go, tab } = props;
  const tabs: { id: SkillTab; label: string; desc: string; icon: ReactNode; bg: string }[] = [
    { id: "listening", label: "Listening", desc: "Nghe điền khuyết và nghe hiểu bám dạng TOEIC", icon: <Ear size={20} />, bg: "var(--sky)" },
    { id: "reading", label: "Reading", desc: "Đọc hiểu và điền từ vào đoạn văn", icon: <BookOpen size={20} />, bg: "var(--mint)" },
    { id: "speaking", label: "Speaking", desc: "Đọc to, mô tả tranh, trả lời câu hỏi", icon: <Mic size={20} />, bg: "var(--lilac)" },
    { id: "writing", label: "Writing", desc: "Viết câu, email, đề xuất, chấm tự động", icon: <PenLine size={20} />, bg: "var(--butter)" },
  ];
  const active = tabs.find((t) => t.id === tab);
  return (
    <div className="grid gap-5">
      <PageHead
        art={cuteThumbGraduation}
        artAlt="Cô bé tóc mây hồng đội mũ tốt nghiệp"
        crumb="Luyện 4 kỹ năng"
        title={active ? active.label : "Bài tập 4 kỹ năng"}
        sub={undefined}
      />
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Bốn kỹ năng">
        {tabs.map((t) => (
          <Chip key={t.id} active={tab === t.id} onClick={() => go({ name: "skills", tab: t.id })}>{t.label}</Chip>
        ))}
      </div>
      {!tab && (
        <nav className="grid gap-2.5 sm:grid-cols-2" aria-label="Chọn kỹ năng">
          {tabs.map((t) => (
            <NavCard key={t.id} title={t.label} desc={t.desc} icon={t.icon} bg={t.bg} onClick={() => go({ name: "skills", tab: t.id })} />
          ))}
        </nav>
      )}
      {tab === "listening" && <ListeningSkill {...props} />}
      {tab === "reading" && <ReadingSkill {...props} />}
      {tab === "speaking" && <SpeakingSkill {...props} />}
      {tab === "writing" && <WritingSkill {...props} />}
    </div>
  );
}

function ListeningSkill({ go, state, onAttempt, onMistake, sub }: ViewProps & { sub?: string }) {
  const [clozeAnswers, setClozeAnswers] = useState<(number | null)[]>(LISTENING_CLOZE.map(() => null));
  const [clozeChecked, setClozeChecked] = useState(false);
  const [meanAnswers, setMeanAnswers] = useState<(number | null)[]>(LISTENING_MEANING.map(() => null));
  const [meanChecked, setMeanChecked] = useState(false);

  return (
    <div className="grid gap-5">
      {!sub && (
        <nav className="grid gap-2.5" aria-label="Dạng bài Listening">
          <NavCard title="Dạng 1: Nghe và điền từ còn thiếu" desc={`${LISTENING_CLOZE.length} câu nghe điền khuyết`} icon={<Ear size={20} />} bg="var(--sky)" onClick={() => go({ name: "skills", tab: "listening", sub: "cloze" })} />
          <NavCard title="Dạng 2: Nghe và chọn nghĩa đúng" desc={`${LISTENING_MEANING.length} câu nghe hiểu`} icon={<Headphones size={20} />} bg="var(--mint)" onClick={() => go({ name: "skills", tab: "listening", sub: "meaning" })} />
        </nav>
      )}
      {sub === "cloze" && (
      <Card>
        <h2 className="mb-1 text-lg font-bold">Dạng 1: Nghe và điền từ còn thiếu</h2>
        
        <div className="grid gap-4">
          {LISTENING_CLOZE.map((item, i) => (
            <div key={item.id}>
              <audio controls preload="metadata" src={item.audio} className="mb-2.5 w-full" aria-label={`Audio điền từ câu ${i + 1}`} />
              <McqBlock
                mcq={{ q: item.sentence, options: item.options, answer: item.answer, explain: item.explain }}
                index={i}
                selected={clozeAnswers[i] ?? null}
                checked={clozeChecked}
                mistakeSource="Listening điền từ"
                existingMistake={state.mistakes.some((m) => m.question === item.sentence)}
                onSelect={(v) => setClozeAnswers((a) => a.map((x, j) => (j === i ? v : x)))}
              />
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {!clozeChecked ? (
            <PrimaryBtn
              disabled={clozeAnswers.some((a) => a === null)}
              onClick={() => {
                setClozeChecked(true);
                const score = LISTENING_CLOZE.filter((q, i) => clozeAnswers[i] === q.answer).length;
                onAttempt("listening", "Listening: nghe điền từ", score, LISTENING_CLOZE.length);
                LISTENING_CLOZE.forEach((q, i) => {
                  if (clozeAnswers[i] !== q.answer)
                    onMistake({
                      source: "Listening điền từ",
                      question: q.sentence,
                      correctAnswer: q.options[q.answer] ?? "",
                      userAnswer: clozeAnswers[i] != null ? (q.options[clozeAnswers[i]!] ?? "") : "(chưa chọn)",
                      explain: q.explain,
                    });
                });
              }}
            >
              Kiểm tra
            </PrimaryBtn>
          ) : (
            <p role="status" className="font-semibold">
              Đúng {LISTENING_CLOZE.filter((q, i) => clozeAnswers[i] === q.answer).length}/{LISTENING_CLOZE.length} câu.
            </p>
          )}
        </div>
      </Card>
      )}
      {sub === "meaning" && (
      <Card>
        <h2 className="mb-1 text-lg font-bold">Dạng 2: Nghe và chọn nghĩa đúng</h2>
        
        <div className="grid gap-4">
          {LISTENING_MEANING.map((item, i) => (
            <div key={item.id}>
              <audio controls preload="metadata" src={item.audio} className="mb-2.5 w-full" aria-label={`Audio chọn nghĩa câu ${i + 1}`} />
              <McqBlock
                mcq={{ q: "Câu vừa nghe có nghĩa là gì?", options: item.options, answer: item.answer, explain: item.explain }}
                index={i}
                selected={meanAnswers[i] ?? null}
                checked={meanChecked}
                mistakeSource="Listening chọn nghĩa"
                onSelect={(v) => setMeanAnswers((a) => a.map((x, j) => (j === i ? v : x)))}
              />
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {!meanChecked ? (
            <PrimaryBtn
              disabled={meanAnswers.some((a) => a === null)}
              onClick={() => {
                setMeanChecked(true);
                const score = LISTENING_MEANING.filter((q, i) => meanAnswers[i] === q.answer).length;
                onAttempt("listening", "Listening: nghe chọn nghĩa", score, LISTENING_MEANING.length);
              }}
            >
              Kiểm tra
            </PrimaryBtn>
          ) : (
            <p role="status" className="font-semibold">
              Đúng {LISTENING_MEANING.filter((q, i) => meanAnswers[i] === q.answer).length}/{LISTENING_MEANING.length} câu.
            </p>
          )}
          <GhostBtn onClick={() => go({ name: "dictation" })}>
            <Volume2 size={16} /> Sang Dictation nghe chép
          </GhostBtn>
          <GhostBtn onClick={() => go({ name: "part", id: "part3" })}>
            <Headphones size={16} /> Nghe hội thoại Part 3
          </GhostBtn>
        </div>
      </Card>
      )}
    </div>
  );
}

function ReadingSkill({ state, onAttempt, onMistake }: ViewProps) {
  const [answers, setAnswers] = useState<(number | null)[]>(READING_EXTRA.questions.map(() => null));
  const [checked, setChecked] = useState(false);
  return (
    <div className="grid gap-5">
      <Card>
        <h2 className="mb-1 text-lg font-bold">Đọc email và trả lời câu hỏi</h2>
        
        <div className="mb-2 whitespace-pre-line rounded-[var(--radius)] bg-[var(--surface-alt)] p-4 leading-[1.75]">
          <TappableText text={READING_EXTRA.passage} />
        </div>
        
        <div className="grid gap-3">
          {READING_EXTRA.questions.map((q, i) => (
            <McqBlock
              key={q.q}
              mcq={q}
              index={i}
              selected={answers[i] ?? null}
              checked={checked}
              mistakeSource="Reading đọc email"
              existingMistake={state.mistakes.some((m) => m.source === "Reading đọc email" && m.question === q.q)}
              onSelect={(v) => setAnswers((a) => a.map((x, j) => (j === i ? v : x)))}
            />
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {!checked ? (
            <PrimaryBtn
              disabled={answers.some((a) => a === null)}
              onClick={() => {
                setChecked(true);
                const score = READING_EXTRA.questions.filter((q, i) => answers[i] === q.answer).length;
                onAttempt("reading", "Reading: đọc email", score, READING_EXTRA.questions.length);
                READING_EXTRA.questions.forEach((q, i) => {
                  if (answers[i] !== q.answer)
                    onMistake({
                      source: "Reading đọc email",
                      question: q.q,
                      correctAnswer: q.options[q.answer] ?? "",
                      userAnswer: answers[i] != null ? (q.options[answers[i]!] ?? "") : "(chưa chọn)",
                      explain: q.explain,
                    });
                });
              }}
            >
              Kiểm tra
            </PrimaryBtn>
          ) : (
            <p role="status" className="font-semibold">
              Đúng {READING_EXTRA.questions.filter((q, i) => answers[i] === q.answer).length}/{READING_EXTRA.questions.length} câu.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}

function SpeakingSkill({ go, onAttempt, showToast, sub, taskId: taskIdParam }: ViewProps & { sub?: string; taskId?: string }) {
  const [spTopic, setSpTopic] = useState("Tất cả");
  const [spLevel, setSpLevel] = useState("Tất cả");
  const spTasks = SPEAKING_TASKS.filter(
    (t) =>
      (spTopic === "Tất cả" || classifyTopic(`${t.prompt} ${t.sample}`) === spTopic) &&
      (spLevel === "Tất cả" || taskLevel(t.level) === spLevel),
  );
  const task = SPEAKING_TASKS.find((t) => t.id === taskIdParam) ?? SPEAKING_TASKS[0]!;
  const [secondsLeft, setSecondsLeft] = useState(task.seconds);
  const [running, setRunning] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const [selfScore, setSelfScore] = useState<number | null>(null);

  useEffect(() => {
    setSecondsLeft(task.seconds);
    setRunning(false);
    setShowSample(false);
    setSelfScore(null);
  }, [task.id, task.seconds]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  return (
    <div className="grid gap-5">
      {(!sub || sub === "tasks") && (<>
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-sm font-semibold text-[var(--dim)]">{SPEAKING_TASKS.length} bài · 11 dạng câu TOEIC Speaking</p>
        <span className="ml-auto"><GhostBtn onClick={() => go({ name: "speakingPractice" })}><Mic size={16} /> Luyện nói & chữa âm</GhostBtn></span>
      </div>
      <FilterDetails label={spTopic !== "Tất cả" || spLevel !== "Tất cả" ? `Lọc · ${spTopic} · ${spLevel}` : "Lọc"}>
        <TopicLevelFilter
          topic={spTopic}
          level={spLevel}
          onTopic={setSpTopic}
          onLevel={setSpLevel}
          topicCounts={countBy(SPEAKING_TASKS, (t) => classifyTopic(`${t.prompt} ${t.sample}`))}
          levelCounts={countBy(SPEAKING_TASKS, (t) => taskLevel(t.level))}
          totalLabel={`${SPEAKING_TASKS.length} bài nói`}
        />
      </FilterDetails>
      <div className="grid gap-2.5" aria-label="Danh sách bài nói">
        {spTasks.map((t) => (
          <NavCard key={t.id} title={`${t.kind} · ${t.level}`} desc={t.prompt} meta={`${t.seconds} giây`} icon={<Mic size={20} />} onClick={() => go({ name: "skills", tab: "speaking", sub: "task", taskId: t.id })} />
        ))}
      </div>
      </>)}
      {sub === "task" && (
      <Card>
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-semibold text-[var(--accent-strong)]">{task.kind} · Mức {task.level}</p>
          <TopicLevelTags topic={classifyTopic(`${task.prompt} ${task.sample}`)} level={taskLevel(task.level)} />
        </div>
        <p className="mt-2 text-lg font-medium leading-relaxed">{task.prompt}</p>
        <p className="mb-2 mt-4 text-sm font-semibold">Mẫu câu hỗ trợ</p>
        <div className="flex flex-wrap gap-1.5">
          {task.support.map((s) => (
            <span key={s} className="rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-medium">{s}</span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <span
            className={`flex h-16 w-16 items-center justify-center rounded-full border-4 text-lg font-bold ${
              secondsLeft === 0 ? "border-[var(--red)] text-[var(--red)]" : "border-[var(--accent)] text-[var(--accent-strong)]"
            }`}
            aria-label={`Thời gian còn ${secondsLeft} giây`}
          >
            {fmtTime(secondsLeft)}
          </span>
          <PrimaryBtn onClick={() => setRunning((r) => !r)}>
            {running ? <Pause size={17} /> : <Play size={17} />} {running ? "Tạm dừng" : "Bắt đầu nói"}
          </PrimaryBtn>
          <GhostBtn
            onClick={() => {
              setSecondsLeft(task.seconds);
              setRunning(false);
            }}
          >
            <RotateCcw size={16} /> Đặt lại giờ
          </GhostBtn>
          <GhostBtn onClick={() => setShowSample((s) => !s)}>
            {showSample ? "Ẩn bài mẫu" : "Xem bài mẫu"}
          </GhostBtn>
        </div>
        {secondsLeft === 0 && <p role="status" className="mt-2 font-semibold text-[var(--red)]">Hết giờ. tự chấm mức độ nói được bên dưới.</p>}
        {showSample && (
          <p className="mt-4 rounded-[var(--radius)] bg-[var(--surface-alt)] p-4 leading-relaxed">
            <strong>Bài mẫu:</strong> {task.sample}
          </p>
        )}

        <p className="mb-2 mt-5 text-sm font-semibold">Tự chấm sau khi nói</p>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Tự chấm bài nói">
          {[
            [1, "Chưa nói được"],
            [2, "Nói được một phần"],
            [3, "Nói trôi chảy"],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={selfScore === value}
              onClick={() => {
                setSelfScore(value as number);
                onAttempt("speaking", `Speaking: ${task.kind}`, value as number, 3);
                showToast("Đã lưu tự chấm bài nói");
              }}
              className={`min-h-11 rounded-full border px-4 py-2 font-medium transition ${
                selfScore === value
                  ? "border-[var(--green)] bg-[var(--green-soft)] text-[var(--green)]"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--green)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </Card>
      )}
    </div>
  );
}

function WritingSkill({ go, onAttempt, showToast, sub, taskId: taskIdParam }: ViewProps & { sub?: string; taskId?: string }) {
  const [wrTopic, setWrTopic] = useState("Tất cả");
  const [wrLevel, setWrLevel] = useState("Tất cả");
  const wrTasks = WRITING_TASKS.filter(
    (t) =>
      (wrTopic === "Tất cả" || classifyTopic(t.prompt) === wrTopic) &&
      (wrLevel === "Tất cả" || taskLevel(t.level) === wrLevel),
  );
  const task = WRITING_TASKS.find((t) => t.id === taskIdParam) ?? WRITING_TASKS[0]!;
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ score: number; feedback: string; corrected: string } | null>(null);
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  const gradeMut = useMutation({
    mutationFn: () => api.gradeWriting({ task: task.prompt, student: text.trim() }),
    onSuccess: (r) => {
      setResult(r);
      onAttempt("writing", `Writing: ${task.kind}`, Math.round(r.score), 10);
    },
    onError: () => showToast("Chưa chấm được bài viết, thử lại nhé"),
  });

  return (
    <div className="grid gap-5">
      {!sub && (
        <nav className="grid gap-2.5" aria-label="Mục Writing">
          <NavCard title="Viết theo bài" desc={`${WRITING_TASKS.length} bài: viết câu theo tranh, trả lời email, đề xuất`} art={cuteThumbMail} artAlt="Em bé tóc mây cam cầm phong thư" onClick={() => go({ name: "skills", tab: "writing", sub: "tasks" })} />
          <NavCard title="Đề Writing đầy đủ" desc="8 câu trong 60 phút như phòng thi" icon={<Timer size={20} />} bg="var(--sky)" onClick={() => go({ name: "skills", tab: "writing", sub: "exam" })} />
          <NavCard title="Huấn luyện viết từng bước" desc="Viết có gợi ý từng bước rồi chấm" icon={<Lightbulb size={20} />} bg="var(--mint)" onClick={() => go({ name: "skills", tab: "writing", sub: "coach" })} />
        </nav>
      )}
      {sub === "tasks" && (<>
      <FilterDetails label={wrTopic !== "Tất cả" || wrLevel !== "Tất cả" ? `Lọc · ${wrTopic} · ${wrLevel}` : "Lọc"}>
        <TopicLevelFilter
          topic={wrTopic}
          level={wrLevel}
          onTopic={setWrTopic}
          onLevel={setWrLevel}
          topicCounts={countBy(WRITING_TASKS, (t) => classifyTopic(t.prompt))}
          levelCounts={countBy(WRITING_TASKS, (t) => taskLevel(t.level))}
          totalLabel={`${WRITING_TASKS.length} bài viết`}
        />
      </FilterDetails>
      <div className="grid gap-2.5" aria-label="Danh sách bài viết">
        {wrTasks.map((t) => (
          <NavCard key={t.id} title={`${t.kind} · ${t.level}`} desc={t.prompt} meta={`≥ ${t.minWords} từ`} icon={<PenLine size={20} />} onClick={() => go({ name: "skills", tab: "writing", sub: "task", taskId: t.id })} />
        ))}
      </div>
      </>)}
      {sub === "task" && (
      <Card>
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-semibold text-[var(--accent-strong)]">{task.kind} · Mức {task.level}</p>
          <TopicLevelTags topic={classifyTopic(task.prompt)} level={taskLevel(task.level)} />
        </div>
        <p className="mt-2 text-lg font-medium leading-relaxed">{task.prompt}</p>
        <p className="mb-2 mt-4 text-sm font-semibold">Mẫu câu hỗ trợ</p>
        <div className="flex flex-wrap gap-1.5">
          {task.support.map((s) => (
            <span key={s} className="rounded-full bg-[var(--surface-alt)] px-3 py-1.5 text-sm font-medium">{s}</span>
          ))}
        </div>
        <label className="mt-4 block">
          <span className="mb-1.5 block text-sm font-semibold">
            Bài viết của bạn <span className="font-normal text-[var(--dim)]">({words} từ, gợi ý tối thiểu {task.minWords} từ)</span>
          </span>
          <textarea
            {...FIELDS.gradeWriting.student}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError("");
            }}
            rows={6}
            placeholder="Write in English here..."
            className="w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3.5 leading-relaxed"
          />
        </label>
        {error && <p role="alert" className="mt-1.5 text-sm font-medium text-[var(--red)]">{error}</p>}
        <div className="mt-3.5">
          <PrimaryBtn
            disabled={gradeMut.isPending}
            onClick={() => {
              if (words < 5) {
                setError("Viết ít nhất vài câu rồi bấm Chấm bài.");
                return;
              }
              gradeMut.mutate();
            }}
          >
            {gradeMut.isPending ? "Đang chấm..." : "Chấm bài viết"}
          </PrimaryBtn>
        </div>
        {result && (
          <div role="status" className="mt-4 rounded-[var(--radius)] bg-[var(--surface-alt)] p-4 leading-relaxed">
            <p className="text-lg font-bold text-[var(--accent-strong)]">Điểm: {result.score}/10</p>
            <p className="mt-1.5">{result.feedback}</p>
            <p className="mt-2.5"><strong>Bản sửa gợi ý:</strong></p>
            <p className="whitespace-pre-line">{result.corrected}</p>
          </div>
        )}
      </Card>
      )}
      {sub === "exam" && <WritingExam onAttempt={onAttempt} showToast={showToast} />}
      {sub === "coach" && <WritingCoach onAttempt={onAttempt} showToast={showToast} />}
    </div>
  );
}

function WritingExam({ onAttempt, showToast }: Pick<ViewProps, "onAttempt" | "showToast">) {
  const [started, setStarted] = useState(false);
  const [texts, setTexts] = useState<string[]>(WRITING_EXAM.map(() => ""));
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);
  const [result, setResult] = useState<{ score: number; feedback: string; corrected: string } | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!started || result) return;
    const id = window.setInterval(() => setSecondsLeft((v) => Math.max(0, v - 1)), 1000);
    return () => window.clearInterval(id);
  }, [started, result]);

  const gradeMut = useMutation({
    mutationFn: () =>
      api.gradeWriting({
        task:
          "Đề TOEIC Writing 8 câu/60 phút. Câu 1-5 viết câu theo tranh dùng đủ 2 từ cho sẵn, câu 6-7 trả lời email đủ ý và lịch sự, câu 8 luận quan điểm có lý do và ví dụ. Chấm tổng thể và chỉ rõ lỗi từng phần. Đề từng câu: " +
          WRITING_EXAM.map((t, i) => `Câu ${i + 1}: ${t.prompt}`).join(" | "),
        student: WRITING_EXAM.map((t, i) => `Câu ${i + 1} (${t.kind}): ${texts[i]?.trim() || "(bỏ trống)"}`).join("\n\n"),
      }),
    onSuccess: (r) => {
      setResult(r);
      onAttempt("writing", "TOEIC Writing full test 8 câu/60 phút", Math.round(r.score), 10);
    },
    onError: () => showToast("Chưa chấm được đề Writing, thử lại nhé"),
  });

  const totalWords = texts.reduce((n, t) => n + (t.trim() ? t.trim().split(/\s+/).length : 0), 0);

  return (
    <Card>
      <h2 className="text-xl font-bold">Đề TOEIC Writing đầy đủ: 8 câu · 60 phút</h2>
      <p className="mt-1 text-[15px] text-[var(--dim)]">5 câu tranh · 2 email · 1 luận.</p>
      {!started ? (
        <div className="mt-4">
          <PrimaryBtn
            onClick={() => {
              setStarted(true);
              setSecondsLeft(60 * 60);
              setResult(null);
            }}
          >
            <Timer size={17} /> Bắt đầu đề Writing 60 phút
          </PrimaryBtn>
        </div>
      ) : (
        <div className="mt-4 grid gap-4">
          <p className="inline-flex w-fit items-center gap-2 rounded-full bg-[var(--amber-soft)] px-3.5 py-2 font-bold tabular-nums text-[var(--amber)]">
            <Timer size={17} /> Còn {fmtTime(secondsLeft)} · Đã viết {totalWords} từ
          </p>
          {WRITING_EXAM.map((task, i) => {
            const words = texts[i]?.trim() ? texts[i]!.trim().split(/\s+/).length : 0;
            return (
              <div key={task.id} className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-4">
                <p className="text-sm font-semibold text-[var(--accent-strong)]">
                  Câu {i + 1} · {task.kind} · gợi ý {task.minutes} phút
                </p>
                {task.image && (
                  <img src={task.image} alt={task.imageAlt ?? "Tranh viết câu"} className="mt-3 max-h-[45vh] w-full rounded-[var(--radius)] bg-[var(--surface-alt)] object-contain sm:max-h-[460px]" />
                )}
                <p className="mt-2 leading-relaxed">{task.prompt}</p>
                <label className="mt-3 block">
                  <span className="mb-1.5 block text-sm font-semibold">
                    Bài viết câu {i + 1} <span className="font-normal text-[var(--dim)]">({words} từ, gợi ý tối thiểu {task.minWords} từ)</span>
                  </span>
                  <textarea
                    value={texts[i] ?? ""}
                    onChange={(e) => setTexts((prev) => prev.map((t, j) => (j === i ? e.target.value : t)))}
                    rows={task.minWords > 100 ? 10 : task.minWords > 30 ? 6 : 3}
                    placeholder="Write in English here..."
                    className="w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3.5 leading-relaxed"
                  />
                </label>
              </div>
            );
          })}
          {error && <p role="alert" className="text-sm font-medium text-[var(--red)]">{error}</p>}
          {!result ? (
            <PrimaryBtn
              disabled={gradeMut.isPending}
              onClick={() => {
                if (totalWords < 80) {
                  setError("Viết thêm cho đủ các câu rồi bấm Nộp và chấm cả đề.");
                  return;
                }
                setError("");
                gradeMut.mutate();
              }}
            >
              {gradeMut.isPending ? "Đang chấm cả đề..." : "Nộp và chấm cả đề Writing"}
            </PrimaryBtn>
          ) : (
            <div role="status" className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-4 leading-relaxed">
              <p className="text-lg font-bold text-[var(--accent-strong)]">Điểm tổng thể: {result.score}/10</p>
              <p className="mt-1.5 whitespace-pre-line">{result.feedback}</p>
              <p className="mt-2.5"><strong>Bản sửa gợi ý:</strong></p>
              <p className="whitespace-pre-line">{result.corrected}</p>
              <div className="mt-3">
                <GhostBtn
                  onClick={() => {
                    setStarted(false);
                    setTexts(WRITING_EXAM.map(() => ""));
                    setResult(null);
                  }}
                >
                  <RotateCcw size={16} /> Làm đề Writing mới
                </GhostBtn>
              </div>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

function WritingCoach({
  onAttempt,
  showToast,
}: {
  onAttempt: ViewProps["onAttempt"];
  showToast: ViewProps["showToast"];
}) {
  const [taskId, setTaskId] = useState(WRITING_COACH[0]!.id);
  const task = WRITING_COACH.find((t) => t.id === taskId) ?? WRITING_COACH[0]!;
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const [finalText, setFinalText] = useState("");
  const [finalError, setFinalError] = useState("");
  const [finalResult, setFinalResult] = useState<{ score: number; feedback: string; corrected: string } | null>(null);

  const gradeMut = useMutation({
    mutationFn: () => api.gradeWriting({ task: task.finalTest, student: finalText.trim() }),
    onSuccess: (r) => {
      setFinalResult(r);
      onAttempt("writing", `Writing Coach final test: ${task.title}`, Math.round(r.score), 10);
    },
    onError: () => showToast("Chưa chấm được final test, thử lại nhé"),
  });

  return (
    <div className="grid gap-4">
      <div>
        <h2 className="text-xl font-semibold">Writing Coach</h2>
        <p className="mt-1 text-[15px] text-[var(--dim)]">3 dạng bài · luyện từng bước.</p>
      </div>
      <div className="flex flex-wrap gap-2" aria-label="Chọn dạng bài Writing Coach">
        {WRITING_COACH.map((t) => (
          <Chip
            key={t.id}
            active={taskId === t.id}
            onClick={() => {
              setTaskId(t.id);
              setChecked(new Set());
              setFinalText("");
              setFinalResult(null);
              setFinalError("");
            }}
          >
            {t.title}
          </Chip>
        ))}
      </div>

      <Card>
        <p className="text-sm font-semibold text-[var(--accent-strong)]">{task.time}</p>
        <h3 className="mt-1 text-lg font-bold">{task.title}</h3>
        <p className="text-[var(--dim)]">{task.vi}</p>

        <h4 className="mb-1.5 mt-5 font-bold">Hướng dẫn làm bài</h4>
        <ol className="grid list-decimal gap-1 pl-5 leading-relaxed">
          {task.guide.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ol>

        <h4 className="mb-1.5 mt-5 font-bold">Lên ý tưởng</h4>
        <ul className="grid gap-1 leading-relaxed">
          {task.brainstorm.map((b) => (
            <li key={b} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
              {b}
            </li>
          ))}
        </ul>

        <h4 className="mb-1.5 mt-5 font-bold">Từ vựng & cấu trúc dùng ngay</h4>
        <div className="grid gap-1.5">
          {task.structures.map((st) => (
            <p key={st} className="rounded-[var(--radius)] bg-[var(--surface-alt)] px-3.5 py-2.5 font-medium leading-relaxed">
              {st}
            </p>
          ))}
        </div>

        <h4 className="mb-1.5 mt-5 font-bold text-[var(--green)]">Bài mẫu tốt</h4>
        <p className="whitespace-pre-line rounded-[var(--radius)] bg-[var(--green-soft)] p-3.5 leading-relaxed">{task.goodSample}</p>
        <h4 className="mb-1.5 mt-4 font-bold text-[var(--red)]">Bài mẫu chưa tốt</h4>
        <p className="whitespace-pre-line rounded-[var(--radius)] bg-[var(--red-soft)] p-3.5 leading-relaxed">{task.weakSample}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--dim)]">Vì sao chưa tốt: {task.weakWhy}</p>

        <h4 className="mb-1.5 mt-5 font-bold">Lỗi thường gặp</h4>
        <ul className="grid gap-1 leading-relaxed">
          {task.errors.map((e) => (
            <li key={e} className="flex items-start gap-2">
              <X size={16} className="mt-1 shrink-0 text-[var(--red)]" />
              {e}
            </li>
          ))}
        </ul>

        <h4 className="mb-1.5 mt-5 font-bold">Checklist tự đánh giá</h4>
        <div className="grid gap-1.5">
          {task.checklist.map((c, i) => (
            <label
              key={c}
              className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[var(--radius)] bg-[var(--surface-alt)] px-3.5 py-2.5"
            >
              <input
                type="checkbox"
                checked={checked.has(i)}
                onChange={() =>
                  setChecked((prev) => {
                    const next = new Set(prev);
                    if (next.has(i)) next.delete(i);
                    else next.add(i);
                    return next;
                  })
                }
                className="h-5 w-5 shrink-0 accent-[var(--accent)]"
              />
              <span className={checked.has(i) ? "text-[var(--dim)] line-through" : ""}>{c}</span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-sm text-[var(--dim)]">
          Đã kiểm tra {checked.size}/{task.checklist.length} mục.
        </p>
      </Card>

      <Card>
        <h3 className="mb-1.5 text-lg font-bold">Final test: {task.title}</h3>
        <p className="leading-relaxed">{task.finalTest}</p>
        <label className="mt-4 block">
          <span className="mb-1.5 block text-sm font-semibold">Bài làm final test của bạn</span>
          <textarea
            {...FIELDS.gradeWriting.student}
            value={finalText}
            onChange={(e) => {
              setFinalText(e.target.value);
              setFinalError("");
            }}
            rows={6}
            placeholder="Write your final test answer here..."
            className="w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3.5 leading-relaxed"
          />
        </label>
        {finalError && <p role="alert" className="mt-1.5 text-sm font-medium text-[var(--red)]">{finalError}</p>}
        <div className="mt-3.5">
          <PrimaryBtn
            disabled={gradeMut.isPending}
            onClick={() => {
              if (finalText.trim().split(/\s+/).filter(Boolean).length < 5) {
                setFinalError("Viết bài final test trước rồi bấm Chấm.");
                return;
              }
              gradeMut.mutate();
            }}
          >
            {gradeMut.isPending ? "Đang chấm..." : "Chấm final test"}
          </PrimaryBtn>
        </div>
        {finalResult && (
          <div role="status" className="mt-4 rounded-[var(--radius)] bg-[var(--surface-alt)] p-4 leading-relaxed">
            <p className="text-lg font-bold text-[var(--accent-strong)]">Điểm final test: {finalResult.score}/10</p>
            <p className="mt-1.5">{finalResult.feedback}</p>
            <p className="mt-2.5"><strong>Bản sửa gợi ý:</strong></p>
            <p className="whitespace-pre-line">{finalResult.corrected}</p>
          </div>
        )}
      </Card>
    </div>
  );
}


const LECTURE_QUIZ: Record<string, Mcq[]> = {
  "lecture-present-simple": [
    { q: "The marketing team ___ a report every Friday.", options: ["submit", "submits", "submitting", "is submit"], answer: 1, explain: "Chủ ngữ số ít (team) + every Friday: động từ thêm -s, submits." },
    { q: "___ she usually work on Saturdays?", options: ["Do", "Is", "Does", "Are"], answer: 2, explain: "Câu hỏi hiện tại đơn với she dùng Does + V gốc." },
    { q: "He ___ not answer emails on Sundays.", options: ["do", "does", "is", "are"], answer: 1, explain: "Phủ định với he: does not + V gốc, không thêm -s vào answer." },
    { q: "The store ___ at nine every morning.", options: ["open", "opens", "opening", "opened"], answer: 1, explain: "Lịch trình cố định, chủ ngữ số ít: opens." },
  ],
  "lecture-simple-vs-continuous": [
    { q: "Please be quiet. The manager ___ a call right now.", options: ["takes", "is taking", "take", "taken"], answer: 1, explain: "right now: hiện tại tiếp diễn is taking." },
    { q: "She ___ to work by bus every day.", options: ["is going", "go", "goes", "going"], answer: 2, explain: "every day: thói quen, hiện tại đơn goes." },
    { q: "Look! The customers ___ outside the store.", options: ["wait", "waits", "are waiting", "waited"], answer: 2, explain: "Look! hành động đang xảy ra: are waiting." },
    { q: "Water ___ at one hundred degrees Celsius.", options: ["boils", "is boiling", "boil", "boiling"], answer: 0, explain: "Sự thật hiển nhiên: hiện tại đơn boils." },
  ],
  "lecture-part5": [
    { q: "The report was ___ by the finance department yesterday.", options: ["prepare", "prepares", "prepared", "preparing"], answer: 2, explain: "was + phân từ: bị động prepared. Nhìn quanh chỗ trống trước khi đọc hết câu." },
    { q: "Please submit the form ___ Friday afternoon.", options: ["by", "until to", "for to", "at of"], answer: 0, explain: "by + thời điểm = trước hạn chót. Cụm cố định hay gặp Part 5." },
    { q: "The new policy is ___ effective than the old one.", options: ["more", "most", "much more", "very"], answer: 0, explain: "So sánh hơn với tính từ dài: more effective than." },
    { q: "Employees ___ wish to attend must register in advance.", options: ["who", "which", "whose", "whom"], answer: 0, explain: "Mệnh đề quan hệ chỉ người làm chủ ngữ: who." },
  ],
  "lecture-collocations": [
    { q: "We need to ___ a meeting for next Monday.", options: ["make", "schedule", "do", "take"], answer: 1, explain: "Collocation: schedule a meeting = xếp lịch họp." },
    { q: "Please ___ attention to the safety instructions.", options: ["make", "do", "pay", "take"], answer: 2, explain: "pay attention to = chú ý tới." },
    { q: "The company will ___ a new product next month.", options: ["launch", "open", "start up of", "make out"], answer: 0, explain: "launch a product = ra mắt sản phẩm." },
    { q: "She is responsible ___ training new staff.", options: ["of", "for", "to", "with"], answer: 1, explain: "be responsible for + V-ing/danh từ." },
  ],
};


function LectureQuiz(props: ViewProps & { lectureId: string; title: string }) {
  const quiz = LECTURE_QUIZ[props.lectureId] ?? [];
  const [answers, setAnswers] = useState<(number | null)[]>(quiz.map(() => null));
  const [checked, setChecked] = useState(false);
  const score = quiz.filter((q, i) => answers[i] === q.answer).length;
  if (quiz.length === 0) return null;
  return (
    <Card>
      <h3 className="mb-1 font-bold">Kiểm tra cuối bài · {quiz.length} câu sát đề</h3>
      <p className="mb-3 text-sm leading-relaxed text-[var(--dim)]">
        Làm ngay sau khi xem để chốt kiến thức. Bấm Nghe câu để vừa nghe vừa làm, chỗ trống có tiếng bíp.
        Câu sai tự lưu vào Ôn lại lỗi sai.
      </p>
      <div className="grid gap-3">
        {quiz.map((q, i) => (
          <McqBlock
            key={q.q}
            mcq={q}
            index={i}
            selected={answers[i] ?? null}
            checked={checked}
            speakable
            showTags
            mistakeSource={`Bài giảng: ${props.title}`}
            existingMistake={props.state.mistakes.some((m) => m.question === q.q)}
            onSelect={(v) => setAnswers((a) => a.map((x, j) => (j === i ? v : x)))}
          />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {!checked ? (
          <PrimaryBtn
            disabled={answers.some((a) => a === null)}
            onClick={() => {
              setChecked(true);
              const pct = Math.round((score / quiz.length) * 100);
              props.onAttempt("lecture-quiz", `Bài giảng: ${props.title}`, score, quiz.length);
              if (pct >= 75) props.onLesson(`lecture-${props.lectureId}`, "done", 100);
              quiz.forEach((q, i) => {
                if (answers[i] !== q.answer) {
                  props.onMistake({
                    source: `Bài giảng: ${props.title}`,
                    question: q.q,
                    correctAnswer: q.options[q.answer] ?? "",
                    userAnswer: answers[i] != null ? (q.options[answers[i]!] ?? "") : "(chưa chọn)",
                    explain: q.explain,
                  });
                }
              });
            }}
          >
            Kiểm tra cuối bài
          </PrimaryBtn>
        ) : (
          <>
            <p role="status" className="font-semibold">
              Đúng {score}/{quiz.length} câu ({Math.round((score / quiz.length) * 100)}%).
              {score / quiz.length >= 0.75
                ? " Đạt, bài giảng đã hoàn thành."
                : " Chưa đạt 75%, xem lại đoạn liên quan rồi làm lại."}
            </p>
            <GhostBtn
              onClick={() => {
                setAnswers(quiz.map(() => null));
                setChecked(false);
              }}
            >
              <RotateCcw size={16} /> Làm lại
            </GhostBtn>
            <GhostBtn onClick={() => props.go({ name: "mistakes" })}>Ôn lỗi sai</GhostBtn>
          </>
        )}
      </div>
    </Card>
  );
}

function LecturesView(props: ViewProps & { lectureId?: string }) {
  const { go, state } = props;
  const lessons = lessonMap(state);
  const doneLectures = LECTURES.filter((l) => lessons.get(`lecture-${l.id}`)?.status === "done").length;
  const lecture = LECTURES.find((l) => l.id === props.lectureId);

  if (!lecture) {
    return (
      <div className="mx-auto grid w-full max-w-3xl gap-4">
        <PageHead
          crumb="Lộ trình · Bài giảng video"
          title="Bài giảng video"
          sub={`Đã xong ${doneLectures}/${LECTURES.length} bài`}
        />
        <ProgressBar value={(doneLectures / LECTURES.length) * 100} tone="green" />
        <nav className="grid gap-2.5" aria-label="Danh sách bài giảng">
          {LECTURES.map((l, i) => {
            const prog = lessons.get(`lecture-${l.id}`);
            const pct = prog?.status === "done" ? 100 : (prog?.score ?? 0);
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => go({ name: "lectures", id: l.id })}
                className="flex min-h-14 items-center gap-3 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3 text-left transition hover:border-[var(--accent)]"
              >
                <span className="relative flex aspect-video w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-[var(--lilac)] text-[var(--accent-strong)]">
                  <Video size={22} />
                  <span className="absolute inset-x-0 bottom-0 h-1 bg-[var(--border)]">
                    <span className="block h-full bg-[var(--green)]" style={{ width: `${pct}%` }} />
                  </span>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold">Bài {i + 1}: {l.title}</span>
                  <span className="block text-sm text-[var(--dim)]">{l.chapter} · {l.segments.length} đoạn{pct > 0 && pct < 100 ? ` · đã xem ${pct}%` : ""}</span>
                </span>
                {prog?.status === "done" ? <Check size={18} className="shrink-0 text-[var(--green)]" /> : <ChevronRight size={18} className="shrink-0 text-[var(--dim)]" />}
              </button>
            );
          })}
        </nav>
      </div>
    );
  }
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4">
      <LecturePlayer key={lecture.id} {...props} lectureId={lecture.id} />
      <NavCard title="Danh sách bài giảng" desc={`Đã xong ${doneLectures}/${LECTURES.length} bài`} icon={<Video size={20} />} onClick={() => go({ name: "lectures" })} />
    </div>
  );
}

function LecturePlayer(props: ViewProps & { lectureId: string }) {
  const { go, state, onLesson, showToast } = props;
  const queryClient = useQueryClient();
  const lecture = LECTURES.find((l) => l.id === props.lectureId) ?? LECTURES[0]!;
  const idx = LECTURES.findIndex((l) => l.id === lecture.id);
  const prev = LECTURES[idx - 1];
  const next = LECTURES[idx + 1];
  const prog = lessonMap(state).get(`lecture-${lecture.id}`);
  const notes = state.notes.filter((n) => n.lectureId === lecture.id);

  const [segment, setSegment] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showSub, setShowSub] = useState(true);
  const [showSlides, setShowSlides] = useState(false);
  const [lectureTab, setLectureTab] = useState<"chapters" | "theory" | "transcript" | "notes">("theory");
  const [segTime, setSegTime] = useState(0);
  const [segDuration, setSegDuration] = useState(0);
  const [noteText, setNoteText] = useState("");
  const [noteError, setNoteError] = useState("");
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const seg = lecture.segments[segment] ?? lecture.segments[0]!;
  const watchedPct = Math.round(((segment + (segDuration ? segTime / segDuration : 0)) / lecture.segments.length) * 100);
  const atSeconds = segment * 60 + Math.floor(segTime);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.playbackRate = speed;
  }, [speed, segment]);

  const saveProgress = (pct: number, done = false) => {
    onLesson(`lecture-${lecture.id}`, done ? "done" : "in_progress", Math.max(prog?.score ?? 0, pct));
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      saveProgress(watchedPct);
    } else {
      void audio.play();
      setPlaying(true);
    }
  };

  const jumpSegment = (i: number, autoplay = true) => {
    setSegment(i);
    setSegTime(0);
    setSegDuration(0);
    window.setTimeout(() => {
      const audio = audioRef.current;
      if (audio) {
        audio.playbackRate = speed;
        if (autoplay) {
          void audio.play();
          setPlaying(true);
        }
      }
    }, 60);
  };

  const noteMut = useMutation({
    mutationFn: () =>
      api.addLectureNote({
        lectureId: lecture.id,
        atSeconds,
        text: noteText.trim(),
        day: todaySaigon(),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["state"] });
      setNoteText("");
      showToast("Đã lưu ghi chú");
    },
    onError: () => showToast("Chưa lưu được ghi chú, thử lại nhé"),
  });

  const deleteNoteMut = useMutation({
    mutationFn: (id: number) => api.deleteLectureNote({ id }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["state"] }),
  });

  const segmentList = (
    <ol className="grid gap-1.5" aria-label="Các đoạn trong bài giảng">
      {lecture.segments.map((sg, i) => (
        <li key={sg.title}>
          <button
            type="button"
            aria-current={i === segment ? "true" : undefined}
            onClick={() => jumpSegment(i)}
            className={`flex min-h-11 w-full items-center gap-2 rounded-[16px] border px-3 py-2 text-left text-sm font-semibold transition ${
              i === segment
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent-strong)]"
                : i < segment
                  ? "border-[var(--green)] bg-[var(--green-soft)] text-[var(--green)]"
                  : "border-[var(--border)] bg-[var(--surface)]"
            }`}
          >
            <span className="shrink-0">{i + 1}.</span>
            <span className="min-w-0 flex-1">{sg.title}</span>
            {i < segment && <Check size={15} className="shrink-0" />}
          </button>
        </li>
      ))}
    </ol>
  );
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[minmax(0,1fr)_280px]">
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4">
      <div
        ref={frameRef}
        className="relative aspect-video w-full overflow-hidden rounded-[var(--radius)] bg-[#10233a] text-white"
      >
        <div className="absolute inset-0 flex flex-col justify-center gap-[3%] p-[6%] pb-[18%]">
          <p className="text-[clamp(11px,2vw,14px)] font-semibold uppercase tracking-wide text-sky-300">
            Đoạn {segment + 1}/{lecture.segments.length} · {lecture.chapter}
          </p>
          <h3 className="text-[clamp(20px,4.5vw,38px)] font-bold leading-tight">{seg.title}</h3>
          <ul className="grid gap-1.5">
            {seg.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-[clamp(13px,2.6vw,20px)] leading-snug">
                <span className="mt-[0.45em] h-2 w-2 shrink-0 rounded-full bg-sky-300" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        {showSub && (
          <div className="absolute inset-x-0 bottom-[52px] flex justify-center px-4">
            <p className="max-w-[96%] rounded-lg bg-black/60 px-3 py-1.5 text-center text-[11px] leading-snug sm:text-[clamp(12px,2vw,15px)]">
              {seg.subtitle}
              <span className="mt-0.5 block text-sky-200/90">{seg.subtitleVi}</span>
            </p>
          </div>
        )}

        {!playing && (
          <button
            type="button"
            aria-label="Phát bài giảng"
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/25"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg">
              <Play size={30} className="ml-1" />
            </span>
          </button>
        )}

        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-8">
          <div className="mb-1.5 flex items-center gap-1.5" aria-label="Tiến độ từng đoạn">
            {lecture.segments.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Nhảy tới đoạn ${i + 1}: ${s.title}`}
                onClick={() => jumpSegment(i)}
                className="group flex h-6 flex-1 items-center"
              >
                <span className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/30">
                  <span
                    className="absolute inset-y-0 left-0 rounded-full bg-sky-400"
                    style={{
                      width: i < segment ? "100%" : i === segment && segDuration ? `${(segTime / segDuration) * 100}%` : "0%",
                    }}
                  />
                </span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label={playing ? "Tạm dừng" : "Phát"}
              onClick={togglePlay}
              className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/15"
            >
              {playing ? <Pause size={22} /> : <Play size={22} className="ml-0.5" />}
            </button>
            <span className="text-sm font-medium tabular-nums">
              {fmtTime(segTime)} / {fmtTime(segDuration)}
            </span>
            <span className="ml-auto flex items-center gap-1.5">
              <label className="flex items-center gap-1.5 text-sm">
                <span className="sr-only">Tốc độ phát</span>
                <select
                  aria-label="Tốc độ phát"
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="min-h-11 rounded bg-white/15 px-2 py-1.5 font-medium text-white [&>option]:text-black"
                >
                  {[0.5, 0.75, 1, 1.25, 1.5, 2].map((s) => (
                    <option key={s} value={s}>
                      {s === 1 ? "Normal" : `${s}x`}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                aria-label={showSub ? "Tắt phụ đề" : "Bật phụ đề"}
                aria-pressed={showSub}
                onClick={() => setShowSub((s) => !s)}
                className={`flex h-11 items-center rounded-full px-3 text-sm font-bold hover:bg-white/15 ${showSub ? "text-sky-300" : "text-white/70"}`}
              >
                CC
              </button>
              <button
                type="button"
                aria-label="Xem toàn màn hình"
                onClick={() => {
                  if (frameRef.current?.requestFullscreen) void frameRef.current.requestFullscreen();
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full text-lg hover:bg-white/15"
              >
                ⛶
              </button>
            </span>
          </div>
        </div>

        <audio
          ref={audioRef}
          src={seg.audio}
          preload="metadata"
          onTimeUpdate={(e) => setSegTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setSegDuration(e.currentTarget.duration)}
          onEnded={() => {
            if (segment + 1 < lecture.segments.length) {
              jumpSegment(segment + 1);
              saveProgress(Math.round(((segment + 1) / lecture.segments.length) * 100));
            } else {
              setPlaying(false);
              saveProgress(100, true);
              showToast("Đã xem xong bài giảng");
            }
          }}
        />
      </div>

      <div>
        <h2 className="text-xl font-bold leading-tight sm:text-2xl">
          {lecture.title} — {lecture.vi}
        </h2>
        {prog?.status === "done" ? (
          <p className="mt-1 text-sm font-semibold text-[var(--green)]">Đã xem xong bài này.</p>
        ) : prog?.score != null ? (
          <p className="mt-1 text-sm text-[var(--dim)]">Đã xem {prog.score}% bài này.</p>
        ) : null}
        {LECTURE_TAXONOMY[lecture.id] && (
          <p className="mt-2">
            <TopicLevelTags
              topic={LECTURE_TAXONOMY[lecture.id]!.topic}
              level={LECTURE_TAXONOMY[lecture.id]!.level}
            />
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Nội dung dưới video">
        <span className="lg:hidden"><Chip active={lectureTab === "chapters"} onClick={() => setLectureTab("chapters")}>Chương</Chip></span>
        <Chip active={lectureTab === "theory"} onClick={() => setLectureTab("theory")}>Lý thuyết</Chip>
        <Chip active={lectureTab === "transcript"} onClick={() => setLectureTab("transcript")}>Transcript</Chip>
        <Chip active={lectureTab === "notes"} onClick={() => setLectureTab("notes")}>Ghi chú</Chip>
      </div>
      {lectureTab === "chapters" && (
      <Card className="lg:hidden">
        <h3 className="mb-2.5 font-bold">Chương · {lecture.segments.length} đoạn</h3>
        {segmentList}
      </Card>
      )}
      {lectureTab === "theory" && (
      <Card>
        <h3 className="mb-2.5 font-bold">Lý thuyết</h3>
        <ul className="grid gap-1.5 leading-relaxed">
          {lecture.theory.map((line) => (
            <li key={line} className="flex items-start gap-2">
              <Check size={17} className="mt-1 shrink-0 text-[var(--green)]" />
              {line}
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-expanded={showSlides}
          onClick={() => setShowSlides((s) => !s)}
          className="mt-3.5 inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--accent)]"
        >
          {showSlides ? "Ẩn slides bài giảng" : "Hiển thị slides bài giảng"}
          <ChevronRight size={17} className={`transition ${showSlides ? "rotate-90" : ""}`} />
        </button>
        {showSlides && (
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {lecture.segments.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => jumpSegment(i)}
                className={`rounded-[var(--radius)] border p-3.5 text-left transition ${
                  i === segment ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-[var(--border)] hover:border-[var(--accent)]"
                }`}
              >
                <p className="text-xs font-semibold text-[var(--dim)]">Slide {i + 1}</p>
                <p className="font-bold">{s.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">{s.bullets.join(" · ")}</p>
              </button>
            ))}
          </div>
        )}
      </Card>
      )}
      {lectureTab === "transcript" && (
      <Card>
        <h3 className="mb-2.5 font-bold">Transcript</h3>
        <ol className="grid gap-1.5">
          {lecture.segments.map((s, i) => (
            <li
              key={s.title}
              className={`rounded-[var(--radius)] px-3.5 py-2.5 leading-relaxed transition ${
                i === segment ? "bg-[var(--accent-soft)]" : "hover:bg-[var(--surface-alt)]"
              }`}
            >
              <button
                type="button"
                aria-current={i === segment ? "true" : undefined}
                aria-label={`Nhảy tới đoạn ${i + 1}: ${s.title}`}
                onClick={() => jumpSegment(i)}
                className="mr-2 min-h-11 font-semibold text-[var(--accent-strong)]"
              >
                Đoạn {i + 1}
              </button>
              <TappableText text={s.subtitle} />
              <span className="block text-sm text-[var(--dim)]">{s.subtitleVi}</span>
            </li>
          ))}
        </ol>
      </Card>
      )}
      {lectureTab === "notes" && (
      <Card>
        <h3 className="mb-1 font-bold">Ghi chú theo mốc thời gian</h3>
        <p className="mb-3 text-sm text-[var(--dim)]">
          Ghi chú sẽ gắn với đoạn {segment + 1} tại {fmtTime(segTime)} của đoạn này.
        </p>
        <label className="block">
          <span className="sr-only">Nội dung ghi chú</span>
          <textarea
            {...FIELDS.addLectureNote.text}
            value={noteText}
            onChange={(e) => {
              setNoteText(e.target.value);
              setNoteError("");
            }}
            rows={2}
            placeholder="Ví dụ: nhớ lỗi doesn't writes..."
            className="w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3.5"
          />
        </label>
        {noteError && <p role="alert" className="mt-1.5 text-sm font-medium text-[var(--red)]">{noteError}</p>}
        <div className="mt-3">
          <PrimaryBtn
            disabled={noteMut.isPending}
            onClick={() => {
              if (!noteText.trim()) {
                setNoteError("Viết ghi chú trước rồi bấm Lưu.");
                return;
              }
              noteMut.mutate();
            }}
          >
            Lưu ghi chú tại {fmtTime(segTime)}
          </PrimaryBtn>
        </div>
        {notes.length > 0 && (
          <ul className="mt-4 grid gap-2">
            {notes.map((n) => (
              <li key={n.id} className="flex items-start gap-3 rounded-[var(--radius)] bg-[var(--surface-alt)] px-3.5 py-2.5">
                <button
                  type="button"
                  aria-label={`Nhảy tới ghi chú tại đoạn ${Math.floor(n.atSeconds / 60) + 1}`}
                  onClick={() => jumpSegment(Math.min(lecture.segments.length - 1, Math.floor(n.atSeconds / 60)))}
                  className="shrink-0 rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-bold text-[var(--accent-strong)]"
                >
                  Đoạn {Math.floor(n.atSeconds / 60) + 1} · {fmtTime(n.atSeconds % 60)}
                </button>
                <span className="min-w-0 flex-1 leading-relaxed">{n.text}</span>
                <button
                  type="button"
                  aria-label="Xóa ghi chú này"
                  onClick={() => deleteNoteMut.mutate(n.id)}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--dim)] hover:bg-[var(--red-soft)] hover:text-[var(--red)]"
                >
                  <X size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Card>
      )}
      <LectureQuiz key={lecture.id} {...props} lectureId={lecture.id} title={lecture.title} />

      <div className="flex flex-wrap gap-2">
        <GhostBtn disabled={!prev} onClick={() => prev && go({ name: "lectures", id: prev.id })}>
          <ChevronLeft size={17} /> Bài trước
        </GhostBtn>
        <PrimaryBtn
          onClick={() => {
            saveProgress(100, true);
            if (next) go({ name: "lectures", id: next.id });
            else go({ name: "grammar" });
          }}
        >
          <Check size={17} /> Hoàn thành & học bài tiếp theo
        </PrimaryBtn>
        <GhostBtn disabled={!next} onClick={() => next && go({ name: "lectures", id: next.id })}>
          Bài sau <ChevronRight size={17} />
        </GhostBtn>
      </div>
      </div>
      <aside className="sticky top-4 hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-[var(--shadow-soft)] lg:block" aria-label="Chương bài giảng">
        <h3 className="mb-2.5 font-bold">Chương · {lecture.segments.length} đoạn</h3>
        {segmentList}
      </aside>
    </div>
  );
}

function shuffleItems<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j]!, arr[i]!];
  }
  return arr;
}

interface MockQuestion {
  groupId?: string;
  groupLabel: string;
  partNum?: number;
  passage?: string;
  audio?: string;
  image?: string;
  imageAlt?: string;
  transcript?: string;
  q: Mcq;
}

// Preset đề đúng tỉ lệ TOEIC thật: Part 1:6, 2:25, 3:39, 4:30, 5:30, 6:16, 7:54.
const EXAM_PRESETS: {
  id: string;
  title: string;
  desc: string;
  minutes: number;
  counts: Record<string, number>;
}[] = [
  { id: "mini-listening", title: "Mini Listening · 19 câu", desc: "Part 1-4 rút gọn, khoảng 15 phút", minutes: 15, counts: { part1: 2, part2: 5, part3: 6, part4: 6 } },
  { id: "mini-reading", title: "Mini Reading · 24 câu", desc: "Part 5-7 rút gọn, 25 phút", minutes: 25, counts: { part5: 8, part6: 4, part7: 12 } },
  { id: "mini-test", title: "Mini-test · 50 câu", desc: "Đủ 7 Part theo tỉ lệ, 45 phút", minutes: 45, counts: { part1: 2, part2: 6, part3: 9, part4: 6, part5: 8, part6: 4, part7: 15 } },
  { id: "half-test", title: "Half-test · 98 câu", desc: "Nửa đề đủ 7 Part, 60 phút", minutes: 60, counts: { part1: 3, part2: 13, part3: 20, part4: 15, part5: 15, part6: 8, part7: 24 } },
  { id: "listening-full", title: "Listening full · 100 câu", desc: "Part 1-4 đúng đề thật, 45 phút", minutes: 45, counts: { part1: 6, part2: 25, part3: 39, part4: 30 } },
  { id: "reading-full", title: "Reading full · 100 câu", desc: "Part 5-7 đúng đề thật, 75 phút", minutes: 75, counts: { part5: 30, part6: 16, part7: 54 } },
  { id: "full-test", title: "Full test · 200 câu", desc: "Listening 45 phút + Reading 75 phút = 120 phút", minutes: 120, counts: { part1: 6, part2: 25, part3: 39, part4: 30, part5: 30, part6: 16, part7: 54 } },
];

function buildExamQuestions(counts: Record<string, number>): MockQuestion[] {
  const result: MockQuestion[] = [];
  for (const part of PARTS) {
    const need = counts[part.id] ?? 0;
    if (!need) continue;
    // Lấy theo nhóm để câu cùng bài nghe/đoạn văn đi liền nhau như đề thật.
    const groups = shuffleItems(part.groups);
    let taken = 0;
    for (const g of groups) {
      if (taken >= need) break;
      // Giữ trọn nhóm Part 3/4/6/7, không xé lẻ câu khỏi bài nghe/đoạn văn.
      for (const q of g.questions) {
        result.push({
          groupId: g.id,
          groupLabel: `Part ${part.num}: ${part.name}`,
          partNum: part.num,
          passage: g.passage,
          audio: g.audio,
          image: g.image,
          imageAlt: g.imageAlt,
          transcript: g.transcript,
          q,
        });
        taken += 1;
      }
    }
  }
  return result;
}

function buildMockPool(scope: string): MockQuestion[] {
  const pool: MockQuestion[] = [];
  const addPart = (part: Part) => {
    part.groups.forEach((g) =>
      g.questions.forEach((q) =>
        pool.push({
          groupId: g.id,
          groupLabel: `Part ${part.num}: ${part.name}`,
          partNum: part.num,
          passage: g.passage,
          audio: g.audio,
          image: g.image,
          imageAlt: g.imageAlt,
          transcript: g.transcript,
          q,
        }),
      ),
    );
  };
  if (scope === "all") PARTS.forEach(addPart);
  else if (scope === "listening") PARTS.filter((p) => p.skill === "Nghe").forEach(addPart);
  else if (scope === "reading") PARTS.filter((p) => p.skill === "Đọc").forEach(addPart);
  else if (scope === "grammar") {
    TENSES.forEach((t) =>
      t.practice.forEach((q) => pool.push({ groupLabel: `Ngữ pháp: ${t.en}`, q })),
    );
  } else {
    const part = PARTS.find((p) => p.id === scope);
    if (part) addPart(part);
  }
  return pool;
}

function MockView({ go, state, onAttempt, onMistake, showToast }: ViewProps) {
  const [mode, setMode] = useState<"practice" | "full">("practice");
  const [mockTab, setMockTab] = useState<"standard" | "custom">("standard");
  const [scope, setScope] = useState("all");
  const [topic, setTopic] = useState("Tất cả");
  const [level, setLevel] = useState("Tất cả");
  const bankQuestions = PARTS.flatMap((part) => part.groups.flatMap((g) => g.questions));
  const [limit, setLimit] = useState(10);
  const [minutes, setMinutes] = useState(10);
  const [questions, setQuestions] = useState<MockQuestion[] | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [presetLabel, setPresetLabel] = useState<string | null>(null);
  const [isExam, setIsExam] = useState(false);
  const submitRef = useRef<() => void>(() => {});
  const questionsRef = useRef<HTMLDivElement | null>(null);
  const scrollToQuestions = () => window.setTimeout(() => questionsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);

  useEffect(() => {
    if (!deadline || submitted) return;
    const id = window.setInterval(() => {
      const left = Math.round((deadline - Date.now()) / 1000);
      setSecondsLeft(Math.max(0, left));
      if (left <= 0 && questions) submitRef.current();
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deadline, submitted, questions]);

  const start = () => {
    const pool = buildMockPool(scope).filter(
      (item) =>
        (topic === "Tất cả" ||
          classifyTopic(`${item.passage ?? ""} ${item.transcript ?? ""} ${item.q.q} ${item.q.options.join(" ")}`) === topic) &&
        (level === "Tất cả" || getQuestionLevelMeta({ partNum: item.partNum, passage: item.passage, transcript: (item.partNum ?? 9) <= 2 ? undefined : item.transcript, question: item.q.q, options: item.q.options }).level === level),
    );
    if (pool.length === 0) {
      showToast("Chưa có câu nào khớp chủ đề/cấp này, chọn bộ lọc khác");
      return;
    }
    const byGroup = new Map<string, MockQuestion[]>();
    for (const item of pool) {
      const key = item.groupId ?? item.q.q;
      byGroup.set(key, [...(byGroup.get(key) ?? []), item]);
    }
    const picked: MockQuestion[] = [];
    for (const groupItems of shuffleItems([...byGroup.values()])) {
      if (picked.length >= limit) break;
      picked.push(...groupItems);
    }
    setQuestions(picked);
    setAnswers(picked.map(() => null));
    setSubmitted(false);
    if (mode === "full") {
      const dl = Date.now() + minutes * 60 * 1000;
      setDeadline(dl);
      setSecondsLeft(minutes * 60);
      setIsExam(true);
    } else {
      setDeadline(null);
      setIsExam(false);
    }
    setPresetLabel(null);
    showToast(`Đã tạo đề ${picked.length} câu`);
    scrollToQuestions();
  };

  const startPreset = (preset: (typeof EXAM_PRESETS)[number]) => {
    const picked = buildExamQuestions(preset.counts);
    setQuestions(picked);
    setAnswers(picked.map(() => null));
    setSubmitted(false);
    setPresetLabel(preset.title);
    const dl = Date.now() + preset.minutes * 60 * 1000;
    setDeadline(dl);
    setSecondsLeft(preset.minutes * 60);
    setIsExam(true);
    showToast(`Bắt đầu ${preset.title} · ${preset.minutes} phút`);
    scrollToQuestions();
  };

  const submit = () => {
    if (!questions || submitted) return;
    setSubmitted(true);
    setDeadline(null);
    const score = questions.filter(({ q }, i) => answers[i] === q.answer).length;
    const scopeLabel =
      scope === "all" ? "Tất cả Part 1-7" : scope === "listening" ? "Nghe Part 1-4" : scope === "reading" ? "Đọc Part 5-7" : scope === "grammar" ? "Ngữ pháp 12 thì" : `Part ${scope.replace("part", "")}`;
    onAttempt("mock", presetLabel ?? `${mode === "full" ? "Thi thử" : "Tự luyện"} · ${scopeLabel}`, score, questions.length);
    questions.forEach(({ q, groupLabel }, i) => {
      if (answers[i] !== q.answer)
        onMistake({
          source: `Luyện đề · ${groupLabel}`,
          question: q.q,
          correctAnswer: q.options[q.answer] ?? "",
          userAnswer: answers[i] != null ? (q.options[answers[i]!] ?? "") : "(chưa chọn)",
          explain: q.explain,
        });
    });
  };

  submitRef.current = submit;
  const score = questions ? questions.filter(({ q }, i) => answers[i] === q.answer).length : 0;
  const history = state.attempts.filter((a) => a.kind === "mock");

  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5">
      <PageHead
        art={questions ? undefined : cuteBoyWave}
        artAlt="Cậu bé tóc mây xanh vẫy tay"
        crumb="Ôn tập & kiểm tra · Luyện đề"
        title={questions ? (presetLabel ?? "Đang làm đề") : "Luyện đề"}
        sub={questions ? undefined : "Đúng tỉ lệ TOEIC · Listening 45′ · Reading 75′"}
      />
      {!questions && (<>
      <div className="flex gap-2" role="tablist" aria-label="Loại đề">
        <Chip active={mockTab === "standard"} onClick={() => setMockTab("standard")}>Đề chuẩn</Chip>
        <Chip active={mockTab === "custom"} onClick={() => setMockTab("custom")}>Tự chọn</Chip>
      </div>
      {mockTab === "standard" && (
      <Card>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {[...EXAM_PRESETS].sort((a, b) => (a.id === "full-test" ? -1 : b.id === "full-test" ? 1 : 0)).map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => startPreset(preset)}
              className={`rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-3.5 text-left transition hover:border-[var(--accent)] ${preset.id === "full-test" ? "sm:col-span-2 border-[var(--accent)] bg-[var(--accent-soft)]" : ""}`}
            >
              <span className="block font-bold text-[var(--accent-strong)]">{preset.title}</span>
              <span className="mt-0.5 block text-sm text-[var(--dim)]">{preset.desc}</span>
            </button>
          ))}
        </div>
        {presetLabel && deadline && !submitted && (
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-[var(--amber-soft)] px-3.5 py-2 font-bold tabular-nums text-[var(--amber)]">
            <Timer size={17} /> {presetLabel} · Còn {fmtTime(secondsLeft)}
          </p>
        )}
      </Card>
      )}
      {mockTab === "custom" && (<>
      <FilterDetails label={topic !== "Tất cả" || level !== "Tất cả" ? `Lọc · ${topic} · ${level}` : "Lọc"}>
        <TopicLevelFilter
          topic={topic}
          level={level}
          onTopic={setTopic}
          onLevel={setLevel}
          topicCounts={countBy(bankQuestions, (q) => classifyTopic(`${q.q} ${q.options.join(" ")}`))}
          levelCounts={countBy(PARTS.flatMap((part) => part.groups.flatMap((g) => g.questions.map((q) => getQuestionLevelMeta({ partNum: part.num, passage: g.passage, transcript: part.num <= 2 ? undefined : g.transcript, question: q.q, options: q.options }).level ?? "unknown"))), (lv) => lv)}
          totalLabel={`${fmtNum(bankQuestions.length)} câu Part 1-7`}
        />
      </FilterDetails>

      <Card>
        <div className="grid gap-4 sm:grid-cols-2">
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Chế độ</legend>
            <div className="flex gap-2">
              <Chip active={mode === "practice"} onClick={() => setMode("practice")}>Luyện thường</Chip>
              <Chip active={mode === "full"} onClick={() => setMode("full")}>Thi thử bấm giờ</Chip>
            </div>
          </fieldset>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Chọn phần</span>
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="min-h-11 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
            >
              <option value="all">Tất cả Part 1-7</option>
              <option value="listening">Nghe (Listening): Part 1-4</option>
              <option value="reading">Đọc (Reading): Part 5-7</option>
              <option value="grammar">Ngữ pháp 12 thì</option>
              {PARTS.map((p) => (
                <option key={p.id} value={p.id}>Part {p.num}: {p.name}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Giới hạn số câu</span>
            <select
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value))}
              className="min-h-11 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5"
            >
              {[5, 10, 15, 20].map((n) => (
                <option key={n} value={n}>{n} câu</option>
              ))}
            </select>
          </label>
          {mode === "full" && (
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">Giới hạn thời gian</span>
            <select
              value={minutes}
              onChange={(e) => setMinutes(Number(e.target.value))}
              className="min-h-11 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 disabled:opacity-50"
            >
              {[5, 10, 15, 30].map((n) => (
                <option key={n} value={n}>{n} phút</option>
              ))}
            </select>
          </label>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <PrimaryBtn onClick={start}>
            <Play size={17} /> {questions ? "Tạo đề mới" : "Bắt đầu làm đề"}
          </PrimaryBtn>
          {mode === "full" && deadline && !submitted && (
            <span className="inline-flex items-center gap-2 rounded-full bg-[var(--amber-soft)] px-3.5 py-2 font-bold tabular-nums text-[var(--amber)]">
              <Timer size={17} /> Còn {fmtTime(secondsLeft)}
            </span>
          )}
        </div>
      </Card>
      </>)}
      </>)}
      {questions && (
        <div ref={questionsRef} className="grid scroll-mt-4 gap-4">
          <div>
            <GhostBtn onClick={() => { setQuestions(null); setDeadline(null); setSubmitted(false); setPresetLabel(null); setIsExam(false); }}>
              <ChevronLeft size={16} /> Chọn đề khác
            </GhostBtn>
          </div>
          {isExam && deadline && !submitted && (
            <p className="sticky top-2 z-20 inline-flex w-fit items-center gap-2 rounded-full bg-[var(--amber-soft)] px-3.5 py-2 font-bold tabular-nums text-[var(--amber)] shadow">
              <Timer size={17} /> {presetLabel ?? "Thi thử"} · Còn {fmtTime(secondsLeft)} · Đã chọn {answers.filter((a) => a !== null).length}/{questions.length} câu
            </p>
          )}
          {questions.map((item, i) => {
            const firstOfGroup = i === 0 || !item.groupId || questions[i - 1]?.groupId !== item.groupId;
            return (
            <Card key={`${item.groupId ?? item.q.q}-${i}`}>
              <p className="mb-2.5 text-sm font-semibold text-[var(--accent-strong)]">{item.groupLabel} · Câu {i + 1}/{questions.length}</p>
              {firstOfGroup && item.image && (
                <img src={item.image} alt={item.imageAlt ?? "Tranh Part 1"} className="mb-3 max-h-[45vh] w-full rounded-[var(--radius)] bg-[var(--surface-alt)] object-contain sm:max-h-[460px]" />
              )}
              {firstOfGroup && item.audio && (isExam && (item.partNum ?? 9) <= 4 ? (
                <div className="mb-3"><ExamAudio src={item.audio} label={`Audio câu ${i + 1}`} unlocked={submitted} /></div>
              ) : (
                <audio controls preload="none" src={item.audio} className="mb-3 w-full" aria-label={`Audio câu ${i + 1}`} />
              ))}
              {firstOfGroup && item.passage && (
                <div className="mb-3 whitespace-pre-line rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5 leading-[1.7]">
                  {submitted || !isExam ? <TappableText text={item.passage} /> : item.passage}
                </div>
              )}
              <McqBlock
                mcq={item.q}
                index={i}
                selected={answers[i] ?? null}
                checked={submitted}
                hideQuestion={(item.partNum ?? 9) <= 2}
                hideOptions={(item.partNum ?? 9) <= 2}
                speakable={mode === "practice" && (item.partNum ?? 9) >= 5}
                showTags={mode === "practice"}
                levelMeta={getQuestionLevelMeta({ partNum: item.partNum, passage: item.passage, transcript: (item.partNum ?? 9) <= 2 ? undefined : item.transcript, question: item.q.q, options: item.q.options })}
                topicText={`${item.passage ?? ""} ${item.transcript ?? ""} ${item.q.q} ${item.q.options.join(" ")}`}
                mistakeSource={`Luyện đề · ${item.groupLabel}`}
                existingMistake={state.mistakes.some((m) => m.source === `Luyện đề · ${item.groupLabel}` && m.question === item.q.q)}
                onSelect={(v) => setAnswers((a) => a.map((x, j) => (j === i ? v : x)))}
              />
              {submitted && firstOfGroup && item.transcript && (
                <p className="mt-3 rounded-[var(--radius)] bg-[var(--surface-alt)] p-3.5 text-sm leading-relaxed">
                  <strong>Transcript:</strong> <TappableText text={item.transcript} />
                </p>
              )}
            </Card>
            );
          })}
          <div className="flex flex-wrap items-center gap-3">
            {!submitted ? (
              <>
                <PrimaryBtn onClick={submit}>Nộp bài</PrimaryBtn>
                <span className="text-sm text-[var(--dim)]">
                  Đã chọn {answers.filter((a) => a !== null).length}/{questions.length} câu
                </span>
              </>
            ) : (
              <div role="status" className="grid gap-2 rounded-[var(--radius)] bg-[var(--green-soft)] px-4 py-3 text-[var(--green)]">
                <p className="font-bold">
                  Điểm: {score}/{questions.length} câu đúng ({Math.round((score / questions.length) * 100)}%).
                  {questions.length >= 98 &&
                    ` Điểm quy đổi ước lượng khoảng ${Math.round((5 + 985 * (score / questions.length)) / 5) * 5}/990 (tham khảo, đề thật quy đổi theo độ khó từng đề).`}
                </p>
                <p className="text-sm font-medium">
                  {PARTS.map((part) => {
                    const qs = questions.map((item, i) => ({ item, i })).filter(({ item }) => item.partNum === part.num);
                    if (!qs.length) return null;
                    const right = qs.filter(({ item, i }) => answers[i] === item.q.answer).length;
                    return `Part ${part.num}: ${right}/${qs.length}`;
                  })
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <p className="text-sm">Câu sai đã lưu vào Ôn lại lỗi sai kèm transcript và giải thích.</p>
                <div>
                  <GhostBtn onClick={() => go({ name: "home", page: "progress" })}>
                    <Trophy size={16} /> Xem Tiến độ & kết quả
                  </GhostBtn>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {!questions && (
      <Card>
        <h2 className="mb-3 flex items-center gap-2 text-lg font-bold">
          <Trophy size={20} className="text-[var(--accent)]" /> Lịch sử luyện đề
        </h2>
        {history.length === 0 ? (
          <p className="text-sm text-[var(--dim)]">Chưa có lượt luyện đề nào. Kết quả mỗi lượt sẽ lưu ở đây.</p>
        ) : (
          <ul className="grid gap-1">
            {history.map((a) => (
              <li key={a.id} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 border-b border-[var(--border)] py-2.5 text-sm last:border-0">
                <span className="min-w-0 flex-1 font-medium">{a.label}</span>
                <span className="font-bold text-[var(--accent-strong)]">{a.score}/{a.total} · {Math.round((a.score / a.total) * 100)}%</span>
                <span className="text-[var(--dim)]">{new Date(a.createdAt).toLocaleDateString("vi-VN")}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-3">
          <GhostBtn onClick={() => go({ name: "home", page: "progress" })}>
            <Trophy size={16} /> Xem Tiến độ & kết quả
          </GhostBtn>
        </div>
      </Card>
      )}
    </div>
  );
}

function MistakesView({ go, state, showToast }: ViewProps) {
  const queryClient = useQueryClient();
  const [showResolved, setShowResolved] = useState(false);
  const resolveMut = useMutation({
    mutationFn: (args: { id: number; resolved: boolean }) => api.resolveMistake(args),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["state"] });
      showToast("Đã cập nhật lỗi sai");
    },
  });
  const open = state.mistakes.filter((m) => !m.resolved);
  const resolved = state.mistakes.filter((m) => m.resolved);
  const list = showResolved ? resolved : open;

  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5">
      <PageHead
        art={cuteKidQuiet}
        artAlt="Em bé tóc mây nhắm mắt nghỉ ngơi"
        crumb="Ôn tập & kiểm tra"
        title="Ôn lại lỗi sai"
        sub={undefined}
      />
      <div className="flex flex-wrap gap-2">
        <Chip active={!showResolved} onClick={() => setShowResolved(false)}>
          Chờ ôn ({open.length})
        </Chip>
        <Chip active={showResolved} onClick={() => setShowResolved(true)}>
          Đã ôn xong ({resolved.length})
        </Chip>
        {open.length > 0 && (
          <GhostBtn onClick={() => go({ name: "settings" })}>
            <Download size={16} /> Xuất Anki
          </GhostBtn>
        )}
      </div>
      
      {list.length === 0 ? (
        <Card className="">
          <CuteEmpty
            celebrate={!showResolved}
            title={showResolved ? "Chưa có lỗi nào đã ôn xong" : "Không có lỗi sai nào chờ ôn"}
            desc={showResolved
              ? "Khi đánh dấu đã ôn xong, lỗi sẽ chuyển sang mục này."
              : "Sạch lỗi rồi. Câu sai mới sẽ tự lưu vào đây."}
          >
            <PrimaryBtn onClick={() => go({ name: "mock" })}>Vào luyện đề</PrimaryBtn>
          </CuteEmpty>
        </Card>
      ) : (
        <div className="grid gap-3">
          {list.map((m) => (
            <Card key={m.id}>
              <p className="text-sm font-semibold text-[var(--accent-strong)]">
                {m.source} · {new Date(m.createdAt).toLocaleDateString("vi-VN")}
              </p>
              <p className="mt-1.5 font-medium leading-relaxed"><TappableText text={m.question} /></p>
              <p className="mt-2 text-sm leading-relaxed">
                <span className="font-semibold text-[var(--red)]">đã chọn:</span> {m.userAnswer}
              </p>
              <p className="text-sm leading-relaxed">
                <span className="font-semibold text-[var(--green)]">Đáp án đúng:</span> <TappableText text={m.correctAnswer} />
              </p>
              {m.explain && <p className="mt-1.5 text-sm leading-relaxed text-[var(--dim)]"><TappableText text={m.explain} /></p>}
              <div className="mt-3">
                {m.resolved ? (
                  <GhostBtn onClick={() => resolveMut.mutate({ id: m.id, resolved: false })}>
                    Mở lại để ôn tiếp
                  </GhostBtn>
                ) : (
                  <PrimaryBtn onClick={() => resolveMut.mutate({ id: m.id, resolved: true })}>
                    <Check size={16} /> Đã ôn xong
                  </PrimaryBtn>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

function SettingsView({ state, showToast, page }: ViewProps & { page: "hub" | "goal" | "backup" | "stats" }) {
  const queryClient = useQueryClient();
  const [goal, setGoal] = useState(String(state.dailyGoal));
  const [goalError, setGoalError] = useState("");
  const [saved, setSaved] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const goalMut = useMutation({
    mutationFn: (g: number) => api.setDailyGoal({ goal: g }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["state"] });
      setSaved(true);
      showToast("Đã lưu mục tiêu thẻ mỗi ngày");
    },
    onError: () => setGoalError("Chưa lưu được, thử lại."),
  });

  const importMut = useMutation({
    mutationFn: (payload: {
      lessons: { lessonId: string; status: "in_progress" | "done"; score: number | null }[];
      flashcards: { wordId: string; known: boolean; reviews: number; box: number; dueDay: string | null }[];
      dailyGoal: number;
    }) => api.importProgress(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["state"] });
      showToast("Đã nhập tiến độ từ file");
    },
    onError: () => showToast("File không đúng định dạng tiến độ"),
  });

  const exportProgress = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      lessons: state.lessons.map((l) => ({ lessonId: l.lessonId, status: l.status, score: l.score })),
      flashcards: state.flashcards,
      dailyGoal: state.dailyGoal,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tien-do-hoc-tieng-anh.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Đã xuất file tiến độ");
  };

  return (
    <div className="mx-auto grid w-full max-w-2xl gap-5">
      <PageHead crumb="Cài đặt" title={page === "goal" ? "Mục tiêu flashcards mỗi ngày" : page === "backup" ? "Sao lưu & Anki" : page === "stats" ? "Thống kê học tập" : "Cài đặt"} sub={undefined} />
      {page === "hub" && <GoogleAccountCard />}
      {(page === "hub" || page === "goal") && (
      <Card>
        <h2 className="mb-1 text-lg font-bold">Mục tiêu flashcards mỗi ngày</h2>
        <p className="mb-3.5 text-sm text-[var(--dim)]">
          Hiện tại: <strong className="text-[var(--text)]">{state.dailyGoal} thẻ/ngày</strong>. Streak tính theo ngày Asia/Saigon.
        </p>
        <div className="flex flex-wrap items-end gap-2.5">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold">Số thẻ mỗi ngày</span>
            <input
              {...FIELDS.setDailyGoal.goal}
              value={goal}
              onChange={(e) => {
                setGoal(e.target.value);
                setGoalError("");
                setSaved(false);
              }}
              className="min-h-11 w-32 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5"
            />
          </label>
          <PrimaryBtn
            disabled={goalMut.isPending}
            onClick={() => {
              const g = Number(goal);
              if (!Number.isInteger(g) || g < 1 || g > 200) {
                setGoalError("Mục tiêu cần là số nguyên từ 1 đến 200 thẻ.");
                return;
              }
              goalMut.mutate(g);
            }}
          >
            Lưu mục tiêu
          </PrimaryBtn>
          {saved && <span role="status" className="pb-2.5 text-sm font-semibold text-[var(--green)]">Đã lưu</span>}
        </div>
        {goalError && <p role="alert" className="mt-2 text-sm font-medium text-[var(--red)]">{goalError}</p>}
      </Card>
      )}
      {(page === "hub" || page === "backup") && (<>
      <Card>
        <h2 className="mb-1 text-lg font-bold">Sao lưu tiến độ</h2>
        
        <div className="flex flex-wrap gap-2">
          <PrimaryBtn onClick={exportProgress}>
            <Download size={16} /> Xuất tiến độ JSON
          </PrimaryBtn>
          <GhostBtn onClick={() => fileRef.current?.click()}>
            <Upload size={16} /> Nhập tiến độ từ file
          </GhostBtn>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            aria-label="Chọn file tiến độ JSON để nhập"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              void file.text().then((text) => {
                try {
                  const parsed = JSON.parse(text) as {
                    lessons: { lessonId: string; status: "in_progress" | "done"; score: number | null }[];
                    flashcards: { wordId: string; known: boolean; reviews: number; box: number; dueDay: string | null }[];
                    dailyGoal: number;
                  };
                  importMut.mutate(parsed);
                } catch {
                  showToast("File không đúng định dạng tiến độ");
                }
              });
              e.target.value = "";
            }}
          />
        </div>
      </Card>

      <AnkiPanel
        mistakes={state.mistakes}
        pinnedIds={new Set(state.flashcards.filter((c) => c.pinned).map((c) => c.wordId))}
        showToast={showToast}
      />
      </>)}
    </div>
  );
}

function LevelsView({ go, state, page }: ViewProps & { page: "hub" | "map" | "level1" | "level2" }) {
  const lessons = lessonMap(state);
  const targetView = (target: string): View => {
    if (target === "vocab") return { name: "vocab" };
    if (target === "mock") return { name: "mock" };
    if (target === "skills-speaking") return { name: "skills", tab: "speaking" };
    return { name: "part", id: target };
  };
  const chapterDone = (target: string): boolean => {
    if (target.startsWith("part")) return lessons.get(target)?.status === "done";
    if (target === "vocab") return state.flashcards.filter((c) => c.known).length >= 10;
    return false;
  };

  return (
    <div className="grid gap-5">
      <PageHead
        art={cuteGirlFlower}
        artAlt="Cô bé tóc mây vàng cầm hoa"
        crumb="Lộ trình · 2 cấp độ"
        title="Lộ trình 2 cấp độ"
        sub="Nền tảng → Cấp 1 → Cấp 2"
      />

      {page === "hub" && (
        <nav className="grid gap-2.5" aria-label="Mục lộ trình">
          <ol className="grid gap-2.5 sm:grid-cols-3">
            <li><NavCard title="1 · Nền tảng" desc="IPA, cấu trúc câu, bài giảng" icon={<Shapes size={20} />} bg="var(--sky)" onClick={() => go({ name: "foundation" })} /></li>
            {LEVELS.map((book, i) => (
              <li key={book.id}><NavCard title={`${i + 2} · ${book.title}`} desc={book.level} icon={<GraduationCap size={20} />} bg={i === 0 ? "var(--mint)" : "var(--lilac)"} onClick={() => go({ name: "levels", page: i === 0 ? "level1" : "level2" })} /></li>
            ))}
          </ol>
          <div><GhostBtn onClick={() => go({ name: "levels", page: "map" })}><Shapes size={16} /> Bản đồ chủ đề & cấp</GhostBtn></div>
        </nav>
      )}
      {page === "map" && (
      <Card>
        <h2 className="mb-3 text-lg font-bold">Bản đồ chủ đề & cấp</h2>
        
        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <h3 className="mb-2 font-bold">Theo chủ đề công sở</h3>
            <div className="grid gap-2.5">
              {TOEIC_TOPICS.map((topic) => {
                const partQs = PARTS.flatMap((part) => part.groups.flatMap((g) => g.questions)).filter(
                  (q) => classifyTopic(`${q.q} ${q.options.join(" ")}`) === topic,
                ).length;
                const dictItems = DICTATION.filter((d) => d.topic === topic);
                const dictDone = dictItems.filter(
                  (d) => lessons.get(`dict-${d.id}`)?.status === "done",
                ).length;
                const vocabItems = VOCAB.filter((w) => w.topic === topic);
                const vocabKnown = vocabItems.filter(
                  (w) => state.flashcards.find((c) => c.wordId === w.id)?.known,
                ).length;
                if (partQs + dictItems.length + vocabItems.length === 0) return null;
                return (
                  <div key={topic} className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-3">
                    <p className="flex flex-wrap items-baseline justify-between gap-2">
                      <strong>{topic}</strong>
                      <span className="text-sm text-[var(--dim)]">
                        Part 1-7: {partQs} câu · Dictation: {dictDone}/{dictItems.length} · Từ vựng: {vocabKnown}/{vocabItems.length}
                      </span>
                    </p>
                    <div className="mt-1.5">
                      <ProgressBar
                        value={
                          dictItems.length + vocabItems.length
                            ? ((dictDone + vocabKnown) / (dictItems.length + vocabItems.length)) * 100
                            : 0
                        }
                        tone="green"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            <h3 className="mb-2 font-bold">Theo cấp độ</h3>
            <div className="grid gap-2.5">
              {CEFR_LEVELS.map((lv) => {
                const partQs = PARTS.flatMap((part) =>
                  part.groups.flatMap((g) =>
                    g.questions.filter(
                      (q) => getQuestionLevelMeta({ partNum: part.num, passage: g.passage, transcript: part.num <= 2 ? undefined : g.transcript, question: q.q, options: q.options }).level === lv,
                    ),
                  ),
                ).length;
                const dictItems = DICTATION.filter((d) => d.level === lv);
                const dictDone = dictItems.filter(
                  (d) => lessons.get(`dict-${d.id}`)?.status === "done",
                ).length;
                const vocabItems = VOCAB.filter((w) => vocabLevel(w.word) === lv);
                const vocabKnown = vocabItems.filter(
                  (w) => state.flashcards.find((c) => c.wordId === w.id)?.known,
                ).length;
                const tenses = TENSES.filter((t) => (TENSE_LEVEL[t.id] ?? "B1") === lv);
                const tensesDone = tenses.filter(
                  (t) => lessons.get(`tense-${t.id}`)?.status === "done",
                ).length;
                return (
                  <div key={lv} className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-3">
                    <p className="flex flex-wrap items-baseline justify-between gap-2">
                      <strong>{CEFR_LABEL[lv]}</strong>
                      <span className="text-sm text-[var(--dim)]">
                        Part 1-7: {partQs} câu · Dictation: {dictDone}/{dictItems.length} · Từ vựng: {vocabKnown}/{vocabItems.length} · Thì: {tensesDone}/{tenses.length}
                      </span>
                    </p>
                    <div className="mt-1.5">
                      <ProgressBar
                        value={
                          dictItems.length + vocabItems.length + tenses.length
                            ? ((dictDone + vocabKnown + tensesDone) /
                                (dictItems.length + vocabItems.length + tenses.length)) *
                              100
                            : 0
                        }
                        tone="green"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-3.5 flex flex-wrap gap-2">
              <GhostBtn onClick={() => go({ name: "dictation" })}>
                <Headphones size={16} /> Dictation theo section
              </GhostBtn>
              <GhostBtn onClick={() => go({ name: "vocabModes" })}>
                <Shuffle size={16} /> Từ vựng nhiều cách học
              </GhostBtn>
              <GhostBtn onClick={() => go({ name: "mock" })}>
                <ClipboardList size={16} /> Luyện đề theo topic/cấp
              </GhostBtn>
            </div>
          </div>
        </div>
      </Card>

      )}
      {(page === "level1" || page === "level2") && LEVELS.filter((_, i) => (page === "level1" ? i === 0 : i === 1)).map((book) => {
        const doneCount = book.chapters.filter((c) => chapterDone(c.target)).length;
        return (
          <Card key={book.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-xl font-bold">
                {book.title} <span className="text-[var(--accent-strong)]">· {book.level}</span>
              </h2>
              <span className="text-sm font-medium text-[var(--dim)]">
                {doneCount}/{book.chapters.length} chương đã xong
              </span>
            </div>
            <p className="mt-1.5 leading-relaxed text-[var(--dim)]">{book.desc}</p>
            <div className="mt-3">
              <ProgressBar value={(doneCount / book.chapters.length) * 100} tone="green" />
            </div>
            <ol className="mt-4 grid gap-2">
              {book.chapters.map((chapter, i) => (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => go(targetView(chapter.target))}
                    className="flex w-full items-center gap-3.5 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 text-left transition hover:border-[var(--accent)]"
                  >
                    <StatusIcon done={chapterDone(chapter.target)} />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">
                        Chương {i + 1}. {chapter.title}
                      </span>
                      <span className="block text-sm leading-relaxed text-[var(--dim)]">{chapter.desc}</span>
                    </span>
                    <ChevronRight size={18} className="shrink-0 text-[var(--dim)]" />
                  </button>
                </li>
              ))}
            </ol>
          </Card>
        );
      })}
    </div>
  );
}

interface DictationWord {
  id: string;
  word: string;
  pos: string;
  ipa: string;
  meaning: string;
  example: string;
  exampleVi: string;
  wordAudio?: string;
  vocabId?: string;
  level: string;
}

const ALL_CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

function dictationWords(level: string): DictationWord[] {
  if (level === "A1" || level === "A2") {
    const half = Math.ceil(BASIC_WORDS.length / 2);
    const slice = level === "A1" ? BASIC_WORDS.slice(0, half) : BASIC_WORDS.slice(half);
    return slice.map((w) => ({
      id: `basic-${w.word}`,
      word: w.word,
      pos: w.pos,
      ipa: "",
      meaning: w.meaning,
      example: w.example,
      exampleVi: w.exampleVi,
      wordAudio: BASIC_AUDIO[w.word],
      level,
    }));
  }
  const topicByLevel: Record<string, string> = {
    B1: VOCAB_TOPICS[0]!,
    B2: VOCAB_TOPICS[2]!,
    C1: VOCAB_TOPICS[1]!,
    C2: VOCAB_TOPICS[3]!,
  };
  return VOCAB.filter((w) => w.topic === topicByLevel[level]).map((w) => ({
    id: w.id,
    word: w.word,
    pos: w.pos,
    ipa: w.ipa,
    meaning: w.meaning,
    example: w.example,
    exampleVi: w.exampleVi,
    vocabId: w.id,
    level,
  }));
}

function blankSentence(item: DictationWord): string {
  const re = new RegExp(`\\b${item.word}\\b`, "i");
  return re.test(item.example) ? item.example.replace(re, "_____") : `${item.example} (_____)`;
}

function VocabDictationView({ go, state, onAttempt, onMistake, showToast, levelParam }: ViewProps & { levelParam?: string }) {
  const [level, setLevel] = useState(levelParam ?? "B1");
  useEffect(() => { if (levelParam) { setLevel(levelParam); setIndex(0); } }, [levelParam]);
  const [mode, setMode] = useState<"cloze" | "type">("cloze");
  const [autoCheck, setAutoCheck] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [typed, setTyped] = useState("");
  const [typeChecked, setTypeChecked] = useState<null | boolean>(null);
  const [hintLetters, setHintLetters] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [session, setSession] = useState({ done: 0, correct: 0 });
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const items = useMemo(() => dictationWords(level), [level]);
  const item = items[Math.min(index, items.length - 1)] ?? items[0]!;
  const options = useMemo(() => {
    const others = items.filter((w) => w.id !== item.id);
    const picked = [others[index % others.length], others[(index + 3) % others.length], others[(index + 6) % others.length]]
      .filter(Boolean) as DictationWord[];
    const all = [...picked, item];
    return all.sort((a, b) => (a.word.charCodeAt(0) + index) % 5 - ((b.word.charCodeAt(0) + index) % 5));
  }, [items, item, index]);

  const play = (target: DictationWord, part: "word" | "example" = "word") => {
    if (target.vocabId) {
      playVocabAudio(target.vocabId, part, 1, undefined, speed);
    } else if (target.wordAudio) {
      const audio = new Audio(target.wordAudio);
      audio.playbackRate = speed;
      void audio.play();
    }
  };

  useEffect(() => {
    if (autoPlay) play(item);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, level, mode]);

  const resetCard = (nextIndex: number) => {
    setIndex(nextIndex);
    setSelected(null);
    setRevealed(false);
    setTyped("");
    setTypeChecked(null);
    setHintLetters(0);
  };

  const recordResult = (correct: boolean, userAnswer: string) => {
    setSession((s) => ({ done: s.done + 1, correct: s.correct + (correct ? 1 : 0) }));
    onAttempt("vocab-dictation", `Nghe viết từ vựng ${level}`, correct ? 1 : 0, 1);
    if (!correct) {
      onMistake({
        source: `Nghe viết từ vựng ${level}`,
        question: blankSentence(item),
        correctAnswer: item.word,
        userAnswer,
        explain: `${item.word} ${item.ipa} (${item.pos}): ${item.meaning}. ${item.example}`,
      });
    }
  };

  const choose = (word: string) => {
    if (revealed) return;
    setSelected(word);
    if (autoCheck) {
      setRevealed(true);
      recordResult(word === item.word, word);
    }
  };

  const checkTyped = () => {
    if (!typed.trim()) {
      showToast("Gõ từ nghe được trước");
      return;
    }
    const correct = typed.trim().toLowerCase() === item.word.toLowerCase();
    setTypeChecked(correct);
    recordResult(correct, typed.trim());
  };

  const answered = mode === "cloze" ? revealed : typeChecked !== null;

  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5">
      <PageHead
        crumb="Luyện nghe viết · Vocabulary"
        title={levelParam ? `Nghe viết từ vựng ${levelParam}` : "Nghe viết từ vựng"}
        sub={undefined}
      />
      {!levelParam && (
        <nav className="grid grid-cols-2 gap-2.5" aria-label="Chọn cấp độ CEFR">
          {ALL_CEFR_LEVELS.map((lv) => (
            <NavCard key={lv} title={`Cấp ${lv}`} desc={`${dictationWords(lv).length} từ nghe viết`} icon={<Headphones size={20} />} bg="var(--sky)" onClick={() => go({ name: "vocabDictation", level: lv })} />
          ))}
        </nav>
      )}
      {levelParam && (<>


      <div className="flex flex-wrap items-center gap-2">
        <Chip active={mode === "cloze"} onClick={() => { setMode("cloze"); resetCard(index); }}>
          Điền khuyết 4 lựa chọn
        </Chip>
        <Chip active={mode === "type"} onClick={() => { setMode("type"); resetCard(index); }}>
          Nghe viết thật: gõ từ
        </Chip>
        <span className="ml-auto text-sm font-medium text-[var(--dim)]">
          Lượt này: đúng {session.correct}/{session.done}
        </span>
      </div>

      <Card>
        <div className="mb-3 flex flex-wrap items-center gap-3 text-sm">
          <span className="font-semibold">
            Câu {Math.min(index + 1, items.length)}/{items.length} · Cấp độ {level}
          </span>
          <span className="text-[var(--dim)]">Phát âm: US</span>
          <label className="flex cursor-pointer items-center gap-2">
            <input type="checkbox" checked={autoPlay} onChange={(e) => setAutoPlay(e.target.checked)} className="h-5 w-5 accent-[var(--accent)]" />
            Auto-play
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input type="checkbox" checked={autoCheck} onChange={(e) => setAutoCheck(e.target.checked)} className="h-5 w-5 accent-[var(--accent)]" />
            Auto-check
          </label>
          <label className="flex items-center gap-2">
            Tốc độ
            <select
              aria-label="Tốc độ phát audio"
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              className="min-h-11 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5"
            >
              {[0.25, 0.5, 0.75, 1, 1.25, 1.5, 2].map((s) => (
                <option key={s} value={s}>{s}x</option>
              ))}
            </select>
          </label>
        </div>
        <ProgressBar value={((index + (answered ? 1 : 0)) / items.length) * 100} />

        {mode === "cloze" ? (
          <div className="mt-4">
            <p className="rounded-[var(--radius)] bg-[var(--surface-alt)] p-4 text-lg font-medium leading-relaxed">
              {blankSentence(item)}
            </p>
            <div className="mt-3 grid gap-2" role="radiogroup" aria-label="Bốn lựa chọn điền từ">
              {options.map((opt) => {
                const isSel = selected === opt.word;
                const isRight = revealed && opt.word === item.word;
                const isWrong = revealed && isSel && opt.word !== item.word;
                return (
                  <div
                    key={opt.id}
                    className={`flex items-center gap-2 rounded-[var(--radius)] border px-3 py-2 transition ${
                      isRight
                        ? "border-[var(--green)] bg-[var(--green-soft)]"
                        : isWrong
                          ? "border-[var(--red)] bg-[var(--red-soft)]"
                          : isSel
                            ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                            : "border-[var(--border)] bg-[var(--surface)]"
                    }`}
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={isSel}
                      disabled={revealed}
                      onClick={() => choose(opt.word)}
                      className="flex min-h-11 flex-1 items-center gap-3 text-left font-medium"
                    >
                      <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${isSel ? "border-[var(--accent)] bg-[var(--accent)]" : "border-[var(--border)]"}`}>
                        {isSel && <span className="h-2 w-2 rounded-full bg-white" />}
                      </span>
                      {opt.word}
                      {isRight && <Check size={19} className="ml-auto text-[var(--green)]" />}
                      {isWrong && <X size={19} className="ml-auto text-[var(--red)]" />}
                    </button>
                    <button
                      type="button"
                      aria-label={`Nghe phát âm từ ${opt.word}`}
                      onClick={() => play(opt)}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--accent)] hover:bg-[var(--accent-soft)]"
                    >
                      <Volume2 size={20} />
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {!autoCheck && !revealed && (
                <PrimaryBtn
                  disabled={!selected}
                  onClick={() => {
                    setRevealed(true);
                    recordResult(selected === item.word, selected ?? "");
                  }}
                >
                  Kiểm tra
                </PrimaryBtn>
              )}
              {!revealed && (
                <GhostBtn
                  onClick={() => {
                    setRevealed(true);
                    recordResult(false, "(chưa chắc)");
                  }}
                >
                  Chưa chắc, xem đáp án
                </GhostBtn>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-4">
            <p className="text-sm font-semibold">Nghe từ và gõ lại đúng chính tả</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <PrimaryBtn onClick={() => play(item)}>
                <Volume2 size={17} /> Nghe từ
              </PrimaryBtn>
              <GhostBtn onClick={() => setHintLetters((n) => Math.min(item.word.length, n + 1))}>
                Gợi ý từng chữ
              </GhostBtn>
              <span className="inline-flex items-center rounded-[var(--radius)] bg-[var(--surface-alt)] px-3.5 font-mono text-lg tracking-[0.2em]" aria-label="Gợi ý chữ cái">
                {item.word.split("").map((ch, i) => (i < hintLetters ? ch : "_")).join("")}
              </span>
            </div>
            <p className="mt-3 text-sm text-[var(--dim)]">Nghĩa tiếng Việt: {item.meaning}</p>
            <label className="mt-3 block">
              <span className="mb-1.5 block text-sm font-semibold">Từ nghe được</span>
              <input
                {...FIELDS.recordMistake.userAnswer}
                value={typed}
                disabled={typeChecked !== null}
                onChange={(e) => setTyped(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && typeChecked === null) checkTyped();
                }}
                placeholder="Type the word..."
                autoComplete="off"
                className="min-h-12 w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3 text-lg"
              />
            </label>
            {typeChecked === null && (
              <div className="mt-3">
                <PrimaryBtn onClick={checkTyped}>Kiểm tra (Enter)</PrimaryBtn>
              </div>
            )}
            {typeChecked !== null && (
              <p role="status" className={`mt-3 font-bold ${typeChecked ? "text-[var(--green)]" : "text-[var(--red)]"}`}>
                {typeChecked ? "Đúng chính tả." : `Chưa đúng. Từ đúng là: ${item.word}`}
              </p>
            )}
          </div>
        )}

        {answered && (
          <div role="status" className="mt-4 rounded-[var(--radius)] bg-[var(--surface-alt)] p-4 leading-relaxed">
            <p className="text-lg font-bold">
              {item.word} {item.ipa && <span className="text-base font-medium text-[var(--dim)]">{item.ipa}</span>}{" "}
              <span className="text-base italic text-[var(--dim)]">({item.pos})</span>
            </p>
            <p className="mt-1"><strong>Nghĩa:</strong> {item.meaning}</p>
            <p className="mt-1.5">{item.example}</p>
            <p className="text-sm text-[var(--dim)]">{item.exampleVi}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {item.vocabId && (
                <GhostBtn onClick={() => play(item, "example")}>
                  <Volume2 size={16} /> Nghe toàn câu
                </GhostBtn>
              )}
              <GhostBtn onClick={() => play(item)}>
                <Volume2 size={16} /> Nghe lại từ
              </GhostBtn>
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          <GhostBtn disabled={index === 0} onClick={() => resetCard(index - 1)}>
            <ChevronLeft size={16} /> Câu trước
          </GhostBtn>
          <PrimaryBtn
            onClick={() => resetCard(index + 1 >= items.length ? 0 : index + 1)}
          >
            {index + 1 >= items.length ? "Làm lại từ đầu" : "Câu tiếp theo"} <ChevronRight size={16} />
          </PrimaryBtn>
          <GhostBtn onClick={() => go({ name: "mistakes" })}>
            <RotateCcw size={16} /> Ôn từ sai ({state.mistakes.filter((m) => !m.resolved).length})
          </GhostBtn>
        </div>
        <audio ref={audioRef} className="hidden" />
      </Card>

      <Card>
        <h2 className="mb-2 text-lg font-bold">Bài học bổ trợ</h2>
        <div className="flex flex-wrap gap-2">
          <GhostBtn onClick={() => go({ name: "foundation" })}>Pronunciation: bảng âm IPA</GhostBtn>
          <GhostBtn onClick={() => go({ name: "skills", tab: "speaking" })}>Expressions: mẫu câu giao tiếp</GhostBtn>
          <GhostBtn onClick={() => go({ name: "dictation" })}>Listening dictation từng câu</GhostBtn>
          <GhostBtn onClick={() => go({ name: "part", id: "part3" })}>TOEIC Listening Part 3</GhostBtn>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[var(--dim)]">
          Chủ đề Listening trong lộ trình: TOEIC Part 1-4, hội thoại hằng ngày, bài nói ngắn và dictation từng câu
          với tốc độ 0.25-2x ở màn Nghe viết này.
        </p>
      </Card>
      </>)}
    </div>
  );
}

interface SpeechResultItem {
  transcript: string;
  at: string;
  score: number;
}

function SpeakingPracticeView({ state, onAttempt, showToast }: ViewProps) {
  const sentences = useMemo(
    () => [
      ...DICTATION.map((d) => ({ id: d.id, text: d.text, meaning: d.meaning, audio: d.audio })),
      ...SPEAKING_TASKS.map((t) => ({ id: t.id, text: t.sample, meaning: t.prompt, audio: undefined as string | undefined })),
    ],
    [],
  );
  const [index, setIndex] = useState(0);
  const sentence = sentences[index] ?? sentences[0]!;
  const [recording, setRecording] = useState(false);
  const [recordUrl, setRecordUrl] = useState<string | null>(null);
  const [transcript, setTranscript] = useState("");
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<SpeechResultItem[]>([]);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const startedRef = useRef(0);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  const recognitionSupported =
    typeof window !== "undefined" &&
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);

  const diff = transcript ? wordDiff(sentence.text, transcript) : null;
  const wordsPerMinute =
    duration > 0 && transcript ? Math.round(transcript.trim().split(/\s+/).filter(Boolean).length / (duration / 60)) : 0;

  const startRecording = async () => {
    setError("");
    setTranscript("");
    setRecordUrl(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || "audio/webm" });
        setRecordUrl(URL.createObjectURL(blob));
        setDuration(Math.max(1, Math.round((Date.now() - startedRef.current) / 1000)));
      };
      recorderRef.current = recorder;
      startedRef.current = Date.now();
      recorder.start();
      setRecording(true);

      if (recognitionSupported) {
        const Ctor = (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
          .SpeechRecognition ??
          (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;
        if (Ctor) {
          const rec = new Ctor() as {
            lang: string;
            interimResults: boolean;
            continuous: boolean;
            onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
            onerror: (() => void) | null;
            start: () => void;
            stop: () => void;
          };
          rec.lang = "en-US";
          rec.interimResults = true;
          rec.continuous = true;
          rec.onresult = (e) => {
            let text = "";
            for (let i = 0; i < e.results.length; i++) {
              const alt = e.results[i]?.[0];
              if (alt) text += `${alt.transcript} `;
            }
            setTranscript(text.trim());
          };
          rec.onerror = () => {};
          try {
            rec.start();
            recognitionRef.current = rec;
          } catch {
            recognitionRef.current = null;
          }
        }
      }
    } catch {
      setError("Chưa mở được micro. Hãy cho phép trình duyệt dùng micro rồi thử lại nhé.");
    }
  };

  const stopRecording = () => {
    recorderRef.current?.stop();
    recognitionRef.current?.stop();
    setRecording(false);
    window.setTimeout(() => {
      setTranscript((current) => {
        if (current) {
          const result = wordDiff(sentence.text, current);
          onAttempt("speaking-practice", `Luyện nói: ${sentence.text.slice(0, 40)}...`, result.pct, 100);
          setHistory((h) => [
            { transcript: current, at: new Date().toLocaleTimeString("vi-VN"), score: result.pct },
            ...h,
          ]);
          showToast("Đã lưu lượt nói vào lịch sử");
        }
        return current;
      });
    }, 600);
  };

  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5">
      <PageHead
        art={cuteThumbSpeech}
        artAlt="Cậu bé tóc mây với bong bóng thoại"
        crumb="Luyện 4 kỹ năng · Speaking"
        title="Luyện nói & chữa âm"
        sub={`${fmtNum(sentences.length)} câu từ Dictation & Speaking`}
      />
      {!recognitionSupported && (
        <p className="rounded-[var(--radius)] bg-[var(--amber-soft)] px-4 py-3 leading-relaxed text-[var(--amber)]">
          Trình duyệt này chưa hỗ trợ nhận diện giọng nói thành văn bản. vẫn ghi âm và nghe lại được;
          muốn chấm tự động từng từ, mở bằng Chrome/Edge mới nhất.
        </p>
      )}

      <Card>
        <p className="text-sm font-semibold text-[var(--accent-strong)]">
          Câu {index + 1}/{sentences.length}
        </p>
        <p className="mt-2 text-xl font-medium leading-relaxed">{sentence.text}</p>
        <p className="mt-1 text-sm text-[var(--dim)]">{sentence.meaning}</p>
        {sentence.audio && (
          <div className="mt-3.5">
            
            <audio controls preload="metadata" src={sentence.audio} className="w-full" aria-label="Audio câu mẫu luyện nói" />
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {!recording ? (
            <PrimaryBtn onClick={() => void startRecording()}>
              <Mic size={17} /> Bắt đầu ghi âm
            </PrimaryBtn>
          ) : (
            <button
              type="button"
              onClick={stopRecording}
              className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius)] bg-[var(--red)] px-5 py-2.5 font-semibold text-white"
            >
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-white" /> Đang ghi... bấm để dừng
            </button>
          )}
          {diff && diff.pct >= 80 ? (
            <PrimaryBtn
              onClick={() => {
                setIndex((i) => (i + 1) % sentences.length);
                setTranscript("");
                setRecordUrl(null);
                setDuration(0);
              }}
            >
              Đạt {diff.pct}% · Câu tiếp theo <ChevronRight size={16} />
            </PrimaryBtn>
          ) : (
            <span className="inline-flex min-h-11 items-center rounded-full bg-[var(--surface-alt)] px-4 py-2 text-sm font-semibold text-[var(--dim)]">Mục tiêu 80%</span>
          )}
          <GhostBtn
            onClick={() => {
              setIndex((i) => (i + 1) % sentences.length);
              setTranscript("");
              setRecordUrl(null);
              setDuration(0);
            }}
          >
            Bỏ qua câu này
          </GhostBtn>
        </div>
        {error && <p role="alert" className="mt-2.5 font-medium text-[var(--red)]">{error}</p>}

        {recordUrl && (
          <div className="mt-4">
            <p className="mb-1.5 text-sm font-semibold">Nghe lại giọng của bạn ({duration} giây)</p>
            <audio controls src={recordUrl} className="w-full" aria-label="Bản ghi giọng nói của bạn" />
          </div>
        )}

        {transcript && diff && (
          <div role="status" className="mt-4 rounded-[var(--radius)] bg-[var(--surface-alt)] p-4 leading-relaxed">
            <p className={`font-bold ${diff.pct >= 80 ? "text-[var(--green)]" : "text-[var(--red)]"}`}>
              Đúng {diff.pct}%{diff.pct >= 80 ? " — đạt ngưỡng 80%." : " — chưa đạt 80%, đọc lại các từ tô đỏ rồi ghi âm lại."}
              {" "}· Tốc độ khoảng {wordsPerMinute} từ/phút
            </p>
            <p className="mt-2 text-sm font-semibold">Máy nghe được:</p>
            <p>{transcript}</p>
            <p className="mt-2.5 text-sm font-semibold">Từ cần luyện lại (tô đỏ):</p>
            <p className="text-lg leading-relaxed">
              {diff.words.map((w, i) => (
                <span key={i} className={diff.matched[i] ? "text-[var(--green)]" : "font-semibold text-[var(--red)] underline decoration-2"}>
                  {w}{" "}
                </span>
              ))}
            </p>
            <p className="mt-2 text-sm text-[var(--dim)]">
              Gợi ý sửa: nghe lại câu mẫu, đọc chậm từng cụm 3-4 từ, nhấn rõ âm cuối của các từ tô đỏ rồi ghi âm lại.
              Tốc độ nói tự nhiên khoảng 120-150 từ/phút.
            </p>
          </div>
        )}
        {!transcript && recordUrl && recognitionSupported && (
          <p className="mt-3 text-sm text-[var(--dim)]">
            Chưa nhận diện được giọng nói trong lượt này. nghe lại bản ghi, so với câu mẫu và ghi âm lại gần micro hơn.
          </p>
        )}
      </Card>

      <Card>
        <h2 className="mb-3 text-lg font-bold">Lịch sử các lần nói</h2>
        {history.length === 0 && state.attempts.filter((a) => a.kind === "speaking-practice").length === 0 ? (
          <p className="text-sm text-[var(--dim)]">Chưa có lượt nói nào được chấm. Ghi âm một câu để bắt đầu.</p>
        ) : (
          <ul className="grid gap-2">
            {history.map((h, i) => (
              <li key={`${h.at}-${i}`} className="rounded-[var(--radius)] bg-[var(--surface-alt)] px-3.5 py-2.5">
                <span className="font-bold text-[var(--accent-strong)]">{h.score}%</span>{" "}
                <span className="text-sm text-[var(--dim)]">{h.at}</span>
                <span className="block">{h.transcript}</span>
              </li>
            ))}
            {state.attempts
              .filter((a) => a.kind === "speaking-practice")
              .slice(0, 5)
              .map((a) => (
                <li key={a.id} className="rounded-[var(--radius)] bg-[var(--surface-alt)] px-3.5 py-2.5">
                  <span className="font-bold text-[var(--accent-strong)]">{a.score}%</span>{" "}
                  <span className="text-sm text-[var(--dim)]">
                    {new Date(a.createdAt).toLocaleDateString("vi-VN")} · {a.label}
                  </span>
                </li>
              ))}
          </ul>
        )}
      </Card>
    </div>
  );
}
