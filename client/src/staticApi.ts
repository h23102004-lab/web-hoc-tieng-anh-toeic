// Bản tĩnh cho GitHub Pages: không có server actions nên tiến độ học lưu
// trong localStorage của trình duyệt, cùng hình dạng dữ liệu với server.
// Chấm dịch/viết bằng AI cần server nên bản tĩnh đối chiếu câu mẫu và nói rõ.

type Lesson = { lessonId: string; status: "in_progress" | "done"; score: number | null; updatedAt: string };
type Card = {
  wordId: string;
  known: boolean;
  reviews: number;
  box: number;
  pinned: boolean;
  ease: number;
  intervalDays: number;
  dueDay: string | null;
};
type Attempt = { id: number; kind: string; label: string; score: number; total: number; createdAt: string };
type Activity = { day: string; cardsReviewed: number; actions: number };
type Note = { id: number; lectureId: string; atSeconds: number; text: string; createdAt: string };
type Todo = {
  id: number;
  title: string;
  note: string;
  dueDay: string | null;
  dueTime: string | null;
  priority: "low" | "normal" | "high";
  linkView: string;
  linkId: string;
  linkLabel: string;
  done: boolean;
  createdAt: string;
  doneAt: string | null;
};
type Mistake = {
  id: number;
  source: string;
  question: string;
  correctAnswer: string;
  userAnswer: string;
  explain: string;
  resolved: boolean;
  createdAt: string;
};

interface Store {
  lessons: Lesson[];
  flashcards: Card[];
  attempts: Attempt[];
  activity: Activity[];
  notes: Note[];
  dailyGoal: number;
  todos: Todo[];
  mistakes: Mistake[];
  nextId: number;
}

const KEY = "web-hoc-tieng-anh-static-v1";

function load(): Store {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) return { ...empty(), ...(JSON.parse(raw) as Partial<Store>) };
  } catch {
    /* bỏ qua */
  }
  return empty();
}

function empty(): Store {
  return {
    lessons: [],
    flashcards: [],
    attempts: [],
    activity: [],
    notes: [],
    dailyGoal: 5,
    todos: [],
    mistakes: [],
    nextId: 1,
  };
}

function save(store: Store) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(store));
  } catch {
    /* bỏ qua */
  }
}

