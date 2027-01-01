import { defineAction, z, type ActionsModule, type Ctx } from "@hatch/space-sdk";
import { asc, desc, eq } from "drizzle-orm";
import * as schema from "./schema";

const daySchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

// Tiến độ học là dữ liệu riêng của chủ web. Theo hợp đồng nền tảng, lượt gọi
// không có ctx.viewer là việc của chính chủ web (trang của chủ/Muse của chủ
// chạy thay); người được chia sẻ hoặc khách qua link đều có ctx.viewer với
// isOwner=false và bị chặn ở đây. Kiểm chứng audit 01/01/2027: trang của chủ
// tải với ctx.viewer=null, khóa chặt isOwner làm getState lỗi 500 và trang
// không dùng được. Đăng nhập Google ở giao diện chỉ là hồ sơ hiển thị.
function requireOwner(ctx: Ctx) {
  if (ctx.viewer && !ctx.viewer.isOwner) {
    throw new Error("Tiến độ học chỉ dành cho chủ web.");
  }
}

async function touchActivity(ctx: Ctx, day: string, cards: number) {
  const db = ctx.db<typeof schema>();
  const existing = await db
    .select()
    .from(schema.activityDays)
    .where(eq(schema.activityDays.day, day));
  const row = existing[0];
  if (row) {
    await db
      .update(schema.activityDays)
      .set({ cardsReviewed: row.cardsReviewed + cards, actions: row.actions + 1 })
      .where(eq(schema.activityDays.day, day));
  } else {
    await db.insert(schema.activityDays).values({ day, cardsReviewed: cards, actions: 1 });
  }
}

const stateResponse = z.object({
  lessons: z.array(
    z.object({
      lessonId: z.string(),
      status: z.enum(["in_progress", "done"]),
      score: z.number().nullable(),
      updatedAt: z.string(),
    }),
  ),
  flashcards: z.array(
    z.object({
      wordId: z.string(),
      known: z.boolean(),
      reviews: z.number(),
      box: z.number(),
      pinned: z.boolean(),
      ease: z.number(),
      intervalDays: z.number(),
      dueDay: z.string().nullable(),
    }),
  ),
  attempts: z.array(
    z.object({
      id: z.number(),
      kind: z.string(),
      label: z.string(),
      score: z.number(),
      total: z.number(),
      createdAt: z.string(),
    }),
  ),
  activity: z.array(
    z.object({ day: z.string(), cardsReviewed: z.number(), actions: z.number() }),
  ),
  notes: z.array(
    z.object({
      id: z.number(),
      lectureId: z.string(),
      atSeconds: z.number(),
      text: z.string(),
      createdAt: z.string(),
    }),
  ),
  dailyGoal: z.number(),
  todos: z.array(
    z.object({
      id: z.number(),
      title: z.string(),
      note: z.string(),
      dueDay: z.string().nullable(),
      dueTime: z.string().nullable(),
      priority: z.enum(["low", "normal", "high"]),
      linkView: z.string(),
      linkId: z.string(),
      linkLabel: z.string(),
      done: z.boolean(),
      createdAt: z.string(),
      doneAt: z.string().nullable(),
    }),
  ),
  mistakes: z.array(
    z.object({
      id: z.number(),
      source: z.string(),
      question: z.string(),
      correctAnswer: z.string(),
      userAnswer: z.string(),
      explain: z.string(),
      resolved: z.boolean(),
      createdAt: z.string(),
    }),
  ),
});

