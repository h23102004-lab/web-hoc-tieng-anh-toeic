// Bài giảng Cấu trúc câu cơ bản: giải thích kỹ + bài tập ngay sau mỗi phần nhỏ.
// Nội dung tự biên soạn; audio ví dụ thu cố định trong sentenceAudio.ts.

export type ExerciseKind = "build" | "choice" | "fill" | "fix" | "translate" | "listen";

export interface LessonExercise {
  id: string;
  kind: ExerciseKind;
  label: string;
  prompt: string;
  options?: string[];
  answer?: number;
  accept?: string[];
  words?: string[];
  audioKey?: string;
  correctText: string;
  explain: string;
}

export interface SentenceSection {
  id: string;
  title: string;
  formula: string;
  when: string[];
  parts: { label: string; desc: string }[];
  examples: { en: string; vi: string; audioKey: string; note: string }[];
  mistakes: { wrong: string; right: string; note: string }[];
  compare: { title: string; rows: { a: string; b: string; note: string }[] };
  exercises: LessonExercise[];
}

export const SENTENCE_SECTIONS: SentenceSection[] = [
  {
    id: "svo",
    title: "1 · S + V + O — ai làm gì",
    formula: "S (chủ ngữ) + V (động từ) + O (tân ngữ)",
    when: [
      "Dùng khi nói một hành động: ai/cái gì làm gì, tác động lên ai/cái gì. Đây là khung xương của phần lớn câu tiếng Anh.",
      "Động từ V chia theo thì và chủ ngữ: thói quen hiện tại thêm -s/-es với he/she/it; việc đã xong dùng dạng quá khứ (sent, wrote).",
      "Tân ngữ O trả lời câu hỏi “làm gì? / làm cho ai?” và đứng ngay sau động từ, không chen trạng từ vào giữa V và O.",
    ],
    parts: [
      { label: "S — Chủ ngữ", desc: "Người/vật thực hiện hành động: I, she, the team, customers…" },
      { label: "V — Động từ", desc: "Hành động: write, send, love… Chia theo chủ ngữ và thời gian." },
      { label: "O — Tân ngữ", desc: "Đối tượng chịu tác động: content, the report, this product…" },
    ],
    examples: [
      { en: "She writes content every day.", vi: "Cô ấy viết content mỗi ngày.", audioKey: "s1e1", note: "She (S) + writes (V, thêm -s) + content (O)." },
      { en: "The team sent the report yesterday.", vi: "Đội đã gửi báo cáo hôm qua.", audioKey: "s1e2", note: "sent là quá khứ của send vì có yesterday." },
      { en: "I need a new laptop.", vi: "Tôi cần một chiếc laptop mới.", audioKey: "s1e3", note: "need cũng là động từ thường, đi thẳng với tân ngữ." },
      { en: "Customers love this product.", vi: "Khách hàng thích sản phẩm này.", audioKey: "s1e4", note: "Chủ ngữ số nhiều nên love không thêm -s." },
    ],
    mistakes: [
      { wrong: "She write content every day.", right: "She writes content every day.", note: "Chủ ngữ she là ngôi thứ ba số ít, động từ hiện tại phải thêm -s." },
      { wrong: "She content every day.", right: "She writes content every day.", note: "Tiếng Việt có thể lược động từ trong nói nhanh, tiếng Anh thì không: câu luôn cần V." },
      { wrong: "I very like this product.", right: "I really like this product.", note: "very không đứng trước động từ thường; dùng really để nhấn mạnh." },
    ],
    compare: {
      title: "Dễ nhầm: động từ thường và be",
      rows: [
        { a: "She writes content.", b: "She is busy.", note: "Có hành động → dùng động từ thường. Chỉ nói trạng thái → dùng be + tính từ (phần 2)." },
        { a: "He works hard.", b: "He is hard-working.", note: "hard là trạng từ bổ nghĩa cho works; hard-working là tính từ sau be." },
      ],
    },
    exercises: [
      { id: "s1x1", kind: "build", label: "Ghép câu", prompt: "Ghép thành câu đúng: “Cô ấy gửi email cho khách hàng.”", words: ["emails", "She", "to clients", "sends"], correctText: "She sends emails to clients.", explain: "Thứ tự S + V + O: She + sends + emails, cụm to clients đứng cuối." },
      { id: "s1x2", kind: "choice", label: "Chọn đáp án", prompt: "The manager ___ the plan every Monday.", options: ["review", "reviews", "reviewing", "is review"], answer: 1, correctText: "reviews", explain: "Chủ ngữ số ít the manager + thói quen every Monday → reviews." },
      { id: "s1x3", kind: "fill", label: "Điền từ", prompt: "She ___ content for three fanpages. (write)", accept: ["writes"], correctText: "writes", explain: "She là ngôi thứ ba số ít nên write → writes." },
      { id: "s1x4", kind: "fix", label: "Sửa lỗi", prompt: "Câu sai: “He send the file yesterday.” Viết lại câu đúng.", accept: ["He sent the file yesterday", "He sent the file yesterday."], correctText: "He sent the file yesterday.", explain: "yesterday báo quá khứ: send → sent, không giữ dạng gốc." },
      { id: "s1x5", kind: "translate", label: "Dịch Việt → Anh", prompt: "Đội của tôi gửi báo cáo mỗi thứ Sáu.", accept: ["My team sends a report every Friday", "My team sends the report every Friday", "My team sends reports every Friday"], correctText: "My team sends a report every Friday.", explain: "the team/my team là chủ ngữ số ít → sends; every Friday đứng cuối câu." },
      { id: "s1x6", kind: "listen", label: "Nghe chọn nghĩa", prompt: "Nghe câu rồi chọn nghĩa đúng.", audioKey: "s1e3", options: ["Tôi cần một chiếc laptop mới.", "Tôi đã mua một chiếc laptop mới.", "Laptop của tôi còn mới."], answer: 0, correctText: "Tôi cần một chiếc laptop mới.", explain: "need = cần; câu chưa nói đã mua." },
    ],
  },
  {
    id: "be-adj",
    title: "2 · S + be + tính từ/danh từ — trạng thái, nghề nghiệp",
    formula: "S + am/is/are + tính từ · S + am/is/are + a/an + danh từ nghề nghiệp",
    when: [
      "Dùng khi không có hành động mà nói trạng thái, cảm xúc, tính chất: busy, ready, happy, important.",
      "Nói nghề nghiệp/vai trò thì sau be là danh từ và thường có a/an: She is a content writer.",
      "Nói nơi chốn cũng dùng be: We are at the office. Quá khứ của be là was (số ít) / were (số nhiều).",
    ],
    parts: [
      { label: "I → am", desc: "I am ready. (Tôi đã sẵn sàng.)" },
      { label: "He/She/It → is", desc: "The report is ready. (Báo cáo đã sẵn sàng.)" },
      { label: "We/You/They → are", desc: "They are happy. (Họ vui.)" },
      { label: "Sau be", desc: "Tính từ (busy), danh từ có a/an (a teacher) hoặc cụm nơi chốn (at home)." },
    ],
    examples: [
      { en: "The report is ready.", vi: "Báo cáo đã sẵn sàng.", audioKey: "s2e1", note: "ready là tính từ, không cần a/an phía trước." },
      { en: "She is a content writer.", vi: "Cô ấy là người viết content.", audioKey: "s2e2", note: "Nghề nghiệp là danh từ số ít nên có a." },
      { en: "We are at the office now.", vi: "Bây giờ chúng tôi đang ở văn phòng.", audioKey: "s2e3", note: "be + nơi chốn: at the office." },
      { en: "They are happy with the result.", vi: "Họ hài lòng với kết quả.", audioKey: "s2e4", note: "happy with = hài lòng với." },
    ],
    mistakes: [
      { wrong: "She happy today.", right: "She is happy today.", note: "Tiếng Việt nói “Cô ấy vui” không cần động từ; tiếng Anh bắt buộc có be trước tính từ." },
      { wrong: "She is writes content.", right: "She writes content.", note: "Đã có động từ thường writes thì không thêm is phía trước (trừ khi là is writing = đang viết)." },
      { wrong: "I is busy now.", right: "I am busy now.", note: "I luôn đi với am, không đi với is." },
      { wrong: "He is teacher.", right: "He is a teacher.", note: "Danh từ nghề nghiệp số ít cần a/an." },
    ],
    compare: {
      title: "Dễ nhầm: be + tính từ và động từ thường",
      rows: [
        { a: "She is busy.", b: "She works hard.", note: "busy là tính từ nên cần is; works là động từ nên đứng một mình." },
        { a: "The video is ready.", b: "The video is a short clip.", note: "ready (tính từ) không có a; clip (danh từ) phải có a." },
      ],
    },
    exercises: [
      { id: "s2x1", kind: "build", label: "Ghép câu", prompt: "Ghép thành câu đúng: “Hôm nay cô ấy bận.”", words: ["busy", "She", "today", "is"], correctText: "She is busy today.", explain: "S + be + tính từ: She + is + busy, today ở cuối." },
      { id: "s2x2", kind: "choice", label: "Chọn đáp án", prompt: "We ___ ready for the meeting.", options: ["is", "am", "are", "be"], answer: 2, correctText: "are", explain: "We đi với are." },
      { id: "s2x3", kind: "fill", label: "Điền từ", prompt: "He is ___ honest person. (a/an)", accept: ["an"], correctText: "an", explain: "honest bắt đầu bằng âm nguyên âm /ɒ/ (h câm) nên dùng an." },
      { id: "s2x4", kind: "fix", label: "Sửa lỗi", prompt: "Câu sai: “She a designer.” Viết lại câu đúng.", accept: ["She is a designer", "She is a designer."], correctText: "She is a designer.", explain: "Thiếu be: She + is + a designer." },
      { id: "s2x5", kind: "translate", label: "Dịch Việt → Anh", prompt: "Bài thuyết trình đã sẵn sàng.", accept: ["The presentation is ready", "The presentation is ready."], correctText: "The presentation is ready.", explain: "Chủ ngữ số ít → is; ready là tính từ nên không có a." },
      { id: "s2x6", kind: "listen", label: "Nghe chọn nghĩa", prompt: "Nghe câu rồi chọn nghĩa đúng.", audioKey: "s2e2", options: ["Cô ấy là người viết content.", "Cô ấy đang viết content.", "Cô ấy thích viết content."], answer: 0, correctText: "Cô ấy là người viết content.", explain: "is a content writer nói nghề nghiệp, không phải hành động đang diễn ra." },
    ],
  },
  {
    id: "adv-place-time",
    title: "3 · S + V + nơi chốn + thời gian — ở đâu, khi nào",
    formula: "S + V + (O) + nơi chốn (where) + thời gian (when)",
    when: [
      "Thêm thông tin ở đâu/khi nào ở cuối câu. Thứ tự chuẩn: nơi chốn trước, thời gian sau — ngược với thói quen nói tiếng Việt.",
      "Trạng từ cách thức (carefully, quickly) đứng trước cụm nơi chốn: She works carefully at home.",
      "Trạng từ tần suất (always, usually, often) đứng trước động từ thường nhưng sau be: He usually checks email. / She is usually busy.",
    ],
    parts: [
      { label: "at + giờ/điểm", desc: "at 7 p.m., at the office, at home" },
      { label: "on + ngày", desc: "on Friday, on Monday morning" },
      { label: "in + tháng/năm/buổi", desc: "in June, in 2027, in the morning" },
      { label: "every + thời gian", desc: "every day, every Monday — không thêm giới từ phía trước." },
    ],
    examples: [
      { en: "We meet at the office every Monday.", vi: "Chúng tôi họp ở văn phòng vào mỗi thứ Hai.", audioKey: "s3e1", note: "Nơi chốn at the office đứng trước thời gian every Monday." },
      { en: "She works carefully at home in the morning.", vi: "Buổi sáng cô ấy làm việc cẩn thận ở nhà.", audioKey: "s3e2", note: "Cách thức carefully → nơi chốn at home → thời gian in the morning." },
      { en: "The class starts at seven on Friday.", vi: "Lớp học bắt đầu lúc bảy giờ vào thứ Sáu.", audioKey: "s3e3", note: "at + giờ, on + ngày trong tuần." },
      { en: "He usually checks email before work.", vi: "Anh ấy thường kiểm tra email trước giờ làm.", audioKey: "s3e4", note: "usually đứng trước động từ thường checks." },
    ],
    mistakes: [
      { wrong: "We meet every Monday at the office.", right: "We meet at the office every Monday.", note: "Không sai ngữ pháp tuyệt đối nhưng thứ tự chuẩn nơi chốn → thời gian nghe tự nhiên hơn và là đáp án TOEIC mong đợi." },
      { wrong: "I go to office every day.", right: "I go to the office every day.", note: "office là nơi chốn xác định, cần the: go to the office." },
      { wrong: "He checks usually email.", right: "He usually checks email.", note: "usually đứng trước động từ thường, không chen giữa V và O." },
      { wrong: "The meeting is in Monday.", right: "The meeting is on Monday.", note: "Ngày trong tuần dùng on, không dùng in." },
    ],
    compare: {
      title: "Dễ nhầm: at / on / in",
      rows: [
        { a: "at 7 p.m. · at the office", b: "on Friday · in June", note: "at cho giờ và điểm nơi chốn; on cho ngày; in cho tháng/năm/buổi." },
        { a: "She is usually busy.", b: "She usually works late.", note: "Tần suất sau be, trước động từ thường." },
      ],
    },
    exercises: [
      { id: "s3x1", kind: "build", label: "Ghép câu", prompt: "Ghép đúng thứ tự nơi chốn → thời gian: “Chúng tôi học ở thư viện vào buổi tối.”", words: ["in the evening", "We", "at the library", "study"], correctText: "We study at the library in the evening.", explain: "S + V + nơi chốn (at the library) + thời gian (in the evening)." },
      { id: "s3x2", kind: "choice", label: "Chọn đáp án", prompt: "The workshop starts ___ nine o'clock.", options: ["in", "on", "at", "every"], answer: 2, correctText: "at", explain: "Giờ cụ thể dùng at." },
      { id: "s3x3", kind: "fill", label: "Điền từ", prompt: "We have a meeting ___ Friday morning. (at/on/in)", accept: ["on"], correctText: "on", explain: "Friday morning là ngày + buổi nên dùng on." },
      { id: "s3x4", kind: "fix", label: "Sửa lỗi", prompt: "Câu sai: “She usually is late.” Viết lại câu đúng.", accept: ["She is usually late", "She is usually late."], correctText: "She is usually late.", explain: "Trạng từ tần suất đứng sau be: is usually late." },
      { id: "s3x5", kind: "translate", label: "Dịch Việt → Anh", prompt: "Tôi làm việc ở nhà vào thứ Bảy.", accept: ["I work at home on Saturday", "I work at home on Saturdays"], correctText: "I work at home on Saturday.", explain: "at home (không có the), on Saturday; nơi chốn trước thời gian." },
      { id: "s3x6", kind: "listen", label: "Nghe chọn nghĩa", prompt: "Nghe câu rồi chọn nghĩa đúng.", audioKey: "s3e1", options: ["Chúng tôi họp ở văn phòng vào mỗi thứ Hai.", "Chúng tôi họp ở nhà vào mỗi thứ Hai.", "Chúng tôi họp ở văn phòng vào mỗi thứ Sáu."], answer: 0, correctText: "Chúng tôi họp ở văn phòng vào mỗi thứ Hai.", explain: "at the office = ở văn phòng; every Monday = mỗi thứ Hai." },
    ],
  },
  {
    id: "there-is",
    title: "4 · There is/are — có cái gì ở đâu",
    formula: "There is + danh từ số ít/không đếm được · There are + danh từ số nhiều + nơi chốn/thời gian",
    when: [
      "Dùng để giới thiệu sự tồn tại, nhất là khi nhắc tới một thứ lần đầu: There is a meeting at 9 a.m.",
      "Động từ is/are chia theo danh từ đứng ngay sau nó, không chia theo chữ there.",
      "Phủ định: There isn't/aren't… Câu hỏi: Is/Are there…? Quá khứ: There was/were…",
    ],
    parts: [
      { label: "There is + số ít", desc: "There is a problem. / There is some water." },
      { label: "There are + số nhiều", desc: "There are three meetings today." },
      { label: "+ nơi chốn/thời gian", desc: "…on the table, …in the store, …today." },
    ],
    examples: [
      { en: "There is a meeting at nine.", vi: "Có một cuộc họp lúc chín giờ.", audioKey: "s4e1", note: "a meeting số ít → is." },
      { en: "There are three meetings today.", vi: "Hôm nay có ba cuộc họp.", audioKey: "s4e2", note: "three meetings số nhiều → are." },
      { en: "There is some water on the table.", vi: "Có ít nước trên bàn.", audioKey: "s4e3", note: "water không đếm được → is." },
      { en: "There are many customers in the store.", vi: "Có nhiều khách hàng trong cửa hàng.", audioKey: "s4e4", note: "many + danh từ số nhiều → are." },
    ],
    mistakes: [
      { wrong: "There is three meetings today.", right: "There are three meetings today.", note: "Danh từ sau là số nhiều nên phải dùng are." },
      { wrong: "There have a meeting at nine.", right: "There is a meeting at nine.", note: "“Có” chỉ sự tồn tại dùng there is/are, không dùng there have." },
      { wrong: "There are a lot of informations.", right: "There is a lot of information.", note: "information không đếm được, không thêm -s và đi với is." },
    ],
    compare: {
      title: "Dễ nhầm: there is và it is / have",
      rows: [
        { a: "There is a book on the desk.", b: "It is on the desk.", note: "There is giới thiệu thứ mới; it is nói về thứ đã biết rồi." },
        { a: "There are five people in our team.", b: "Our team has five people.", note: "Cả hai đều đúng: there are nhấn sự tồn tại, has nhấn sở hữu của chủ ngữ." },
      ],
    },
    exercises: [
      { id: "s4x1", kind: "build", label: "Ghép câu", prompt: "Ghép thành câu đúng: “Có hai email mới trong hộp thư.”", words: ["in the inbox", "There are", "two new emails"], correctText: "There are two new emails in the inbox.", explain: "two new emails số nhiều → There are + danh từ + nơi chốn." },
      { id: "s4x2", kind: "choice", label: "Chọn đáp án", prompt: "There ___ a lot of work today.", options: ["are", "is", "have", "be"], answer: 1, correctText: "is", explain: "work ở đây không đếm được → is." },
      { id: "s4x3", kind: "fill", label: "Điền từ", prompt: "___ there any questions? (Is/Are)", accept: ["Are"], correctText: "Are", explain: "any questions số nhiều nên câu hỏi bắt đầu bằng Are." },
      { id: "s4x4", kind: "fix", label: "Sửa lỗi", prompt: "Câu sai: “There is many people here.” Viết lại câu đúng.", accept: ["There are many people here", "There are many people here."], correctText: "There are many people here.", explain: "many people số nhiều → are." },
      { id: "s4x5", kind: "translate", label: "Dịch Việt → Anh", prompt: "Có một vấn đề với file này.", accept: ["There is a problem with this file", "There is a problem with this file."], correctText: "There is a problem with this file.", explain: "Giới thiệu sự tồn tại: There is a problem with…" },
      { id: "s4x6", kind: "listen", label: "Nghe chọn nghĩa", prompt: "Nghe câu rồi chọn nghĩa đúng.", audioKey: "s4e2", options: ["Hôm nay có ba cuộc họp.", "Hôm nay có một cuộc họp.", "Ba cuộc họp đã kết thúc hôm nay."], answer: 0, correctText: "Hôm nay có ba cuộc họp.", explain: "There are three meetings today = hôm nay có ba cuộc họp." },
    ],
  },
  {
    id: "question-negative",
    title: "5 · Câu hỏi & phủ định cơ bản",
    formula: "Be + S + …? · Do/Does + S + V gốc? · Wh- + do/does + S + V gốc? · S + don't/doesn't + V gốc",
    when: [
      "Câu có be: đảo be lên trước chủ ngữ để hỏi (Is she busy?), thêm not sau be để phủ định (She isn't busy).",
      "Câu động từ thường: mượn do/does để hỏi và phủ định. Does dùng với he/she/it; do dùng với I/you/we/they.",
      "Sau do/does/don't/doesn't, động từ chính luôn về dạng gốc vì does đã mang dấu ngôi thứ ba rồi.",
      "Từ hỏi wh- (where, when, why, what, how) đứng đầu, sau đó vẫn theo khung do/does + S + V.",
    ],
    parts: [
      { label: "Hỏi với be", desc: "Is the report ready? — Yes, it is. / No, it isn't." },
      { label: "Hỏi với do/does", desc: "Does she work on Saturday? — Yes, she does." },
      { label: "Hỏi wh-", desc: "Where do you live? When does the class start?" },
      { label: "Phủ định", desc: "She doesn't write on Sundays. They don't work here." },
    ],
    examples: [
      { en: "Does she work on Saturday?", vi: "Cô ấy có làm việc vào thứ Bảy không?", audioKey: "s5e1", note: "Does + she + work (dạng gốc, không thêm -s)." },
      { en: "Where do you live?", vi: "Bạn sống ở đâu?", audioKey: "s5e2", note: "Where + do + you + live." },
      { en: "She doesn't write on Sundays.", vi: "Cô ấy không viết vào các ngày Chủ nhật.", audioKey: "s5e3", note: "doesn't + write dạng gốc." },
      { en: "Is the report ready?", vi: "Báo cáo đã sẵn sàng chưa?", audioKey: "s5e4", note: "Câu có be thì đảo Is lên đầu, không dùng do." },
    ],
    mistakes: [
      { wrong: "Does she works on Saturday?", right: "Does she work on Saturday?", note: "Đã có does thì động từ chính bỏ -s: work." },
      { wrong: "Where you live?", right: "Where do you live?", note: "Câu hỏi động từ thường cần trợ động từ do/does." },
      { wrong: "She don't work here.", right: "She doesn't work here.", note: "She đi với doesn't, không đi với don't." },
      { wrong: "Are you work here?", right: "Do you work here?", note: "work là động từ thường nên hỏi bằng Do, không dùng Are." },
    ],
    compare: {
      title: "Dễ nhầm: hỏi bằng be và hỏi bằng do/does",
      rows: [
        { a: "Is she busy?", b: "Does she work hard?", note: "busy là tính từ → Is. work là động từ → Does." },
        { a: "Do they live here?", b: "Does he live here?", note: "they → do; he → does. Động từ live giữ nguyên ở cả hai." },
      ],
    },
    exercises: [
      { id: "s5x1", kind: "build", label: "Ghép câu hỏi", prompt: "Ghép thành câu hỏi đúng: “Anh ấy có sống ở đây không?”", words: ["live", "Does", "here", "he"], correctText: "Does he live here?", explain: "Does + he + live (dạng gốc) + here." },
      { id: "s5x2", kind: "choice", label: "Chọn đáp án", prompt: "___ your team meet every Monday?", options: ["Is", "Does", "Are", "Has"], answer: 1, correctText: "Does", explain: "meet là động từ thường, chủ ngữ your team số ít → Does." },
      { id: "s5x3", kind: "fill", label: "Điền từ", prompt: "She ___ like coffee. (phủ định của does)", accept: ["doesn't", "does not"], correctText: "doesn't", explain: "She + doesn't + động từ gốc like." },
      { id: "s5x4", kind: "fix", label: "Sửa lỗi", prompt: "Câu sai: “What time the meeting starts?” Viết lại câu đúng.", accept: ["What time does the meeting start", "What time does the meeting start?"], correctText: "What time does the meeting start?", explain: "Wh- + does + S + V gốc: What time does the meeting start?" },
      { id: "s5x5", kind: "translate", label: "Dịch Việt → Anh", prompt: "Bạn có hiểu câu hỏi này không?", accept: ["Do you understand this question", "Do you understand this question?"], correctText: "Do you understand this question?", explain: "understand là động từ thường → Do you understand…?" },
      { id: "s5x6", kind: "listen", label: "Nghe chọn nghĩa", prompt: "Nghe câu rồi chọn nghĩa đúng.", audioKey: "s5e2", options: ["Bạn sống ở đâu?", "Bạn làm việc ở đâu?", "Bạn đến từ đâu?"], answer: 0, correctText: "Bạn sống ở đâu?", explain: "Where do you live? hỏi nơi sống." },
    ],
  },
  {
    id: "want-need",
    title: "6 · S + want/need + to V — muốn/cần làm gì",
    formula: "S + want/need/would like + to + động từ gốc",
    when: [
      "want = muốn, need = cần, would like = muốn (lịch sự hơn, hay dùng khi gọi món/đề nghị).",
      "Sau ba động từ này, động từ thứ hai luôn có to: I need to finish. Không bỏ to.",
      "Muốn người khác làm gì: want + người + to V — I want you to help me.",
    ],
    parts: [
      { label: "want to V", desc: "I want to learn English. (Tôi muốn học tiếng Anh.)" },
      { label: "need to V", desc: "We need to send the file. (Chúng tôi cần gửi file.)" },
      { label: "would like to V", desc: "I would like to book a table. (Tôi muốn đặt một bàn.)" },
    ],
    examples: [
      { en: "I need to finish the report today.", vi: "Tôi cần hoàn thành báo cáo hôm nay.", audioKey: "s6e1", note: "need + to finish." },
      { en: "She wants to learn English.", vi: "Cô ấy muốn học tiếng Anh.", audioKey: "s6e2", note: "wants thêm -s vì chủ ngữ she; to learn giữ nguyên." },
      { en: "We need to send the file before noon.", vi: "Chúng tôi cần gửi file trước buổi trưa.", audioKey: "s6e3", note: "before noon = trước buổi trưa." },
    ],
    mistakes: [
      { wrong: "I need finish the report.", right: "I need to finish the report.", note: "Thiếu to sau need." },
      { wrong: "She wants learn English.", right: "She wants to learn English.", note: "want luôn đi với to + động từ gốc." },
      { wrong: "I want that you help me.", right: "I want you to help me.", note: "Không dùng that sau want; dùng want + người + to V." },
    ],
    compare: {
      title: "Dễ nhầm: want to và would like to",
      rows: [
        { a: "I want to leave now.", b: "I would like to leave now.", note: "Cùng nghĩa muốn, would like lịch sự/mềm hơn." },
        { a: "I need to rest.", b: "I want to rest.", note: "need là cần thiết; want là mong muốn." },
      ],
    },
    exercises: [
      { id: "s6x1", kind: "build", label: "Ghép câu", prompt: "Ghép thành câu đúng: “Chúng tôi cần đặt phòng họp.”", words: ["to book", "We", "a meeting room", "need"], correctText: "We need to book a meeting room.", explain: "We + need + to book + a meeting room." },
      { id: "s6x2", kind: "choice", label: "Chọn đáp án", prompt: "She wants ___ a new job.", options: ["find", "to find", "finding", "finds"], answer: 1, correctText: "to find", explain: "want + to V: wants to find." },
      { id: "s6x3", kind: "fix", label: "Sửa lỗi", prompt: "Câu sai: “I need check my email.” Viết lại câu đúng.", accept: ["I need to check my email", "I need to check my email."], correctText: "I need to check my email.", explain: "need phải đi với to check." },
      { id: "s6x4", kind: "translate", label: "Dịch Việt → Anh", prompt: "Tôi muốn học tiếng Anh mỗi ngày.", accept: ["I want to learn English every day", "I want to study English every day"], correctText: "I want to learn English every day.", explain: "want + to learn/study; every day ở cuối." },
      { id: "s6x5", kind: "listen", label: "Nghe chọn nghĩa", prompt: "Nghe câu rồi chọn nghĩa đúng.", audioKey: "s6e1", options: ["Tôi cần hoàn thành báo cáo hôm nay.", "Tôi đã hoàn thành báo cáo hôm nay.", "Tôi muốn đọc báo cáo hôm nay."], answer: 0, correctText: "Tôi cần hoàn thành báo cáo hôm nay.", explain: "need to finish = cần hoàn thành." },
    ],
  },
  {
    id: "because",
    title: "7 · because — nối lý do",
    formula: "S + V + because + S + V (mệnh đề đầy đủ)",
    when: [
      "because đứng trước một mệnh đề đầy đủ chủ ngữ + động từ để giải thích lý do.",
      "because of đứng trước danh từ/cụm danh từ: because of the rain.",
      "Không dùng because và so trong cùng một câu để nối cùng một quan hệ nhân quả.",
    ],
    parts: [
      { label: "because + mệnh đề", desc: "…because the deadline was near." },
      { label: "because of + danh từ", desc: "…because of the deadline." },
      { label: "so + mệnh đề", desc: "The deadline was near, so she stayed late. (so nối kết quả)" },
    ],
    examples: [
      { en: "She stayed late because the deadline was near.", vi: "Cô ấy ở lại muộn vì hạn chót đã gần.", audioKey: "s7e1", note: "because + mệnh đề the deadline was near." },
      { en: "We postponed the meeting because the manager was busy.", vi: "Chúng tôi hoãn cuộc họp vì quản lý bận.", audioKey: "s7e2", note: "postpone = hoãn." },
      { en: "I study English because I want a better job.", vi: "Tôi học tiếng Anh vì tôi muốn một công việc tốt hơn.", audioKey: "s7e3", note: "Lý do là mệnh đề I want a better job." },
    ],
    mistakes: [
      { wrong: "She stayed late because of the deadline was near.", right: "She stayed late because the deadline was near.", note: "Sau because of không đặt mệnh đề có động từ; có mệnh đề thì dùng because." },
      { wrong: "Because I was tired.", right: "I went home early because I was tired.", note: "Mệnh đề because đứng một mình là câu cụt; cần mệnh đề chính phía trước (trừ khi trả lời ngắn)." },
      { wrong: "Because it rained, so we stayed home.", right: "Because it rained, we stayed home.", note: "Chỉ chọn một từ nối: because hoặc so, không dùng cả hai." },
    ],
    compare: {
      title: "Dễ nhầm: because / because of / so",
      rows: [
        { a: "…because it rained.", b: "…because of the rain.", note: "because + mệnh đề; because of + danh từ." },
        { a: "It rained, so we stayed home.", b: "We stayed home because it rained.", note: "so giới thiệu kết quả; because giới thiệu lý do." },
      ],
    },
    exercises: [
      { id: "s7x1", kind: "build", label: "Ghép câu", prompt: "Ghép thành câu đúng: “Tôi ở nhà vì tôi mệt.”", words: ["because", "I stayed home", "I was tired"], correctText: "I stayed home because I was tired.", explain: "Mệnh đề chính + because + mệnh đề lý do." },
      { id: "s7x2", kind: "choice", label: "Chọn đáp án", prompt: "The flight was delayed ___ the storm.", options: ["because", "because of", "so", "but"], answer: 1, correctText: "because of", explain: "Sau chỗ trống là cụm danh từ the storm → because of." },
      { id: "s7x3", kind: "fix", label: "Sửa lỗi", prompt: "Câu sai: “We left early because of we were tired.” Viết lại câu đúng.", accept: ["We left early because we were tired", "We left early because we were tired."], correctText: "We left early because we were tired.", explain: "we were tired là mệnh đề nên dùng because, không dùng because of." },
      { id: "s7x4", kind: "translate", label: "Dịch Việt → Anh", prompt: "Cô ấy học chăm chỉ vì cô ấy muốn đậu kỳ thi.", accept: ["She studies hard because she wants to pass the exam", "She studies hard because she wants to pass the test"], correctText: "She studies hard because she wants to pass the exam.", explain: "studies hard + because + she wants to pass…" },
      { id: "s7x5", kind: "listen", label: "Nghe chọn nghĩa", prompt: "Nghe câu rồi chọn nghĩa đúng.", audioKey: "s7e3", options: ["Tôi học tiếng Anh vì tôi muốn một công việc tốt hơn.", "Tôi học tiếng Anh để dạy người khác.", "Công việc của tôi cần tiếng Anh."], answer: 0, correctText: "Tôi học tiếng Anh vì tôi muốn một công việc tốt hơn.", explain: "because I want a better job = vì tôi muốn công việc tốt hơn." },
    ],
  },
  {
    id: "can-could",
    title: "8 · can/could — khả năng và lời nhờ lịch sự",
    formula: "S + can/could + động từ gốc (không có to)",
    when: [
      "can nói khả năng hiện tại: She can speak English well.",
      "Could you…? là lời nhờ lịch sự: Could you send me the file?",
      "Phủ định: cannot/can't; quá khứ của can là could khi nói khả năng trong quá khứ.",
    ],
    parts: [
      { label: "can + V gốc", desc: "I can swim. (Tôi biết bơi.)" },
      { label: "Could you + V…?", desc: "Could you help me? (Bạn giúp tôi được không?)" },
      { label: "can't + V gốc", desc: "We can't finish today. (Hôm nay chúng tôi không xong được.)" },
    ],
    examples: [
      { en: "Could you send me the file?", vi: "Bạn gửi file cho tôi được không?", audioKey: "s8e1", note: "Could you + send: lời nhờ lịch sự." },
      { en: "She can speak English well.", vi: "Cô ấy nói tiếng Anh tốt.", audioKey: "s8e2", note: "can + speak, không có to." },
      { en: "We cannot finish the report today.", vi: "Hôm nay chúng tôi không thể hoàn thành báo cáo.", audioKey: "s8e3", note: "cannot viết liền một từ." },
    ],
    mistakes: [
      { wrong: "She can to speak English.", right: "She can speak English.", note: "Sau can không có to." },
      { wrong: "She cans speak English.", right: "She can speak English.", note: "can không thêm -s dù chủ ngữ là she." },
      { wrong: "Could you to help me?", right: "Could you help me?", note: "Could you + động từ gốc, không có to." },
    ],
    compare: {
      title: "Dễ nhầm: can và be able to",
      rows: [
        { a: "She can speak English.", b: "She is able to speak English.", note: "Cùng nghĩa khả năng; can ngắn gọn và phổ biến hơn." },
        { a: "Can you help me?", b: "Could you help me?", note: "Could lịch sự hơn Can khi nhờ vả." },
      ],
    },
    exercises: [
      { id: "s8x1", kind: "build", label: "Ghép câu hỏi", prompt: "Ghép thành lời nhờ lịch sự: “Bạn mở cửa giúp tôi được không?”", words: ["open", "Could you", "the door"], correctText: "Could you open the door?", explain: "Could you + động từ gốc open + the door." },
      { id: "s8x2", kind: "choice", label: "Chọn đáp án", prompt: "He ___ drive a car.", options: ["cans", "can to", "can", "is can"], answer: 2, correctText: "can", explain: "can + động từ gốc, không thêm -s, không có to." },
      { id: "s8x3", kind: "fix", label: "Sửa lỗi", prompt: "Câu sai: “I can to swim very well.” Viết lại câu đúng.", accept: ["I can swim very well", "I can swim very well."], correctText: "I can swim very well.", explain: "Bỏ to sau can." },
      { id: "s8x4", kind: "translate", label: "Dịch Việt → Anh", prompt: "Bạn nói chậm lại được không?", accept: ["Could you speak more slowly", "Could you speak more slowly?", "Can you speak more slowly", "Can you speak more slowly?"], correctText: "Could you speak more slowly?", explain: "Lời nhờ lịch sự: Could you speak more slowly?" },
      { id: "s8x5", kind: "listen", label: "Nghe chọn nghĩa", prompt: "Nghe câu rồi chọn nghĩa đúng.", audioKey: "s8e1", options: ["Bạn gửi file cho tôi được không?", "Bạn đã gửi file cho tôi chưa?", "Tôi có thể gửi file cho bạn."], answer: 0, correctText: "Bạn gửi file cho tôi được không?", explain: "Could you send me…? là lời nhờ." },
    ],
  },
  {
    id: "comparative",
    title: "9 · So sánh hơn — tính từ-er / more + than",
    formula: "S + be + tính từ ngắn-er + than · S + be + more + tính từ dài + than",
    when: [
      "So sánh hai người/vật: tính từ ngắn (1 âm tiết) thêm -er: larger, faster, cheaper.",
      "Tính từ dài (2 âm tiết trở lên) dùng more: more expensive, more important.",
      "Bất quy tắc: good → better, bad → worse, far → farther. Sau tính từ so sánh luôn là than.",
    ],
    parts: [
      { label: "Tính từ ngắn + -er", desc: "big → bigger (gấp đôi g), easy → easier (y → i)" },
      { label: "more + tính từ dài", desc: "more comfortable, more expensive" },
      { label: "+ than", desc: "larger than that one — than là “hơn”, khác then (sau đó)." },
    ],
    examples: [
      { en: "This room is larger than that one.", vi: "Phòng này lớn hơn phòng kia.", audioKey: "s9e1", note: "large → larger + than." },
      { en: "English is easier than I thought.", vi: "Tiếng Anh dễ hơn tôi nghĩ.", audioKey: "s9e2", note: "easy → easier (y đổi thành i)." },
      { en: "This phone is more expensive than that one.", vi: "Chiếc điện thoại này đắt hơn chiếc kia.", audioKey: "s9e3", note: "expensive dài nên dùng more expensive." },
    ],
    mistakes: [
      { wrong: "This room is more larger than that one.", right: "This room is larger than that one.", note: "Không dùng cả more và -er cùng lúc." },
      { wrong: "She is taller then me.", right: "She is taller than me.", note: "than (hơn) khác then (sau đó/rồi)." },
      { wrong: "This is more good than that.", right: "This is better than that.", note: "good so sánh hơn là better, không dùng more good." },
    ],
    compare: {
      title: "Dễ nhầm: so sánh hơn và so sánh nhất",
      rows: [
        { a: "larger than", b: "the largest", note: "So sánh hai vật dùng -er/more + than; so sánh nhất trong nhóm dùng the + -est/most." },
        { a: "easier", b: "more easy", note: "easy hai âm tiết tận cùng y nên đổi thành easier." },
      ],
    },
    exercises: [
      { id: "s9x1", kind: "build", label: "Ghép câu", prompt: "Ghép thành câu đúng: “Chiếc túi này rẻ hơn chiếc kia.”", words: ["cheaper than", "This bag is", "that one"], correctText: "This bag is cheaper than that one.", explain: "cheap → cheaper + than that one." },
      { id: "s9x2", kind: "choice", label: "Chọn đáp án", prompt: "This lesson is ___ than the last one.", options: ["more easy", "easier", "easiest", "more easier"], answer: 1, correctText: "easier", explain: "easy → easier, không thêm more." },
      { id: "s9x3", kind: "fill", label: "Điền từ", prompt: "Health is ___ than money. (good)", accept: ["better"], correctText: "better", explain: "good → better là dạng bất quy tắc." },
      { id: "s9x4", kind: "fix", label: "Sửa lỗi", prompt: "Câu sai: “He is more taller than his brother.” Viết lại câu đúng.", accept: ["He is taller than his brother", "He is taller than his brother."], correctText: "He is taller than his brother.", explain: "Bỏ more vì tall đã thêm -er." },
      { id: "s9x5", kind: "translate", label: "Dịch Việt → Anh", prompt: "Bài này khó hơn bài kia.", accept: ["This lesson is more difficult than that one", "This exercise is more difficult than that one", "This lesson is harder than that one"], correctText: "This lesson is more difficult than that one.", explain: "difficult dài → more difficult; hard → harder cũng đúng." },
      { id: "s9x6", kind: "listen", label: "Nghe chọn nghĩa", prompt: "Nghe câu rồi chọn nghĩa đúng.", audioKey: "s9e1", options: ["Phòng này lớn hơn phòng kia.", "Phòng này là phòng lớn nhất.", "Phòng kia lớn hơn phòng này."], answer: 0, correctText: "Phòng này lớn hơn phòng kia.", explain: "larger than = lớn hơn." },
    ],
  },
  {
    id: "passive",
    title: "10 · Câu bị động cơ bản — be + V3",
    formula: "S (vật/việc) + be + V3 (quá khứ phân từ) + (by + người làm)",
    when: [
      "Dùng khi nhấn vào vật/việc được làm, người làm không quan trọng hoặc không rõ: The report was sent yesterday.",
      "be chia theo thì: hiện tại is/are + V3; quá khứ was/were + V3.",
      "V3 là dạng thứ ba của động từ: send → sent → sent; clean → cleaned; write → written.",
    ],
    parts: [
      { label: "Hiện tại", desc: "The office is cleaned every day. (Văn phòng được dọn mỗi ngày.)" },
      { label: "Quá khứ", desc: "The emails were answered this morning. (Email đã được trả lời sáng nay.)" },
      { label: "by + người làm", desc: "Chỉ thêm khi người làm quan trọng: …written by her." },
    ],
    examples: [
      { en: "The report was sent yesterday.", vi: "Báo cáo đã được gửi hôm qua.", audioKey: "s10e1", note: "was + sent (V3 của send)." },
      { en: "The office is cleaned every day.", vi: "Văn phòng được dọn dẹp mỗi ngày.", audioKey: "s10e2", note: "is + cleaned: thói quen hiện tại." },
      { en: "The emails were answered this morning.", vi: "Các email đã được trả lời sáng nay.", audioKey: "s10e3", note: "emails số nhiều → were + answered." },
    ],
    mistakes: [
      { wrong: "The report sent yesterday.", right: "The report was sent yesterday.", note: "Bị động bắt buộc có be trước V3." },
      { wrong: "The report was send yesterday.", right: "The report was sent yesterday.", note: "Sau was phải là V3 sent, không phải dạng gốc send." },
      { wrong: "The office is clean every day.", right: "The office is cleaned every day.", note: "is clean nghĩa là “sạch” (tính từ); “được dọn” phải là is cleaned." },
    ],
    compare: {
      title: "Dễ nhầm: chủ động và bị động",
      rows: [
        { a: "She sent the report.", b: "The report was sent.", note: "Chủ động nhấn người làm; bị động nhấn vật được làm." },
        { a: "The room is clean.", b: "The room is cleaned daily.", note: "clean là tính từ chỉ trạng thái; cleaned là V3 chỉ hành động được làm." },
      ],
    },
    exercises: [
      { id: "s10x1", kind: "build", label: "Ghép câu", prompt: "Ghép thành câu bị động: “Cửa hàng được mở lúc chín giờ.”", words: ["at nine", "The store is", "opened"], correctText: "The store is opened at nine.", explain: "is + opened (V3) + at nine." },
      { id: "s10x2", kind: "choice", label: "Chọn đáp án", prompt: "The letter ___ yesterday.", options: ["sent", "was sent", "is send", "sends"], answer: 1, correctText: "was sent", explain: "Bị động quá khứ: was + sent." },
      { id: "s10x3", kind: "fill", label: "Điền từ", prompt: "English is ___ in many countries. (speak → V3)", accept: ["spoken"], correctText: "spoken", explain: "speak → spoke → spoken." },
      { id: "s10x4", kind: "fix", label: "Sửa lỗi", prompt: "Câu sai: “The meeting was cancel yesterday.” Viết lại câu đúng.", accept: ["The meeting was canceled yesterday", "The meeting was cancelled yesterday", "The meeting was canceled yesterday.", "The meeting was cancelled yesterday."], correctText: "The meeting was canceled yesterday.", explain: "Sau was cần V3: canceled." },
      { id: "s10x5", kind: "translate", label: "Dịch Việt → Anh", prompt: "Bài viết được đăng vào thứ Hai.", accept: ["The article was posted on Monday", "The post was posted on Monday", "The article is posted on Monday"], correctText: "The article was posted on Monday.", explain: "was/is + posted; on Monday." },
      { id: "s10x6", kind: "listen", label: "Nghe chọn nghĩa", prompt: "Nghe câu rồi chọn nghĩa đúng.", audioKey: "s10e1", options: ["Báo cáo đã được gửi hôm qua.", "Cô ấy đã gửi báo cáo hôm qua.", "Báo cáo sẽ được gửi ngày mai."], answer: 0, correctText: "Báo cáo đã được gửi hôm qua.", explain: "was sent là bị động quá khứ, không nêu người gửi." },
    ],
  },
  {
    id: "how-much-many",
    title: "11 · How much/many — hỏi giá và số lượng",
    formula: "How many + danh từ đếm được số nhiều · How much + danh từ không đếm được / hỏi giá",
    when: [
      "many đi với danh từ đếm được số nhiều: people, books, meetings.",
      "much đi với danh từ không đếm được: time, money, water, information.",
      "Hỏi giá dùng How much is/are…? dù vật đếm được.",
    ],
    parts: [
      { label: "How many + N số nhiều", desc: "How many people are coming?" },
      { label: "How much + N không đếm được", desc: "How much time do we have?" },
      { label: "How much is…?", desc: "How much is this bag? (Túi này giá bao nhiêu?)" },
    ],
    examples: [
      { en: "How many people are coming?", vi: "Có bao nhiêu người sẽ đến?", audioKey: "s11e1", note: "people đếm được → many." },
      { en: "How much time do we have?", vi: "Chúng ta có bao nhiêu thời gian?", audioKey: "s11e2", note: "time không đếm được → much." },
      { en: "How much is this bag?", vi: "Chiếc túi này giá bao nhiêu?", audioKey: "s11e3", note: "Hỏi giá luôn dùng How much." },
    ],
    mistakes: [
      { wrong: "How many time do we have?", right: "How much time do we have?", note: "time không đếm được nên dùng much." },
      { wrong: "How much people are coming?", right: "How many people are coming?", note: "people đếm được nên dùng many." },
      { wrong: "How many is this bag?", right: "How much is this bag?", note: "Hỏi giá dùng How much is…?" },
    ],
    compare: {
      title: "Dễ nhầm: many/much và few/little",
      rows: [
        { a: "many books · few books", b: "much time · little time", note: "many/few cho đếm được; much/little cho không đếm được." },
        { a: "How many students?", b: "How much money?", note: "students đếm từng người được; money không đếm từng đồng theo cách này." },
      ],
    },
    exercises: [
      { id: "s11x1", kind: "build", label: "Ghép câu hỏi", prompt: "Ghép thành câu hỏi đúng: “Có bao nhiêu học sinh trong lớp?”", words: ["are in the class", "How many students"], correctText: "How many students are in the class?", explain: "How many + students (số nhiều) + are…" },
      { id: "s11x2", kind: "choice", label: "Chọn đáp án", prompt: "How ___ money do you need?", options: ["many", "much", "long", "often"], answer: 1, correctText: "much", explain: "money không đếm được → much." },
      { id: "s11x3", kind: "fill", label: "Điền từ", prompt: "How ___ meetings do you have today? (much/many)", accept: ["many"], correctText: "many", explain: "meetings đếm được số nhiều → many." },
      { id: "s11x4", kind: "fix", label: "Sửa lỗi", prompt: "Câu sai: “How much books do you have?” Viết lại câu đúng.", accept: ["How many books do you have", "How many books do you have?"], correctText: "How many books do you have?", explain: "books đếm được → many." },
      { id: "s11x5", kind: "translate", label: "Dịch Việt → Anh", prompt: "Chiếc áo này giá bao nhiêu?", accept: ["How much is this shirt", "How much is this shirt?"], correctText: "How much is this shirt?", explain: "Hỏi giá: How much is this shirt?" },
      { id: "s11x6", kind: "listen", label: "Nghe chọn nghĩa", prompt: "Nghe câu rồi chọn nghĩa đúng.", audioKey: "s11e2", options: ["Chúng ta có bao nhiêu thời gian?", "Bây giờ là mấy giờ?", "Cuộc họp kéo dài bao lâu?"], answer: 0, correctText: "Chúng ta có bao nhiêu thời gian?", explain: "How much time do we have? hỏi lượng thời gian còn lại." },
    ],
  },
  {
    id: "used-to",
    title: "12 · used to — thói quen quá khứ nay không còn",
    formula: "S + used to + động từ gốc · Phủ định: didn't use to + V · Hỏi: Did + S + use to + V?",
    when: [
      "Nói thói quen/trạng thái trong quá khứ nay đã thay đổi: She used to work in a bank (giờ không còn).",
      "Sau used to là động từ gốc. Khi có didn't/did, used trở về use (did đã mang dấu quá khứ).",
      "Khác be used to + V-ing = đã quen với việc gì ở hiện tại.",
    ],
    parts: [
      { label: "used to + V", desc: "We used to meet every Friday." },
      { label: "didn't use to + V", desc: "I didn't use to like coffee." },
      { label: "be used to + V-ing", desc: "I am used to waking up early. (Tôi đã quen dậy sớm.)" },
    ],
    examples: [
      { en: "She used to work in a bank.", vi: "Trước đây cô ấy từng làm ở ngân hàng.", audioKey: "s12e1", note: "used to work: việc cũ, nay không còn." },
      { en: "We used to meet every Friday.", vi: "Trước đây chúng tôi thường họp vào mỗi thứ Sáu.", audioKey: "s12e2", note: "Thói quen quá khứ." },
      { en: "I didn't use to like coffee.", vi: "Trước đây tôi không thích cà phê.", audioKey: "s12e3", note: "Sau didn't, dùng use to (không có d)." },
    ],
    mistakes: [
      { wrong: "She used to worked in a bank.", right: "She used to work in a bank.", note: "Sau used to là động từ gốc work." },
      { wrong: "I didn't used to like coffee.", right: "I didn't use to like coffee.", note: "didn't đã là quá khứ nên use bỏ d." },
      { wrong: "I am used to wake up early.", right: "I am used to waking up early.", note: "be used to (đã quen) đi với V-ing." },
    ],
    compare: {
      title: "Dễ nhầm: used to và be used to",
      rows: [
        { a: "I used to wake up late.", b: "I am used to waking up early.", note: "used to + V = từng (quá khứ); be used to + V-ing = đã quen (hiện tại)." },
        { a: "She used to live here.", b: "She lived here in 2020.", note: "used to nhấn nay không còn; quá khứ đơn chỉ nêu việc đã xảy ra." },
      ],
    },
    exercises: [
      { id: "s12x1", kind: "build", label: "Ghép câu", prompt: "Ghép thành câu đúng: “Trước đây anh ấy từng chơi bóng đá.”", words: ["used to play", "He", "football"], correctText: "He used to play football.", explain: "He + used to play + football." },
      { id: "s12x2", kind: "choice", label: "Chọn đáp án", prompt: "They ___ live in the countryside.", options: ["used to", "use to yesterday", "are used", "uses to"], answer: 0, correctText: "used to", explain: "Thói quen/trạng thái quá khứ: used to live." },
      { id: "s12x3", kind: "fill", label: "Điền từ", prompt: "I didn't ___ to eat vegetables. (use/used)", accept: ["use"], correctText: "use", explain: "Sau didn't dùng use to." },
      { id: "s12x4", kind: "fix", label: "Sửa lỗi", prompt: "Câu sai: “She used to sings very well.” Viết lại câu đúng.", accept: ["She used to sing very well", "She used to sing very well."], correctText: "She used to sing very well.", explain: "Sau used to là động từ gốc sing." },
      { id: "s12x5", kind: "translate", label: "Dịch Việt → Anh", prompt: "Trước đây tôi từng học ở trường này.", accept: ["I used to study at this school", "I used to go to this school"], correctText: "I used to study at this school.", explain: "used to study at this school." },
      { id: "s12x6", kind: "listen", label: "Nghe chọn nghĩa", prompt: "Nghe câu rồi chọn nghĩa đúng.", audioKey: "s12e1", options: ["Trước đây cô ấy từng làm ở ngân hàng.", "Cô ấy đang làm ở ngân hàng.", "Cô ấy muốn làm ở ngân hàng."], answer: 0, correctText: "Trước đây cô ấy từng làm ở ngân hàng.", explain: "used to work = từng làm, nay không còn." },
    ],
  },
];

