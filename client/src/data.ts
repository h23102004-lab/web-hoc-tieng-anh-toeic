// Nội dung học tự biên soạn: 12 thì, từ vựng TOEIC/công việc/content,
// Part 1-7, dictation và bài giảng video. Tiến độ học lưu ở server, không nằm ở đây.
// Ngân hàng câu mở rộng (đủ 200 câu đúng tỉ lệ đề thật) nằm ở toeicBank.ts.
import {
  EXTRA_DICTATION,
  EXTRA_PART1,
  EXTRA_PART2,
  EXTRA_PART3,
  EXTRA_PART4,
  EXTRA_PART5,
  EXTRA_PART6,
  EXTRA_PART7,
  EXTRA_PART7_MULTI,
  EXTRA_PATTERNS,
  EXTRA_SPEAKING,
  EXTRA_TENSE_PRACTICE,
  EXTRA_TENSE_TRANSLATIONS,
  EXTRA_VOCAB,
  EXTRA_VOCAB_TOPICS,
} from "./toeicBank";
import {
  CH_DICTATION,
  CH_PART1,
  CH_PART2,
  CH_PART3,
  CH_PART4,
  CH_PART7,
  CH_VOCAB,
  CH_VOCAB_TOPICS,
  GRAMMAR_LESSONS,
} from "./chapterBank";
import { NEW_DICTATION } from "./dictationBank";
import { NEW_DICTATION_2 } from "./dictationBank2";
import { NEW_DICTATION_3 } from "./dictationBank3";
import { DICTATION_EXTENSION } from "./dictationBank4Data";
import { DICTATION_EXTENSION_AUDIO } from "./dictationBank4";
import { BANK2_PART1, BANK2_PART2, BANK2_PART3, BANK2_PART4, BANK2_PART5, BANK2_PART6, BANK2_PART7 } from "./partBank2";
import { BANK3P_PART1, BANK3P_PART2, BANK3P_PART3, BANK3P_PART4, BANK3P_PART5, BANK3P_PART6, BANK3P_PART7 } from "./partBank3";
import { BANK4P_PART1, BANK4P_PART2, BANK4P_PART3, BANK4P_PART4, BANK4P_PART6, BANK4P_PART7 } from "./partBank4";
import { BANK3_VOCAB } from "./vocabBank3";
import { BANK4_VOCAB } from "./vocabBank4";
import { BANK5_VOCAB } from "./vocabBank5";
import { classifyTopic, levelOfText } from "./taxonomy";