function touch(store: Store, day: string, cards: number) {
  const row = store.activity.find((a) => a.day === day);
  if (row) {
    row.cardsReviewed += cards;
    row.actions += 1;
  } else {
    store.activity.push({ day, cardsReviewed: cards, actions: 1 });
  }
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[.,!?;:"']/g, "")
    .replace(/\s+/g, " ")
    .trim();

export const staticApi = {
  async getState() {
    const s = load();
    return {
      lessons: s.lessons,
      flashcards: s.flashcards,
      attempts: [...s.attempts].sort((a, b) => b.id - a.id).slice(0, 50),
      activity: [...s.activity].sort((a, b) => a.day.localeCompare(b.day)),
      notes: [...s.notes].sort((a, b) => a.atSeconds - b.atSeconds || a.id - b.id),
      dailyGoal: s.dailyGoal > 0 ? s.dailyGoal : 5,
      todos: [...s.todos].sort((a, b) => a.id - b.id),
      mistakes: [...s.mistakes].sort((a, b) => b.id - a.id).slice(0, 100),
    };
  },

  async setLessonProgress(args: {
    lessonId: string;
    status: "in_progress" | "done";
    score: number | null;
    day: string;
  }) {
    const s = load();
    const prev = s.lessons.find((l) => l.lessonId === args.lessonId);
    const keepDone = prev?.status === "done" && args.status === "in_progress";
    const bestScore =
      prev?.score != null && args.score != null
        ? Math.max(prev.score, args.score)
        : (args.score ?? prev?.score ?? null);
    const row: Lesson = {
      lessonId: args.lessonId,
      status: keepDone ? "done" : args.status,
      score: bestScore,
      updatedAt: new Date().toISOString(),
    };
    if (prev) Object.assign(prev, row);
    else s.lessons.push(row);
    touch(s, args.day, 0);
    save(s);
    return { ok: true };
  },

  async reviewFlashcard(args: {
    wordId: string;
    known: boolean;
    grade?: "forgot" | "hard" | "good" | "easy";
    day: string;
    dueDay?: string;
  }) {
    const s = load();
    const prev = s.flashcards.find((c) => c.wordId === args.wordId);
    const prevBox = prev?.box ?? 0;
    const prevEase = prev?.ease ?? 2.5;
    const prevInterval = prev?.intervalDays ?? 1;
    const grade = args.grade ?? (args.known ? "good" : "forgot");
    const quality = grade === "forgot" ? 1 : grade === "hard" ? 3 : grade === "easy" ? 5 : 4;
    const ease = Math.max(
      1.3,
      Math.round((prevEase + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))) * 100) / 100,
    );
    const box =
      grade === "forgot"
        ? 0
        : grade === "hard"
          ? Math.max(0, prevBox - 1)
          : grade === "easy"
            ? Math.min(prevBox + 2, 5)
            : Math.min(prevBox + 1, 5);
    const baseIntervals = [1, 3, 7, 14, 30, 30];
    const intervalDays =
      quality < 3
        ? 1
        : box >= 5
          ? Math.min(90, Math.max(30, Math.round(prevInterval * ease)))
          : (baseIntervals[box] ?? 1);
    const due = new Date(`${args.day}T00:00:00Z`);
    due.setUTCDate(due.getUTCDate() + intervalDays);
    const dueDay = due.toISOString().slice(0, 10);
    const row: Card = {
      wordId: args.wordId,
      known: grade !== "forgot",
      reviews: (prev?.reviews ?? 0) + 1,
      box,
      pinned: prev?.pinned ?? false,
      ease,
      intervalDays,
      dueDay,
    };
    if (prev) Object.assign(prev, row);
    else s.flashcards.push(row);
    touch(s, args.day, 1);
    save(s);
    return { ok: true, box, ease, intervalDays, dueDay };
  },

  async togglePinWord(args: { wordId: string; pinned: boolean }) {
    const s = load();
    const prev = s.flashcards.find((c) => c.wordId === args.wordId);
    if (prev) prev.pinned = args.pinned;
    else
      s.flashcards.push({
        wordId: args.wordId,
        known: false,
        reviews: 0,
        box: 0,
        pinned: args.pinned,
        ease: 2.5,
        intervalDays: 1,
        dueDay: null,
      });
    save(s);
    return { ok: true, pinned: args.pinned };
  },

  async recordAttempt(args: { kind: string; label: string; score: number; total: number; day: string }) {
    const s = load();
    s.attempts.push({
      id: s.nextId++,
      kind: args.kind,
      label: args.label,
      score: Math.min(args.score, args.total),
      total: args.total,
      createdAt: new Date().toISOString(),
    });
    touch(s, args.day, 0);
    save(s);
    return { ok: true };
  },

  async setDailyGoal(args: { goal: number }) {
    const s = load();
    s.dailyGoal = args.goal;
    save(s);
    return { ok: true, goal: args.goal };
  },

  async addLectureNote(args: { lectureId: string; atSeconds: number; text: string; day: string }) {
    const s = load();
    s.notes.push({
      id: s.nextId++,
      lectureId: args.lectureId,
      atSeconds: args.atSeconds,
      text: args.text,
      createdAt: new Date().toISOString(),
    });
    touch(s, args.day, 0);
    save(s);
    return { ok: true };
  },

  async deleteLectureNote(args: { id: number }) {
    const s = load();
    s.notes = s.notes.filter((n) => n.id !== args.id);
    save(s);
    return { ok: true };
  },

  async gradeTranslation(args: {
    vietnamese: string;
    student: string;
    structure: string;
    sample: string;
  }) {
    const correct = norm(args.student) === norm(args.sample);
    return {
      correct,
      feedback: correct
        ? "Đúng với câu mẫu."
        : "Bản web công khai đối chiếu theo câu mẫu nên câu khác cách diễn đạt vẫn có thể đúng; hãy so với câu mẫu để tự kiểm tra cấu trúc đang luyện.",
      sample: args.sample,
    };
  },

  async gradeWriting(args: { task: string; student: string }) {
    const words = args.student.trim().split(/\s+/).filter(Boolean).length;
    return {
      score: words >= 40 ? 7 : words >= 20 ? 6 : words >= 8 ? 5 : 4,
      feedback:
        "Bản web công khai chưa chấm viết bằng AI nên điểm này chỉ ước lượng theo độ dài bài. Hãy tự rà lại ngữ pháp, dấu câu và đúng yêu cầu đề; bản đầy đủ sẽ chấm chi tiết hơn.",
      corrected: args.student.trim(),
    };
  },

  async importProgress(args: {
    lessons: { lessonId: string; status: "in_progress" | "done"; score: number | null }[];
    flashcards: { wordId: string; known: boolean; reviews: number; box: number; dueDay: string | null }[];
    dailyGoal: number;
  }) {
    const s = load();
    for (const lesson of args.lessons) {
      const prev = s.lessons.find((l) => l.lessonId === lesson.lessonId);
      const row: Lesson = { ...lesson, updatedAt: new Date().toISOString() };
      if (prev) Object.assign(prev, row);
      else s.lessons.push(row);
    }
    for (const card of args.flashcards) {
      const prev = s.flashcards.find((c) => c.wordId === card.wordId);
      if (prev) Object.assign(prev, card);
      else
        s.flashcards.push({
          ...card,
          pinned: false,
          ease: 2.5,
          intervalDays: 1,
        });
    }
    s.dailyGoal = args.dailyGoal;
    save(s);
    return { ok: true };
  },

  async recordMistake(args: {
    source: string;
    question: string;
    correctAnswer: string;
    userAnswer: string;
    explain: string;
  }) {
    const s = load();
    const dup = s.mistakes.find((m) => m.question === args.question && m.source === args.source);
    if (dup) {
      Object.assign(dup, args, { resolved: false, createdAt: new Date().toISOString() });
      save(s);
      return { ok: true, created: false };
    }
    s.mistakes.push({
      id: s.nextId++,
      ...args,
      resolved: false,
      createdAt: new Date().toISOString(),
    });
    save(s);
    return { ok: true, created: true };
  },

  async importAnkiCards(args: {
    pinWordIds: string[];
    mistakeCards: {
      source: string;
      question: string;
      correctAnswer: string;
      userAnswer: string;
      explain: string;
    }[];
  }) {
    const s = load();
    let pinned = 0;
    let alreadyPinned = 0;
    for (const wordId of new Set(args.pinWordIds)) {
      const prev = s.flashcards.find((c) => c.wordId === wordId);
      if (prev?.pinned) {
        alreadyPinned += 1;
        continue;
      }
      if (prev) prev.pinned = true;
      else
        s.flashcards.push({
          wordId,
          known: false,
          reviews: 0,
          box: 0,
          pinned: true,
          ease: 2.5,
          intervalDays: 1,
          dueDay: null,
        });
      pinned += 1;
    }
    let createdMistakes = 0;
    let skippedMistakes = 0;
    for (const card of args.mistakeCards) {
      if (s.mistakes.some((m) => m.source === card.source && m.question === card.question)) {
        skippedMistakes += 1;
        continue;
      }
      s.mistakes.push({
        id: s.nextId++,
        ...card,
        resolved: false,
        createdAt: new Date().toISOString(),
      });
      createdMistakes += 1;
    }
    save(s);
    return { ok: true, pinned, alreadyPinned, createdMistakes, skippedMistakes };
  },

  async resolveMistake(args: { id: number; resolved: boolean }) {
    const s = load();
    const row = s.mistakes.find((m) => m.id === args.id);
    if (row) row.resolved = args.resolved;
    save(s);
    return { ok: true };
  },

  async addTodo(args: Omit<Todo, "id" | "done" | "createdAt" | "doneAt">) {
    const s = load();
    const id = s.nextId++;
    s.todos.push({ ...args, id, done: false, createdAt: new Date().toISOString(), doneAt: null });
    save(s);
    return { ok: true, id };
  },

  async updateTodo(args: { id: number } & Omit<Todo, "id" | "done" | "createdAt" | "doneAt">) {
    const s = load();
    const row = s.todos.find((t) => t.id === args.id);
    if (row) Object.assign(row, args);
    save(s);
    return { ok: true };
  },

  async toggleTodo(args: { id: number; done: boolean; day: string }) {
    const s = load();
    const row = s.todos.find((t) => t.id === args.id);
    if (row) {
      row.done = args.done;
      row.doneAt = args.done ? new Date().toISOString() : null;
    }
    if (args.done) touch(s, args.day, 0);
    save(s);
    return { ok: true };
  },

  async deleteTodo(args: { id: number }) {
    const s = load();
    s.todos = s.todos.filter((t) => t.id !== args.id);
    save(s);
    return { ok: true };
  },
};

export function isStaticExport(): boolean {
  if (typeof window === "undefined") return false;
  if (window.location.hostname.endsWith(".github.io")) return true;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="static-export"]');
  return meta?.content === "1";
}