export const SENTENCE_FINAL_TEST: LessonExercise[] = [
  { id: "f1", kind: "choice", label: "Kiểm tra tổng hợp", prompt: "She ___ content every evening.", options: ["write", "writes", "is write", "writing"], answer: 1, correctText: "writes", explain: "She + thói quen → writes." },
  { id: "f2", kind: "choice", label: "Kiểm tra tổng hợp", prompt: "The office ___ near the center.", options: ["are", "is", "be", "does"], answer: 1, correctText: "is", explain: "Chủ ngữ số ít + nơi chốn → is." },
  { id: "f3", kind: "build", label: "Kiểm tra tổng hợp", prompt: "Ghép đúng thứ tự: “Chúng tôi học tiếng Anh ở nhà vào buổi tối.”", words: ["in the evening", "We study English", "at home"], correctText: "We study English at home in the evening.", explain: "Nơi chốn at home trước thời gian in the evening." },
  { id: "f4", kind: "choice", label: "Kiểm tra tổng hợp", prompt: "There ___ two problems with the file.", options: ["is", "are", "have", "has"], answer: 1, correctText: "are", explain: "two problems số nhiều → are." },
  { id: "f5", kind: "fix", label: "Kiểm tra tổng hợp", prompt: "Câu sai: “Does he works here?” Viết lại câu đúng.", accept: ["Does he work here", "Does he work here?"], correctText: "Does he work here?", explain: "Sau does, động từ về dạng gốc work." },
  { id: "f6", kind: "fill", label: "Kiểm tra tổng hợp", prompt: "I need ___ send this email now. (to/for)", accept: ["to"], correctText: "to", explain: "need + to V." },
  { id: "f7", kind: "choice", label: "Kiểm tra tổng hợp", prompt: "She stayed home ___ she was sick.", options: ["because of", "because", "so", "but"], answer: 1, correctText: "because", explain: "Sau chỗ trống là mệnh đề she was sick → because." },
  { id: "f8", kind: "translate", label: "Kiểm tra tổng hợp", prompt: "Bạn gửi file cho tôi được không? (lời nhờ lịch sự)", accept: ["Could you send me the file", "Could you send me the file?"], correctText: "Could you send me the file?", explain: "Could you + động từ gốc." },
  { id: "f9", kind: "choice", label: "Kiểm tra tổng hợp", prompt: "This exercise is ___ than that one.", options: ["more easy", "easier", "easiest", "more easier"], answer: 1, correctText: "easier", explain: "easy → easier." },
  { id: "f10", kind: "listen", label: "Kiểm tra tổng hợp", prompt: "Nghe câu rồi chọn nghĩa đúng.", audioKey: "s10e2", options: ["Văn phòng được dọn dẹp mỗi ngày.", "Văn phòng sạch mỗi ngày.", "Chúng tôi dọn văn phòng hôm nay."], answer: 0, correctText: "Văn phòng được dọn dẹp mỗi ngày.", explain: "is cleaned là bị động: được dọn dẹp." },
  { id: "f11", kind: "choice", label: "Kiểm tra tổng hợp", prompt: "How ___ students are in your class?", options: ["much", "many", "long", "often"], answer: 1, correctText: "many", explain: "students đếm được → many." },
  { id: "f12", kind: "translate", label: "Kiểm tra tổng hợp", prompt: "Trước đây chúng tôi thường gặp nhau vào thứ Sáu.", accept: ["We used to meet on Fridays", "We used to meet every Friday", "We used to meet on Friday"], correctText: "We used to meet every Friday.", explain: "used to meet + thời gian." },
];

