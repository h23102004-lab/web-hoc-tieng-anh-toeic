// Phân loại thống nhất cho toàn bộ TOEIC: chủ đề công sở + cấp A2/B1/B2.
// Câu hỏi/văn bản được gắn nhãn theo từ khóa nội dung; từ vựng theo chủ đề sẵn có
// và độ khó của từ; bài giảng/ngữ pháp theo lộ trình cố định bên dưới.

export type Cefr = "A2" | "B1" | "B2";
export const CEFR_LEVELS: Cefr[] = ["A2", "B1", "B2"];
export const CEFR_LABEL: Record<Cefr, string> = {
  A2: "A2 · Cơ bản",
  B1: "B1 · Trung cấp",
  B2: "B2 · Nâng cao",
};

export const TOEIC_TOPICS = [
  "Công việc & văn phòng",
  "Họp & giao tiếp",
  "Content & Marketing",
  "Kinh doanh & khách hàng",
  "Nhân sự & tuyển dụng",
  "Du lịch & khách sạn",
  "Tài chính & thanh toán",
  "Vận chuyển & kho bãi",
  "Nhà hàng & dịch vụ",
  "Công nghệ & thiết bị",
  "Sản xuất & chất lượng",
  "Y tế & an toàn",
] as const;

const TOPIC_KEYWORDS: Record<string, string[]> = {
  "Công việc & văn phòng": [
    "office", "desk", "printer", "schedule", "deadline", "report", "document",
    "file", "email", "computer", "copier", "stationery", "workspace", "renovation",
    "entrance", "floor", "building", "supplies", "photocopy", "memo",
  ],
  "Họp & giao tiếp": [
    "meeting", "agenda", "present", "presentation", "discuss", "discussion",
    "conference", "call", "proposal", "approve", "decision", "director", "board",
    "announce", "announcement", "speech", "seminar", "workshop", "negotiate",
  ],
  "Content & Marketing": [
    "marketing", "campaign", "advertis", "brand", "social media", "video",
    "content", "audience", "viewer", "engagement", "poster", "logo", "creator",
    "promotion", "promotional", "brochure", "commercial", "slogan",
  ],
  "Kinh doanh & khách hàng": [
    "customer", "client", "store", "shop", "sale", "discount", "product",
    "complaint", "service", "satisfied", "purchase", "order", "retail",
    "membership", "survey", "contract", "merger", "company policy",
  ],
  "Nhân sự & tuyển dụng": [
    "employee", "staff", "candidate", "interview", "application", "position",
    "hire", "recruit", "salary", "benefit", "training", "manager", "supervisor",
    "department head", "promotion", "resign", "vacation", "overtime", "qualification",
  ],
  "Du lịch & khách sạn": [
    "hotel", "flight", "airport", "reservation", "guest", "room", "travel",
    "passenger", "boarding", "luggage", "ticket", "tour", "check in", "checkout",
    "shuttle", "itinerary", "departure", "arrival",
  ],
  "Tài chính & thanh toán": [
    "invoice", "payment", "pay", "budget", "revenue", "cost", "price", "fee",
    "refund", "receipt", "expense", "financial", "bank", "account", "tax",
    "quarter", "profit", "funding", "billing", "charge",
  ],
  "Vận chuyển & kho bãi": [
    "shipment", "warehouse", "delivery", "deliver", "package", "box", "truck",
    "supplier", "inventory", "storage", "loading", "cargo", "distribution",
    "packaging", "shelf", "shelves", "dock",
  ],
  "Nhà hàng & dịch vụ": [
    "restaurant", "menu", "table", "waiter", "chef", "meal", "breakfast",
    "lunch", "dinner", "coffee", "cafe", "kitchen", "dish", "reservation for dinner",
  ],
  "Công nghệ & thiết bị": [
    "software", "system", "website", "online", "device", "equipment", "machine",
    "install", "update", "password", "network", "technical", "repair", "screen",
    "upload", "download", "application form online",
  ],
  "Sản xuất & chất lượng": [
    "factory", "production", "manufactur", "quality", "assembly", "plant",
    "inspection", "defect", "material", "engineer", "machinery",
  ],
  "Y tế & an toàn": [
    "safety", "health", "medical", "doctor", "hospital", "insurance", "helmet",
    "emergency", "clinic", "patient", "pharmacy",
  ],
};

/** Gắn chủ đề theo từ khóa xuất hiện nhiều nhất trong văn bản. */
const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const keywordRe = (kw: string) => new RegExp(`\\b${escapeRegExp(kw)}`, "i");

export function classifyTopic(text: string): string {
  let best = "Công việc & văn phòng";
  let bestScore = 0;
  for (const topic of TOEIC_TOPICS) {
    let score = 0;
    for (const kw of TOPIC_KEYWORDS[topic] ?? []) {
      if (keywordRe(kw).test(text)) score += kw.includes(" ") ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = topic;
    }
  }
  return best;
}

const COMPLEX_MARKERS = [
  "although", "however", "therefore", "moreover", "nevertheless", "provided",
  "whereas", "in order to", "due to", "in addition", "as a result",
  "consequently", "furthermore", "regarding", "approximately", "significant",
  "comprehensive", "particularly", "immediately", "available", "require",
  "additional", "according", "responsible", "opportunity", "environment",
];

/** Cấp độ theo độ dài câu + dấu hiệu cấu trúc phức. */
export function levelOfText(text: string): Cefr {
  const words = text.replace(/___/g, " ").split(/\s+/).filter(Boolean);
  const lower = text.toLowerCase();
  let score = words.length;
  for (const m of COMPLEX_MARKERS) if (keywordRe(m).test(lower)) score += 4;
  if (/\b(who|which|whose|that)\b/.test(lower)) score += 2;
  if (/\b(has|have|had) been\b|\bwill be\b|\bwas|were\b.+\bby\b/.test(lower)) score += 2;
  if (score <= 11) return "A2";
  if (score <= 20) return "B1";
  return "B2";
}