async function loadState(ctx: Ctx): Promise<z.infer<typeof stateResponse>> {
  const db = ctx.db<typeof schema>();
  const lessons = await db.select().from(schema.lessonProgress);
  const cards = await db.select().from(schema.flashcardState);
  const attemptRows = await db
    .select()
    .from(schema.attempts)
    .orderBy(desc(schema.attempts.id))
    .limit(50);
  const activity = await db
    .select()
    .from(schema.activityDays)
    .orderBy(asc(schema.activityDays.day));
  const notes = await db
    .select()
    .from(schema.lectureNotes)
    .orderBy(asc(schema.lectureNotes.atSeconds), asc(schema.lectureNotes.id));
  const goalRows = await db
    .select()
    .from(schema.settings)
    .where(eq(schema.settings.key, "daily_goal"));
  const goal = Number(goalRows[0]?.value ?? "5");
  const todoRows = await db.select().from(schema.todos).orderBy(asc(schema.todos.id));
  const mistakeRows = await db
    .select()
    .from(schema.mistakes)
    .orderBy(desc(schema.mistakes.id))
    .limit(100);
  return {
    lessons: lessons.map((l) => ({
      lessonId: l.lessonId,
      status: l.status,
      score: l.score,
      updatedAt: l.updatedAt.toISOString(),
    })),
    flashcards: cards.map((c) => ({
      wordId: c.wordId,
      known: c.known === 1,
      reviews: c.reviews,
      box: c.box,
      pinned: c.pinned === 1,
      ease: c.ease,
      intervalDays: c.intervalDays,
      dueDay: c.dueDay,
    })),
    attempts: attemptRows.map((a) => ({
      id: a.id,
      kind: a.kind,
      label: a.label,
      score: a.score,
      total: a.total,
      createdAt: a.createdAt.toISOString(),
    })),
    activity: activity.map((a) => ({
      day: a.day,
      cardsReviewed: a.cardsReviewed,
      actions: a.actions,
    })),
    notes: notes.map((n) => ({
      id: n.id,
      lectureId: n.lectureId,
      atSeconds: n.atSeconds,
      text: n.text,
      createdAt: n.createdAt.toISOString(),
    })),
    dailyGoal: Number.isFinite(goal) && goal > 0 ? goal : 5,
    todos: todoRows.map((t) => ({
      id: t.id,
      title: t.title,
      note: t.note,
      dueDay: t.dueDay,
      dueTime: t.dueTime,
      priority: t.priority,
      linkView: t.linkView,
      linkId: t.linkId,
      linkLabel: t.linkLabel,
      done: t.done === 1,
      createdAt: t.createdAt.toISOString(),
      doneAt: t.doneAt ? t.doneAt.toISOString() : null,
    })),
    mistakes: mistakeRows.map((m) => ({
      id: m.id,
      source: m.source,
      question: m.question,
      correctAnswer: m.correctAnswer,
      userAnswer: m.userAnswer,
      explain: m.explain,
      resolved: m.resolved === 1,
      createdAt: m.createdAt.toISOString(),
    })),
  };
}