// ---- Bổ sung 02/01/2027: đủ 9 khối/bài, 12 câu/phần (144 câu) + kiểm tra cuối 20 câu ----
// Tỉ lệ mỗi phần xấp xỉ: nhận biết 20% · vận dụng 30% · sửa lỗi 15% · dịch 15% · nghe/viết 20%.
export interface SectionMeta {
  goal: string;
  essence: string;
  notUse: string[];
  toeic: string[];
}

export const SECTION_META: Record<string, SectionMeta> = {
  "svo": { goal: "Tự đặt 5 câu S+V+O đúng chia động từ.", essence: "Ai làm gì lên cái gì: động từ là trục, tân ngữ đứng ngay sau.", notUse: ["Không dùng khi chỉ nói trạng thái: She is busy (không She busy).", "Không chen trạng từ giữa V và O: She writes content well."], toeic: ["Part 5: chọn dạng động từ hợp chủ ngữ.", "Email công việc: I sent the file to the client."] },
  "be-adj": { goal: "Nói trạng thái/nghề nghiệp không thiếu be, không thừa a/an.", essence: "Không hành động thì be làm cầu nối chủ ngữ với tính từ/danh từ.", notUse: ["Không đặt be trước động từ thường: She writes (không is writes).", "Không dùng a/an trước tính từ: She is busy."], toeic: ["Part 5: is/are + tính từ, phân biệt với động từ thường.", "Giới thiệu bản thân: I am a designer."] },
  "adv-place-time": { goal: "Xếp đúng nơi chốn trước thời gian trong 5 câu tự đặt.", essence: "Tiếng Anh đi từ gần tới xa: việc gì → ở đâu → khi nào.", notUse: ["Không đảo thời gian lên trước nơi chốn ở cuối câu.", "Không đặt trạng từ chen giữa V và O."], toeic: ["Part 5/6: vị trí trạng từ trong câu.", "Lịch hẹn: We meet at the office at 9 a.m."] },
  "there-is": { goal: "Nói có/không có vật ở một nơi, đúng is/are.", essence: "There là chủ ngữ giả; động từ chia theo danh từ phía sau.", notUse: ["Không dùng have thay there is khi nói sự tồn tại ở nơi chốn.", "Không dùng is với danh từ số nhiều."], toeic: ["Part 1/5: There are two chairs in the room.", "Mô tả văn phòng/phòng họp."] },
  "question-negative": { goal: "Đặt câu hỏi/phủ định đúng do/does/did + động từ gốc.", essence: "Trợ động từ gánh thì và ngôi; động từ chính trở về dạng gốc.", notUse: ["Không chia động từ chính sau does/did: Does he work?", "Không thiếu trợ động từ: He doesn't work here."], toeic: ["Part 2: nghe hiểu câu hỏi do/does/did.", "Hỏi thông tin lịch họp, hạn nộp."] },
  "want-need": { goal: "Nói muốn/cần làm gì với to V, phân biệt to V và V-ing.", essence: "want/need hướng tới việc chưa làm nên đi với to + động từ gốc.", notUse: ["Không dùng want + V-ing cho mong muốn của chủ ngữ.", "Không bỏ to: I need to send it."], toeic: ["Part 5: need to do, want to do.", "Đề xuất việc: We need to check the file."] },
  "because": { goal: "Nối nguyên nhân–kết quả bằng because/because of đúng dạng.", essence: "because + mệnh đề; because of + cụm danh từ.", notUse: ["Không dùng because of trước mệnh đề có chủ ngữ–động từ.", "Không dùng so thay because khi nêu lý do."], toeic: ["Part 6: chọn liên từ nối ý.", "Giải thích chậm tiến độ trong email."] },
  "can-could": { goal: "Nói khả năng bằng can, nhờ lịch sự bằng could you.", essence: "can = làm được; could you = nhờ vả mềm hơn, không phải quá khứ.", notUse: ["Không thêm to sau can/could: can swim.", "Không chia động từ sau can theo chủ ngữ."], toeic: ["Part 2: Could you…? là lời nhờ, không hỏi khả năng.", "Nhờ đồng nghiệp gửi file, dời lịch."] },
  "comparative": { goal: "So sánh hơn đúng -er/more + than, không nhân đôi.", essence: "Tính từ ngắn thêm -er, dài dùng more; than mở vế so sánh.", notUse: ["Không dùng more + tính từ-er cùng lúc.", "Không thiếu than khi nêu đối tượng so sánh."], toeic: ["Part 5: cheaper/more useful than.", "So sánh giá, chất lượng dịch vụ."] },
  "passive": { goal: "Đổi câu chủ động sang bị động đúng be + V3 theo thì.", essence: "Bị động đưa vật chịu tác động lên đầu; be chia thì, V3 giữ nguyên.", notUse: ["Không thiếu be: The file was sent.", "Không dùng V-ing/V2 thay V3 sau be."], toeic: ["Part 5/6: was sent, is cleaned, will be held.", "Thông báo: The meeting was postponed."] },
  "how-much-many": { goal: "Hỏi giá/số lượng đúng much/many theo đếm được.", essence: "many + danh từ đếm được số nhiều; much + không đếm được/giá tiền.", notUse: ["Không dùng many với money/time dạng không đếm.", "Không dùng much với danh từ đếm được số nhiều."], toeic: ["Part 2/5: How much is it? How many people?", "Hỏi giá, số lượng hàng, số người tham dự."] },
  "used-to": { goal: "Phân biệt used to + V và be used to + V-ing.", essence: "used to nhìn về quá khứ đã qua; be used to nói đã quen ở hiện tại.", notUse: ["Không dùng used to + V-ing.", "Không giữ d trong didn't use to."], toeic: ["Part 5: used to work vs is used to working.", "Kể thay đổi thói quen, công việc cũ."] },
};

