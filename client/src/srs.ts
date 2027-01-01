// Một nguồn duy nhất cho SRS/streak: Home, Từ vựng, Flashcards và các cách
// học từ đều đọc số đến hạn + lịch hẹn ôn từ đây, không tự tính riêng nữa.
import { SRS_INTERVALS } from "./taxonomy";

export type SrsGrade = "forgot" | "hard" | "good" | "easy";

export interface SrsCardLike {
  wordId: string;
  known: boolean;
  reviews: number;
  box: number;
  pinned: boolean;
  dueDay: string | null;
}

export function addDaysIso(day: string, n: number): string {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function nextSrsBox(prevBox: number, grade: SrsGrade): number {
  if (grade === "forgot") return 0;
  if (grade === "hard") return Math.max(0, prevBox - 1);
  if (grade === "easy") return Math.min(prevBox + 2, 5);
  return Math.min(prevBox + 1, 5);
}

export function nextSrsResult(
  prevBox: number,
  grade: SrsGrade,
  today: string,
  prevIntervalDays = 1,
  ease = 2.5,
): { box: number; intervalDays: number; dueDay: string } {
  const box = nextSrsBox(prevBox, grade);
  // Khớp server reviewFlashcard: hộp 5 nhân ease (SM-2), trần 90 ngày.
  const intervalDays =
    grade === "forgot"
      ? 1
      : box >= 5
        ? Math.min(90, Math.max(30, Math.round(prevIntervalDays * ease)))
        : (SRS_INTERVALS[box] ?? 1);
  return { box, intervalDays, dueDay: addDaysIso(today, intervalDays) };
}

export function isReviewDue(card: SrsCardLike | undefined, today: string): boolean {
  return !!card && card.dueDay !== null && card.dueDay <= today;
}

export interface VocabDueStats {
  /** Đã học và tới hẹn ôn lại hôm nay. */
  reviewDue: number;
  /** Đang học dở (đã chạm thẻ, chưa thuộc, chưa tới hẹn). */
  learning: number;
  /** Chưa học lần nào. */
  unseen: number;
  pinned: number;
  known: number;
  /** Hợp của đến hạn + ghim khó (không cộng trùng). */
  reviewOrPinned: number;
}

export function getVocabDueStats(
  words: { id: string }[],
  cards: SrsCardLike[],
  today: string,
): VocabDueStats {
  const cardMap = new Map(cards.map((c) => [c.wordId, c]));
  let reviewDue = 0;
  let learning = 0;
  let unseen = 0;
  let pinned = 0;
  let known = 0;
  let reviewOrPinned = 0;
  for (const w of words) {
    const c = cardMap.get(w.id);
    const due = isReviewDue(c, today);
    if (due) reviewDue += 1;
    if (!c) unseen += 1;
    else if (!c.known && !due) learning += 1;
    if (c?.pinned) pinned += 1;
    if (c?.known) known += 1;
    if (due || c?.pinned) reviewOrPinned += 1;
  }
  return { reviewDue, learning, unseen, pinned, known, reviewOrPinned };
}

export function getStreakDays(
  activity: { day: string; actions: number }[],
  today: string,
): number {
  const days = new Set(activity.filter((a) => a.actions > 0).map((a) => a.day));
  let cursor = days.has(today) ? today : addDaysIso(today, -1);
  let streak = 0;
  while (days.has(cursor)) {
    streak += 1;
    cursor = addDaysIso(cursor, -1);
  }
  return streak;
}