export interface Mcq {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface TranslationItem {
  vi: string;
  sample: string;
  hint: string;
}

export type TenseTime = "present" | "past" | "future";
export type TenseForm = "simple" | "continuous" | "perfect" | "perfectContinuous";

export interface Tense {
  id: string;
  en: string;
  vi: string;
  time: TenseTime;
  form: TenseForm;
  formula: { aff: string; neg: string; ques: string };
  common: string;
  use: string;
  signals: string[];
  examples: { en: string; vi: string }[];
  mistakes: { wrong: string; right: string; note: string }[];
  practice: Mcq[];
  translations: TranslationItem[];
}

export const TIME_LABEL: Record<TenseTime, string> = {
  present: "Hiện tại",
  past: "Quá khứ",
  future: "Tương lai",
};

export const FORM_LABEL: Record<TenseForm, string> = {
  simple: "Đơn",
  continuous: "Tiếp diễn",
  perfect: "Hoàn thành",
  perfectContinuous: "Hoàn thành tiếp diễn",
};

export const FORM_COMMON: Record<TenseForm, string> = {
  simple: "Động từ ở dạng gốc/quá khứ đơn giản, nói sự việc như một sự thật hoặc thói quen.",
  continuous: "Luôn có be + V-ing, nhấn mạnh hành động đang diễn ra quanh một mốc thời gian.",
  perfect: "Luôn có have + V3 (quá khứ phân từ), nối một việc đã xong với một mốc thời gian sau nó.",
  perfectContinuous:
    "Luôn có have + been + V-ing, nhấn mạnh quá trình kéo dài tới một mốc thời gian.",
};

const TENSES_BASE: Tense[] = [
  {
    id: "present-simple",
    en: "Present simple",
    vi: "Hiện tại đơn",
    time: "present",
    form: "simple",
    formula: {
      aff: "S + V (he/she/it + V-s/es)",
      neg: "S + do/does not + V",
      ques: "Do/Does + S + V?",
    },
    common: "Điểm chung của dạng Đơn: động từ giữ dạng gốc, chỉ thêm -s/-es khi chủ ngữ là he/she/it.",
    use: "Thói quen, lịch trình cố định, sự thật hiển nhiên.",
    signals: ["always", "usually", "often", "every day", "on Mondays"],
    examples: [
      { en: "She writes content for three fanpages every day.", vi: "Cô ấy viết content cho ba fanpage mỗi ngày." },
      { en: "The meeting starts at nine o'clock.", vi: "Cuộc họp bắt đầu lúc chín giờ." },
    ],
    mistakes: [
      {
        wrong: "She doesn't writes on Sundays.",
        right: "She doesn't write on Sundays.",
        note: "Sau does/doesn't, động từ chính trở về dạng gốc, không thêm -s.",
      },
    ],
    practice: [
      {
        q: "The marketing team ___ a report every Friday.",
        options: ["submit", "submits", "submitting", "is submit"],
        answer: 1,
        explain: "Chủ ngữ số ít (the team) + every Friday → V-s: submits.",
      },
      {
        q: "___ she usually work on Saturdays?",
        options: ["Do", "Is", "Does", "Has"],
        answer: 2,
        explain: "Câu hỏi hiện tại đơn với she dùng Does + S + V gốc.",
      },
    ],
    translations: [
      { vi: "Cô ấy thường đăng bài vào lúc 8 giờ tối.", sample: "She usually posts at 8 p.m.", hint: "usually đứng trước động từ thường; posts thêm -s." },
      { vi: "Đội của tôi họp vào sáng thứ Hai hằng tuần.", sample: "My team meets every Monday morning.", hint: "every Monday morning là dấu hiệu thói quen." },
    ],
  },
  {
    id: "present-continuous",
    en: "Present continuous",
    vi: "Hiện tại tiếp diễn",
    time: "present",
    form: "continuous",
    formula: {
      aff: "S + am/is/are + V-ing",
      neg: "S + am/is/are not + V-ing",
      ques: "Am/Is/Are + S + V-ing?",
    },
    common: "Điểm chung của dạng Tiếp diễn: be chia theo chủ ngữ, động từ chính luôn là V-ing.",
    use: "Hành động đang diễn ra lúc nói, hoặc kế hoạch tạm thời quanh hiện tại.",
    signals: ["now", "right now", "at the moment", "this week", "Look!"],
    examples: [
      { en: "I am editing a video for the fanpage now.", vi: "Tôi đang edit một video cho fanpage bây giờ." },
      { en: "We are preparing a new campaign this week.", vi: "Tuần này chúng tôi đang chuẩn bị một chiến dịch mới." },
    ],
    mistakes: [
      {
        wrong: "I am knowing the answer.",
        right: "I know the answer.",
        note: "Động từ trạng thái (know, want, need, believe) không dùng dạng tiếp diễn.",
      },
    ],
    practice: [
      {
        q: "Look! The customers ___ outside the store.",
        options: ["wait", "are waiting", "waits", "waiting"],
        answer: 1,
        explain: "Look! báo hành động đang diễn ra: are waiting.",
      },
      {
        q: "She ___ a presentation at the moment.",
        options: ["prepare", "prepares", "is preparing", "prepared"],
        answer: 2,
        explain: "at the moment → is preparing.",
      },
    ],
    translations: [
      { vi: "Cô ấy đang chuẩn bị bài thuyết trình.", sample: "She is preparing the presentation.", hint: "is + V-ing; prepare bỏ e thêm ing." },
      { vi: "Chúng tôi đang quay video ở văn phòng.", sample: "We are filming a video at the office.", hint: "are filming; at the office." },
    ],
  },
  {
    id: "present-perfect",
    en: "Present perfect",
    vi: "Hiện tại hoàn thành",
    time: "present",
    form: "perfect",
    formula: {
      aff: "S + have/has + V3",
      neg: "S + have/has not + V3",
      ques: "Have/Has + S + V3?",
    },
    common: "Điểm chung của dạng Hoàn thành: have/has + V3, việc đã xảy ra nhưng còn liên quan tới hiện tại.",
    use: "Kinh nghiệm, việc vừa xong, việc bắt đầu trong quá khứ còn tiếp tục tới nay (since/for).",
    signals: ["already", "just", "ever", "never", "since 2024", "for three years"],
    examples: [
      { en: "She has worked at DN Group since October.", vi: "Cô ấy đã làm ở DN Group từ tháng 10." },
      { en: "I have just finished the report.", vi: "Tôi vừa mới hoàn thành báo cáo." },
    ],
    mistakes: [
      {
        wrong: "I have finished it yesterday.",
        right: "I finished it yesterday.",
        note: "Có mốc quá khứ cụ thể (yesterday) thì dùng quá khứ đơn, không dùng hiện tại hoàn thành.",
      },
    ],
    practice: [
      {
        q: "We ___ this fanpage since last year.",
        options: ["manage", "have managed", "managed yesterday", "are manage"],
        answer: 1,
        explain: "since last year → have managed.",
      },
      {
        q: "Have you ___ the new policy yet?",
        options: ["read", "reads", "reading", "to read"],
        answer: 0,
        explain: "Sau Have you cần V3: read (đọc là /red/).",
      },
    ],
    translations: [
      { vi: "Tôi đã làm việc ở đây được ba năm.", sample: "I have worked here for three years.", hint: "for + khoảng thời gian." },
      { vi: "Cô ấy vừa gửi email cho khách hàng.", sample: "She has just sent an email to the client.", hint: "has just + V3 (sent)." },
    ],
  },
  {
    id: "present-perfect-continuous",
    en: "Present perfect continuous",
    vi: "Hiện tại hoàn thành tiếp diễn",
    time: "present",
    form: "perfectContinuous",
    formula: {
      aff: "S + have/has been + V-ing",
      neg: "S + have/has not been + V-ing",
      ques: "Have/Has + S + been + V-ing?",
    },
    common: "Điểm chung: have been + V-ing — vừa có have của Hoàn thành, vừa có V-ing của Tiếp diễn.",
    use: "Nhấn mạnh quá trình kéo dài từ quá khứ tới hiện tại, thường kèm for/since/all day.",
    signals: ["for two hours", "since morning", "all day", "lately"],
    examples: [
      { en: "She has been editing videos all day.", vi: "Cô ấy đã edit video cả ngày nay." },
      { en: "It has been raining since morning.", vi: "Trời đã mưa từ sáng tới giờ." },
    ],
    mistakes: [
      {
        wrong: "I have been knowing her for years.",
        right: "I have known her for years.",
        note: "Động từ trạng thái dùng hiện tại hoàn thành đơn, không thêm been + V-ing.",
      },
    ],
    practice: [
      {
        q: "They ___ for the results since Monday.",
        options: ["wait", "have been waiting", "waits", "are wait"],
        answer: 1,
        explain: "Quá trình kéo dài từ Monday tới nay: have been waiting.",
      },
      {
        q: "How long ___ you ___ English?",
        options: ["have / been learning", "do / learn yesterday", "are / learn", "has / been learn"],
        answer: 0,
        explain: "How long + have you been learning hỏi quá trình kéo dài.",
      },
    ],
    translations: [
      { vi: "Cô ấy đã viết content từ sáng tới giờ.", sample: "She has been writing content since morning.", hint: "has been writing; since morning." },
      { vi: "Chúng tôi đã chờ phản hồi của khách hàng hai ngày nay.", sample: "We have been waiting for the client's feedback for two days.", hint: "wait for something; for two days." },
    ],
  },
  {
    id: "past-simple",
    en: "Past simple",
    vi: "Quá khứ đơn",
    time: "past",
    form: "simple",
    formula: {
      aff: "S + V2 (quá khứ)",
      neg: "S + did not + V",
      ques: "Did + S + V?",
    },
    common: "Điểm chung của dạng Đơn ở quá khứ: động từ chuyển sang V2; khi đã có did, động từ chính về dạng gốc.",
    use: "Việc đã kết thúc tại một thời điểm xác định trong quá khứ.",
    signals: ["yesterday", "last week", "ago", "in 2024"],
    examples: [
      { en: "We launched the campaign last Monday.", vi: "Chúng tôi đã ra mắt chiến dịch vào thứ Hai tuần trước." },
      { en: "She joined the company two years ago.", vi: "Cô ấy gia nhập công ty hai năm trước." },
    ],
    mistakes: [
      {
        wrong: "Did you went to the meeting?",
        right: "Did you go to the meeting?",
        note: "Đã có Did thì động từ chính dùng dạng gốc go, không dùng went.",
      },
    ],
    practice: [
      {
        q: "The team ___ the deadline yesterday.",
        options: ["miss", "missed", "misses", "missing"],
        answer: 1,
        explain: "yesterday → missed.",
      },
      {
        q: "___ she send the file last night?",
        options: ["Does", "Did", "Has", "Is"],
        answer: 1,
        explain: "Câu hỏi quá khứ đơn dùng Did + S + V gốc.",
      },
    ],
    translations: [
      { vi: "Hôm qua tôi đã gửi báo cáo cho sếp.", sample: "I sent the report to my boss yesterday.", hint: "send → sent; yesterday cuối câu." },
      { vi: "Cuộc họp kết thúc lúc 5 giờ chiều qua.", sample: "The meeting ended at 5 p.m. yesterday.", hint: "end → ended." },
    ],
  },
  {
    id: "past-continuous",
    en: "Past continuous",
    vi: "Quá khứ tiếp diễn",
    time: "past",
    form: "continuous",
    formula: {
      aff: "S + was/were + V-ing",
      neg: "S + was/were not + V-ing",
      ques: "Was/Were + S + V-ing?",
    },
    common: "Điểm chung của Tiếp diễn: be + V-ing; ở quá khứ be thành was/were.",
    use: "Hành động đang diễn ra tại một mốc quá khứ, hoặc bị một việc khác cắt ngang (when/while).",
    signals: ["at 8 p.m. yesterday", "while", "when + quá khứ đơn"],
    examples: [
      { en: "I was editing a video when she called.", vi: "Tôi đang edit video thì cô ấy gọi." },
      { en: "They were discussing the plan at that time.", vi: "Lúc đó họ đang thảo luận kế hoạch." },
    ],
    mistakes: [
      {
        wrong: "While I cooked, she was calling me twice.",
        right: "While I was cooking, she called me twice.",
        note: "Hành động nền dài dùng was cooking; việc cắt ngang ngắn dùng called.",
      },
    ],
    practice: [
      {
        q: "At 9 p.m. last night, we ___ the livestream.",
        options: ["prepare", "were preparing", "prepares", "prepare yesterday"],
        answer: 1,
        explain: "Mốc giờ cụ thể trong quá khứ: were preparing.",
      },
      {
        q: "She was writing a caption when the power ___.",
        options: ["goes out", "went out", "going out", "go out"],
        answer: 1,
        explain: "Việc cắt ngang dùng quá khứ đơn: went out.",
      },
    ],
    translations: [
      { vi: "Lúc 8 giờ tối qua, cô ấy đang dạy học online.", sample: "At 8 p.m. last night, she was teaching online.", hint: "was teaching." },
      { vi: "Khi tôi đến, mọi người đang họp.", sample: "When I arrived, everyone was having a meeting.", hint: "arrived cắt ngang was having." },
    ],
  },
  {
    id: "past-perfect",
    en: "Past perfect",
    vi: "Quá khứ hoàn thành",
    time: "past",
    form: "perfect",
    formula: {
      aff: "S + had + V3",
      neg: "S + had not + V3",
      ques: "Had + S + V3?",
    },
    common: "Điểm chung của Hoàn thành: have + V3; ở quá khứ have thành had cho mọi chủ ngữ.",
    use: "Việc xảy ra trước một việc quá khứ khác — quá khứ của quá khứ.",
    signals: ["before", "after", "by the time", "already"],
    examples: [
      { en: "The meeting had started before she arrived.", vi: "Cuộc họp đã bắt đầu trước khi cô ấy đến." },
      { en: "I had finished the report by 5 p.m.", vi: "Tôi đã hoàn thành báo cáo trước 5 giờ chiều." },
    ],
    mistakes: [
      {
        wrong: "After she has left, we started.",
        right: "After she had left, we started.",
        note: "Việc xảy ra trước trong quá khứ dùng had left, không dùng has left.",
      },
    ],
    practice: [
      {
        q: "By the time we arrived, the presentation ___.",
        options: ["had ended", "ends", "is ending", "end"],
        answer: 0,
        explain: "Kết thúc trước lúc đến: had ended.",
      },
      {
        q: "She had never ___ abroad before 2024.",
        options: ["travel", "travelled", "travels", "travelling"],
        answer: 1,
        explain: "had + V3: travelled.",
      },
    ],
    translations: [
      { vi: "Trước khi cuộc họp bắt đầu, tôi đã chuẩn bị tài liệu.", sample: "Before the meeting started, I had prepared the documents.", hint: "had prepared xảy ra trước started." },
      { vi: "Cô ấy đã gửi email trước khi sếp hỏi.", sample: "She had sent the email before her boss asked.", hint: "had sent; before + quá khứ đơn." },
    ],
  },
  {
    id: "past-perfect-continuous",
    en: "Past perfect continuous",
    vi: "Quá khứ hoàn thành tiếp diễn",
    time: "past",
    form: "perfectContinuous",
    formula: {
      aff: "S + had been + V-ing",
      neg: "S + had not been + V-ing",
      ques: "Had + S + been + V-ing?",
    },
    common: "Điểm chung: had been + V-ing — quá trình kéo dài tới một mốc trong quá khứ.",
    use: "Nhấn mạnh thời lượng của việc diễn ra trước một mốc quá khứ khác.",
    signals: ["for hours before", "since morning (trước mốc quá khứ)", "all day before"],
    examples: [
      { en: "She had been working for six hours before she took a break.", vi: "Cô ấy đã làm việc sáu tiếng trước khi nghỉ." },
      { en: "It had been raining all day before the sun came out.", vi: "Trời đã mưa cả ngày trước khi nắng lên." },
    ],
    mistakes: [
      {
        wrong: "I had been knowing him before the course.",
        right: "I had known him before the course.",
        note: "Động từ trạng thái dùng had known, không dùng been + V-ing.",
      },
    ],
    practice: [
      {
        q: "They ___ for an hour before the manager arrived.",
        options: ["had been waiting", "wait now", "waits", "are waiting yesterday"],
        answer: 0,
        explain: "Quá trình trước mốc quá khứ: had been waiting.",
      },
      {
        q: "She was tired because she ___ all night.",
        options: ["had been editing", "edits", "edit", "is edit"],
        answer: 0,
        explain: "Nguyên nhân kéo dài trước đó: had been editing.",
      },
    ],
    translations: [
      { vi: "Cô ấy đã dạy học ba tiếng trước khi ăn tối.", sample: "She had been teaching for three hours before she had dinner.", hint: "had been teaching for three hours." },
      { vi: "Chúng tôi đã chờ cả buổi sáng trước khi khách hàng trả lời.", sample: "We had been waiting all morning before the client replied.", hint: "had been waiting all morning." },
    ],
  },
  {
    id: "future-simple",
    en: "Future simple (will)",
    vi: "Tương lai đơn",
    time: "future",
    form: "simple",
    formula: {
      aff: "S + will + V",
      neg: "S + will not (won't) + V",
      ques: "Will + S + V?",
    },
    common: "Điểm chung của dạng Đơn ở tương lai: will + V gốc cho mọi chủ ngữ, không chia.",
    use: "Quyết định tức thì, lời hứa, dự đoán không có căn cứ chắc chắn.",
    signals: ["tomorrow", "next week", "I think", "probably"],
    examples: [
      { en: "I will send you the file this afternoon.", vi: "Chiều nay tôi sẽ gửi file cho bạn." },
      { en: "The campaign will probably reach more customers.", vi: "Chiến dịch có lẽ sẽ tiếp cận nhiều khách hàng hơn." },
    ],
    mistakes: [
      {
        wrong: "I will to call you tomorrow.",
        right: "I will call you tomorrow.",
        note: "Sau will là động từ gốc, không có to.",
      },
    ],
    practice: [
      {
        q: "Don't worry, I ___ you with the report.",
        options: ["will help", "helps", "helped yesterday", "am help"],
        answer: 0,
        explain: "Quyết định/lời hứa tức thì: will help.",
      },
      {
        q: "___ the meeting start on time tomorrow?",
        options: ["Will", "Does yesterday", "Has", "Is go"],
        answer: 0,
        explain: "Câu hỏi tương lai đơn bắt đầu bằng Will.",
      },
    ],
    translations: [
      { vi: "Ngày mai tôi sẽ gọi cho khách hàng.", sample: "I will call the client tomorrow.", hint: "will call; tomorrow." },
      { vi: "Cô ấy sẽ không tham dự cuộc họp tuần tới.", sample: "She will not attend the meeting next week.", hint: "will not attend; attend a meeting." },
    ],
  },
  {
    id: "future-continuous",
    en: "Future continuous",
    vi: "Tương lai tiếp diễn",
    time: "future",
    form: "continuous",
    formula: {
      aff: "S + will be + V-ing",
      neg: "S + will not be + V-ing",
      ques: "Will + S + be + V-ing?",
    },
    common: "Điểm chung của Tiếp diễn: be + V-ing; ở tương lai be thành will be.",
    use: "Hành động sẽ đang diễn ra tại một mốc tương lai.",
    signals: ["at this time tomorrow", "at 8 p.m. tonight"],
    examples: [
      { en: "At this time tomorrow, I will be teaching online.", vi: "Giờ này ngày mai, tôi sẽ đang dạy online." },
      { en: "She will be presenting the plan at 10 a.m.", vi: "Lúc 10 giờ sáng cô ấy sẽ đang trình bày kế hoạch." },
    ],
    mistakes: [
      {
        wrong: "I will be knowing the result tomorrow.",
        right: "I will know the result tomorrow.",
        note: "Động từ trạng thái không dùng dạng tiếp diễn.",
      },
    ],
    practice: [
      {
        q: "At 7 p.m. tonight, we ___ the livestream.",
        options: ["will be hosting", "hosts", "hosted", "host yesterday"],
        answer: 0,
        explain: "Đang diễn ra tại mốc tương lai: will be hosting.",
      },
      {
        q: "This time next week, she ___ in Hanoi.",
        options: ["will be working", "works yesterday", "work", "worked"],
        answer: 0,
        explain: "this time next week → will be working.",
      },
    ],
    translations: [
      { vi: "Giờ này ngày mai, cô ấy sẽ đang quay video.", sample: "At this time tomorrow, she will be filming a video.", hint: "will be filming." },
      { vi: "Lúc 9 giờ tối nay tôi sẽ đang học tiếng Anh.", sample: "At 9 p.m. tonight, I will be studying English.", hint: "will be studying." },
    ],
  },
  {
    id: "future-perfect",
    en: "Future perfect",
    vi: "Tương lai hoàn thành",
    time: "future",
    form: "perfect",
    formula: {
      aff: "S + will have + V3",
      neg: "S + will not have + V3",
      ques: "Will + S + have + V3?",
    },
    common: "Điểm chung của Hoàn thành: have + V3; ở tương lai thêm will phía trước: will have + V3.",
    use: "Việc sẽ hoàn thành trước một mốc tương lai (by + thời gian).",
    signals: ["by Friday", "by the end of this month", "before 2027"],
    examples: [
      { en: "We will have finished the campaign by Friday.", vi: "Chúng tôi sẽ hoàn thành chiến dịch trước thứ Sáu." },
      { en: "She will have worked here for a year by October.", vi: "Đến tháng 10 cô ấy sẽ làm ở đây được một năm." },
    ],
    mistakes: [
      {
        wrong: "I will have finish it by tomorrow.",
        right: "I will have finished it by tomorrow.",
        note: "Sau will have phải là V3: finished.",
      },
    ],
    practice: [
      {
        q: "By next month, they ___ the new website.",
        options: ["will have launched", "launches", "launch yesterday", "are launch"],
        answer: 0,
        explain: "by next month → will have launched.",
      },
      {
        q: "She will have ___ the report by 5 p.m.",
        options: ["completed", "complete", "completes", "completing"],
        answer: 0,
        explain: "will have + V3: completed.",
      },
    ],
    translations: [
      { vi: "Đến cuối tuần này, tôi sẽ hoàn thành khóa học.", sample: "By the end of this week, I will have finished the course.", hint: "by the end of...; will have finished." },
      { vi: "Trước thứ Sáu, đội sẽ gửi xong báo cáo.", sample: "The team will have sent the report by Friday.", hint: "will have sent; by Friday." },
    ],
  },
  {
    id: "future-perfect-continuous",
    en: "Future perfect continuous",
    vi: "Tương lai hoàn thành tiếp diễn",
    time: "future",
    form: "perfectContinuous",
    formula: {
      aff: "S + will have been + V-ing",
      neg: "S + will not have been + V-ing",
      ques: "Will + S + have been + V-ing?",
    },
    common: "Điểm chung: will have been + V-ing — quá trình kéo dài tới một mốc tương lai, nhấn mạnh thời lượng.",
    use: "Nói một việc sẽ đã diễn ra liên tục được bao lâu tính tới mốc tương lai.",
    signals: ["by next year ... for five years", "by then"],
    examples: [
      { en: "By October, she will have been working here for a year.", vi: "Đến tháng 10, cô ấy sẽ đã làm ở đây được một năm." },
      { en: "By 9 p.m., we will have been studying for three hours.", vi: "Đến 9 giờ tối, chúng tôi sẽ đã học được ba tiếng." },
    ],
    mistakes: [
      {
        wrong: "I will have been knowing her for years by then.",
        right: "I will have known her for years by then.",
        note: "Động từ trạng thái bỏ been + V-ing, dùng will have known.",
      },
    ],
    practice: [
      {
        q: "By next June, he ___ at the company for ten years.",
        options: ["will have been working", "works yesterday", "work", "worked"],
        answer: 0,
        explain: "Thời lượng tới mốc tương lai: will have been working.",
      },
      {
        q: "By the time you arrive, we ___ for two hours.",
        options: ["will have been waiting", "wait yesterday", "waits", "are wait"],
        answer: 0,
        explain: "will have been waiting nhấn mạnh quá trình chờ.",
      },
    ],
    translations: [
      { vi: "Đến tháng 12, cô ấy sẽ đã dạy học được hai năm.", sample: "By December, she will have been teaching for two years.", hint: "will have been teaching for two years." },
      { vi: "Đến 10 giờ tối, tôi sẽ đã edit video được bốn tiếng.", sample: "By 10 p.m., I will have been editing videos for four hours.", hint: "will have been editing." },
    ],
  },
];

// Bổ sung 02/01/2027: mỗi thì +6 câu nhận biết/vận dụng/sửa lỗi sinh từ chính
// công thức, dấu hiệu, cách dùng và lỗi hay sai của thì đó (tổng 15 câu/thì
// gồm 11 trắc nghiệm + 4 dịch), đáp án xoay vị trí để tránh đoán theo vị trí.
function tenseReviewQuestions(t: Tense, idx: number): Mcq[] {
  const others = TENSES_BASE.filter((x) => x.id !== t.id);
  const pick = (n: number) => others[(idx * 3 + n * 5) % others.length]!;
  const make = (q: string, correct: string, wrong: string[], explain: string, seed: number): Mcq => {
    const options = [...wrong.slice(0, 3)];
    const answer = seed % 4;
    options.splice(answer, 0, correct);
    return { q, options, answer, explain };
  };
  const signal = t.signals[0] ?? "";
  const mistake = t.mistakes[0];
  return [
    make(
      `Dấu hiệu “${signal}” thường báo thì nào?`,
      `${t.en} (${t.vi})`,
      [pick(1), pick(2), pick(3)].map((x) => `${x.en} (${x.vi})`),
      `“${signal}” là dấu hiệu của ${t.en}. ${t.use}`,
      idx,
    ),
    make(
      `Công thức khẳng định của ${t.en} là gì?`,
      t.formula.aff,
      [pick(2).formula.aff, pick(4).formula.aff, pick(6).formula.aff],
      `${t.en}: ${t.formula.aff}. ${t.common}`,
      idx + 1,
    ),
    make(
      `Công thức phủ định của ${t.en} là gì?`,
      t.formula.neg,
      [pick(3).formula.neg, pick(5).formula.neg, pick(7).formula.neg],
      `${t.en} phủ định: ${t.formula.neg}.`,
      idx + 2,
    ),
    make(
      `Công thức câu hỏi của ${t.en} là gì?`,
      t.formula.ques,
      [pick(4).formula.ques, pick(6).formula.ques, pick(8).formula.ques],
      `${t.en} hỏi: ${t.formula.ques}.`,
      idx + 3,
    ),
    make(
      `${t.en} dùng khi nào?`,
      t.use,
      [pick(5).use, pick(7).use, pick(9).use],
      `${t.en}: ${t.use}`,
      idx,
    ),
    ...(mistake
      ? [
          make(
            `Câu nào đúng? (lỗi hay sai của ${t.en})`,
            mistake.right,
            [mistake.wrong, pick(6).examples[0]?.en ?? mistake.wrong, pick(8).examples[0]?.en ?? mistake.wrong],
            mistake.note,
            idx + 1,
          ),
        ]
      : []),
  ];
}

export const TENSES: Tense[] = TENSES_BASE.map((t, idx) => ({
  ...t,
  practice: [...t.practice, ...(EXTRA_TENSE_PRACTICE[t.id] ?? []), ...tenseReviewQuestions(t, idx)],
  translations: [...t.translations, ...(EXTRA_TENSE_TRANSLATIONS[t.id] ?? [])],
}));

export interface Vocab {
  id: string;
  word: string;
  pos: string;
  ipa: string;
  meaning: string;
  topic: string;
  usage: string;
  example: string;
  exampleVi: string;
  mistake: string;
}

export const VOCAB_TOPICS = ["Công việc & văn phòng", "Content & Marketing", "Họp & giao tiếp", "Kinh doanh & khách hàng", ...EXTRA_VOCAB_TOPICS, ...CH_VOCAB_TOPICS];

const VOCAB_BASE: Vocab[] = [
  // Công việc & văn phòng
  { id: "deadline", word: "deadline", pos: "n", ipa: "/ˈdedlaɪn/", meaning: "hạn chót", topic: VOCAB_TOPICS[0]!, usage: "meet a deadline (kịp hạn), miss a deadline (trễ hạn), by the deadline (trước hạn)", example: "We need to meet the deadline for the campaign.", exampleVi: "Chúng ta cần kịp hạn chót của chiến dịch.", mistake: "Không nói 'reach the deadline' khi muốn nói kịp hạn; dùng meet." },
  { id: "submit", word: "submit", pos: "v", ipa: "/səbˈmɪt/", meaning: "nộp, gửi (hồ sơ/báo cáo)", topic: VOCAB_TOPICS[0]!, usage: "submit something to someone; submit a report/application", example: "Please submit the report to your manager by Friday.", exampleVi: "Hãy nộp báo cáo cho quản lý trước thứ Sáu.", mistake: "submit đi với to, không đi với for: submit it to me." },
  { id: "approve", word: "approve", pos: "v", ipa: "/əˈpruːv/", meaning: "phê duyệt", topic: VOCAB_TOPICS[0]!, usage: "approve a plan/request; approval (n): get approval from someone", example: "The director approved the new budget.", exampleVi: "Giám đốc đã phê duyệt ngân sách mới.", mistake: "approve of something = tán thành; approve something = phê duyệt chính thức." },
  { id: "schedule", word: "schedule", pos: "n/v", ipa: "/ˈskedʒuːl/", meaning: "lịch trình; lên lịch", topic: VOCAB_TOPICS[0]!, usage: "on schedule (đúng tiến độ), ahead of schedule (sớm hơn kế hoạch), schedule a meeting", example: "The project is ahead of schedule.", exampleVi: "Dự án đang sớm hơn kế hoạch.", mistake: "Đọc là /ˈskedʒuːl/ (Mỹ), không đọc 'sờ-ke-đun'." },
  { id: "assign", word: "assign", pos: "v", ipa: "/əˈsaɪn/", meaning: "giao việc, phân công", topic: VOCAB_TOPICS[0]!, usage: "assign a task to someone; be assigned to do something", example: "She was assigned to manage the fanpage.", exampleVi: "Cô ấy được phân công quản lý fanpage.", mistake: "assign to + người; không nói 'assign for someone'." },
  { id: "overtime", word: "overtime", pos: "n/adv", ipa: "/ˈoʊvərtaɪm/", meaning: "làm thêm giờ", topic: VOCAB_TOPICS[0]!, usage: "work overtime; overtime pay (lương tăng ca)", example: "The team worked overtime to finish the video.", exampleVi: "Đội đã làm thêm giờ để hoàn thành video.", mistake: "work overtime không có giới từ: không nói 'work in overtime'." },
  { id: "promotion", word: "promotion", pos: "n", ipa: "/prəˈmoʊʃn/", meaning: "thăng chức; chương trình khuyến mãi", topic: VOCAB_TOPICS[0]!, usage: "get a promotion (được thăng chức); run a promotion (chạy khuyến mãi)", example: "She got a promotion after one year.", exampleVi: "Cô ấy được thăng chức sau một năm.", mistake: "Hai nghĩa khác nhau theo ngữ cảnh; TOEIC hay bẫy cả hai." },
  { id: "resign", word: "resign", pos: "v", ipa: "/rɪˈzaɪn/", meaning: "từ chức, nghỉ việc", topic: VOCAB_TOPICS[0]!, usage: "resign from a position/company", example: "He resigned from his position last month.", exampleVi: "Anh ấy đã nghỉ việc tháng trước.", mistake: "resign from, không phải resign of." },
  { id: "candidate", word: "candidate", pos: "n", ipa: "/ˈkændɪdət/", meaning: "ứng viên", topic: VOCAB_TOPICS[0]!, usage: "a candidate for a position; qualified candidates", example: "We interviewed five candidates for the position.", exampleVi: "Chúng tôi đã phỏng vấn năm ứng viên cho vị trí này.", mistake: "candidate for + vị trí, không dùng candidate of." },
  { id: "workload", word: "workload", pos: "n", ipa: "/ˈwɜːrkloʊd/", meaning: "khối lượng công việc", topic: VOCAB_TOPICS[0]!, usage: "a heavy workload; reduce/share the workload", example: "Her workload increased during the campaign.", exampleVi: "Khối lượng việc của cô ấy tăng trong đợt chiến dịch.", mistake: "workload là danh từ không đếm được trong cách dùng thường." },
  { id: "colleague", word: "colleague", pos: "n", ipa: "/ˈkɑːliːɡ/", meaning: "đồng nghiệp", topic: VOCAB_TOPICS[0]!, usage: "a colleague of mine; work with colleagues", example: "My colleague helped me edit the video.", exampleVi: "Đồng nghiệp của tôi đã giúp tôi edit video.", mistake: "colleague là người cùng nơi làm; partner là đối tác." },
  { id: "department", word: "department", pos: "n", ipa: "/dɪˈpɑːrtmənt/", meaning: "phòng ban", topic: VOCAB_TOPICS[0]!, usage: "the marketing department; in the HR department", example: "She works in the marketing department.", exampleVi: "Cô ấy làm ở phòng marketing.", mistake: "in the department, không nói 'at department' khi nói nơi làm việc." },
  // Content & Marketing
  { id: "campaign", word: "campaign", pos: "n", ipa: "/kæmˈpeɪn/", meaning: "chiến dịch", topic: VOCAB_TOPICS[1]!, usage: "launch/run a campaign; an advertising campaign", example: "We will launch the campaign next Monday.", exampleVi: "Chúng ta sẽ ra mắt chiến dịch vào thứ Hai tới.", mistake: "launch a campaign, không nói 'open a campaign'." },
  { id: "audience", word: "audience", pos: "n", ipa: "/ˈɔːdiəns/", meaning: "khán giả, tệp người xem", topic: VOCAB_TOPICS[1]!, usage: "target audience (tệp mục tiêu); reach an audience", example: "Our target audience is women aged 25 to 35.", exampleVi: "Tệp mục tiêu của chúng ta là phụ nữ 25 đến 35 tuổi.", mistake: "audience là tập thể; một người xem là a viewer." },
  { id: "engagement", word: "engagement", pos: "n", ipa: "/ɪnˈɡeɪdʒmənt/", meaning: "mức độ tương tác", topic: VOCAB_TOPICS[1]!, usage: "engagement rate; increase/boost engagement", example: "Short videos boosted our engagement rate.", exampleVi: "Video ngắn đã tăng tỉ lệ tương tác của chúng ta.", mistake: "engagement còn nghĩa 'đính hôn'; trong marketing là tương tác." },
  { id: "content", word: "content", pos: "n", ipa: "/ˈkɑːntent/", meaning: "nội dung", topic: VOCAB_TOPICS[1]!, usage: "create/produce content; content creator", example: "She creates content for three fanpages.", exampleVi: "Cô ấy sáng tạo nội dung cho ba fanpage.", mistake: "content không đếm được: không nói 'contents' cho nội dung mạng xã hội." },
  { id: "brand", word: "brand", pos: "n", ipa: "/brænd/", meaning: "thương hiệu", topic: VOCAB_TOPICS[1]!, usage: "brand awareness (nhận diện thương hiệu); build a brand", example: "The campaign raised brand awareness.", exampleVi: "Chiến dịch đã tăng nhận diện thương hiệu.", mistake: "brand awareness là cụm cố định trong TOEIC/marketing." },
  { id: "advertise", word: "advertise", pos: "v", ipa: "/ˈædvərtaɪz/", meaning: "quảng cáo", topic: VOCAB_TOPICS[1]!, usage: "advertise a product; advertisement (n); advertising (n)", example: "They advertise the product on social media.", exampleVi: "Họ quảng cáo sản phẩm trên mạng xã hội.", mistake: "advertise là động từ; advertisement là danh từ đếm được." },
  { id: "promote", word: "promote", pos: "v", ipa: "/prəˈmoʊt/", meaning: "quảng bá; thăng chức (người)", topic: VOCAB_TOPICS[1]!, usage: "promote a product/event; be promoted to manager", example: "We promoted the event on the fanpage.", exampleVi: "Chúng ta đã quảng bá sự kiện trên fanpage.", mistake: "promote + sản phẩm = quảng bá; promote + người = thăng chức." },
  { id: "trend", word: "trend", pos: "n", ipa: "/trend/", meaning: "xu hướng", topic: VOCAB_TOPICS[1]!, usage: "a growing trend; follow trends; trending (adj)", example: "Short-form video is a growing trend.", exampleVi: "Video ngắn là xu hướng đang tăng.", mistake: "trending là tính từ; trend là danh từ." },
  { id: "follower", word: "follower", pos: "n", ipa: "/ˈfɑːloʊər/", meaning: "người theo dõi", topic: VOCAB_TOPICS[1]!, usage: "gain/attract followers; follower count", example: "The page gained ten thousand followers.", exampleVi: "Trang đã tăng mười nghìn người theo dõi.", mistake: "gain followers, không nói 'get more follow'." },
  { id: "caption", word: "caption", pos: "n", ipa: "/ˈkæpʃn/", meaning: "chú thích, dòng mô tả bài đăng", topic: VOCAB_TOPICS[1]!, usage: "write a caption; add captions to a video (phụ đề)", example: "Write a short caption with a question.", exampleVi: "Hãy viết caption ngắn kèm một câu hỏi.", mistake: "caption cho video là phụ đề; subtitle cũng là phụ đề phim." },
  { id: "strategy", word: "strategy", pos: "n", ipa: "/ˈstrætədʒi/", meaning: "chiến lược", topic: VOCAB_TOPICS[1]!, usage: "a marketing strategy; develop a strategy", example: "We need a clear content strategy.", exampleVi: "Chúng ta cần một chiến lược nội dung rõ ràng.", mistake: "strategy là kế hoạch dài hạn; tactic là cách làm cụ thể." },
  { id: "viral", word: "viral", pos: "adj", ipa: "/ˈvaɪrəl/", meaning: "lan truyền mạnh (viral)", topic: VOCAB_TOPICS[1]!, usage: "go viral; a viral video", example: "The video went viral overnight.", exampleVi: "Video đã viral chỉ sau một đêm.", mistake: "go viral là cụm cố định, không nói 'become viral' trong văn nói thường." },
  // Họp & giao tiếp
  { id: "agenda", word: "agenda", pos: "n", ipa: "/əˈdʒendə/", meaning: "chương trình nghị sự cuộc họp", topic: VOCAB_TOPICS[2]!, usage: "on the agenda; send out the agenda", example: "The budget is first on the agenda.", exampleVi: "Ngân sách là mục đầu tiên trong chương trình họp.", mistake: "agenda dùng số ít dù nhiều mục: the agenda is..." },
  { id: "postpone", word: "postpone", pos: "v", ipa: "/poʊstˈpoʊn/", meaning: "hoãn lại", topic: VOCAB_TOPICS[2]!, usage: "postpone something until/to a later time; postpone + V-ing", example: "He suggested postponing the deadline until Friday.", exampleVi: "Anh ấy đề xuất hoãn hạn chót đến thứ Sáu.", mistake: "postpone + V-ing, không dùng postpone to do." },
  { id: "discuss", word: "discuss", pos: "v", ipa: "/dɪˈskʌs/", meaning: "thảo luận", topic: VOCAB_TOPICS[2]!, usage: "discuss something with someone (không có about)", example: "We discussed the plan with the client.", exampleVi: "Chúng tôi đã thảo luận kế hoạch với khách hàng.", mistake: "Không nói 'discuss about the plan'; discuss đi thẳng tân ngữ." },
  { id: "suggest", word: "suggest", pos: "v", ipa: "/səɡˈdʒest/", meaning: "đề xuất, gợi ý", topic: VOCAB_TOPICS[2]!, usage: "suggest + V-ing; suggest that S + V", example: "She suggested changing the thumbnail.", exampleVi: "Cô ấy đề xuất đổi ảnh bìa video.", mistake: "Không nói 'suggest to change'; dùng suggest changing." },
  { id: "feedback", word: "feedback", pos: "n", ipa: "/ˈfiːdbæk/", meaning: "phản hồi, góp ý", topic: VOCAB_TOPICS[2]!, usage: "give/get feedback on something", example: "Please give me feedback on the draft.", exampleVi: "Hãy góp ý cho tôi về bản nháp.", mistake: "feedback không đếm được: không nói 'feedbacks'." },
  { id: "confirm", word: "confirm", pos: "v", ipa: "/kənˈfɜːrm/", meaning: "xác nhận", topic: VOCAB_TOPICS[2]!, usage: "confirm a booking/appointment; confirm that...", example: "Please confirm your attendance by email.", exampleVi: "Hãy xác nhận việc tham dự qua email.", mistake: "confirm + tân ngữ trực tiếp; confirmation là danh từ." },
  { id: "attend", word: "attend", pos: "v", ipa: "/əˈtend/", meaning: "tham dự", topic: VOCAB_TOPICS[2]!, usage: "attend a meeting/class/event (không có to)", example: "She will not attend the meeting next week.", exampleVi: "Cô ấy sẽ không tham dự cuộc họp tuần tới.", mistake: "Không nói 'attend to the meeting' khi nghĩa là tham dự." },
  { id: "present", word: "present", pos: "v", ipa: "/prɪˈzent/", meaning: "trình bày, thuyết trình", topic: VOCAB_TOPICS[2]!, usage: "present a plan/report to someone; presentation (n)", example: "He presented the results to the team.", exampleVi: "Anh ấy đã trình bày kết quả cho đội.", mistake: "present (động từ) nhấn âm hai; present (món quà/hiện tại) nhấn âm một." },
  { id: "proposal", word: "proposal", pos: "n", ipa: "/prəˈpoʊzl/", meaning: "đề xuất, bản đề xuất", topic: VOCAB_TOPICS[2]!, usage: "submit/make a proposal; a proposal for something", example: "We submitted a proposal for the new project.", exampleVi: "Chúng tôi đã nộp bản đề xuất cho dự án mới.", mistake: "proposal for + dự án; propose là động từ." },
  { id: "negotiate", word: "negotiate", pos: "v", ipa: "/nɪˈɡoʊʃieɪt/", meaning: "đàm phán, thương lượng", topic: VOCAB_TOPICS[2]!, usage: "negotiate with someone; negotiate a price/contract", example: "They negotiated a lower price with the supplier.", exampleVi: "Họ đã đàm phán giá thấp hơn với nhà cung cấp.", mistake: "negotiate with + người; negotiate + điều khoản." },
  { id: "announce", word: "announce", pos: "v", ipa: "/əˈnaʊns/", meaning: "thông báo, công bố", topic: VOCAB_TOPICS[2]!, usage: "announce something to someone; announcement (n)", example: "The company announced a new policy.", exampleVi: "Công ty đã công bố chính sách mới.", mistake: "announce + tân ngữ; không nói 'announce about'." },
  { id: "require", word: "require", pos: "v", ipa: "/rɪˈkwaɪər/", meaning: "yêu cầu, đòi hỏi", topic: VOCAB_TOPICS[2]!, usage: "require something; be required to do something", example: "Employees are required to wear uniforms.", exampleVi: "Nhân viên được yêu cầu mặc đồng phục.", mistake: "requirement là danh từ: meet the requirements." },
  // Kinh doanh & khách hàng
  { id: "customer", word: "customer", pos: "n", ipa: "/ˈkʌstəmər/", meaning: "khách hàng (mua hàng/dịch vụ)", topic: VOCAB_TOPICS[3]!, usage: "customer service; loyal customers", example: "Good customer service builds trust.", exampleVi: "Dịch vụ khách hàng tốt tạo dựng niềm tin.", mistake: "client là khách hàng dịch vụ chuyên nghiệp; customer là khách mua lẻ." },
  { id: "refund", word: "refund", pos: "n/v", ipa: "/ˈriːfʌnd/", meaning: "hoàn tiền; khoản hoàn", topic: VOCAB_TOPICS[3]!, usage: "request/get a refund; refund policy", example: "Customers can request a refund within thirty days.", exampleVi: "Khách hàng có thể yêu cầu hoàn tiền trong ba mươi ngày.", mistake: "a full refund = hoàn toàn bộ; partial refund = hoàn một phần." },
  { id: "discount", word: "discount", pos: "n", ipa: "/ˈdɪskaʊnt/", meaning: "giảm giá", topic: VOCAB_TOPICS[3]!, usage: "offer/give a discount; a 20% discount on something", example: "We offer a discount on bulk orders.", exampleVi: "Chúng tôi giảm giá cho đơn hàng số lượng lớn.", mistake: "a discount on + sản phẩm, không dùng discount for." },
  { id: "purchase", word: "purchase", pos: "v/n", ipa: "/ˈpɜːrtʃəs/", meaning: "mua; việc mua hàng", topic: VOCAB_TOPICS[3]!, usage: "purchase something; make a purchase; date of purchase", example: "Keep the receipt as proof of purchase.", exampleVi: "Giữ biên lai làm bằng chứng mua hàng.", mistake: "purchase trang trọng hơn buy, hay gặp trong TOEIC." },
  { id: "invoice", word: "invoice", pos: "n", ipa: "/ˈɪnvɔɪs/", meaning: "hóa đơn (thanh toán)", topic: VOCAB_TOPICS[3]!, usage: "send/issue an invoice; pay an invoice", example: "Please pay the invoice within seven days.", exampleVi: "Hãy thanh toán hóa đơn trong bảy ngày.", mistake: "invoice là hóa đơn yêu cầu thanh toán; receipt là biên lai đã trả." },
  { id: "budget", word: "budget", pos: "n", ipa: "/ˈbʌdʒɪt/", meaning: "ngân sách", topic: VOCAB_TOPICS[3]!, usage: "within budget; over budget; an advertising budget", example: "The campaign stayed within budget.", exampleVi: "Chiến dịch nằm trong ngân sách.", mistake: "within/over budget không có mạo từ." },
  { id: "revenue", word: "revenue", pos: "n", ipa: "/ˈrevənuː/", meaning: "doanh thu", topic: VOCAB_TOPICS[3]!, usage: "generate/increase revenue; annual revenue", example: "Online sales increased revenue this quarter.", exampleVi: "Bán hàng online đã tăng doanh thu quý này.", mistake: "revenue là doanh thu; profit là lợi nhuận sau chi phí." },
  { id: "contract", word: "contract", pos: "n", ipa: "/ˈkɑːntrækt/", meaning: "hợp đồng", topic: VOCAB_TOPICS[3]!, usage: "sign a contract; under contract", example: "Both sides signed the contract yesterday.", exampleVi: "Hai bên đã ký hợp đồng hôm qua.", mistake: "sign a contract, không nói 'make a contract' trong văn bản chính thức." },
  { id: "deliver", word: "deliver", pos: "v", ipa: "/dɪˈlɪvər/", meaning: "giao hàng; trình bày (bài nói)", topic: VOCAB_TOPICS[3]!, usage: "deliver goods to someone; deliver a presentation/speech", example: "The goods will be delivered on Friday.", exampleVi: "Hàng sẽ được giao vào thứ Sáu.", mistake: "delivery là danh từ: free delivery." },
  { id: "complaint", word: "complaint", pos: "n", ipa: "/kəmˈpleɪnt/", meaning: "khiếu nại, phàn nàn", topic: VOCAB_TOPICS[3]!, usage: "file/make a complaint; handle complaints", example: "We handle customer complaints within a day.", exampleVi: "Chúng tôi xử lý khiếu nại của khách trong một ngày.", mistake: "complain (v) about something; complaint (n)." },
  { id: "available", word: "available", pos: "adj", ipa: "/əˈveɪləbl/", meaning: "có sẵn; rảnh", topic: VOCAB_TOPICS[3]!, usage: "be available for something; available online", example: "The report is available on the website.", exampleVi: "Báo cáo có sẵn trên website.", mistake: "available đứng sau be: is available, không nói 'is availability'." },
  { id: "efficient", word: "efficient", pos: "adj", ipa: "/ɪˈfɪʃnt/", meaning: "hiệu quả (tiết kiệm thời gian/công sức)", topic: VOCAB_TOPICS[3]!, usage: "an efficient process/system; efficiently (adv)", example: "The new system is more efficient.", exampleVi: "Hệ thống mới hiệu quả hơn.", mistake: "efficient = làm tốt với ít nguồn lực; effective = đạt kết quả mong muốn." },
];

export const VOCAB: Vocab[] = [...VOCAB_BASE, ...EXTRA_VOCAB, ...CH_VOCAB, ...BANK3_VOCAB, ...BANK4_VOCAB, ...BANK5_VOCAB];

import part1Office from "./assets/photo-office.jpg";
import part1Cafe from "./assets/photo-cafe.jpg";
import part1Airport from "./assets/photo-airport.jpg";
import part1Audio1 from "./assets/part1-1.mp3";
import part1Audio2 from "./assets/part1-2.mp3";
import part1Audio3 from "./assets/part1-3.mp3";
import part2Audio1 from "./assets/part2-1.mp3";
import part2Audio2 from "./assets/part2-2.mp3";
import part2Audio3 from "./assets/part2-3.mp3";
import part2Audio4 from "./assets/part2-4.mp3";
import part3Audio1 from "./assets/part3-1.mp3";
import part4Audio1 from "./assets/part4-1.mp3";
import dictation1 from "./assets/dictation-1.mp3";
import dictation2 from "./assets/dictation-2.mp3";
import dictation3 from "./assets/dictation-3.mp3";
import dictation4 from "./assets/dictation-4.mp3";
import dictation5 from "./assets/dictation-5.mp3";
import dictation6 from "./assets/dictation-6.mp3";
import dictation7 from "./assets/dictation-7.mp3";
import dictation8 from "./assets/dictation-8.mp3";
import lecture1Audio1 from "./assets/lecture1-1.mp3";
import lecture1Audio2 from "./assets/lecture1-2.mp3";
import lecture1Audio3 from "./assets/lecture1-3.mp3";
import lecture1Audio4 from "./assets/lecture1-4.mp3";
import lecture2Audio1 from "./assets/lecture2-1.mp3";
import lecture2Audio2 from "./assets/lecture2-2.mp3";
import lecture2Audio3 from "./assets/lecture2-3.mp3";
import lecture2Audio4 from "./assets/lecture2-4.mp3";
import lecture3Audio1 from "./assets/lecture3-1.mp3";
import lecture3Audio2 from "./assets/lecture3-2.mp3";
import lecture3Audio3 from "./assets/lecture3-3.mp3";
import lecture3Audio4 from "./assets/lecture3-4.mp3";
import lecture4Audio1 from "./assets/lecture4-1.mp3";
import lecture4Audio2 from "./assets/lecture4-2.mp3";
import lecture4Audio3 from "./assets/lecture4-3.mp3";
import lecture4Audio4 from "./assets/lecture4-4.mp3";

export interface PartGroup {
  id: string;
  passage?: string;
  audio?: string;
  image?: string;
  imageAlt?: string;
  transcript?: string;
  questions: Mcq[];
}

export interface Part {
  id: string;
  num: number;
  name: string;
  vi: string;
  skill: "Nghe" | "Đọc";
  tip: string;
  groups: PartGroup[];
}

const PARTS_BASE: Part[] = [
  {
    id: "part1",
    num: 1,
    name: "Photographs",
    vi: "Nghe mô tả tranh",
    skill: "Nghe",
    tip: "Nhìn tranh trước, đoán người/vật và hành động chính. Nghe 4 câu mô tả, loại câu nhắc vật không có trong tranh hoặc sai hành động.",
    groups: [
      {
        id: "p1g1",
        image: part1Office,
        imageAlt: "Ảnh thật văn phòng: một phụ nữ trao tài liệu cho người đàn ông ngồi ở bàn",
        audio: part1Audio1,
        transcript:
          "A. A woman is handing a document to a man. B. A man is talking on the phone. C. The office is empty. D. A woman is watering the plants.",
        questions: [
          {
            q: "Chọn câu mô tả đúng nhất bức tranh.",
            options: [
              "A woman is handing a document to a man.",
              "A man is talking on the phone.",
              "The office is empty.",
              "A woman is watering the plants.",
            ],
            answer: 0,
            explain: "Người phụ nữ đang trao tài liệu cho người đàn ông ngồi ở bàn.",
          },
        ],
      },
      {
        id: "p1g2",
        image: part1Cafe,
        imageAlt: "Ảnh thật quán cà phê: nhân viên pha chế đang rót cà phê vào tách",
        audio: part1Audio2,
        transcript:
          "A. A customer is paying at the counter. B. A barista is pouring coffee into a cup. C. People are sitting outside the cafe. D. A man is cleaning the tables.",
        questions: [
          {
            q: "Chọn câu mô tả đúng nhất bức tranh.",
            options: [
              "A customer is paying at the counter.",
              "A barista is pouring coffee into a cup.",
              "People are sitting outside the cafe.",
              "A man is cleaning the tables.",
            ],
            answer: 1,
            explain: "Nhân viên pha chế đang rót cà phê vào tách sau quầy.",
          },
        ],
      },
      {
        id: "p1g3",
        image: part1Airport,
        imageAlt: "Ảnh thật sân bay: người phụ nữ kéo vali trắng đi trong hành lang nhà ga",
        audio: part1Audio3,
        transcript:
          "A. Passengers are boarding the plane. B. A woman is pulling a suitcase through the terminal. C. The suitcases are being loaded onto a truck. D. A pilot is walking through the airport.",
        questions: [
          {
            q: "Chọn câu mô tả đúng nhất bức tranh.",
            options: [
              "Passengers are boarding the plane.",
              "A woman is pulling a suitcase through the terminal.",
              "The suitcases are being loaded onto a truck.",
              "A pilot is walking through the airport.",
            ],
            answer: 1,
            explain: "Người phụ nữ đang kéo vali trắng đi trong hành lang nhà ga. Bẫy: không có máy bay, xe tải hay phi công trong ảnh.",
          },
        ],
      },
    ],
  },
  {
    id: "part2",
    num: 2,
    name: "Question-Response",
    vi: "Nghe câu hỏi, chọn câu đáp",
    skill: "Nghe",
    tip: "Bắt từ hỏi đầu câu (when/where/why/how). Loại đáp án trả lời sai loại thông tin hoặc lặp lại từ trong câu hỏi theo kiểu bẫy âm giống.",
    groups: [
      {
        id: "p2g1",
        audio: part2Audio1,
        transcript:
          "When will the new manager start working? A. In the marketing department. B. On Monday morning. C. Yes, she will.",
        questions: [
          {
            q: "Nghe câu hỏi và chọn câu đáp phù hợp nhất.",
            options: ["In the marketing department.", "On Monday morning.", "Yes, she will."],
            answer: 1,
            explain: "When hỏi thời gian → On Monday morning.",
          },
        ],
      },
      {
        id: "p2g2",
        audio: part2Audio2,
        transcript:
          "Could you send me the updated price list? A. Sure, I will email it this afternoon. B. The price is fifty dollars. C. I sent it last year.",
        questions: [
          {
            q: "Nghe câu hỏi và chọn câu đáp phù hợp nhất.",
            options: [
              "Sure, I will email it this afternoon.",
              "The price is fifty dollars.",
              "I sent it last year.",
            ],
            answer: 0,
            explain: "Lời nhờ gửi bảng giá → đồng ý và hẹn thời gian gửi.",
          },
        ],
      },
      {
        id: "p2g3",
        audio: part2Audio3,
        transcript:
          "Why was the meeting postponed? A. At three o'clock. B. In the main office. C. Because the director was sick.",
        questions: [
          {
            q: "Nghe câu hỏi và chọn câu đáp phù hợp nhất.",
            options: ["At three o'clock.", "In the main office.", "Because the director was sick."],
            answer: 2,
            explain: "Why hỏi lý do → Because the director was sick.",
          },
        ],
      },
      {
        id: "p2g4",
        audio: part2Audio4,
        transcript:
          "How often do you update the website? A. Twice a week. B. By email. C. Yesterday afternoon.",
        questions: [
          {
            q: "Nghe câu hỏi và chọn câu đáp phù hợp nhất.",
            options: ["Twice a week.", "By email.", "Yesterday afternoon."],
            answer: 0,
            explain: "How often hỏi tần suất → Twice a week.",
          },
        ],
      },
    ],
  },
  {
    id: "part3",
    num: 3,
    name: "Conversations",
    vi: "Nghe hội thoại",
    skill: "Nghe",
    tip: "Đọc trước 3 câu hỏi để biết cần nghe thông tin gì. Chú ý mốc thời gian và việc mỗi người sẽ làm tiếp theo.",
    groups: [
      {
        id: "p3g1",
        audio: part3Audio1,
        transcript:
          "Woman: Hi David, have you finished the design for the new product page? Man: Almost. I just need to add the customer reviews section, and it should be ready by Thursday. Woman: Great. The client wants to review it on Friday morning, so please send me the file before you leave on Thursday. Man: No problem. I will also prepare a short summary of the changes.",
        questions: [
          {
            q: "What is David working on?",
            options: ["A product page design", "A sales report", "A training schedule", "A customer survey"],
            answer: 0,
            explain: "David đang làm thiết kế trang sản phẩm mới.",
          },
          {
            q: "When will the design be ready?",
            options: ["Wednesday", "Thursday", "Friday", "Monday"],
            answer: 1,
            explain: "David nói bản thiết kế sẵn sàng vào thứ Năm.",
          },
          {
            q: "What will David also prepare?",
            options: ["A budget", "A summary of changes", "A client list", "A presentation room"],
            answer: 1,
            explain: "David sẽ chuẩn bị thêm bản tóm tắt các thay đổi.",
          },
        ],
      },
    ],
  },
  {
    id: "part4",
    num: 4,
    name: "Talks",
    vi: "Nghe bài nói ngắn",
    skill: "Nghe",
    tip: "Câu đầu thường cho biết mục đích bài nói. Nghe kỹ ngày giờ, địa điểm và việc người nghe cần làm.",
    groups: [
      {
        id: "p4g1",
        audio: part4Audio1,
        transcript:
          "Good morning, everyone. This is a reminder that the office will be closed next Monday for maintenance. Employees who need to work that day should contact their managers to arrange remote access. The IT team will send instructions by email on Friday. Thank you for your cooperation.",
        questions: [
          {
            q: "Why will the office be closed?",
            options: ["For a holiday", "For maintenance", "For a company trip", "For a training session"],
            answer: 1,
            explain: "Văn phòng đóng cửa để bảo trì (maintenance).",
          },
          {
            q: "What should employees do if they need to work that day?",
            options: [
              "Come to the office early",
              "Send an email on Monday",
              "Contact their managers",
              "Call the IT team",
            ],
            answer: 2,
            explain: "Nhân viên cần liên hệ quản lý để sắp xếp làm việc từ xa.",
          },
          {
            q: "When will the instructions be sent?",
            options: ["Monday", "Thursday", "Friday", "Next week"],
            answer: 2,
            explain: "Đội IT gửi hướng dẫn qua email vào thứ Sáu.",
          },
        ],
      },
    ],
  },
  {
    id: "part5",
    num: 5,
    name: "Incomplete Sentences",
    vi: "Điền từ vào câu",
    skill: "Đọc",
    tip: "Xác định chỗ trống cần loại từ gì, nhìn từ xung quanh, kiểm tra thì và sự hòa hợp chủ ngữ - động từ. Mỗi câu tối đa 30 giây.",
    groups: [
      {
        id: "p5g1",
        questions: [
          {
            q: "The new policy will take effect ___ the beginning of next month.",
            options: ["at", "on", "in", "by"],
            answer: 0,
            explain: "at the beginning of là cụm cố định.",
          },
          {
            q: "She is responsible ___ managing the fanpage content.",
            options: ["to", "for", "with", "of"],
            answer: 1,
            explain: "be responsible for + V-ing: chịu trách nhiệm về việc gì.",
          },
          {
            q: "The report must be submitted ___ Friday afternoon.",
            options: ["until", "by", "since", "during"],
            answer: 1,
            explain: "by + mốc thời gian = trước/trước hạn đó.",
          },
          {
            q: "Our team works ___ to meet every deadline.",
            options: ["efficient", "efficiency", "efficiently", "efficiencies"],
            answer: 2,
            explain: "Sau động từ works cần trạng từ efficiently.",
          },
          {
            q: "___ the heavy rain, the event was postponed.",
            options: ["Because", "Due to", "Although", "Despite of"],
            answer: 1,
            explain: "Due to + cụm danh từ (the heavy rain); Because cần mệnh đề.",
          },
          {
            q: "The manager asked us ___ the proposal before Monday.",
            options: ["review", "to review", "reviewing yesterday", "reviewed"],
            answer: 1,
            explain: "ask someone to do something.",
          },
        ],
      },
    ],
  },
  {
    id: "part6",
    num: 6,
    name: "Text Completion",
    vi: "Điền từ vào đoạn văn",
    skill: "Đọc",
    tip: "Đọc cả đoạn trước khi chọn, vì đáp án phụ thuộc ngữ cảnh câu trước và câu sau, nhất là câu nối ý.",
    groups: [
      {
        id: "p6g1",
        passage:
          "Dear team,\n\nStarting next month, our office will move to a new building near the city center. The new office has larger meeting rooms and a quiet area for focused work. (1) ___, parking will be limited, so we encourage everyone to use public transport.\n\nPlease pack your personal items by Friday. The IT team will move all computers over the weekend, and normal work will (2) ___ on Monday morning. If you have any questions, please contact the admin department.\n\nThank you for your (3) ___ during this change. A map of the new building is (4) ___ to this email.",
        questions: [
          {
            q: "(1) Chọn từ nối phù hợp nhất.",
            options: ["However", "Therefore", "For example", "Similarly"],
            answer: 0,
            explain: "Câu sau nêu mặt hạn chế trái với ưu điểm trước đó → However.",
          },
          {
            q: "(2) normal work will ___ on Monday morning.",
            options: ["resume", "resumes", "resumed yesterday", "resuming"],
            answer: 0,
            explain: "will + V gốc: resume (tiếp tục lại).",
          },
          {
            q: "(3) Thank you for your ___ during this change.",
            options: ["cooperate", "cooperation", "cooperative", "cooperates"],
            answer: 1,
            explain: "Sau your cần danh từ: cooperation (sự hợp tác).",
          },
          {
            q: "(4) A map of the new building is ___ to this email.",
            options: ["attached", "attach", "attaching", "attachment"],
            answer: 0,
            explain: "be attached to = được đính kèm vào. Cụm cố định trong email công việc.",
          },
        ],
      },
    ],
  },
  {
    id: "part7",
    num: 7,
    name: "Reading Comprehension",
    vi: "Đọc hiểu đoạn văn",
    skill: "Đọc",
    tip: "Đọc câu hỏi trước, gạch từ khóa, rồi quét đoạn văn tìm đúng vị trí thông tin. Câu suy luận phải dựa trên chi tiết trong bài.",
    groups: [
      {
        id: "p7g1",
        passage:
          "Sunrise Fitness Center will open its second branch in District 7 on March 15. To celebrate, new members who register before March 31 will receive a 30 percent discount on annual memberships. The new branch includes a swimming pool, a yoga studio, and personal training services. Current members of the District 1 branch can use both locations at no extra cost. For more information, visit our website or call the front desk.",
        questions: [
          {
            q: "When will the new branch open?",
            options: ["March 1", "March 15", "March 31", "April 15"],
            answer: 1,
            explain: "Chi nhánh mới mở ngày 15 tháng 3.",
          },
          {
            q: "Who can receive a 30 percent discount?",
            options: [
              "Current members",
              "Personal trainers",
              "New members who register before March 31",
              "Visitors to the website",
            ],
            answer: 2,
            explain: "Hội viên mới đăng ký trước 31/3 được giảm 30%.",
          },
          {
            q: "What is NOT mentioned as a facility of the new branch?",
            options: ["A swimming pool", "A yoga studio", "A sauna", "Personal training services"],
            answer: 2,
            explain: "Bài không nhắc phòng xông hơi (sauna).",
          },
          {
            q: "What can current District 1 members do?",
            options: [
              "Get a 30 percent discount",
              "Use both locations at no extra cost",
              "Register before March 31",
              "Call the front desk for a tour",
            ],
            answer: 1,
            explain: "Hội viên hiện tại dùng cả hai chi nhánh không thêm phí.",
          },
        ],
      },
    ],
  },
];

const EXTRA_GROUPS: Record<string, PartGroup[]> = {
  part1: [...EXTRA_PART1, ...CH_PART1, ...BANK2_PART1, ...BANK3P_PART1, ...BANK4P_PART1],
  part2: [...EXTRA_PART2, ...CH_PART2, ...BANK2_PART2, ...BANK3P_PART2, ...BANK4P_PART2],
  part3: [...EXTRA_PART3, ...CH_PART3, ...BANK2_PART3, ...BANK3P_PART3, ...BANK4P_PART3],
  part4: [...EXTRA_PART4, ...CH_PART4, ...BANK2_PART4, ...BANK3P_PART4, ...BANK4P_PART4],
  part5: [
    ...EXTRA_PART5,
    ...BANK2_PART5,
    ...BANK3P_PART5,
    ...GRAMMAR_LESSONS.flatMap((lesson) =>
      lesson.mini.map((question, i) => ({
        id: `${lesson.id}-mini-${i}`,
        questions: [question],
      })),
    ),
  ],
  part6: [...EXTRA_PART6, ...GRAMMAR_LESSONS.map((lesson) => lesson.passage6), ...BANK2_PART6, ...BANK3P_PART6, ...BANK4P_PART6],
  part7: [...EXTRA_PART7, ...EXTRA_PART7_MULTI, ...CH_PART7, ...BANK2_PART7, ...BANK3P_PART7, ...BANK4P_PART7],
};

// Đủ 200 câu đúng tỉ lệ đề TOEIC Listening & Reading thật:
// Part 1: 6, Part 2: 25, Part 3: 39, Part 4: 30, Part 5: 30, Part 6: 16, Part 7: 54.
// Xáo trộn đáp án in (Part 3-7) theo hạt giống cố định để vị trí đáp án đúng
// rải đều A/B/C/D như đề thật. Part 1-2 giữ nguyên thứ tự vì audio đọc A-D.
function balanceOptions(part: Part): Part {
  if (part.num <= 2) return part;
  let seed = part.num * 7919;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  return {
    ...part,
    groups: part.groups.map((group) => ({
      ...group,
      questions: group.questions.map((q) => {
        const order = q.options.map((_, i) => i);
        for (let i = order.length - 1; i > 0; i--) {
          const j = Math.floor(rand() * (i + 1));
          [order[i], order[j]] = [order[j]!, order[i]!];
        }
        return {
          ...q,
          options: order.map((i) => q.options[i]!),
          answer: order.indexOf(q.answer),
        };
      }),
    })),
  };
}

export const PARTS: Part[] = PARTS_BASE.map((part) =>
  balanceOptions({
    ...part,
    groups: [...part.groups, ...(EXTRA_GROUPS[part.id] ?? [])],
  }),
);

export const EXAM_COUNTS: Record<string, number> = {
  part1: 6,
  part2: 25,
  part3: 39,
  part4: 30,
  part5: 30,
  part6: 16,
  part7: 54,
};

export interface DictationItem {
  id: string;
  audio: string;
  text: string;
  meaning: string;
  focus: string;
  /** Chủ đề công sở TOEIC (taxonomy.ts). */
  topic?: string;
  /** Cấp A2/B1/B2. */
  level?: string;
  /** Accent + giọng, ví dụ "Mỹ · nữ". */
  accent?: string;
  /** Hội thoại: mã đoạn, tên đoạn, người nói, thứ tự câu trong đoạn. */
  conversationId?: string;
  conversationTitle?: string;
  speaker?: string;
  lineIndex?: number;
  totalLines?: number;
}

const DICTATION_BASE: DictationItem[] = [
  { id: "d1", audio: dictation1, text: "The marketing team will launch the campaign next Monday.", meaning: "Đội marketing sẽ ra mắt chiến dịch vào thứ Hai tới.", focus: "will + V; launch a campaign" },
  { id: "d2", audio: dictation2, text: "Please submit the report before the meeting starts.", meaning: "Hãy nộp báo cáo trước khi cuộc họp bắt đầu.", focus: "submit something; before + mệnh đề" },
  { id: "d3", audio: dictation3, text: "She has worked at this company for three years.", meaning: "Cô ấy đã làm ở công ty này được ba năm.", focus: "hiện tại hoàn thành + for" },
  { id: "d4", audio: dictation4, text: "The new policy takes effect at the beginning of next month.", meaning: "Chính sách mới có hiệu lực vào đầu tháng tới.", focus: "take effect; at the beginning of" },
  { id: "d5", audio: dictation5, text: "Customers can request a refund within thirty days of purchase.", meaning: "Khách hàng có thể yêu cầu hoàn tiền trong vòng ba mươi ngày kể từ khi mua.", focus: "request a refund; within + thời gian" },
  { id: "d6", audio: dictation6, text: "We are currently reviewing applications for the position.", meaning: "Chúng tôi hiện đang xem xét hồ sơ ứng tuyển cho vị trí này.", focus: "hiện tại tiếp diễn; application for" },
  { id: "d7", audio: dictation7, text: "The flight was delayed because of heavy rain.", meaning: "Chuyến bay bị hoãn vì mưa lớn.", focus: "bị động quá khứ; because of + danh từ" },
  { id: "d8", audio: dictation8, text: "He suggested postponing the deadline until Friday.", meaning: "Anh ấy đề xuất hoãn hạn chót đến thứ Sáu.", focus: "suggest + V-ing; until Friday" },
];

// Câu dictation đợt đầu chưa gắn nhãn: phân loại theo nội dung để lọc topic/cấp thống nhất.
const tagDictation = (item: DictationItem): DictationItem => ({
  ...item,
  topic: item.topic ?? classifyTopic(item.text),
  level: item.level ?? levelOfText(item.text),
  accent: item.accent ?? "TOEIC · nhiều accent",
});

const DICTATION_BEFORE_EXTENSION: DictationItem[] = [
  ...DICTATION_BASE.map(tagDictation),
  ...EXTRA_DICTATION.map(tagDictation),
  ...CH_DICTATION.map(tagDictation),
  ...NEW_DICTATION,
  ...NEW_DICTATION_2,
  ...NEW_DICTATION_3,
];

// Mỗi conversation được nối thêm 20 câu cùng tình huống (câu 6-25) để mỗi thẻ
// hội thoại có tối thiểu 25 câu như chị yêu cầu; audio dw1-dw1040 khớp thứ tự này.
let extensionAudioIndex = 0;
const DICTATION_EXTENSION_ITEMS: DictationItem[] = Object.entries(DICTATION_EXTENSION).flatMap(
  ([conversationId, lines]) => {
    const base = DICTATION_BEFORE_EXTENSION.find((d) => d.conversationId === conversationId);
    const accentBase = (base?.accent ?? "Mỹ · nữ").split(" · ")[0] ?? "Mỹ";
    return lines.map(([speaker, text, meaning, focus], i) => {
      const audio = DICTATION_EXTENSION_AUDIO[extensionAudioIndex] ?? "";
      extensionAudioIndex += 1;
      return {
        id: `dw${extensionAudioIndex}`,
        audio,
        text,
        meaning,
        focus,
        topic: base?.topic,
        level: base?.level,
        accent: `${accentBase} · ${speaker === "Woman" ? "nữ" : "nam"}`,
        conversationId,
        conversationTitle: base?.conversationTitle,
        speaker,
        lineIndex: i + 6,
        totalLines: 25,
      };
    });
  },
);

export const DICTATION: DictationItem[] = [
  ...DICTATION_BEFORE_EXTENSION.map((d) =>
    d.conversationId ? { ...d, totalLines: 25, speaker: d.speaker === "Nữ" ? "Woman" : d.speaker === "Nam" ? "Man" : d.speaker } : d,
  ),
  ...DICTATION_EXTENSION_ITEMS,
];

export interface LectureSegment {
  title: string;
  bullets: string[];
  subtitle: string;
  subtitleVi: string;
  audio: string;
}

export interface Lecture {
  id: string;
  chapter: string;
  title: string;
  vi: string;
  theory: string[];
  segments: LectureSegment[];
}

export const LECTURES: Lecture[] = [
  {
    id: "lecture-present-simple",
    chapter: "Ngữ pháp · Thì",
    title: "Present simple tense",
    vi: "Thì hiện tại đơn",
    theory: [
      "Dùng cho thói quen, lịch trình cố định và sự thật hiển nhiên.",
      "Khẳng định: S + V (he/she/it thêm -s/-es). Phủ định: do/does not + V. Câu hỏi: Do/Does + S + V?",
      "Dấu hiệu: always, usually, often, every day, on Mondays.",
      "Lỗi hay gặp: sau does/doesn't vẫn thêm -s vào động từ chính.",
    ],
    segments: [
      {
        title: "Khi nào dùng hiện tại đơn?",
        bullets: ["Thói quen: She writes content every day.", "Sự thật: The sun rises in the east."],
        subtitle:
          "Welcome to the present simple tense. We use this tense for habits, routines, and facts that are generally true. For example, she writes content every day, and the sun rises in the east.",
        subtitleVi: "Hiện tại đơn dùng cho thói quen, lịch trình và sự thật hiển nhiên.",
        audio: lecture1Audio1,
      },
      {
        title: "Công thức khẳng định",
        bullets: ["I/you/we/they + V gốc", "he/she/it + V-s/es: writes, watches, works"],
        subtitle:
          "The formula is simple. Use the base verb with I, you, we, and they. With he, she, and it, add s or es to the verb. She writes, he watches, it works.",
        subtitleVi: "Chủ ngữ he/she/it thì động từ thêm -s/-es.",
        audio: lecture1Audio2,
      },
      {
        title: "Phủ định với do/does not",
        bullets: ["S + do/does not + V gốc", "She doesn't write on Sundays."],
        subtitle:
          "For negative sentences, use do not or does not before the base verb. Notice that after does, the main verb returns to its base form. She does not write on Sundays, not she does not writes.",
        subtitleVi: "Sau does/doesn't, động từ chính trở về dạng gốc.",
        audio: lecture1Audio3,
      },
      {
        title: "Câu hỏi và luyện tập",
        bullets: ["Do/Does + S + V?", "Does she write every day?"],
        subtitle:
          "For questions, start with do or does, then the subject, then the base verb. Does she write every day? Now practice: make three sentences about your own daily routine.",
        subtitleVi: "Câu hỏi bắt đầu bằng Do/Does. Hãy tự đặt ba câu về thói quen của mình.",
        audio: lecture1Audio4,
      },
    ],
  },
  {
    id: "lecture-simple-vs-continuous",
    chapter: "Ngữ pháp · Thì",
    title: "Present simple vs continuous",
    vi: "Hiện tại đơn và hiện tại tiếp diễn",
    theory: [
      "Hiện tại đơn: thói quen/lịch trình. Hiện tại tiếp diễn: đang diễn ra quanh hiện tại.",
      "Tiếp diễn: am/is/are + V-ing.",
      "Dấu hiệu tiếp diễn: now, right now, at the moment, this week.",
      "Động từ trạng thái (know, want, need, believe) không dùng tiếp diễn.",
    ],
    segments: [
      {
        title: "Hai thì khác nhau ở đâu?",
        bullets: ["Đơn = thói quen", "Tiếp diễn = đang diễn ra"],
        subtitle:
          "Today we compare the present simple and the present continuous. The present simple describes routines. The present continuous describes actions happening right now or around now.",
        subtitleVi: "Hiện tại đơn nói thói quen; tiếp diễn nói việc đang diễn ra quanh hiện tại.",
        audio: lecture2Audio1,
      },
      {
        title: "Công thức tiếp diễn",
        bullets: ["am/is/are + V-ing", "I am editing a video now."],
        subtitle:
          "The present continuous formula is am, is, or are, plus the verb with ing. I am editing a video now. She is preparing a presentation this week.",
        subtitleVi: "Công thức: am/is/are + V-ing.",
        audio: lecture2Audio2,
      },
      {
        title: "Từ dấu hiệu",
        bullets: ["always/usually/every day → đơn", "now/at the moment → tiếp diễn"],
        subtitle:
          "Watch out for signal words. Always, usually, and every day point to the present simple. Now, right now, and at the moment point to the present continuous.",
        subtitleVi: "Nhìn từ dấu hiệu để chọn thì.",
        audio: lecture2Audio3,
      },
      {
        title: "Động từ trạng thái",
        bullets: ["know, want, need, believe", "I know the answer."],
        subtitle:
          "Some verbs describe states, not actions, so they rarely use the continuous form. Say I know the answer, not I am knowing the answer. The same goes for want, need, and believe.",
        subtitleVi: "Động từ trạng thái không dùng dạng tiếp diễn.",
        audio: lecture2Audio4,
      },
    ],
  },
  {
    id: "lecture-part5",
    chapter: "TOEIC · Part 5",
    title: "Part 5 strategy",
    vi: "Chiến thuật làm Part 5",
    theory: [
      "Bước 1: chỗ trống cần loại từ gì (danh/động/tính/trạng)?",
      "Bước 2: nhìn từ xung quanh chỗ trống để quyết định loại từ.",
      "Bước 3: kiểm tra thì qua từ dấu hiệu và hòa hợp chủ ngữ - động từ.",
      "Bước 4: đọc lại cả câu; mỗi câu tối đa 30 giây.",
    ],
    segments: [
      {
        title: "Bước 1: Cần loại từ gì?",
        bullets: ["Danh từ? Động từ?", "Tính từ? Trạng từ?"],
        subtitle:
          "In TOEIC Part five, each question is one sentence with a blank. Your first job is to decide what the blank needs: a noun, a verb, an adjective, or an adverb.",
        subtitleVi: "Việc đầu tiên: xác định chỗ trống cần loại từ gì.",
        audio: lecture3Audio1,
      },
      {
        title: "Bước 2: Nhìn từ xung quanh",
        bullets: ["a/the + danh từ", "trước danh từ thường là tính từ", "sau động từ thường là trạng từ"],
        subtitle:
          "Look at the words around the blank. After an article like a or the, you usually need a noun. Before a noun, you often need an adjective. After a verb, an adverb is common.",
        subtitleVi: "Từ xung quanh chỗ trống gợi ý loại từ cần điền.",
        audio: lecture3Audio2,
      },
      {
        title: "Bước 3: Thì và hòa hợp",
        bullets: ["yesterday/since/already → chọn thì", "chủ ngữ số ít/nhiều → chia động từ"],
        subtitle:
          "Next, check the verb tense. Signal words like yesterday, since, and already tell you which tense fits. Then check subject and verb agreement, singular or plural.",
        subtitleVi: "Kiểm tra thì qua từ dấu hiệu và sự hòa hợp chủ ngữ - động từ.",
        audio: lecture3Audio3,
      },
      {
        title: "Bước 4: Đọc lại và đi tiếp",
        bullets: ["Đọc cả câu với đáp án", "Tối đa 30 giây/câu"],
        subtitle:
          "Finally, read the whole sentence with your answer. If it sounds natural and the meaning is clear, move on. Do not spend more than thirty seconds on one question.",
        subtitleVi: "Đọc lại cả câu, nghe tự nhiên thì chuyển câu tiếp theo.",
        audio: lecture3Audio4,
      },
    ],
  },
  {
    id: "lecture-collocations",
    chapter: "Từ vựng · Cách dùng",
    title: "Work collocations",
    vi: "Cụm từ đi kèm trong công việc",
    theory: [
      "make: make a decision/plan/progress. do: do research/a task/business.",
      "take: take notes/a break/responsibility. meet: meet a deadline/expectations/a target.",
      "Học từ luôn kèm cụm đi với nó: meet a deadline, miss a deadline.",
    ],
    segments: [
      {
        title: "Collocation là gì?",
        bullets: ["Từ đi kèm tự nhiên với nhau", "Học theo cụm, không học từ lẻ"],
        subtitle:
          "Collocations are words that naturally go together. Learning them as chunks makes your English sound natural and helps you answer TOEIC questions faster.",
        subtitleVi: "Collocation là các từ đi kèm tự nhiên; học theo cụm giúp nói tự nhiên và làm TOEIC nhanh hơn.",
        audio: lecture4Audio1,
      },
      {
        title: "make và do",
        bullets: ["make a decision/plan/progress", "do research/a task/business"],
        subtitle:
          "Use make for creating or producing something: make a decision, make a plan, make progress. Use do for tasks and work: do research, do a task, do business.",
        subtitleVi: "make cho việc tạo ra; do cho công việc/nhiệm vụ.",
        audio: lecture4Audio2,
      },
      {
        title: "take và meet",
        bullets: ["take notes/a break/responsibility", "meet a deadline/expectations/a target"],
        subtitle:
          "Use take for actions like take notes, take a break, and take responsibility. Use meet for goals and deadlines: meet a deadline, meet expectations, meet a target.",
        subtitleVi: "take notes/break/responsibility; meet a deadline/target.",
        audio: lecture4Audio3,
      },
      {
        title: "Cách học từ mới",
        bullets: ["deadline → meet/miss a deadline", "Học cụm để dùng được ngay"],
        subtitle:
          "When you learn a new word, always learn its partner words too. Instead of only learning deadline, learn meet a deadline and miss a deadline. That is how vocabulary becomes usable.",
        subtitleVi: "Học từ mới luôn kèm từ đi cùng nó.",
        audio: lecture4Audio4,
      },
    ],
  },
];

export interface SoundItem {
  symbol: string;
  kind: "Nguyên âm" | "Phụ âm";
  example: string;
  exampleVi: string;
  tip: string;
}

export const SOUNDS: SoundItem[] = [
  { symbol: "/iː/", kind: "Nguyên âm", example: "sheep, team, meet", exampleVi: "con cừu, đội, gặp", tip: "Âm i dài, miệng kéo ngang như cười." },
  { symbol: "/ɪ/", kind: "Nguyên âm", example: "ship, sit, busy", exampleVi: "con tàu, ngồi, bận", tip: "Âm i ngắn, thả lỏng miệng. Phân biệt sheep /iː/ và ship /ɪ/." },
  { symbol: "/e/", kind: "Nguyên âm", example: "bed, send, deadline", exampleVi: "giường, gửi, hạn chót", tip: "Miệng mở vừa, âm ngắn gọn." },
  { symbol: "/æ/", kind: "Nguyên âm", example: "cat, plan, manager", exampleVi: "con mèo, kế hoạch, quản lý", tip: "Miệng mở rộng, âm giữa a và e." },
  { symbol: "/ɑː/", kind: "Nguyên âm", example: "car, start, market", exampleVi: "xe hơi, bắt đầu, thị trường", tip: "Âm a dài từ cổ họng." },
  { symbol: "/ɒ/", kind: "Nguyên âm", example: "job, office, top", exampleVi: "công việc, văn phòng, đầu", tip: "Âm o ngắn, môi tròn nhẹ." },
  { symbol: "/ɔː/", kind: "Nguyên âm", example: "call, more, report", exampleVi: "gọi, hơn, báo cáo", tip: "Âm o dài, môi tròn hơn /ɒ/." },
  { symbol: "/ʊ/", kind: "Nguyên âm", example: "book, good, put", exampleVi: "sách, tốt, đặt", tip: "Âm u ngắn, môi tròn thả lỏng." },
  { symbol: "/uː/", kind: "Nguyên âm", example: "food, new, move", exampleVi: "thức ăn, mới, di chuyển", tip: "Âm u dài, môi chu tròn." },
  { symbol: "/ʌ/", kind: "Nguyên âm", example: "cup, money, customer", exampleVi: "tách, tiền, khách hàng", tip: "Âm ơ ngắn nhưng mở miệng hơn, gần 'ă'." },
  { symbol: "/ɜː/", kind: "Nguyên âm", example: "work, learn, first", exampleVi: "làm việc, học, đầu tiên", tip: "Âm ơ dài, môi thả lỏng." },
  { symbol: "/ə/", kind: "Nguyên âm", example: "about, teacher, support", exampleVi: "về, giáo viên, hỗ trợ", tip: "Âm schwa: đọc nhẹ, ngắn, không nhấn." },
  { symbol: "/θ/", kind: "Phụ âm", example: "think, three, month", exampleVi: "nghĩ, ba, tháng", tip: "Đặt đầu lưỡi giữa hai hàm răng, thổi hơi, không rung giọng." },
  { symbol: "/ð/", kind: "Phụ âm", example: "this, that, together", exampleVi: "này, kia, cùng nhau", tip: "Giống /θ/ nhưng rung dây thanh." },
  { symbol: "/ʃ/", kind: "Phụ âm", example: "she, finish, schedule", exampleVi: "cô ấy, hoàn thành, lịch", tip: "Âm 's' cong lưỡi, môi chu nhẹ." },
  { symbol: "/tʃ/", kind: "Phụ âm", example: "chair, teach, lunch", exampleVi: "ghế, dạy, bữa trưa", tip: "Âm 'ch' bật hơi rõ." },
  { symbol: "/dʒ/", kind: "Phụ âm", example: "job, manager, enjoy", exampleVi: "việc, quản lý, thích", tip: "Âm 'gi' rung giọng, giống /tʃ/ nhưng có tiếng." },
  { symbol: "/ŋ/", kind: "Phụ âm", example: "sing, meeting, working", exampleVi: "hát, cuộc họp, đang làm", tip: "Âm 'ng' cuối từ, không bật thêm g." },
  { symbol: "/v/", kind: "Phụ âm", example: "video, every, review", exampleVi: "video, mỗi, xem lại", tip: "Răng trên chạm môi dưới, rung giọng. Khác /w/ chu môi." },
  { symbol: "/w/", kind: "Phụ âm", example: "work, week, website", exampleVi: "làm, tuần, trang web", tip: "Chu tròn môi rồi mở ra, không chạm răng." },
];

export interface SentencePattern {
  id: string;
  pattern: string;
  vi: string;
  example: string;
  exampleVi: string;
  build: { words: string[]; answer: string };
}

const SENTENCE_PATTERNS_BASE: SentencePattern[] = [
  {
    id: "svo",
    pattern: "S + V + O",
    vi: "Chủ ngữ + Động từ + Tân ngữ: mẫu câu cơ bản nhất.",
    example: "She writes content.",
    exampleVi: "Cô ấy viết content.",
    build: { words: ["content", "She", "writes"], answer: "She writes content." },
  },
  {
    id: "svc",
    pattern: "S + be + tính từ/danh từ",
    vi: "Nói trạng thái, nghề nghiệp, đặc điểm.",
    example: "The report is ready.",
    exampleVi: "Báo cáo đã sẵn sàng.",
    build: { words: ["ready", "The report", "is"], answer: "The report is ready." },
  },
  {
    id: "sv-adv",
    pattern: "S + V + trạng từ chỉ nơi chốn/thời gian",
    vi: "Thêm where/when ở cuối câu: nơi chốn trước, thời gian sau.",
    example: "We meet at the office every Monday.",
    exampleVi: "Chúng tôi họp ở văn phòng vào mỗi thứ Hai.",
    build: { words: ["every Monday", "We", "meet", "at the office"], answer: "We meet at the office every Monday." },
  },
  {
    id: "there-is",
    pattern: "There is/are + danh từ + nơi chốn",
    vi: "Nói có cái gì ở đâu.",
    example: "There are three meetings today.",
    exampleVi: "Hôm nay có ba cuộc họp.",
    build: { words: ["today", "There are", "three meetings"], answer: "There are three meetings today." },
  },
  {
    id: "want-to",
    pattern: "S + want/need + to V",
    vi: "Muốn/cần làm gì: sau want/need là to + động từ gốc.",
    example: "I need to finish the report.",
    exampleVi: "Tôi cần hoàn thành báo cáo.",
    build: { words: ["to finish", "I", "the report", "need"], answer: "I need to finish the report." },
  },
  {
    id: "because",
    pattern: "S + V + because + S + V",
    vi: "Nối lý do: because đứng trước mệnh đề đầy đủ.",
    example: "She stayed late because the deadline was near.",
    exampleVi: "Cô ấy ở lại muộn vì hạn chót đã gần.",
    build: { words: ["because", "She stayed late", "the deadline was near"], answer: "She stayed late because the deadline was near." },
  },
];

export const SENTENCE_PATTERNS: SentencePattern[] = [...SENTENCE_PATTERNS_BASE, ...EXTRA_PATTERNS];

export interface BasicWord {
  word: string;
  pos: string;
  meaning: string;
  example: string;
  exampleVi: string;
}

export const BASIC_WORDS: BasicWord[] = [
  { word: "work", pos: "v/n", meaning: "làm việc; công việc", example: "I work at a media company.", exampleVi: "Tôi làm việc ở một công ty truyền thông." },
  { word: "learn", pos: "v", meaning: "học", example: "She learns English every evening.", exampleVi: "Cô ấy học tiếng Anh mỗi tối." },
  { word: "meet", pos: "v", meaning: "gặp; họp", example: "We meet every Monday.", exampleVi: "Chúng tôi họp mỗi thứ Hai." },
  { word: "send", pos: "v", meaning: "gửi", example: "Please send me the file.", exampleVi: "Hãy gửi file cho tôi." },
  { word: "start", pos: "v", meaning: "bắt đầu", example: "The meeting starts at nine.", exampleVi: "Cuộc họp bắt đầu lúc chín giờ." },
  { word: "finish", pos: "v", meaning: "hoàn thành, kết thúc", example: "I finished the report.", exampleVi: "Tôi đã hoàn thành báo cáo." },
  { word: "busy", pos: "adj", meaning: "bận", example: "She is busy today.", exampleVi: "Hôm nay cô ấy bận." },
  { word: "ready", pos: "adj", meaning: "sẵn sàng", example: "The video is ready.", exampleVi: "Video đã sẵn sàng." },
  { word: "early", pos: "adj/adv", meaning: "sớm", example: "He arrives early.", exampleVi: "Anh ấy đến sớm." },
  { word: "late", pos: "adj/adv", meaning: "muộn, trễ", example: "Do not be late for the meeting.", exampleVi: "Đừng đến muộn cuộc họp." },
  { word: "office", pos: "n", meaning: "văn phòng", example: "Our office is near the center.", exampleVi: "Văn phòng của chúng tôi gần trung tâm." },
  { word: "team", pos: "n", meaning: "đội, nhóm", example: "Our team has five people.", exampleVi: "Đội của chúng tôi có năm người." },
  { word: "question", pos: "n", meaning: "câu hỏi", example: "I have a question.", exampleVi: "Tôi có một câu hỏi." },
  { word: "answer", pos: "n/v", meaning: "câu trả lời; trả lời", example: "Please answer the question.", exampleVi: "Hãy trả lời câu hỏi." },
  { word: "help", pos: "v/n", meaning: "giúp đỡ; sự giúp đỡ", example: "Can you help me?", exampleVi: "Bạn giúp tôi được không?" },
  { word: "important", pos: "adj", meaning: "quan trọng", example: "This meeting is important.", exampleVi: "Cuộc họp này quan trọng." },
];

export interface ListeningCloze {
  id: string;
  audio: string;
  sentence: string;
  blank: string;
  options: string[];
  answer: number;
  explain: string;
}

export const LISTENING_CLOZE: ListeningCloze[] = [
  {
    id: "lc1",
    audio: dictation1,
    sentence: "The marketing team will ___ the campaign next Monday.",
    blank: "launch",
    options: ["launch", "lunch", "learn", "leave"],
    answer: 0,
    explain: "launch a campaign = ra mắt chiến dịch. Nghe âm /lɔːntʃ/.",
  },
  {
    id: "lc2",
    audio: dictation2,
    sentence: "Please ___ the report before the meeting starts.",
    blank: "submit",
    options: ["submit", "support", "suppose", "select"],
    answer: 0,
    explain: "submit the report = nộp báo cáo.",
  },
  {
    id: "lc3",
    audio: dictation5,
    sentence: "Customers can request a ___ within thirty days of purchase.",
    blank: "refund",
    options: ["refund", "report", "reward", "record"],
    answer: 0,
    explain: "request a refund = yêu cầu hoàn tiền.",
  },
  {
    id: "lc4",
    audio: dictation7,
    sentence: "The flight was ___ because of heavy rain.",
    blank: "delayed",
    options: ["delayed", "deleted", "delivered", "decided"],
    answer: 0,
    explain: "was delayed = bị hoãn. Phân biệt delayed/delivered.",
  },
];

export const LISTENING_MEANING: { id: string; audio: string; options: string[]; answer: number; explain: string }[] = [
  {
    id: "lm1",
    audio: dictation3,
    options: [
      "Cô ấy đã làm ở công ty này ba năm.",
      "Cô ấy sẽ làm ở công ty này ba năm nữa.",
      "Cô ấy làm ở ba công ty khác nhau.",
      "Cô ấy nghỉ việc cách đây ba năm.",
    ],
    answer: 0,
    explain: "has worked ... for three years = đã làm được ba năm tới nay.",
  },
  {
    id: "lm2",
    audio: dictation6,
    options: [
      "Chúng tôi đã tuyển xong vị trí này.",
      "Chúng tôi đang xem xét hồ sơ cho vị trí này.",
      "Chúng tôi sẽ đăng tin tuyển dụng tuần sau.",
      "Ứng viên đang chờ phỏng vấn.",
    ],
    answer: 1,
    explain: "are currently reviewing applications = đang xem xét hồ sơ.",
  },
  {
    id: "lm3",
    audio: dictation8,
    options: [
      "Anh ấy đã nộp bài vào thứ Sáu.",
      "Anh ấy đề xuất hoãn hạn chót đến thứ Sáu.",
      "Hạn chót là thứ Sáu tuần trước.",
      "Anh ấy không đồng ý với hạn chót.",
    ],
    answer: 1,
    explain: "suggested postponing the deadline until Friday.",
  },
];

export interface SpeakingTask {
  id: string;
  kind: string;
  level: string;
  prompt: string;
  support: string[];
  sample: string;
  seconds: number;
}

const SPEAKING_TASKS_BASE: SpeakingTask[] = [
  {
    id: "sp1",
    kind: "Giới thiệu bản thân",
    level: "Cơ bản",
    prompt: "Giới thiệu tên, công việc và một sở thích của chị trong khoảng 30 giây.",
    support: ["My name is ...", "I work as a ...", "In my free time, I like ..."],
    sample: "My name is Anna. I work in marketing and content. In my free time, I like teaching and learning English.",
    seconds: 30,
  },
  {
    id: "sp2",
    kind: "Mô tả thói quen",
    level: "Cơ bản",
    prompt: "Nói về một ngày làm việc thường ngày của chị: bắt đầu lúc mấy giờ, làm gì, kết thúc khi nào.",
    support: ["I usually start work at ...", "In the morning, I ...", "After work, I ..."],
    sample: "I usually start work at eight thirty. In the morning, I check messages and write content. After work, I teach online and study English.",
    seconds: 45,
  },
  {
    id: "sp3",
    kind: "Mô tả tranh",
    level: "Trung cấp",
    prompt: "Nhìn tranh văn phòng ở Part 1 và mô tả: có ai, họ đang làm gì, ở đâu.",
    support: ["In the picture, there is/are ...", "A woman is ...", "In the background, ..."],
    sample: "In the picture, a woman is handing a document to a man in an office. The man is sitting at a desk with a computer. There is a large window in the background.",
    seconds: 45,
  },
  {
    id: "sp4",
    kind: "Nêu ý kiến",
    level: "Trung cấp",
    prompt: "Chị thích học tiếng Anh qua video hay qua sách hơn? Nêu lý do.",
    support: ["I prefer ... because ...", "For example, ...", "That is why ..."],
    sample: "I prefer learning English through videos because I can hear real pronunciation. For example, I repeat sentences after the speaker. That is why videos help me speak better.",
    seconds: 60,
  },
];

export const SPEAKING_TASKS: SpeakingTask[] = [...SPEAKING_TASKS_BASE, ...EXTRA_SPEAKING];

export interface WritingTask {
  id: string;
  kind: string;
  level: string;
  prompt: string;
  support: string[];
  minWords: number;
}

export const WRITING_TASKS: WritingTask[] = [
  {
    id: "wr1",
    kind: "Viết câu theo mẫu",
    level: "Cơ bản",
    prompt: "Viết 3 câu về thói quen hằng ngày của chị bằng thì hiện tại đơn (usually/often/every day).",
    support: ["I usually ...", "She/He ...-s ...", "We ... every day."],
    minWords: 15,
  },
  {
    id: "wr2",
    kind: "Viết email ngắn",
    level: "Cơ bản",
    prompt: "Viết email ngắn gửi quản lý: xin hoãn cuộc họp ngày mai sang thứ Sáu vì chị cần thêm thời gian chuẩn bị báo cáo.",
    support: ["Dear ...,", "I would like to postpone ...", "Thank you for your understanding."],
    minWords: 40,
  },
  {
    id: "wr3",
    kind: "Mô tả kế hoạch",
    level: "Trung cấp",
    prompt: "Viết đoạn ngắn về kế hoạch học tiếng Anh của chị trong 3 tháng tới: mục tiêu, cách học, thời gian mỗi ngày.",
    support: ["In the next three months, I will ...", "Every day, I plan to ...", "My goal is to ..."],
    minWords: 60,
  },
  {
    id: "wr4",
    kind: "Viết caption",
    level: "Trung cấp",
    prompt: "Viết caption tiếng Anh cho một video giới thiệu sản phẩm chăm sóc da, kèm một câu hỏi gợi tương tác.",
    support: ["Discover ...", "Perfect for ...", "What is your favorite ...?"],
    minWords: 25,
  },
];

export const READING_EXTRA: { passage: string; questions: Mcq[] } = {
  passage:
    "From: Lan Nguyen\nTo: All staff\nSubject: New working hours\n\nFrom next Monday, our office hours will change. We will start at 8:30 a.m. and finish at 5:30 p.m. Lunch break will be from 12:00 to 1:00. Teams that need to meet clients in the evening should inform their managers one day in advance. The new schedule will be tried for two months, and your feedback is welcome.",
  questions: [
    {
      q: "What time will work finish under the new schedule?",
      options: ["5:00 p.m.", "5:30 p.m.", "6:00 p.m.", "12:00 p.m."],
      answer: 1,
      explain: "Giờ kết thúc mới là 5:30 chiều.",
    },
    {
      q: "What should teams do if they meet clients in the evening?",
      options: [
        "Inform their managers one day in advance",
        "Skip the lunch break",
        "Send feedback after two months",
        "Start work at 8:30",
      ],
      answer: 0,
      explain: "Cần báo quản lý trước một ngày.",
    },
    {
      q: "The word 'tried' in the email is closest in meaning to:",
      options: ["tested", "finished", "cancelled", "announced"],
      answer: 0,
      explain: "will be tried for two months = sẽ được thử nghiệm hai tháng.",
    },
  ],
};

export interface LevelChapter {
  id: string;
  title: string;
  desc: string;
  target: string;
}

export interface LevelBook {
  id: string;
  title: string;
  level: string;
  desc: string;
  chapters: LevelChapter[];
}

export const LEVELS: LevelBook[] = [
  {
    id: "level1",
    title: "Cấp độ 1",
    level: "Pre-Intermediate",
    desc: "Sau nền tảng cơ bản: làm quen từng dạng bài TOEIC ở mức dễ, câu ngắn, từ vựng quen thuộc. Mỗi chương có mini-test và transcript/giải thích.",
    chapters: [
      { id: "l1-listening", title: "Listening: Part 1-4", desc: "Nghe mô tả tranh, câu hỏi-đáp, hội thoại ngắn, bài nói ngắn; transcript sau khi nộp bài.", target: "part1" },
      { id: "l1-grammar", title: "Grammar: Part 5-6", desc: "Loại từ, thì cơ bản, giới từ hay gặp; đáp án kèm giải thích từng câu.", target: "part5" },
      { id: "l1-reading", title: "Reading: Part 7", desc: "Đọc thông báo, email ngắn; tìm thông tin chi tiết trong bài.", target: "part7" },
      { id: "l1-vocab", title: "Từ vựng theo chủ đề", desc: "Từ/cụm công việc và content kèm cách dùng, ôn bằng flashcards.", target: "vocab" },
      { id: "l1-mini", title: "Mini-test cuối cấp độ 1", desc: "Đề trộn Listening + Reading mức Pre-Intermediate, có bảng điểm.", target: "mock" },
    ],
  },
  {
    id: "level2",
    title: "Cấp độ 2",
    level: "Intermediate",
    desc: "Nâng độ khó: hội thoại dài hơn, đoạn văn nhiều thông tin, ngữ pháp bẫy loại từ và thì. Chuẩn bị cho Practice Test đầy đủ 100 câu nghe + 100 câu đọc theo format TOEIC thật.",
    chapters: [
      { id: "l2-listening", title: "Listening nâng cao: Part 3-4", desc: "Hội thoại và bài nói nhiều chi tiết, câu hỏi suy luận ý người nói.", target: "part3" },
      { id: "l2-grammar", title: "Grammar nâng cao: Part 5-6", desc: "Câu nối đoạn văn, từ loại, mệnh đề quan hệ; giải thích chi tiết.", target: "part6" },
      { id: "l2-reading", title: "Reading nâng cao: Part 7", desc: "Đọc hiểu đoạn dài, câu hỏi NOT/EXCEPT và từ đồng nghĩa.", target: "part7" },
      { id: "l2-speaking-writing", title: "Speaking & Writing bổ trợ", desc: "Nói theo chủ đề và viết email/đoạn ngắn, chấm tự động.", target: "skills-speaking" },
      { id: "l2-practice", title: "Practice Test", desc: "Full test có giới hạn thời gian theo format TOEIC; tăng dần số câu tới đề đầy đủ.", target: "mock" },
    ],
  },
];

export interface WritingCoachTask {
  id: string;
  title: string;
  vi: string;
  time: string;
  guide: string[];
  brainstorm: string[];
  structures: string[];
  goodSample: string;
  weakSample: string;
  weakWhy: string;
  errors: string[];
  checklist: string[];
  finalTest: string;
}

export const WRITING_COACH: WritingCoachTask[] = [
  {
    id: "wc-picture",
    title: "Write a sentence based on a picture",
    vi: "Viết câu dựa trên tranh (kèm 2 từ cho sẵn)",
    time: "Khoảng 8 phút cho 5 câu trong đề thật; luyện 1 câu/1-2 phút",
    guide: [
      "Nhìn tranh: ai đang làm gì, ở đâu, có vật gì nổi bật.",
      "Dùng đủ 2 từ cho sẵn trong một câu hoàn chỉnh, có thể đổi dạng từ (số ít/nhiều, thì) nhưng không đổi loại từ.",
      "Ưu tiên thì hiện tại tiếp diễn cho hành động đang diễn ra trong tranh.",
    ],
    brainstorm: [
      "Chủ ngữ: a man / a woman / two people / some customers",
      "Hành động chính: is handing / are waiting / is pouring",
      "Chi tiết phụ: at a desk / in an office / near the window",
    ],
    structures: [
      "A woman is handing a document to a man at a desk.",
      "There are three people waiting in line at the counter.",
      "In the background, a plane is visible through the window.",
    ],
    goodSample:
      "Từ cho sẵn: woman / document → A woman is handing a document to a man sitting at a desk in an office.",
    weakSample: "Woman document office man desk.",
    weakWhy: "Chưa thành câu: thiếu động từ, thiếu mạo từ, không rõ ai làm gì.",
    errors: [
      "Quên dùng một trong hai từ cho sẵn.",
      "Thiếu mạo từ a/an/the trước danh từ số ít.",
      "Dùng sai thì: tranh đang diễn ra nhưng viết quá khứ đơn không lý do.",
    ],
    checklist: [
      "Đã dùng đủ 2 từ cho sẵn chưa?",
      "Câu có chủ ngữ và động từ chia đúng chưa?",
      "Có mạo từ và giới từ nơi chốn chưa?",
      "Câu có đúng với tranh không?",
    ],
    finalTest:
      "Nhìn tranh quán cà phê ở Part 1. Từ cho sẵn: barista / cup. Viết một câu mô tả tranh dùng đủ hai từ.",
  },
  {
    id: "wc-email",
    title: "Respond to a written request",
    vi: "Trả lời email/yêu cầu bằng văn bản",
    time: "Khoảng 10 phút cho 1 email trong đề thật",
    guide: [
      "Đọc email đề: người gửi hỏi/xin gì, cần trả lời mấy ý.",
      "Mở đầu chào và cảm ơn, thân bài trả lời đủ từng ý, kết bài lịch sự.",
      "Giữ giọng trang trọng vừa phải: Dear..., I would like to..., Please let me know...",
    ],
    brainstorm: [
      "Ý 1: trả lời trực tiếp câu hỏi chính",
      "Ý 2: bổ sung chi tiết (thời gian, địa điểm, lý do)",
      "Ý 3: đề xuất bước tiếp theo hoặc lời cảm ơn",
    ],
    structures: [
      "Thank you for your email regarding...",
      "I would like to confirm that...",
      "Please let me know if you need any further information.",
      "I look forward to hearing from you.",
    ],
    goodSample:
      "Dear Ms. Lee, Thank you for your email about the meeting. I would like to confirm that I can attend on Friday at 10 a.m. I will bring the updated report with me. Please let me know if you need anything else. Best regards, Anna",
    weakSample: "Hi, ok Friday fine. I bring report. Bye.",
    weakWhy: "Quá ngắn, thiếu chào hỏi trang trọng, sai ngữ pháp (I bring → I will bring), chưa trả lời đủ ý.",
    errors: [
      "Bỏ sót một ý trong email đề bài.",
      "Giọng quá thân mật: Hi, Thanks a lot, Bye trong email công việc.",
      "Quên lời kết và tên người gửi.",
    ],
    checklist: [
      "Đã trả lời đủ các ý đề bài hỏi chưa?",
      "Có chào mở đầu và lời kết lịch sự chưa?",
      "Thì và mạo từ có đúng không?",
      "Độ dài khoảng 80-120 từ chưa?",
    ],
    finalTest:
      "Email đề: 'Dear team, our training session will move to next Tuesday. Please reply to confirm you can attend and tell me one topic you want to learn.' Viết email trả lời xác nhận tham dự và nêu một chủ đề muốn học.",
  },
  {
    id: "wc-essay",
    title: "Write an opinion essay",
    vi: "Viết bài luận nêu quan điểm",
    time: "Khoảng 30 phút trong đề thật; luyện bản ngắn 150-200 từ trước",
    guide: [
      "Chọn một phía rõ ràng ngay từ mở bài, không đứng giữa.",
      "Thân bài 2 đoạn: mỗi đoạn một lý do + ví dụ cụ thể.",
      "Kết bài nhắc lại quan điểm bằng cách diễn đạt khác.",
    ],
    brainstorm: [
      "Quan điểm: I agree / I disagree / I prefer...",
      "Lý do 1 + ví dụ từ công việc/học tập của mình",
      "Lý do 2 + ví dụ; có thể nhắc ý kiến trái chiều rồi phản biện ngắn",
    ],
    structures: [
      "In my opinion, ... because ...",
      "First of all, ... For example, ...",
      "In addition, ...",
      "In conclusion, I believe that ...",
    ],
    goodSample:
      "In my opinion, learning English online is more convenient than attending a class. First of all, learners can study anytime. For example, I practice listening for twenty minutes every evening after work. In addition, online courses are usually cheaper. In conclusion, I believe online learning is a practical choice for busy people.",
    weakSample:
      "English online good. Class also good. Many people learn. I like both. Money time important.",
    weakWhy: "Không có quan điểm rõ, câu cụt, thiếu từ nối và ví dụ, lỗi mạo từ/chia động từ.",
    errors: [
      "Không chọn phía, viết cả hai phía đều tốt.",
      "Liệt kê lý do mà không có ví dụ.",
      "Lặp nguyên văn câu đề bài ở mở bài.",
    ],
    checklist: [
      "Quan điểm đã rõ ở mở bài chưa?",
      "Mỗi đoạn thân bài có lý do + ví dụ chưa?",
      "Có từ nối First/In addition/In conclusion chưa?",
      "Kết bài có nhắc lại quan điểm chưa?",
    ],
    finalTest:
      "Đề: 'Do you agree or disagree with the following statement? Working from home is better than working in an office.' Viết bài luận ngắn nêu quan điểm của chị với hai lý do và ví dụ.",
  },
];