const ex = (
  id: string, kind: ExerciseKind, label: string, prompt: string,
  extra: Partial<LessonExercise>, correctText: string, explain: string,
): LessonExercise => ({ id, kind, label, prompt, ...extra, correctText, explain });
const choice = (id: string, prompt: string, options: string[], answer: number, explain: string) =>
  ex(id, "choice", "Nhận biết", prompt, { options, answer }, options[answer] ?? "", explain);
const fill = (id: string, prompt: string, accept: string[], explain: string) =>
  ex(id, "fill", "Vận dụng", prompt, { accept }, accept[0] ?? "", explain);
const fix = (id: string, prompt: string, accept: string[], explain: string) =>
  ex(id, "fix", "Sửa lỗi", prompt, { accept }, accept[0] ?? "", explain);
const trans = (id: string, prompt: string, accept: string[], explain: string) =>
  ex(id, "translate", "Dịch Việt → Anh", prompt, { accept }, accept[0] ?? "", explain);
const build = (id: string, prompt: string, words: string[], correctText: string, explain: string) =>
  ex(id, "build", "Viết câu", prompt, { words }, correctText, explain);
const listen = (id: string, audioKey: string, options: string[], answer: number, explain: string) =>
  ex(id, "listen", "Nghe chọn nghĩa", "Nghe câu rồi chọn nghĩa đúng.", { audioKey, options, answer }, options[answer] ?? "", explain);

