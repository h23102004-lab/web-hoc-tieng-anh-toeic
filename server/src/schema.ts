import { integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const lessonProgress = sqliteTable("lesson_progress", {
  lessonId: text("lesson_id").primaryKey(),
  status: text("status", { enum: ["in_progress", "done"] })
    .notNull()
    .default("in_progress"),
  score: integer("score"),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const flashcardState = sqliteTable("flashcard_state", {
  wordId: text("word_id").primaryKey(),
  known: integer("known").notNull().default(0),
  reviews: integer("reviews").notNull().default(0),
  box: integer("box").notNull().default(0),
  pinned: integer("pinned").notNull().default(0),
  ease: real("ease").notNull().default(2.5),
  intervalDays: integer("interval_days").notNull().default(1),
  dueDay: text("due_day"),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const attempts = sqliteTable("attempts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  kind: text("kind").notNull(),
  label: text("label").notNull(),
  score: integer("score").notNull(),
  total: integer("total").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const activityDays = sqliteTable("activity_days", {
  day: text("day").primaryKey(),
  cardsReviewed: integer("cards_reviewed").notNull().default(0),
  actions: integer("actions").notNull().default(0),
});

export const lectureNotes = sqliteTable("lecture_notes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  lectureId: text("lecture_id").notNull(),
  atSeconds: integer("at_seconds").notNull(),
  text: text("text").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const mistakes = sqliteTable("mistakes", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  source: text("source").notNull(),
  question: text("question").notNull(),
  correctAnswer: text("correct_answer").notNull(),
  userAnswer: text("user_answer").notNull(),
  explain: text("explain").notNull().default(""),
  resolved: integer("resolved").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});

export const todos = sqliteTable("todos", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  note: text("note").notNull().default(""),
  dueDay: text("due_day"),
  dueTime: text("due_time"),
  priority: text("priority", { enum: ["low", "normal", "high"] }).notNull().default("normal"),
  linkView: text("link_view").notNull().default(""),
  linkId: text("link_id").notNull().default(""),
  linkLabel: text("link_label").notNull().default(""),
  done: integer("done").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  doneAt: integer("done_at", { mode: "timestamp_ms" }),
});