export const Actions = {
  getState: defineAction({
    description:
      "Đọc toàn bộ tiến độ học: bài đã học, flashcards, lịch sử luyện đề, ngày hoạt động, ghi chú bài giảng và mục tiêu thẻ mỗi ngày.",
    request: z.object({}),
    response: stateResponse,
    async handler(ctx) {
      requireOwner(ctx);
      return loadState(ctx);
    },
  }),

  setLessonProgress: defineAction({
    description:
      "Lưu trạng thái một bài học (đang học hoặc hoàn thành, kèm điểm phần trăm nếu có) và ghi nhận ngày học.",
    request: z.object({
      lessonId: z.string().trim().min(1).max(80),
      status: z.enum(["in_progress", "done"]),
      score: z.number().int().min(0).max(100).nullable(),
      day: daySchema,
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select()
        .from(schema.lessonProgress)
        .where(eq(schema.lessonProgress.lessonId, args.lessonId));
      const prev = existing[0];
      const keepDone = prev?.status === "done" && args.status === "in_progress";
      const bestScore =
        prev?.score != null && args.score != null
          ? Math.max(prev.score, args.score)
          : (args.score ?? prev?.score ?? null);
      const values = {
        lessonId: args.lessonId,
        status: keepDone ? ("done" as const) : args.status,
        score: bestScore,
        updatedAt: new Date(),
      };
      if (prev) {
        await db
          .update(schema.lessonProgress)
          .set(values)
          .where(eq(schema.lessonProgress.lessonId, args.lessonId));
      } else {
        await db.insert(schema.lessonProgress).values(values);
      }
      await touchActivity(ctx, args.day, 0);
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  reviewFlashcard: defineAction({
    description:
      "Ghi nhận một lượt ôn flashcard theo mức nhớ (quên/khó/nhớ/rất nhớ), cập nhật SRS SM-2: hệ số dễ (ease factor), khoảng ôn 1-3-7-14-30 ngày rồi nhân ease, và ngày ôn lại tiếp theo.",
    request: z.object({
      wordId: z.string().trim().min(1).max(80),
      known: z.boolean(),
      grade: z.enum(["forgot", "hard", "good", "easy"]).optional(),
      day: daySchema,
      dueDay: daySchema.optional(),
    }),
    response: z.object({ ok: z.boolean(), box: z.number(), ease: z.number(), intervalDays: z.number(), dueDay: z.string() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select()
        .from(schema.flashcardState)
        .where(eq(schema.flashcardState.wordId, args.wordId));
      const prev = existing[0];
      const prevBox = prev?.box ?? 0;
      const prevEase = prev?.ease ?? 2.5;
      const prevInterval = prev?.intervalDays ?? 1;
      const grade = args.grade ?? (args.known ? "good" : "forgot");
      // SM-2: quality 1 (quên), 3 (khó), 4 (nhớ), 5 (rất nhớ).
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
      // Khoảng ôn nền 1-3-7-14-30 ngày theo hộp; hộp cao nhất nhân ease (SM-2), trần 90 ngày.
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
      const values = {
        wordId: args.wordId,
        known: grade === "forgot" ? 0 : 1,
        reviews: (prev?.reviews ?? 0) + 1,
        box,
        pinned: prev?.pinned ?? 0,
        ease,
        intervalDays,
        dueDay,
        updatedAt: new Date(),
      };
      if (prev) {
        await db
          .update(schema.flashcardState)
          .set(values)
          .where(eq(schema.flashcardState.wordId, args.wordId));
      } else {
        await db.insert(schema.flashcardState).values(values);
      }
      await touchActivity(ctx, args.day, 1);
      ctx.invalidateQueries();
      return { ok: true, box, ease, intervalDays, dueDay };
    },
  }),

  togglePinWord: defineAction({
    description: "Ghim hoặc bỏ ghim một từ vựng khó để ôn riêng theo trí nhớ.",
    request: z.object({
      wordId: z.string().trim().min(1).max(80),
      pinned: z.boolean(),
    }),
    response: z.object({ ok: z.boolean(), pinned: z.boolean() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select()
        .from(schema.flashcardState)
        .where(eq(schema.flashcardState.wordId, args.wordId));
      const prev = existing[0];
      if (prev) {
        await db
          .update(schema.flashcardState)
          .set({ pinned: args.pinned ? 1 : 0, updatedAt: new Date() })
          .where(eq(schema.flashcardState.wordId, args.wordId));
      } else {
        await db.insert(schema.flashcardState).values({
          wordId: args.wordId,
          known: 0,
          reviews: 0,
          box: 0,
          pinned: args.pinned ? 1 : 0,
          dueDay: null,
          updatedAt: new Date(),
        });
      }
      ctx.invalidateQueries();
      return { ok: true, pinned: args.pinned };
    },
  }),

  recordAttempt: defineAction({
    description:
      "Lưu kết quả một lượt luyện tập hoặc luyện đề vào lịch sử điểm và ghi nhận ngày học.",
    request: z.object({
      kind: z.string().trim().min(1).max(40),
      label: z.string().trim().min(1).max(120),
      score: z.number().int().min(0).max(1000),
      total: z.number().int().min(1).max(1000),
      day: daySchema,
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      await db.insert(schema.attempts).values({
        kind: args.kind,
        label: args.label,
        score: Math.min(args.score, args.total),
        total: args.total,
      });
      await touchActivity(ctx, args.day, 0);
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  setDailyGoal: defineAction({
    description: "Lưu mục tiêu số thẻ flashcards ôn mỗi ngày.",
    request: z.object({ goal: z.number().int().min(1).max(200) }),
    response: z.object({ ok: z.boolean(), goal: z.number() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      const existing = await db
        .select()
        .from(schema.settings)
        .where(eq(schema.settings.key, "daily_goal"));
      if (existing[0]) {
        await db
          .update(schema.settings)
          .set({ value: String(args.goal) })
          .where(eq(schema.settings.key, "daily_goal"));
      } else {
        await db.insert(schema.settings).values({ key: "daily_goal", value: String(args.goal) });
      }
      ctx.invalidateQueries();
      return { ok: true, goal: args.goal };
    },
  }),

  addLectureNote: defineAction({
    description: "Thêm ghi chú cho một bài giảng video tại mốc thời gian đang xem.",
    request: z.object({
      lectureId: z.string().trim().min(1).max(80),
      atSeconds: z.number().int().min(0).max(86400),
      text: z.string().trim().min(1).max(500),
      day: daySchema,
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      await db.insert(schema.lectureNotes).values({
        lectureId: args.lectureId,
        atSeconds: args.atSeconds,
        text: args.text,
      });
      await touchActivity(ctx, args.day, 0);
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  deleteLectureNote: defineAction({
    description: "Xóa một ghi chú bài giảng.",
    request: z.object({ id: z.number().int().positive() }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      await db.delete(schema.lectureNotes).where(eq(schema.lectureNotes.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  gradeTranslation: defineAction({
    description:
      "Chấm một câu dịch tiếng Việt sang tiếng Anh: đúng hay chưa, nhận xét tiếng Việt và câu mẫu.",
    request: z.object({
      vietnamese: z.string().trim().min(1).max(500),
      student: z.string().trim().min(1).max(500),
      structure: z.string().trim().max(120),
      sample: z.string().trim().max(500),
    }),
    response: z.object({
      correct: z.boolean(),
      feedback: z.string(),
      sample: z.string(),
    }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const result = await ctx.inference.complete(
        [
          `Câu tiếng Việt: "${args.vietnamese}"`,
          `Cấu trúc đang luyện: ${args.structure}`,
          `Câu học viên dịch: "${args.student}"`,
          `Câu mẫu tham khảo: "${args.sample}"`,
          "Chấm câu dịch: đúng nếu đúng nghĩa, đúng cấu trúc đang luyện và tự nhiên; sai nếu lệch nghĩa, sai thì/cấu trúc, thiếu mạo từ quan trọng hoặc sai giới từ. Nhận xét bằng tiếng Việt, tối đa 3 câu ngắn, chỉ rõ lỗi cụ thể và cách sửa. Đưa một câu mẫu chuẩn nhất.",
        ].join("\n"),
        {
          schema: z.object({
            correct: z.boolean(),
            feedback: z.string(),
            sample: z.string(),
          }),
          system:
            "Bạn là giáo viên tiếng Anh chấm dịch Việt-Anh cho học viên Việt Nam học TOEIC. Nhận xét ngắn, cụ thể, thân thiện.",
        },
      );
      return result;
    },
  }),

  importProgress: defineAction({
    description:
      "Nhập tiến độ học từ file JSON đã xuất trước đó, ghi đè trạng thái bài học và flashcards theo dữ liệu nhập.",
    request: z.object({
      lessons: z
        .array(
          z.object({
            lessonId: z.string().max(80),
            status: z.enum(["in_progress", "done"]),
            score: z.number().int().min(0).max(100).nullable(),
          }),
        )
        .max(500),
      flashcards: z
        .array(
          z.object({
            wordId: z.string().max(80),
            known: z.boolean(),
            reviews: z.number().int().min(0).max(10000),
            box: z.number().int().min(0).max(5),
            dueDay: daySchema.nullable(),
          }),
        )
        .max(2000),
      dailyGoal: z.number().int().min(1).max(200),
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      for (const lesson of args.lessons) {
        const existing = await db
          .select()
          .from(schema.lessonProgress)
          .where(eq(schema.lessonProgress.lessonId, lesson.lessonId));
        const values = { ...lesson, updatedAt: new Date() };
        if (existing[0]) {
          await db
            .update(schema.lessonProgress)
            .set(values)
            .where(eq(schema.lessonProgress.lessonId, lesson.lessonId));
        } else {
          await db.insert(schema.lessonProgress).values(values);
        }
      }
      for (const card of args.flashcards) {
        const existing = await db
          .select()
          .from(schema.flashcardState)
          .where(eq(schema.flashcardState.wordId, card.wordId));
        const values = {
          wordId: card.wordId,
          known: card.known ? 1 : 0,
          reviews: card.reviews,
          box: card.box,
          dueDay: card.dueDay,
          updatedAt: new Date(),
        };
        if (existing[0]) {
          await db
            .update(schema.flashcardState)
            .set(values)
            .where(eq(schema.flashcardState.wordId, card.wordId));
        } else {
          await db.insert(schema.flashcardState).values(values);
        }
      }
      const goalRows = await db
        .select()
        .from(schema.settings)
        .where(eq(schema.settings.key, "daily_goal"));
      if (goalRows[0]) {
        await db
          .update(schema.settings)
          .set({ value: String(args.dailyGoal) })
          .where(eq(schema.settings.key, "daily_goal"));
      } else {
        await db
          .insert(schema.settings)
          .values({ key: "daily_goal", value: String(args.dailyGoal) });
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  recordMistake: defineAction({
    description:
      "Lưu một lỗi sai để ôn lại sau: nguồn bài, câu hỏi, đáp án đúng, đáp án đã chọn và giải thích.",
    request: z.object({
      source: z.string().trim().min(1).max(80),
      question: z.string().trim().min(1).max(600),
      correctAnswer: z.string().trim().min(1).max(600),
      userAnswer: z.string().trim().max(600),
      explain: z.string().trim().max(600),
    }),
    response: z.object({ ok: z.boolean(), created: z.boolean() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      const existing = await db.select().from(schema.mistakes);
      // Không trùng thẻ: cùng nguồn + câu hỏi thì cập nhật thẻ cũ và mở lại để ôn.
      const dup = existing.find(
        (m) => m.question === args.question && m.source === args.source,
      );
      if (dup) {
        await db
          .update(schema.mistakes)
          .set({
            correctAnswer: args.correctAnswer,
            userAnswer: args.userAnswer,
            explain: args.explain,
            resolved: 0,
            createdAt: new Date(),
          })
          .where(eq(schema.mistakes.id, dup.id));
        ctx.invalidateQueries();
        return { ok: true, created: false };
      }
      await db.insert(schema.mistakes).values(args);
      ctx.invalidateQueries();
      return { ok: true, created: true };
    },
  }),

  importAnkiCards: defineAction({
    description:
      "Nhập thẻ Anki đã xem trước và duyệt: ghim thêm từ vựng vào SRS (không ghi đè tiến độ) và thêm thẻ lỗi mới, bỏ qua thẻ trùng.",
    request: z.object({
      pinWordIds: z.array(z.string().trim().min(1).max(80)).max(2000),
      mistakeCards: z
        .array(
          z.object({
            source: z.string().trim().min(1).max(80),
            question: z.string().trim().min(1).max(600),
            correctAnswer: z.string().trim().min(1).max(600),
            userAnswer: z.string().trim().max(600),
            explain: z.string().trim().max(600),
          }),
        )
        .max(500),
    }),
    response: z.object({
      ok: z.boolean(),
      pinned: z.number(),
      alreadyPinned: z.number(),
      createdMistakes: z.number(),
      skippedMistakes: z.number(),
    }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      const uniquePinIds = [...new Set(args.pinWordIds)];
      const cardRows = await db.select().from(schema.flashcardState);
      const cardById = new Map(cardRows.map((c) => [c.wordId, c]));
      let pinned = 0;
      let alreadyPinned = 0;
      for (const wordId of uniquePinIds) {
        const prev = cardById.get(wordId);
        if (prev?.pinned === 1) {
          alreadyPinned += 1;
          continue;
        }
        if (prev) {
          await db
            .update(schema.flashcardState)
            .set({ pinned: 1, updatedAt: new Date() })
            .where(eq(schema.flashcardState.wordId, wordId));
        } else {
          await db.insert(schema.flashcardState).values({
            wordId,
            known: 0,
            reviews: 0,
            box: 0,
            pinned: 1,
            dueDay: null,
            updatedAt: new Date(),
          });
        }
        pinned += 1;
      }
      const mistakeRows = await db.select().from(schema.mistakes);
      const existingKeys = new Set(mistakeRows.map((m) => `${m.source}\u0000${m.question}`));
      let createdMistakes = 0;
      let skippedMistakes = 0;
      for (const card of args.mistakeCards) {
        const key = `${card.source}\u0000${card.question}`;
        if (existingKeys.has(key)) {
          skippedMistakes += 1;
          continue;
        }
        existingKeys.add(key);
        await db.insert(schema.mistakes).values(card);
        createdMistakes += 1;
      }
      ctx.invalidateQueries();
      return { ok: true, pinned, alreadyPinned, createdMistakes, skippedMistakes };
    },
  }),

  resolveMistake: defineAction({
    description: "Đánh dấu một lỗi sai đã ôn xong, hoặc mở lại để ôn tiếp.",
    request: z.object({ id: z.number().int().positive(), resolved: z.boolean() }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      await db
        .update(schema.mistakes)
        .set({ resolved: args.resolved ? 1 : 0 })
        .where(eq(schema.mistakes.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  gradeWriting: defineAction({
    description:
      "Chấm một bài viết tiếng Anh ngắn theo đề bài: điểm trên 10, nhận xét tiếng Việt và bản sửa gợi ý.",
    request: z.object({
      task: z.string().trim().min(1).max(4000),
      student: z.string().trim().min(1).max(12000),
    }),
    response: z.object({
      score: z.number(),
      feedback: z.string(),
      corrected: z.string(),
    }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const result = await ctx.inference.complete(
        [
          `Đề bài viết: "${args.task}"`,
          `Bài của học viên: "${args.student}"`,
          "Chấm cho học viên Việt Nam học TOEIC từ cơ bản: điểm trên 10 theo đúng đề, ngữ pháp, từ vựng và độ tự nhiên. Nhận xét tiếng Việt tối đa 4 câu ngắn, chỉ rõ 1-2 lỗi quan trọng nhất và cách sửa. Đưa bản viết lại đã sửa, giữ ý của học viên, không viết dài hơn nhiều.",
        ].join("\n"),
        {
          schema: z.object({
            score: z.number().min(0).max(10),
            feedback: z.string(),
            corrected: z.string(),
          }),
          system:
            "Bạn là giáo viên tiếng Anh chấm viết cho học viên Việt Nam. Nhận xét ngắn, cụ thể, khích lệ đúng chỗ.",
        },
      );
      return result;
    },
  }),
  addTodo: defineAction({
    description: "Thêm một việc học vào todo list: tiêu đề, ghi chú, ngày/giờ hạn, ưu tiên và liên kết bài học/Part/chủ đề.",
    request: z.object({
      title: z.string().trim().min(1).max(160),
      note: z.string().trim().max(500),
      dueDay: daySchema.nullable(),
      dueTime: z.string().regex(/^\d{2}:\d{2}$/).nullable(),
      priority: z.enum(["low", "normal", "high"]),
      linkView: z.string().trim().max(40),
      linkId: z.string().trim().max(80),
      linkLabel: z.string().trim().max(120),
    }),
    response: z.object({ ok: z.boolean(), id: z.number() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      const inserted = await db.insert(schema.todos).values(args).returning({ id: schema.todos.id });
      ctx.invalidateQueries();
      return { ok: true, id: inserted[0]?.id ?? 0 };
    },
  }),

  updateTodo: defineAction({
    description: "Sửa một việc trong todo list: tiêu đề, ghi chú, ngày/giờ hạn, ưu tiên và liên kết bài học.",
    request: z.object({
      id: z.number().int().positive(),
      title: z.string().trim().min(1).max(160),
      note: z.string().trim().max(500),
      dueDay: daySchema.nullable(),
      dueTime: z.string().regex(/^\d{2}:\d{2}$/).nullable(),
      priority: z.enum(["low", "normal", "high"]),
      linkView: z.string().trim().max(40),
      linkId: z.string().trim().max(80),
      linkLabel: z.string().trim().max(120),
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      const { id, ...values } = args;
      await db.update(schema.todos).set(values).where(eq(schema.todos.id, id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  toggleTodo: defineAction({
    description: "Tick hoàn thành hoặc mở lại một việc trong todo list.",
    request: z.object({ id: z.number().int().positive(), done: z.boolean(), day: daySchema }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      await db
        .update(schema.todos)
        .set({ done: args.done ? 1 : 0, doneAt: args.done ? new Date() : null })
        .where(eq(schema.todos.id, args.id));
      if (args.done) await touchActivity(ctx, args.day, 0);
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  deleteTodo: defineAction({
    description: "Xóa một việc khỏi todo list.",
    request: z.object({ id: z.number().int().positive() }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      requireOwner(ctx);
      const db = ctx.db<typeof schema>();
      await db.delete(schema.todos).where(eq(schema.todos.id, args.id));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

} satisfies ActionsModule;