const EXTRA: Record<string, LessonExercise[]> = {
  "svo": [
    choice("s1x7", "Câu nào đúng?", ["She sends emails every day.", "She send emails every day.", "She is sends emails every day.", "She emails sends every day."], 0, "She + sends (thêm -s) + emails."),
    choice("s1x8", "They ___ the new product.", ["likes", "like", "is like", "liking"], 1, "Chủ ngữ số nhiều they → like không thêm -s."),
    fill("s1x9", "The client ___ the contract yesterday. (sign)", ["signed"], "yesterday → quá khứ signed."),
    fix("s1x10", "Câu sai: “She content every day.” Viết lại câu đúng.", ["She writes content every day.", "She creates content every day."], "Câu thiếu động từ: thêm writes/creates."),
    trans("s1x11", "Khách hàng thích sản phẩm này.", ["Customers like this product.", "The customer likes this product.", "Customers love this product."], "S + V + O: Customers + like + this product."),
    build("s1x12", "Ghép câu: “Đội gửi báo cáo mỗi tuần.”", ["every week", "the report", "sends", "The team"], "The team sends the report every week.", "S + V + O + thời gian."),
  ],
  "be-adj": [
    choice("s2x7", "Câu nào đúng?", ["She happy today.", "She is happy today.", "She is happiness today.", "She are happy today."], 1, "Tính từ happy cần be: is."),
    choice("s2x8", "I ___ a student.", ["is", "are", "am", "be"], 2, "I luôn đi với am."),
    fill("s2x9", "They ___ at home now. (be)", ["are"], "They → are."),
    fix("s2x10", "Câu sai: “He is teacher.” Viết lại câu đúng.", ["He is a teacher."], "Danh từ nghề nghiệp số ít cần a."),
    trans("s2x11", "Hôm nay tôi bận.", ["I am busy today.", "I'm busy today."], "I am + tính từ busy."),
    listen("s2x12", "s2e1", ["Báo cáo đã sẵn sàng.", "Báo cáo đang được viết.", "Tôi sẵn sàng viết báo cáo."], 0, "The report is ready = báo cáo đã sẵn sàng."),
  ],
  "adv-place-time": [
    choice("s3x7", "Câu nào đúng thứ tự?", ["We meet at 9 at the office.", "We meet at the office at 9.", "We at the office meet at 9.", "At the office we at 9 meet."], 1, "Nơi chốn at the office trước thời gian at 9."),
    choice("s3x8", "She works ___ Monday.", ["at", "in", "on", "to"], 2, "Thứ trong tuần dùng on Monday."),
    fill("s3x9", "The class starts ___ 7 p.m. (at/in/on)", ["at"], "Giờ cụ thể dùng at."),
    fix("s3x10", "Câu sai: “I study in the evening at home.” Viết lại đúng thứ tự nơi chốn–thời gian.", ["I study at home in the evening."], "at home (nơi chốn) trước in the evening (thời gian)."),
    trans("s3x11", "Chúng tôi họp ở văn phòng vào thứ Hai.", ["We meet at the office on Monday.", "We have a meeting at the office on Monday."], "Nơi chốn trước, thời gian sau."),
    build("s3x12", "Ghép câu: “Cô ấy học ở thư viện buổi tối.”", ["in the evening", "at the library", "studies", "She"], "She studies at the library in the evening.", "S+V + nơi chốn + thời gian."),
  ],
  "there-is": [
    choice("s4x7", "There ___ a meeting today.", ["are", "is", "have", "has"], 1, "a meeting số ít → is."),
    choice("s4x8", "Câu nào đúng?", ["There is two chairs.", "There are two chairs.", "There have two chairs.", "It are two chairs."], 1, "two chairs số nhiều → are."),
    fill("s4x9", "There ___ many people in the room. (is/are)", ["are"], "many people số nhiều → are."),
    fix("s4x10", "Câu sai: “There is three problems.” Viết lại câu đúng.", ["There are three problems."], "three problems → are."),
    trans("s4x11", "Có một chiếc bàn trong phòng.", ["There is a table in the room.", "There is one table in the room."], "There is + a table + nơi chốn."),
    listen("s4x12", "s4e1", ["Có một cuộc họp lúc chín giờ.", "Cuộc họp ở đây lúc chín giờ.", "Họ họp lúc chín giờ."], 0, "There is a meeting at nine."),
  ],
  "question-negative": [
    choice("s5x7", "___ he work here?", ["Does", "Do", "Is work", "Works"], 0, "He → Does + động từ gốc work."),
    choice("s5x8", "She ___ like coffee.", ["don't", "doesn't", "isn't like", "not"], 1, "She → doesn't + động từ gốc."),
    fill("s5x9", "___ you send the file yesterday? (Do/Did)", ["Did"], "yesterday → Did."),
    fix("s5x10", "Câu sai: “Does she works here?” Viết lại câu đúng.", ["Does she work here?"], "Sau does, work về dạng gốc."),
    trans("s5x11", "Bạn có làm việc ở đây không?", ["Do you work here?"], "Do you + động từ gốc?"),
    build("s5x12", "Ghép câu hỏi: “Anh ấy có gửi email không?”", ["send", "he", "Does", "emails"], "Does he send emails?", "Does + S + động từ gốc + O?"),
  ],
  "want-need": [
    choice("s6x7", "I want ___ English.", ["learn", "to learn", "learning to", "learns"], 1, "want + to V."),
    choice("s6x8", "She needs ___ the file now.", ["send", "to send", "sends", "sent"], 1, "need + to V."),
    fill("s6x9", "We need ___ check the report. (to/for)", ["to"], "need to check."),
    fix("s6x10", "Câu sai: “I want go home.” Viết lại câu đúng.", ["I want to go home."], "Thiếu to sau want."),
    trans("s6x11", "Tôi cần gửi email này ngay.", ["I need to send this email now."], "need to send + tân ngữ + now."),
    listen("s6x12", "s6e2", ["Cô ấy muốn học tiếng Anh.", "Cô ấy đang học tiếng Anh.", "Cô ấy cần học tiếng Anh."], 0, "wants to learn = muốn học."),
    build("s6x13", "Ghép câu: “Chúng tôi cần kiểm tra file.”", ["the file", "to check", "need", "We"], "We need to check the file.", "need + to V + tân ngữ."),
  ],
  "because": [
    choice("s7x6", "She stayed home ___ she was sick.", ["because of", "because", "so", "but"], 1, "because + mệnh đề."),
    choice("s7x7", "The match was cancelled ___ the rain.", ["because", "because of", "so", "although"], 1, "because of + cụm danh từ the rain."),
    fill("s7x8", "I learn English ___ I want a better job. (because/because of)", ["because"], "Sau chỗ trống là mệnh đề → because."),
    fix("s7x9", "Câu sai: “Because of she was sick, she stayed home.” Viết lại câu đúng.", ["Because she was sick, she stayed home.", "She stayed home because she was sick."], "because + mệnh đề, không dùng because of."),
    trans("s7x10", "Tôi học tiếng Anh vì tôi muốn có công việc tốt hơn.", ["I learn English because I want a better job.", "I study English because I want a better job."], "because nối lý do là mệnh đề."),
    build("s7x11", "Ghép câu: “Cô ấy vui vì đỗ kỳ thi.”", ["she passed the exam", "because", "happy", "She is"], "She is happy because she passed the exam.", "Kết quả + because + nguyên nhân."),
    listen("s7x12", "s7e1", ["Cô ấy ở lại muộn vì hạn chót đã gần.", "Cô ấy về sớm vì hạn chót xa.", "Hạn chót gần vì cô ấy ở lại muộn."], 0, "because the deadline was near = vì hạn chót đã gần."),
  ],
  "can-could": [
    choice("s8x6", "She can ___ English well.", ["speaks", "speak", "to speak", "speaking"], 1, "can + động từ gốc."),
    choice("s8x7", "___ you send me the file, please?", ["Could", "Are", "Do can", "Is"], 0, "Could you…? là lời nhờ lịch sự."),
    fill("s8x8", "I ___ swim. (can/cans)", ["can"], "can không chia theo chủ ngữ."),
    fix("s8x9", "Câu sai: “He can to drive.” Viết lại câu đúng.", ["He can drive."], "Bỏ to sau can."),
    trans("s8x10", "Bạn giúp tôi được không? (lịch sự)", ["Could you help me?", "Could you help me, please?"], "Could you + động từ gốc?"),
    build("s8x11", "Ghép câu: “Cô ấy nói tiếng Anh tốt.”", ["well", "English", "speak", "can", "She"], "She can speak English well.", "S + can + V + O."),
    listen("s8x12", "s8e2", ["Cô ấy nói được tiếng Anh.", "Cô ấy muốn nói tiếng Anh.", "Cô ấy đang nói tiếng Anh."], 0, "can speak = nói được."),
  ],
  "comparative": [
    choice("s9x7", "This bag is ___ than that one.", ["more cheap", "cheaper", "cheapest", "more cheaper"], 1, "cheap → cheaper, không nhân đôi more."),
    choice("s9x8", "English is ___ than I thought.", ["more useful", "usefuler", "most useful", "more usefuller"], 0, "Tính từ dài useful → more useful."),
    fill("s9x9", "Today is ___ than yesterday. (hot)", ["hotter"], "hot → hotter (gấp đôi t)."),
    fix("s9x10", "Câu sai: “This is more easier.” Viết lại câu đúng.", ["This is easier."], "Bỏ more, giữ easier."),
    trans("s9x11", "Cuốn sách này hay hơn cuốn kia.", ["This book is better than that one.", "This book is more interesting than that one."], "better/more interesting + than."),
    listen("s9x12", "s9e2", ["Tiếng Anh dễ hơn tôi nghĩ.", "Tiếng Anh khó hơn tôi nghĩ.", "Tiếng Anh dễ nhất."], 0, "easier than = dễ hơn."),
  ],
  "passive": [
    choice("s10x7", "The file ___ yesterday.", ["sent", "was sent", "is send", "sends"], 1, "Bị động quá khứ: was + V3 sent."),
    choice("s10x8", "The office ___ every day.", ["cleans", "is cleaned", "cleaned by", "is clean"], 1, "Bị động hiện tại: is + V3 cleaned."),
    fill("s10x9", "The meeting was ___ to Friday. (postpone)", ["postponed"], "was + V3 postponed."),
    fix("s10x10", "Câu sai: “The email sent yesterday.” Viết lại câu bị động đúng.", ["The email was sent yesterday."], "Thiếu be: was sent."),
    trans("s10x11", "Báo cáo được gửi mỗi thứ Sáu.", ["The report is sent every Friday."], "is sent = được gửi."),
    listen("s10x12", "s10e2", ["Văn phòng được dọn dẹp mỗi ngày.", "Văn phòng sạch mỗi ngày.", "Chúng tôi dọn văn phòng hôm nay."], 0, "is cleaned = được dọn dẹp."),
  ],
  "how-much-many": [
    choice("s11x7", "How ___ is this bag?", ["many", "much", "long", "often"], 1, "Hỏi giá: How much?"),
    choice("s11x8", "How ___ people are coming?", ["much", "many", "old", "far"], 1, "people đếm được → many."),
    fill("s11x9", "How ___ time do we have? (much/many)", ["much"], "time không đếm được → much."),
    fix("s11x10", "Câu sai: “How many money do you need?” Viết lại câu đúng.", ["How much money do you need?"], "money không đếm được → much."),
    trans("s11x11", "Cái này giá bao nhiêu?", ["How much is this?", "How much does this cost?"], "How much is this?"),
    listen("s11x12", "s11e3", ["Chiếc túi này giá bao nhiêu?", "Có bao nhiêu chiếc túi?", "Chiếc túi này nặng bao nhiêu?"], 0, "How much is this bag? hỏi giá."),
  ],
  "used-to": [
    choice("s12x7", "She ___ work in a bank.", ["used to", "is used to", "use to yesterday", "uses to"], 0, "Từng làm trong quá khứ: used to work."),
    choice("s12x8", "I am used to ___ early.", ["wake up", "waking up", "woke up", "wakes up"], 1, "be used to + V-ing."),
    fill("s12x9", "He didn't ___ to smoke. (use/used)", ["use"], "didn't + use to."),
    fix("s12x10", "Câu sai: “I used to waking up late.” Viết lại câu đúng.", ["I used to wake up late."], "used to + động từ gốc."),
    trans("s12x11", "Trước đây cô ấy từng sống ở Hà Nội.", ["She used to live in Hanoi."], "used to live in…"),
    listen("s12x12", "s12e2", ["Trước đây chúng tôi thường họp vào mỗi thứ Sáu.", "Chúng tôi đã quen họp vào thứ Sáu.", "Chúng tôi sẽ họp vào thứ Sáu."], 0, "used to meet = thường họp trước đây."),
  ],
};