/** Cấp độ từ vựng theo độ dài + hậu tố học thuật. */
export function vocabLevel(word: string): Cefr {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (w.length <= 6) return "A2";
  if (w.length <= 9 && !/(tion|sion|ment|ness|ity|ance|ence|ical|ously)$/.test(w)) return "B1";
  if (w.length <= 8) return "B1";
  return "B2";
}

/** Nhãn cấp cũ (Cơ bản/Trung cấp/Nâng cao) -> CEFR. */
export function taskLevel(level: string): Cefr {
  if (/nâng cao|advanced|b2/i.test(level)) return "B2";
  if (/trung cấp|intermediate|b1/i.test(level)) return "B1";
  return "A2";
}

/** Lộ trình thì theo cấp: nền tảng A2 -> mở rộng B1 -> nâng cao B2. */
export const TENSE_LEVEL: Record<string, Cefr> = {
  "present-simple": "A2",
  "present-continuous": "A2",
  "past-simple": "A2",
  "future-simple": "A2",
  "present-perfect": "B1",
  "past-continuous": "B1",
  "future-continuous": "B1",
  "present-perfect-continuous": "B2",
  "past-perfect": "B2",
  "past-perfect-continuous": "B2",
  "future-perfect": "B2",
  "future-perfect-continuous": "B2",
};

/** Bài ngữ pháp Part 5-6 (10 bài) theo cấp. */
export function grammarLessonLevel(num: number): Cefr {
  if (num <= 3) return "A2";
  if (num <= 7) return "B1";
  return "B2";
}

/** Bài giảng video: chủ đề + cấp theo lộ trình. */
export const LECTURE_TAXONOMY: Record<string, { topic: string; level: Cefr; step: string }> = {
  "lecture-present-simple": { topic: "Công việc & văn phòng", level: "A2", step: "Bước 1 · Nền tảng thì" },
  "lecture-simple-vs-continuous": { topic: "Công việc & văn phòng", level: "A2", step: "Bước 2 · Phân biệt thì" },
  "lecture-part5": { topic: "Họp & giao tiếp", level: "B1", step: "Bước 3 · Chiến lược Part 5" },
  "lecture-collocations": { topic: "Kinh doanh & khách hàng", level: "B1", step: "Bước 4 · Cụm từ công sở" },
};

/** Khoảng hẹn ôn SRS theo hộp trí nhớ: 1-3-7-14-30 ngày. */
export const SRS_INTERVALS = [1, 3, 7, 14, 30, 30];
export const SRS_BOX_LABEL = [
  "Mới / hay quên",
  "Nhớ 1 ngày",
  "Nhớ 3 ngày",
  "Nhớ 7 ngày",
  "Nhớ 14 ngày",
  "Nhớ dài hạn 30 ngày",
];

/** Nguồn nhãn cấp: manual = lộ trình cố định, estimated = ước lượng từ văn bản, unknown = chưa đủ ngữ cảnh. */
export type CefrSource = "manual" | "estimated" | "unknown";
export interface QuestionLevelMeta {
  level: Cefr | null;
  source: CefrSource;
  /** Nhãn hiển thị: "B1 · Trung cấp", "≈ B1 · Trung cấp" hoặc "Chưa phân cấp". */
  label: string;
}

/** Ước lượng cấp từ toàn văn (passage/transcript/câu/đáp án), chuẩn hóa theo độ dài câu trung bình. */
function estimateLevelFromFullText(text: string): Cefr {
  const clean = text.replace(/___/g, " ").replace(/\s+/g, " ").trim();
  const sentences = clean.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);
  const words = clean.split(/\s+/).filter(Boolean);
  const avgSentence = words.length / Math.max(1, sentences.length);
  const lower = clean.toLowerCase();
  let score = avgSentence;
  for (const m of COMPLEX_MARKERS) if (keywordRe(m).test(lower)) score += 1.5;
  if (/\b(who|which|whose|that)\b/.test(lower)) score += 1;
  if (/\b(has|have|had) been\b|\bwill be\b|\b(was|were)\b.+\bby\b/.test(lower)) score += 1;
  if (score <= 11) return "A2";
  if (score <= 20) return "B1";
  return "B2";
}

export function getQuestionLevelMeta(input: {
  partNum?: number;
  passage?: string;
  transcript?: string;
  question?: string;
  options?: string[];
  manualLevel?: Cefr;
}): QuestionLevelMeta {
  if (input.manualLevel) {
    return { level: input.manualLevel, source: "manual", label: CEFR_LABEL[input.manualLevel] };
  }
  const context = `${input.passage ?? ""} ${input.transcript ?? ""}`.trim();
  // Part 1-2 không có transcript/passage trong lúc làm bài: không bịa nhãn cấp.
  if ((input.partNum === 1 || input.partNum === 2) && !context) {
    return { level: null, source: "unknown", label: "Chưa phân cấp" };
  }
  const fullText = `${context} ${input.question ?? ""} ${(input.options ?? []).join(" ")}`.trim();
  if (fullText.split(/\s+/).filter(Boolean).length < 4) {
    return { level: null, source: "unknown", label: "Chưa phân cấp" };
  }
  const level = estimateLevelFromFullText(fullText);
  return { level, source: "estimated", label: `≈ ${CEFR_LABEL[level]}` };
}