for (const section of SENTENCE_SECTIONS) {
  const extra = EXTRA[section.id];
  if (extra) section.exercises.push(...extra);
}

SENTENCE_FINAL_TEST.push(
  choice("f13", "There ___ a problem with the file.", ["are", "is", "have", "were many"], 1, "a problem số ít → is."),
  fix("f14", "Câu sai: “She is writes content.” Viết lại câu đúng.", ["She writes content."], "Động từ thường không cần is."),
  choice("f15", "We need ___ the report today.", ["finish", "to finish", "finishes", "finished"], 1, "need + to V."),
  trans("f16", "Chúng tôi học ở nhà vào buổi tối.", ["We study at home in the evening."], "Nơi chốn trước thời gian."),
  choice("f17", "This phone is ___ than that one.", ["more expensive", "expensiver", "most expensive", "more expensiver"], 0, "Tính từ dài → more expensive."),
  fix("f18", "Câu sai: “The report sent yesterday.” Viết lại câu bị động đúng.", ["The report was sent yesterday."], "Bị động cần was + V3."),
  choice("f19", "How ___ students passed?", ["much", "many", "long", "often"], 1, "students đếm được → many."),
  trans("f20", "Trước đây tôi từng dậy muộn, nay đã quen dậy sớm.", ["I used to wake up late, but now I am used to waking up early.", "I used to get up late, but now I am used to getting up early."], "used to + V đối lập be used to + V-ing."),
);
