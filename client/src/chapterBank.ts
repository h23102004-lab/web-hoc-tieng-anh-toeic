// Bộ luyện theo chương — biên soạn mới 100% theo format sách luyện TOEIC:
// Chapter 1 Listening Part 1-4 (Theme Notes + Mini-Tests),
// Chapter 2 Grammar Part 5-6 (10 bài ngữ pháp + Mini-Tests + Review + Final),
// Chapter 3 Reading Part 7 (Theme Notes + Mini-Tests),
// Chapter 4 Practice Test (dùng ngân hàng gộp, đúng tỉ lệ 200 câu).
// Không sao chép câu hỏi/đoạn văn/transcript/hình/đáp án của bất kỳ sách hay đề nào:
// mọi tình huống, câu hỏi, audio và tranh đều tự biên soạn theo dạng bài TOEIC thật.
import type { DictationItem, Mcq, PartGroup, Vocab } from "./data";

import imgSupermarket from "./assets/photo-supermarket.jpg";
import imgStation from "./assets/photo-station.jpg";
import imgPainting from "./assets/photo-painting.jpg";
import imgLibrary from "./assets/photo-library.jpg";
import imgCafe from "./assets/photo-cafe.jpg";
import imgAirport from "./assets/photo-airport.jpg";

const q = (text: string, options: string[], answer: number, explain: string): Mcq => ({
  q: text,
  options,
  answer,
  explain,
});

export interface ThemeNote {
  title: string;
  points: string[];
}

export const LISTENING_THEME_NOTES: Record<string, ThemeNote[]> = {
  part1: [
    {
      title: "Chủ đề tranh thường gặp",
      points: [
        "Nơi làm việc: văn phòng, phòng họp, kho hàng, quầy lễ tân, công trường sửa chữa.",
        "Nơi công cộng: siêu thị, nhà ga, sân bay, thư viện, quán cà phê, nhà hàng.",
        "Ảnh thật không người: đồ vật xếp đặt (bàn ghế, kệ hàng, xe cộ) — đáp án đúng thường dùng bị động hoặc there is/are.",
      ],
    },
    {
      title: "Bốn loại bẫy kinh điển",
      points: [
        "Sai người: tranh có phụ nữ nhưng câu nói a man; hoặc số người không khớp (some people khi chỉ có một người).",
        "Sai hành động: người đang đứng cạnh xe đẩy nhưng câu nói đang lái xe; đang cầm sách nhưng câu nói đang viết.",
        "Vật không có trong tranh: câu nhắc điện thoại/bảng/máy tính không hề xuất hiện.",
        "Sai vị trí/quan hệ: on the shelf khác next to the shelf; in front of khác behind.",
      ],
    },
    {
      title: "Cách làm trong phòng thi",
      points: [
        "5 giây trước khi nghe: xác định người chính, hành động chính, 2-3 đồ vật nổi bật.",
        "Nghe từng câu A-D, gạch câu sai ngay; câu đúng thường là hiện tại tiếp diễn (is/are + V-ing) hoặc bị động (is/are + V3).",
        "Cẩn thận âm giống: cart/card, shelf/chef, work/walk, seats/sheets.",
      ],
    },
  ],
  part2: [
    {
      title: "Dạng câu hỏi",
      points: [
        "Wh-: Who (người), Where (nơi), When (thời gian), Why (lý do), How much/long/often (giá/độ dài/tần suất), What (việc/vật).",
        "Yes/No: Do/Does/Did/Is/Are/Have...? Đáp án đúng có thể là Yes/No hoặc đáp gián tiếp không cần Yes/No.",
        "Lựa chọn: ... or ...? phải chọn một vế; Yes, please là bẫy.",
        "Đề nghị/nhờ vả: Why don't we...? / Could you...? / Would you like...? — đáp bằng đồng ý, từ chối khéo hoặc hành động.",
        "Câu trần thuật báo tin/sự cố: đáp bằng phản ứng hoặc hành động xử lý, không cần Yes/No.",
      ],
    },
    {
      title: "Bẫy cần tránh",
      points: [
        "Từ lặp lại: đáp án nhiễu hay lặp lại từ trong câu hỏi nhưng trả lời sai loại thông tin.",
        "Âm giống: fifteen/fifty, can/can't, work/walk, late/great, price/prize.",
        "Đáp gián tiếp: 'When will the report be ready?' — 'As soon as I check the numbers.' vẫn đúng dù không có mốc giờ.",
        "Phủ định trong câu hỏi (Isn't...? / Haven't you...?) trả lời theo sự thật, không theo Yes/No máy móc.",
      ],
    },
  ],
  part3: [
    {
      title: "Tình huống hội thoại",
      points: [
        "Công việc: giao việc, đổi lịch họp, báo cáo tiến độ, phỏng vấn, đào tạo nhân viên mới.",
        "Dịch vụ: đặt phòng, đặt bàn, khiếu nại, đổi/trả hàng, hỏi thông tin sản phẩm.",
        "Đời sống công sở: đi công tác, sửa thiết bị, tổ chức sự kiện, thuê địa điểm.",
      ],
    },
    {
      title: "Dạng câu hỏi và cách nghe",
      points: [
        "Đọc trước 3 câu hỏi + đáp án trong lúc chờ: gạch từ khóa để biết cần nghe gì.",
        "Câu mục đích/nơi chốn thường trả lời ở lượt thoại đầu; câu hành động tiếp theo ở lượt cuối.",
        "Câu suy luận (What does the man imply?) và ý định người nói (Why does the woman say...?) cần hiểu cả ngữ cảnh, không bắt từ đơn lẻ.",
        "Câu kèm bảng/biểu đồ: nghe con số/tên rồi đối chiếu bảng in trong đề.",
        "Bẫy: thông tin bị sửa lại giữa chừng (đổi giờ, đổi giá) — đáp án đúng là thông tin cuối cùng.",
      ],
    },
  ],
  part4: [
    {
      title: "Dạng bài nói",
      points: [
        "Thông báo: sân bay/nhà ga, tòa nhà, công ty (đổi lịch, bảo trì, sự kiện).",
        "Quảng cáo/giới thiệu sản phẩm, dịch vụ, khóa học, chương trình khuyến mãi.",
        "Tin nhắn thoại, bài phát biểu chào mừng, hướng dẫn tham quan, bản tin ngắn.",
      ],
    },
    {
      title: "Cách nghe hiệu quả",
      points: [
        "Câu đầu thường cho biết người nói là ai, nói ở đâu, mục đích gì.",
        "Nghe số liệu kèm đơn vị: giờ, ngày, giá, phần trăm, số phòng/tầng — bẫy hay đưa 2-3 con số gần nhau.",
        "Câu 'What are listeners asked to do?' đáp án nằm ở phần cuối bài nói.",
        "Ghi nhanh từ khóa thay vì cố nhớ cả câu; bài nói chỉ phát một lượt như phòng thi.",
      ],
    },
  ],
};

export const READING_THEME_NOTES: ThemeNote[] = [
  {
    title: "Loại văn bản Part 7",
    points: [
      "Đoạn đơn: email, thư, thông báo, quảng cáo, bài báo ngắn, lịch trình, biểu mẫu, tin nhắn chuỗi.",
      "Đoạn đôi/ba: email + hóa đơn, quảng cáo + email đặt hàng, thông báo + lịch biểu — câu hỏi chéo cần ghép thông tin từ 2-3 đoạn.",
      "Đề thật Part 7 có 54 câu: 29 câu đoạn đơn, 25 câu đoạn đôi/ba.",
    ],
  },
  {
    title: "Dạng câu hỏi",
    points: [
      "Chi tiết: tìm đúng dòng chứa thông tin, đáp án thường diễn đạt lại (paraphrase) chứ không chép nguyên văn.",
      "NOT/TRUE: ba đáp án đúng theo bài, một đáp án sai/không được nhắc — phải kiểm chứng từng đáp án.",
      "Suy luận: kết luận rút ra từ 2 chi tiết trở lên; tránh đáp án nói quá hoặc thêm thông tin ngoài bài.",
      "Mục đích: Why was the email written? — nhìn câu đầu/cuối và người nhận.",
      "Từ đồng nghĩa: nghĩa của từ trong ngữ cảnh đoạn văn, không phải nghĩa đầu tiên trong từ điển.",
      "Câu chèn vị trí [1]-[4]: chọn chỗ câu cho sẵn nối mạch nhất, chú ý đại từ và từ nối.",
    ],
  },
  {
    title: "Chiến thuật thời gian",
    points: [
      "Reading 75 phút cho Part 5-7: Part 5 khoảng 10 phút, Part 6 khoảng 8 phút, còn lại cho Part 7.",
      "Đọc câu hỏi trước, gạch từ khóa (tên, số, ngày) rồi quét đoạn văn tìm vị trí.",
      "Câu khó bỏ qua, đánh dấu quay lại sau; không để một câu ăn mất thời gian của ba câu dễ.",
    ],
  },
];

// ---------- Chapter 1 · Part 1 Mini-Test (6 tranh, câu mô tả mới) ----------
const p1 = (
  id: string,
  image: string,
  imageAlt: string,
  options: string[],
  answer: number,
  explain: string,
): PartGroup => ({
  id,
  image,
  imageAlt,
  audio: id,
  transcript: options.map((o, i) => `${"ABCD"[i]}. ${o}`).join(" "),
  questions: [q("Chọn câu mô tả đúng nhất bức tranh.", options, answer, explain)],
});

export const CH_PART1: PartGroup[] = [
  p1(
    "ch1p1a",
    imgSupermarket,
    "Ảnh thật siêu thị: người phụ nữ với tay lấy món hàng trên kệ cao trong lối đi siêu thị",
    [
      "A man is pushing a cart down an aisle.",
      "A woman is reaching for an item on a high shelf.",
      "A cashier is holding a scanner at a checkout counter.",
      "Some groceries are being placed on a shelf.",
    ],
    1,
    "Người phụ nữ đang với tay lấy hàng trên kệ cao. Bẫy: không có xe đẩy hay thu ngân trong ảnh; hàng hóa đã ở trên kệ, không ai đang xếp lên.",
  ),
  p1(
    "ch1p1b",
    imgStation,
    "Ảnh thật nhà ga: nhiều hành khách đứng chờ trên sân ga cạnh đường ray",
    [
      "Some passengers are waiting on the platform.",
      "A woman is carrying a suitcase onto a train.",
      "A train is arriving at the station.",
      "A man is reading a newspaper on a bench.",
    ],
    0,
    "Hành khách đứng chờ trên sân ga. Bẫy: không thấy tàu đang vào ga, không ai xách vali lên tàu hay ngồi đọc báo.",
  ),
  p1(
    "ch1p1c",
    imgPainting,
    "Ảnh thật sửa nhà: người phụ nữ đứng trên thang sơn tường trắng bằng con lăn",
    [
      "A man is climbing down from a ladder.",
      "A woman is painting a wall with a roller.",
      "A worker is repairing a desk in an office.",
      "Paint cans are stacked on top of a table.",
    ],
    1,
    "Người phụ nữ đứng trên thang, dùng con lăn sơn tường. Bẫy: không phải đàn ông trèo xuống thang, không sửa bàn và không có lon sơn xếp trên bàn.",
  ),
  p1(
    "ch1p1d",
    imgLibrary,
    "Ảnh thật thư viện: ba sinh viên ngồi học quanh bàn gỗ trước kệ sách cao",
    [
      "A man is putting a book back on a shelf.",
      "Some students are studying at a table in a library.",
      "A woman is placing a book on a bookshelf.",
      "The library is completely empty.",
    ],
    1,
    "Ba sinh viên ngồi học quanh bàn trong thư viện. Bẫy: không ai đứng xếp sách lên kệ và thư viện không trống.",
  ),
  p1(
    "ch1p1e",
    imgCafe,
    "Ảnh thật quán cà phê: nhân viên pha chế đang rót cà phê vào tách sau quầy",
    [
      "A barista is pouring coffee into a cup.",
      "Some customers are waiting in a long line.",
      "A man is wiping a table near the window.",
      "Cups have been stacked beside the sink.",
    ],
    0,
    "Nhân viên pha chế đang rót cà phê vào tách. Các câu còn lại nhắc hàng người chờ, lau bàn, xếp tách — không đúng hành động chính trong tranh.",
  ),
  p1(
    "ch1p1f",
    imgAirport,
    "Ảnh thật sân bay: người phụ nữ kéo vali trắng đi trong hành lang nhà ga",
    [
      "A plane is taking off from the runway.",
      "Some luggage has been left on the floor.",
      "A woman is pulling a suitcase through the terminal.",
      "A woman is boarding a bus outside the terminal.",
    ],
    2,
    "Người phụ nữ kéo vali trắng đi trong hành lang nhà ga. Bẫy: không có máy bay cất cánh hay xe buýt; vali đang được kéo theo, không bị bỏ lại.",
  ),
];

// ---------- Chapter 1 · Part 2 Mini-Test (25 câu) ----------
const p2 = (
  id: string,
  prompt: string,
  options: string[],
  answer: number,
  explain: string,
): PartGroup => ({
  id,
  audio: id,
  transcript: `${prompt} ${options.map((o, i) => `${"ABC"[i]}. ${o}`).join(" ")}`,
  questions: [q("Nghe câu hỏi và chọn câu đáp phù hợp nhất.", options, answer, explain)],
});

export const CH_PART2: PartGroup[] = [
  p2("ch1p2a", "Who will lead the training session tomorrow?", ["Ms. Alvarez from human resources.", "It will last about two hours.", "In the conference room upstairs."], 0, "Who hỏi người → Ms. Alvarez. Bẫy: thời lượng và địa điểm đều liên quan buổi đào tạo nhưng sai loại thông tin."),
  p2("ch1p2b", "When does the new store open to the public?", ["It is near the train station.", "On the first Monday of next month.", "Yes, it opened last year."], 1, "When hỏi thời gian → thứ Hai đầu tháng tới. Bẫy: Yes cho câu hỏi Wh- và địa điểm."),
  p2("ch1p2c", "How often do you back up the company files?", ["Every Friday afternoon.", "It takes about an hour.", "On the shared drive."], 0, "How often hỏi tần suất → mỗi chiều thứ Sáu. Bẫy: độ dài và nơi lưu."),
  p2("ch1p2d", "Would you rather meet in the morning or in the afternoon?", ["Yes, that works for me.", "The meeting room is booked.", "The afternoon is better for my team."], 2, "Câu hỏi lựa chọn or → chọn buổi chiều. Yes là bẫy kinh điển."),
  p2("ch1p2e", "Why was the shipment delayed?", ["It should arrive on Thursday.", "The supplier ran out of packaging materials.", "About fifty boxes in total."], 1, "Why hỏi lý do → nhà cung cấp hết vật liệu đóng gói. Bẫy: ngày đến và số lượng."),
  p2("ch1p2f", "Have you reviewed the contract yet?", ["The contract is twenty pages long.", "Yes, I signed it this morning.", "I am still checking the final clause."], 2, "Đáp gián tiếp: vẫn đang kiểm tra điều khoản cuối = chưa xong. Bẫy: ký rồi mâu thuẫn với việc đang xem xét; độ dài hợp đồng là từ lặp."),
  p2("ch1p2g", "Where should I park my car during the conference?", ["The conference starts at nine.", "There is a garage behind the hotel.", "Parking fees are quite reasonable."], 1, "Where hỏi nơi → bãi đỗ sau khách sạn. Bẫy lặp từ conference/parking."),
  p2("ch1p2h", "Could you send me the updated price list?", ["Sure, I will email it right after lunch.", "The prices went up last month.", "It is a long list of products."], 0, "Lời nhờ → đồng ý và nói thời điểm gửi. Bẫy lặp từ price/list."),
  p2("ch1p2i", "How long is the warranty on this printer?", ["It prints very quickly.", "Two years, including parts and labor.", "About fifteen pages per minute."], 1, "How long hỏi thời hạn bảo hành → hai năm. Bẫy: tốc độ in cũng là con số."),
  p2("ch1p2j", "The air conditioner in my office is making a strange noise.", ["My office is on the fourth floor.", "I will ask maintenance to take a look.", "Yes, it is a quiet room."], 1, "Câu trần thuật báo sự cố → hành động xử lý: gọi bảo trì. Bẫy âm noise/quiet đối nghịch."),
  p2("ch1p2k", "What time should we leave for the airport?", ["The flight lands at noon.", "At least three hours before departure.", "By taxi, if traffic is light."], 1, "What time hỏi giờ đi → ít nhất ba giờ trước giờ bay (đáp gián tiếp theo mốc). Bẫy: giờ hạ cánh và phương tiện."),
  p2("ch1p2l", "Didn't you receive my message about the schedule change?", ["No, it must have gone to my spam folder.", "The schedule is on the wall.", "Yes, I changed it yesterday."], 0, "Câu hỏi phủ định → trả lời theo sự thật: chưa nhận, chắc vào thư rác. Bẫy lặp schedule/change."),
  p2("ch1p2m", "How much does it cost to rent the hall for a day?", ["It can hold three hundred people.", "Around eight hundred dollars.", "For the whole weekend."], 1, "How much hỏi giá → khoảng 800 đô. Bẫy: sức chứa và thời gian thuê."),
  p2("ch1p2n", "Why don't we order lunch from the new place across the street?", ["Because the street is busy at noon.", "Good idea, their sandwiches are excellent.", "I ordered a new desk yesterday."], 1, "Why don't we là đề nghị → đồng ý. Bẫy Because và âm giống order/ordered."),
  p2("ch1p2o", "Who is responsible for booking the venue?", ["The venue holds two hundred guests.", "It was booked last week.", "The events team handles all bookings."], 2, "Who hỏi người/đơn vị phụ trách → đội sự kiện. Bẫy lặp venue/booked."),
  p2("ch1p2p", "Is the report ready for the director?", ["She is in a meeting until three.", "Almost, I just need to add the charts.", "The director's office is upstairs."], 1, "Đáp gián tiếp: gần xong, còn thêm biểu đồ. Bẫy lặp director."),
  p2("ch1p2q", "Where can I buy a ticket for the city tour?", ["The tour lasts about three hours.", "At the information desk in the lobby.", "Tickets are fifteen dollars each."], 1, "Where hỏi nơi mua → quầy thông tin ở sảnh. Bẫy: thời lượng và giá vé."),
  p2("ch1p2r", "How did the interview go yesterday?", ["It went well, they will call me Friday.", "At their head office downtown.", "With the hiring manager."], 0, "How hỏi kết quả/diễn biến → suôn sẻ. Bẫy: địa điểm và người phỏng vấn."),
  p2("ch1p2s", "Should I print the handouts in color or black and white?", ["The printer is out of paper.", "Color would look more professional.", "About thirty copies, please."], 1, "Câu hỏi lựa chọn → chọn in màu. Bẫy lặp printer và số lượng."),
  p2("ch1p2t", "When will the results be announced?", ["The results were impressive.", "On the company website next week.", "By the human resources team."], 1, "When hỏi thời gian → tuần tới (kèm nơi đăng). Bẫy lặp results và người công bố."),
  p2("ch1p2u", "Can you cover my shift on Saturday?", ["The shift starts at eight.", "Sorry, I will be out of town then.", "Yes, Saturday is usually quiet."], 1, "Lời nhờ đổi ca → từ chối khéo kèm lý do. Bẫy lặp shift/Saturday nhưng không trả lời được hay không."),
  p2("ch1p2v", "What is the deadline for submitting expense reports?", ["Expenses were higher this month.", "By the last day of each month.", "To the finance department."], 1, "What is the deadline hỏi hạn → ngày cuối mỗi tháng. Bẫy lặp expense và nơi nộp."),
  p2("ch1p2w", "How many people have registered for the workshop?", ["Registration closes on Friday.", "So far, about forty-five.", "In the main auditorium."], 1, "How many hỏi số người → khoảng 45. Bẫy: hạn đăng ký và địa điểm."),
  p2("ch1p2x", "The client wants to move our meeting to Thursday.", ["That is fine, my Thursday is free.", "The client is from overseas.", "Meetings usually last an hour."], 0, "Câu trần thuật thông báo đổi lịch → phản ứng đồng ý. Bẫy lặp client/meeting."),
  p2("ch1p2y", "Why is the elevator out of service today?", ["It goes up to the tenth floor.", "Workers are replacing a worn cable.", "Please use the stairs on the left."], 1, "Why hỏi lý do → đang thay cáp mòn. Bẫy: hướng dẫn dùng thang bộ là phản ứng, không phải lý do."),
];

// ---------- Chapter 1 · Part 3 Mini-Test (6 hội thoại, 18 câu) ----------
export const CH_PART3: PartGroup[] = [
  {
    id: "ch1p3a",
    audio: "ch1p3a",
    transcript:
      "W: Hi, Daniel. The client moved our product launch from May tenth to May seventeenth, so we have one extra week. M: That helps. The packaging samples will not arrive until May twelfth, and I was worried we would have nothing to show. W: Exactly. But the venue is only available on the seventeenth in the morning, so the event will start at nine instead of two. M: Then I should tell the catering company to prepare breakfast instead of lunch. W: Please do that today, and ask them for a revised invoice.",
    questions: [
      q("Why does the woman say they have one extra week?", ["The packaging samples arrived early.", "The client postponed the product launch.", "The venue offered a discount.", "The catering company changed its menu."], 1, "Khách hàng dời buổi ra mắt từ 10/5 sang 17/5 nên có thêm một tuần. Bẫy: mẫu bao bì đến 12/5, không phải đến sớm."),
      q("What problem does the man mention?", ["The venue is too small.", "The invoice is incorrect.", "The samples will arrive after the original date.", "The client canceled the event."], 2, "Mẫu bao bì đến 12/5, sau ngày ra mắt ban đầu 10/5. Bẫy hóa đơn: chỉ yêu cầu hóa đơn sửa lại, không nói sai."),
      q("What will the man do today?", ["Contact the catering company.", "Book a new venue.", "Send samples to the client.", "Prepare breakfast for guests."], 0, "Người phụ nữ nhờ anh ấy liên hệ công ty suất ăn hôm nay để đổi bữa trưa thành bữa sáng và xin hóa đơn mới."),
    ],
  },
  {
    id: "ch1p3b",
    audio: "ch1p3b",
    transcript:
      "M: Excuse me, I bought this jacket here last week, but the zipper is already broken. W: I am sorry about that. Do you have the receipt with you? M: I do, but I would rather exchange it for the same jacket in a larger size if possible. W: Let me check. We have the larger size in black, but not in blue. M: Black is fine. W: Great, I will bring one from the stockroom. The exchange is free since the item is defective.",
    questions: [
      q("Where does the conversation most likely take place?", ["At a clothing store.", "At a tailor's shop.", "At a laundry service.", "At a warehouse."], 0, "Mua áo, đổi size, phòng kho của cửa hàng → cửa hàng quần áo. Bẫy thợ may/giặt ủi liên quan áo nhưng không có đổi hàng."),
      q("What does the man want to do?", ["Get a refund in cash.", "Have the zipper repaired.", "Exchange the jacket for a larger size.", "Buy a second jacket in blue."], 2, "Anh ấy nói rõ muốn đổi áo cùng loại size lớn hơn, không đòi hoàn tiền hay sửa khóa kéo."),
      q("What will the woman do next?", ["Check the man's receipt.", "Bring a jacket from the stockroom.", "Order a blue jacket online.", "Call the store manager."], 1, "Cô ấy sẽ lấy áo đen size lớn từ phòng kho. Biên lai đã hỏi xong ở lượt trước."),
    ],
  },
  {
    id: "ch1p3c",
    audio: "ch1p3c",
    transcript:
      "W: The office printer on the third floor keeps jamming whenever we print more than twenty pages. M: That model is six years old. Instead of repairing it again, I think we should replace it. W: I agree, but the budget for equipment is almost used up this quarter. M: The new model I found costs nine hundred dollars, and the supplier offers a ten percent discount this month. W: That brings it to eight hundred ten. Let me check with finance this afternoon and get back to you.",
    questions: [
      q("What is the problem with the printer?", ["It prints too slowly.", "It jams on long documents.", "It is out of ink.", "It makes a loud noise."], 1, "Máy in kẹt giấy khi in hơn 20 trang. Các bẫy khác không được nhắc."),
      q("What does the man suggest?", ["Repairing the printer again.", "Moving the printer to another floor.", "Buying a replacement printer.", "Printing fewer pages."], 2, "Anh ấy đề xuất thay máy mới thay vì sửa tiếp. Bẫy sửa lại là điều anh ấy muốn tránh."),
      q("How much would the new printer cost after the discount?", ["Nine hundred dollars.", "Eight hundred ten dollars.", "Ninety dollars.", "Eight hundred dollars."], 1, "900 đô giảm 10% còn 810 đô — người phụ nữ tự tính trong hội thoại. Bẫy 90 là số tiền giảm."),
    ],
  },
  {
    id: "ch1p3d",
    audio: "ch1p3d",
    passage:
      "Bảng giá phòng họp (theo giờ)\nPhòng A — 20 người — $40/giờ\nPhòng B — 40 người — $65/giờ\nPhòng C — 80 người — $110/giờ\nPhòng D — 120 người — $150/giờ",
    transcript:
      "M: We need a room for the sales training next Tuesday. About sixty people will attend. W: Then the two smaller rooms will not work. The eighty-person room is available all day, but the largest one is only free in the afternoon. M: The training runs from nine to four, so we need the room for the whole day. W: Then there is really only one choice. Shall I reserve it and order coffee for the morning break? M: Yes, please, and ask for a projector as well.",
    questions: [
      q("How many people will attend the training?", ["About forty.", "About sixty.", "About eighty.", "About one hundred twenty."], 1, "Khoảng 60 người tham dự. Các số còn lại là sức chứa trong bảng — bẫy đối chiếu bảng."),
      q("Look at the table. Which room will they most likely reserve?", ["Room A.", "Room B.", "Room C.", "Room D."], 2, "60 người cần phòng 80 người (Phòng C) vì phòng lớn nhất chỉ trống buổi chiều, còn buổi đào tạo kéo dài cả ngày. Phòng A/B quá nhỏ."),
      q("What does the man ask the woman to do?", ["Order coffee and request a projector.", "Shorten the training session.", "Invite more participants.", "Move the training to the afternoon."], 0, "Anh ấy đồng ý đặt phòng, cà phê giờ giải lao và xin thêm máy chiếu."),
    ],
  },
  {
    id: "ch1p3e",
    audio: "ch1p3e",
    transcript:
      "W: I am calling about the apartment listed on your website. Is it still available? M: Yes, it is. It has two bedrooms and comes fully furnished. W: The listing says fifteen hundred a month. Does that include utilities? M: Water is included, but electricity and internet are separate. W: That works for me. Could I see it this Saturday morning? M: Certainly. The current tenant moves out on Friday, so Saturday is perfect. I will text you the address.",
    questions: [
      q("Why does the woman call?", ["To report a problem with her apartment.", "To ask about a rental listing.", "To arrange furniture delivery.", "To pay her utility bill."], 1, "Cô ấy gọi hỏi về căn hộ cho thuê trên website. Bẫy tiện ích/nội thất là chi tiết trong cuộc gọi."),
      q("What is included in the rent?", ["Electricity.", "Internet service.", "Water.", "Parking."], 2, "Tiền thuê gồm nước; điện và internet tính riêng. Bẫy là hai khoản bị loại trừ."),
      q("When will the woman see the apartment?", ["On Friday evening.", "On Saturday morning.", "Next Monday.", "This afternoon."], 1, "Cô ấy hẹn xem sáng thứ Bảy; thứ Sáu là ngày người thuê cũ dọn ra — bẫy mốc thời gian."),
    ],
  },
  {
    id: "ch1p3f",
    audio: "ch1p3f",
    transcript:
      "M: Ms. Chen, the design team finished the new brochure, but the photos look a bit dark in print. W: I noticed that too. Could we brighten them and print a second proof? M: We can, but the printing company needs the final file by Wednesday to meet the trade show deadline. W: Today is Monday, so we have two days. Please adjust the photos and send me the proof tomorrow morning. M: Will do. I will also double-check the product prices, since two of them changed last week.",
    questions: [
      q("What is the problem with the brochure?", ["The text has spelling errors.", "The photos are too dark.", "The paper is too thin.", "The prices are missing."], 1, "Ảnh in ra hơi tối. Giá sản phẩm có thay đổi nhưng không phải lỗi của bản in thử."),
      q("When must the final file be sent to the printing company?", ["On Monday.", "On Tuesday morning.", "By Wednesday.", "After the trade show."], 2, "Hạn gửi file cuối là thứ Tư để kịp hội chợ. Thứ Ba là hạn gửi bản proof cho Ms. Chen — bẫy hai mốc."),
      q("What will the man also do?", ["Book a booth at the trade show.", "Verify the product prices.", "Hire a photographer.", "Rewrite the brochure text."], 1, "Ngoài chỉnh sáng ảnh, anh ấy kiểm tra lại giá vì hai giá đã thay đổi tuần trước."),
    ],
  },
];

// ---------- Chapter 1 · Part 4 Mini-Test (5 bài nói, 15 câu) ----------
export const CH_PART4: PartGroup[] = [
  {
    id: "ch1p4a",
    audio: "ch1p4a",
    transcript:
      "Attention, passengers on flight seven forty-two to Chicago. Due to weather conditions at our destination, boarding will be delayed by approximately forty minutes. We now expect to begin boarding at gate twelve at three fifteen. Passengers who need to change connecting flights should visit the service desk near gate ten. We apologize for the inconvenience and will provide another update in twenty minutes.",
    questions: [
      q("Why is boarding delayed?", ["A mechanical problem.", "Weather at the destination.", "A late crew arrival.", "Airport construction."], 1, "Thông báo nói rõ do thời tiết ở điểm đến. Các lý do còn lại không được nhắc."),
      q("What time will boarding begin?", ["At two thirty-five.", "At three fifteen.", "At three forty.", "In twenty minutes."], 1, "Bắt đầu lên máy bay lúc 3:15 tại cổng 12. Bẫy: 40 phút là độ trễ, 20 phút là lúc cập nhật tiếp."),
      q("What should some passengers do?", ["Go to the service desk near gate ten.", "Wait at gate twelve.", "Collect their luggage.", "Board a different flight immediately."], 0, "Hành khách cần đổi chuyến nối phải đến quầy dịch vụ gần cổng 10."),
    ],
  },
  {
    id: "ch1p4b",
    audio: "ch1p4b",
    transcript:
      "Welcome to Greenfield Fitness Center. This month, new members who sign up for an annual plan will receive two free personal training sessions and a twenty percent discount on the joining fee. Our facilities include a swimming pool, a sauna, and over sixty exercise machines. The center is open from five in the morning until eleven at night, seven days a week. Visit the front desk today to schedule a free tour.",
    questions: [
      q("What is being advertised?", ["A swimming pool.", "A fitness center.", "A training course for coaches.", "A sports equipment store."], 1, "Quảng cáo trung tâm thể hình Greenfield. Hồ bơi/máy tập là tiện ích, không phải thứ được quảng cáo chính."),
      q("What do new members receive this month?", ["A free annual plan.", "Two free training sessions.", "A free sauna pass for a year.", "Twenty percent off monthly fees."], 1, "Hội viên mới gói năm được 2 buổi huấn luyện cá nhân miễn phí và giảm 20% phí gia nhập. Bẫy: giảm giá áp cho phí gia nhập, không phải phí tháng."),
      q("What are listeners invited to do?", ["Join a swimming class.", "Schedule a free tour.", "Meet a personal trainer.", "Visit the website."], 1, "Cuối quảng cáo mời đến quầy lễ tân đặt tour tham quan miễn phí."),
    ],
  },
  {
    id: "ch1p4c",
    audio: "ch1p4c",
    transcript:
      "Good morning, everyone. This is a reminder that the annual fire drill will take place tomorrow, Thursday, at ten thirty. When the alarm sounds, please leave the building through the nearest stairwell and gather in the parking lot across the street. Do not use the elevators. Floor wardens will check each office and report to the safety officer. The drill should take no more than fifteen minutes, and normal work will resume afterward.",
    questions: [
      q("What is the purpose of the announcement?", ["To announce a building closure.", "To remind staff about a fire drill.", "To introduce a new safety officer.", "To report a fire in the building."], 1, "Thông báo nhắc về diễn tập phòng cháy ngày mai. Không có cháy thật hay đóng cửa tòa nhà."),
      q("Where should employees gather?", ["In the lobby.", "On the nearest stairwell.", "In the parking lot across the street.", "In their offices."], 2, "Tập trung ở bãi đỗ xe bên kia đường. Cầu thang là lối thoát, không phải điểm tập trung."),
      q("How long will the drill take?", ["About ten minutes.", "No more than fifteen minutes.", "Thirty minutes.", "All morning."], 1, "Diễn tập không quá 15 phút. Bẫy: 10:30 là giờ bắt đầu."),
    ],
  },
  {
    id: "ch1p4d",
    audio: "ch1p4d",
    transcript:
      "Hello, this is Rachel from BrightSmile Dental Clinic. I am calling to remind you about your appointment on Friday, June sixth, at two o'clock. Please arrive ten minutes early to update your insurance information. If you need to reschedule, please call us at least twenty-four hours in advance so we can offer the slot to another patient. We look forward to seeing you on Friday.",
    questions: [
      q("Why does Rachel call?", ["To confirm a payment.", "To remind a patient about an appointment.", "To offer a discount on treatment.", "To report test results."], 1, "Cuộc gọi nhắc lịch hẹn nha khoa thứ Sáu 6/6 lúc 2 giờ."),
      q("Why should the patient arrive early?", ["To update insurance information.", "To fill out a survey.", "To meet a new dentist.", "To pay in advance."], 0, "Đến sớm 10 phút để cập nhật thông tin bảo hiểm."),
      q("What should the patient do to reschedule?", ["Send an email the same day.", "Call at least a day in advance.", "Visit the clinic in person.", "Wait until Friday morning."], 1, "Gọi trước ít nhất 24 giờ để phòng khám nhường chỗ cho bệnh nhân khác."),
    ],
  },
  {
    id: "ch1p4e",
    audio: "ch1p4e",
    transcript:
      "Ladies and gentlemen, welcome aboard the River City sightseeing cruise. During the next ninety minutes, we will pass under five bridges and stop briefly at the old harbor, where you can take photographs. Refreshments are available on the lower deck, and restrooms are located at the back of the boat. For your safety, please remain seated while the boat is leaving the dock. Our first point of interest, the Central Bridge, will appear on your left in just a moment.",
    questions: [
      q("How long will the cruise last?", ["Sixty minutes.", "Ninety minutes.", "Two hours.", "Five hours."], 1, "Chuyến tham quan kéo dài 90 phút. Bẫy: năm là số cây cầu."),
      q("What can passengers do at the old harbor?", ["Buy refreshments.", "Take photographs.", "Leave the boat for a tour.", "Use the restrooms."], 1, "Tàu dừng ngắn ở bến cảng cũ để hành khách chụp ảnh. Đồ ăn nhẹ ở tầng dưới."),
      q("What are passengers asked to do for safety?", ["Wear life jackets.", "Stay seated while leaving the dock.", "Keep children away from the rail.", "Avoid the lower deck."], 1, "Yêu cầu an toàn: ngồi yên khi tàu rời bến."),
    ],
  },
];

// ---------- Chapter 2 · Grammar Part 5-6 (10 bài) ----------
export interface GrammarNote {
  point: string;
  structure: string;
  example: string;
  exampleVi: string;
  trap: string;
}
export interface GrammarLesson {
  id: string;
  num: number;
  title: string;
  vi: string;
  notes: GrammarNote[];
  mini: Mcq[];
  passage6: PartGroup;
}

export const GRAMMAR_LESSONS: GrammarLesson[] = [
  {
    id: "g1-pronouns",
    num: 1,
    title: "Pronouns",
    vi: "Đại từ: chủ ngữ, tân ngữ, sở hữu, phản thân",
    notes: [
      { point: "Đại từ chủ ngữ đứng trước động từ; đại từ tân ngữ đứng sau động từ/giới từ.", structure: "I/he/she/we/they + V · V/prep + me/him/her/us/them", example: "She sent the file to him yesterday.", exampleVi: "Cô ấy đã gửi file cho anh ấy hôm qua.", trap: "Between you and me (không phải I) vì sau giới từ between dùng tân ngữ." },
      { point: "Tính từ sở hữu đứng trước danh từ; đại từ sở hữu đứng một mình.", structure: "my/your/his/her/our/their + N · mine/yours/his/hers/ours/theirs", example: "This laptop is mine; yours is on the desk.", exampleVi: "Laptop này của tôi; của bạn ở trên bàn.", trap: "its (của nó) không có dấu nháy; it's = it is." },
      { point: "Đại từ phản thân khi chủ ngữ và tân ngữ là một; by + phản thân = tự làm một mình.", structure: "myself/yourself/himself/herself/ourselves/themselves", example: "He taught himself to use the software.", exampleVi: "Anh ấy tự học cách dùng phần mềm.", trap: "Please help yourself to coffee — câu mời cố định trong TOEIC Part 3-4." },
      { point: "Đại từ bất định: each/every + danh từ số ít + động từ số ít; all/most + of + the + danh từ.", structure: "Each employee has a badge. All of the reports are ready.", example: "Each of the candidates was interviewed.", exampleVi: "Mỗi ứng viên đều được phỏng vấn.", trap: "Each of + danh từ số nhiều nhưng động từ vẫn số ít." },
    ],
    mini: [
      q("Ms. Carter asked ___ to review the draft before noon.", ["I", "me", "my", "mine"], 1, "Sau động từ asked cần đại từ tân ngữ me. I là chủ ngữ, my đứng trước danh từ, mine đứng một mình sở hữu."),
      q("The manager gave the new assistant a desk of ___ own.", ["she", "her", "hers", "herself"], 1, "Cụm cố định of her own (của riêng cô ấy) dùng tính từ sở hữu her. hers không đi với own theo cách này."),
      q("Please send the invoice directly to ___ accountant.", ["we", "us", "our", "ours"], 2, "Trước danh từ accountant cần tính từ sở hữu our."),
      q("The two companies announced ___ merger on Monday.", ["they", "them", "their", "theirs"], 2, "Trước danh từ merger dùng their. theirs đứng một mình, không đứng trước danh từ."),
      q("He completed the entire project by ___.", ["he", "him", "his", "himself"], 3, "by + đại từ phản thân = tự làm một mình: by himself."),
      q("___ of the applicants met the minimum qualifications.", ["Each", "Every", "All", "Both"], 0, "Each of + danh từ số nhiều + động từ số ít met (quá khứ không phân biệt, nhưng every không đi với of; all/both cần động từ số nhiều ở hiện tại và nghĩa khác)."),
      q("If you have questions, please contact Mr. Lee or ___.", ["I", "me", "my", "mine"], 1, "Sau contact cần tân ngữ: contact Mr. Lee or me."),
      q("The report on the table is ___; I left it there this morning.", ["my", "me", "mine", "I"], 2, "Đứng một mình sau be, chỉ sở hữu → mine. my phải có danh từ theo sau."),
      q("Employees must wear ___ identification badges at all times.", ["they", "them", "their", "themselves"], 2, "Trước cụm danh từ identification badges dùng their."),
      q("The director ___ approved the budget increase.", ["him", "his", "himself", "he"], 2, "Đại từ phản thân nhấn mạnh chủ ngữ: The director himself approved... (chính giám đốc phê duyệt)."),
    ],
    passage6: {
      id: "g1p6",
      passage:
        "Dear Team,\n\nStarting next Monday, the company will introduce a new time-tracking system. Each employee will receive ___ (1) own login details by email. Please make sure ___ (2) record your working hours accurately every day. If you forget your password, you can reset it ___ (3) through the help page. Managers will review the records of ___ (4) departments every Friday.\n\nThank you for your cooperation.\nHuman Resources",
      questions: [
        q("(1)", ["they", "them", "their", "theirs"], 2, "their own login details — tính từ sở hữu trước own + danh từ."),
        q("(2)", ["you", "your", "yours", "yourself"], 0, "Chủ ngữ của record là you: make sure you record..."),
        q("(3)", ["you", "your", "yours", "yourself"], 3, "reset it yourself = tự đặt lại mật khẩu, phản thân nhấn mạnh người nhận tự làm."),
        q("(4)", ["they", "them", "their", "themselves"], 2, "their departments — sở hữu trước danh từ."),
      ],
    },
  },
  {
    id: "g2-tenses",
    num: 2,
    title: "Tenses",
    vi: "Thì của động từ trong ngữ cảnh công sở",
    notes: [
      { point: "Dấu hiệu thời gian quyết định thì: yesterday/last week → quá khứ đơn; since/for + khoảng → hiện tại hoàn thành; by + mốc tương lai → tương lai hoàn thành.", structure: "S + V2 · S + have/has + V3 · S + will have + V3", example: "By Friday, we will have finished the audit.", exampleVi: "Đến thứ Sáu, chúng ta sẽ đã hoàn thành việc kiểm toán.", trap: "Since + mốc (since 2020), for + khoảng (for three years) — bẫy Part 5 kinh điển." },
      { point: "Lịch trình cố định dùng hiện tại đơn; kế hoạch đã sắp xếp dùng hiện tại tiếp diễn.", structure: "The train leaves at 6. · We are meeting the client at 3.", example: "The workshop starts at nine tomorrow.", exampleVi: "Hội thảo bắt đầu lúc chín giờ ngày mai.", trap: "When/before/after + hiện tại đơn cho tương lai: Call me when you arrive (không dùng will arrive)." },
      { point: "Quá khứ tiếp diễn cho hành động đang diễn ra bị chen ngang; quá khứ hoàn thành cho việc xảy ra trước một mốc quá khứ.", structure: "S + was/were + V-ing when + V2 · S + had + V3 before + V2", example: "The meeting had already started when she arrived.", exampleVi: "Cuộc họp đã bắt đầu rồi khi cô ấy đến.", trap: "Already/yet/just đi với hiện tại hoàn thành trong văn trang trọng TOEIC." },
    ],
    mini: [
      q("The company ___ its new headquarters in 2019.", ["opens", "opened", "has opened", "will open"], 1, "Mốc quá khứ xác định 2019 → quá khứ đơn opened. Hiện tại hoàn thành không đi với mốc quá khứ cụ thể."),
      q("She ___ at this firm since she graduated in 2021.", ["works", "worked", "has worked", "will work"], 2, "since + mốc quá khứ → hiện tại hoàn thành has worked."),
      q("By the time the guests arrive, we ___ all the preparations.", ["finish", "finished", "will have finished", "are finish"], 2, "By the time + hiện tại đơn, mệnh đề chính tương lai hoàn thành will have finished."),
      q("Please call me as soon as you ___ the results.", ["will receive", "receive", "received", "would receive"], 1, "as soon as + hiện tại đơn cho tương lai: as soon as you receive."),
      q("While the team ___ the proposal, the client called twice.", ["reviews", "was reviewing", "has reviewed", "review"], 1, "Hành động đang diễn ra trong quá khứ bị chen ngang → quá khứ tiếp diễn was reviewing."),
      q("The report ___ already ___ submitted when the manager asked for it.", ["has / been", "had / been", "is / being", "will / be"], 1, "Việc nộp xảy ra trước mốc quá khứ asked → quá khứ hoàn thành bị động had been submitted."),
      q("Our flight ___ at 7:40 tomorrow morning, so we must leave early.", ["departs", "departed", "has departed", "departing"], 0, "Lịch trình cố định → hiện tại đơn departs dù nói về ngày mai."),
      q("He ___ in the marketing department for five years before he was promoted.", ["works", "has worked", "had worked", "will work"], 2, "Khoảng thời gian kết thúc trước một mốc quá khứ (was promoted) → quá khứ hoàn thành had worked."),
      q("Look at those dark clouds. It ___ rain soon.", ["is going to", "rains", "rained", "has rained"], 0, "Dự đoán dựa trên dấu hiệu hiện tại → be going to."),
      q("The new policy ___ effect at the beginning of next month.", ["takes", "took", "has taken", "taking"], 0, "Cụm take effect với lịch cố định tương lai → hiện tại đơn takes."),
    ],
    passage6: {
      id: "g2p6",
      passage:
        "Dear Mr. Park,\n\nThank you for your order of March 3. We ___ (1) your payment and are now preparing the items for shipment. The goods ___ (2) our warehouse by Thursday, and you should receive them within five business days. If you ___ (3) any questions about the delivery, please contact our support team. We ___ (4) business with your company since 2018 and truly value the partnership.\n\nSincerely,\nSales Department",
      questions: [
        q("(1)", ["receive", "received", "have received", "will receive"], 2, "Đã nhận thanh toán và kết quả còn liên quan hiện tại (đang chuẩn bị hàng) → have received."),
        q("(2)", ["leave", "left", "have left", "will leave"], 3, "Hàng sẽ rời kho trước thứ Năm → will leave (by Thursday)."),
        q("(3)", ["have", "had", "will have", "having"], 0, "Mệnh đề if cho tương lai dùng hiện tại đơn: If you have any questions."),
        q("(4)", ["do", "did", "have done", "will do"], 2, "since 2018 → hiện tại hoàn thành have done business."),
      ],
    },
  },
  {
    id: "g3-agreement",
    num: 3,
    title: "Agreement",
    vi: "Hòa hợp chủ ngữ – động từ",
    notes: [
      { point: "Chủ ngữ số ít + động từ số ít, kể cả khi có cụm giới từ chen giữa.", structure: "The list of items is on the desk.", example: "The quality of the products has improved.", exampleVi: "Chất lượng sản phẩm đã được cải thiện.", trap: "Đừng chia động từ theo danh từ gần nhất (items/products) mà theo chủ ngữ thật (list/quality)." },
      { point: "Each/every/either/neither + danh từ số ít → động từ số ít. Both...and → số nhiều; either...or/neither...nor chia theo chủ ngữ gần động từ nhất.", structure: "Neither the manager nor the assistants were present.", example: "Either the report or the slides need updating.", exampleVi: "Báo cáo hoặc slide cần cập nhật.", trap: "A number of + danh từ số nhiều → động từ số nhiều; the number of → số ít." },
      { point: "Danh từ không đếm được (information, equipment, furniture, advice) luôn đi với động từ số ít.", structure: "The equipment is new. The information was useful.", example: "All the furniture in the office is being replaced.", exampleVi: "Toàn bộ đồ nội thất trong văn phòng đang được thay.", trap: "News, economics, mathematics kết thúc bằng -s nhưng là số ít." },
    ],
    mini: [
      q("The list of approved suppliers ___ updated every quarter.", ["are", "is", "were", "have"], 1, "Chủ ngữ thật là list (số ít) → is. suppliers là bẫy danh từ gần."),
      q("Neither the director nor the managers ___ available this afternoon.", ["is", "was", "are", "has"], 2, "neither...nor chia theo chủ ngữ gần nhất managers (số nhiều) → are."),
      q("All of the equipment in the lab ___ inspected last week.", ["were", "was", "are", "have been"], 1, "equipment không đếm được → was inspected."),
      q("A number of employees ___ requested flexible working hours.", ["has", "have", "is", "was"], 1, "A number of + danh từ số nhiều → have."),
      q("The number of complaints ___ decreased since January.", ["have", "has", "are", "were"], 1, "The number of → số ít has decreased."),
      q("Each of the new interns ___ assigned a mentor.", ["are", "were", "is", "have"], 2, "Each of → động từ số ít is assigned."),
      q("The information you requested ___ attached to this email.", ["are", "is", "were", "have"], 1, "information không đếm được → is attached."),
      q("Both the price and the quality of the product ___ important.", ["is", "are", "was", "has"], 1, "Both...and → chủ ngữ số nhiều are."),
      q("Every seat in the conference room ___ taken by nine o'clock.", ["were", "are", "was", "have"], 2, "Every + danh từ số ít → was taken."),
      q("The news about the merger ___ announced this morning.", ["were", "are", "was", "have"], 2, "news là danh từ số ít → was announced."),
    ],
    passage6: {
      id: "g3p6",
      passage:
        "NOTICE TO ALL STAFF\n\nThe number of parking spaces behind the building ___ (1) limited, so employees are encouraged to use public transportation. All of the bicycles left in the lobby ___ (2) be removed on Friday. Each department ___ (3) responsible for informing its members. The new security equipment ___ (4) installed next week.\n\nThank you.",
      questions: [
        q("(1)", ["are", "is", "were", "have"], 1, "The number of → is limited."),
        q("(2)", ["will", "is", "has", "was"], 0, "Chủ ngữ bicycles số nhiều, việc tương lai Friday → will be removed."),
        q("(3)", ["are", "were", "is", "have"], 2, "Each department → is responsible."),
        q("(4)", ["are", "were", "will be", "have"], 2, "equipment không đếm được + next week → will be installed."),
      ],
    },
  },
  {
    id: "g4-voice",
    num: 4,
    title: "Voice",
    vi: "Câu chủ động và bị động",
    notes: [
      { point: "Bị động: be + V3, thì nằm ở be. Dùng khi người thực hiện không rõ/không quan trọng.", structure: "The goods were delivered on Friday.", example: "Applications must be submitted by June 30.", exampleVi: "Hồ sơ phải được nộp trước 30/6.", trap: "Sau modal (must/can/will) + be + V3: must be submitted, không phải must submitted." },
      { point: "Động từ hai tân ngữ: người hoặc vật đều làm chủ ngữ bị động được.", structure: "She was given a promotion. / A promotion was given to her.", example: "Employees were offered free training.", exampleVi: "Nhân viên được đề nghị đào tạo miễn phí.", trap: "Phân biệt V-ing (chủ động) và V3 (bị động) sau be: is hiring (đang tuyển) khác is hired (được tuyển)." },
      { point: "Get + V3 trong văn nói; have something done = nhờ người làm.", structure: "We had the office cleaned yesterday.", example: "She got her laptop repaired last week.", exampleVi: "Cô ấy đã cho sửa laptop tuần trước.", trap: "Have + vật + V3, không dùng have + vật + V-ing cho nghĩa nhờ làm." },
    ],
    mini: [
      q("The new software ___ in all departments next month.", ["will install", "will be installed", "installs", "installing"], 1, "Phần mềm được cài đặt → bị động tương lai will be installed."),
      q("All applications must ___ by the end of this week.", ["submit", "submitted", "be submitted", "submitting"], 2, "must + be + V3: must be submitted."),
      q("The report ___ by the marketing team yesterday.", ["prepared", "was prepared", "prepares", "preparing"], 1, "Báo cáo được chuẩn bị hôm qua → was prepared. Có by + người làm là dấu hiệu bị động."),
      q("She ___ a promotion after only one year at the company.", ["gave", "was given", "gives", "giving"], 1, "Cô ấy được thăng chức → was given a promotion."),
      q("The office ___ every evening by a cleaning service.", ["cleans", "is cleaned", "cleaned", "cleaning"], 1, "Thói quen bị động hiện tại: is cleaned every evening."),
      q("We had the meeting room ___ before the clients arrived.", ["prepare", "preparing", "prepared", "prepares"], 2, "have + vật + V3: had the room prepared."),
      q("The bridge ___ in 1998 and is still in good condition.", ["built", "was built", "builds", "building"], 1, "Cầu được xây năm 1998 → was built."),
      q("Your order ___ and will arrive within three days.", ["has shipped", "has been shipped", "ships", "shipping"], 1, "Đơn hàng đã được gửi → has been shipped."),
      q("Employees ___ to attend the safety training session.", ["require", "are required", "requiring", "requires"], 1, "be required to do something = được yêu cầu làm gì."),
      q("The results ___ at the meeting tomorrow morning.", ["will announce", "will be announced", "announces", "announcing"], 1, "Kết quả sẽ được công bố → will be announced."),
    ],
    passage6: {
      id: "g4p6",
      passage:
        "Dear Residents,\n\nPlease be informed that the water supply ___ (1) temporarily shut off this Saturday from 9 a.m. to noon for maintenance. All residents ___ (2) to store enough water in advance. The work ___ (3) by licensed technicians, and normal service ___ (4) as soon as the repairs are complete.\n\nWe apologize for any inconvenience.\nBuilding Management",
      questions: [
        q("(1)", ["will", "will be", "is being", "has"], 1, "Nguồn nước sẽ bị ngắt → will be shut off."),
        q("(2)", ["advise", "are advised", "advising", "advises"], 1, "Cư dân được khuyên → are advised to store."),
        q("(3)", ["will carry out", "will be carried out", "carries out", "carrying out"], 1, "Công việc được thực hiện bởi kỹ thuật viên → will be carried out by..."),
        q("(4)", ["will restore", "will be restored", "restores", "restoring"], 1, "Dịch vụ sẽ được khôi phục → will be restored."),
      ],
    },
  },
  {
    id: "g5-modification",
    num: 5,
    title: "Modification",
    vi: "Tính từ, trạng từ và vị trí bổ nghĩa",
    notes: [
      { point: "Tính từ bổ nghĩa danh từ hoặc sau be/seem/become; trạng từ bổ nghĩa động từ, tính từ, trạng từ khác.", structure: "a careful driver · drive carefully · extremely careful", example: "She speaks English fluently.", exampleVi: "Cô ấy nói tiếng Anh trôi chảy.", trap: "Hard (chăm chỉ) khác hardly (hầu như không); late khác lately (gần đây)." },
      { point: "Trạng từ tần suất đứng trước động từ thường, sau be: always/usually/often/sometimes/never.", structure: "He is always on time. She often works late.", example: "We usually hold meetings on Mondays.", exampleVi: "Chúng tôi thường họp vào thứ Hai.", trap: "Enough đứng sau tính từ/trạng từ: large enough, quickly enough; trước danh từ: enough time." },
      { point: "Tính từ đuôi -ed chỉ cảm xúc người; -ing chỉ tính chất vật/việc.", structure: "interested in · interesting book; tired · tiring work", example: "The presentation was interesting, so everyone felt interested.", exampleVi: "Bài trình bày thú vị nên ai cũng thấy hứng thú.", trap: "Satisfied customers / satisfying results — cặp bẫy Part 5 thường gặp." },
    ],
    mini: [
      q("The new manager speaks very ___ during meetings.", ["clear", "clearly", "clarity", "clearer"], 1, "Bổ nghĩa động từ speaks → trạng từ clearly."),
      q("This is an ___ opportunity for recent graduates.", ["excite", "excited", "exciting", "excitedly"], 2, "Cơ hội gây hứng thú → tính từ -ing: exciting opportunity."),
      q("She is ___ late for work; she always arrives early.", ["never", "ever", "hardly ever", "already"], 0, "Nghĩa: không bao giờ đi muộn, luôn đến sớm → never. hardly ever = hầu như không, vẫn có thể đôi khi muộn, kém khớp always early."),
      q("The room is not large ___ to hold one hundred people.", ["too", "enough", "very", "so"], 1, "tính từ + enough + to V: large enough to hold."),
      q("He worked ___ to finish the project before the deadline.", ["hard", "hardly", "hardness", "harder than"], 0, "worked hard = làm việc chăm chỉ. hardly = hầu như không, sai nghĩa."),
      q("The instructions were ___ written, so everyone understood them.", ["clear", "clearly", "clarity", "clearing"], 1, "Bổ nghĩa written → clearly written."),
      q("Customers were ___ with the quick delivery service.", ["satisfy", "satisfying", "satisfied", "satisfaction"], 2, "Cảm xúc của khách hàng → satisfied with."),
      q("Please drive ___ because the roads are wet.", ["careful", "carefully", "care", "caring"], 1, "Bổ nghĩa drive → carefully."),
      q("The report is ___ complete; only the conclusion is missing.", ["near", "nearly", "nearest", "nearness"], 1, "nearly complete = gần như hoàn thành."),
      q("She gave an ___ presentation that impressed the clients.", ["impress", "impressed", "impressive", "impressively"], 2, "Trước danh từ presentation cần tính từ impressive."),
    ],
    passage6: {
      id: "g5p6",
      passage:
        "Our hotel is ___ (1) located just five minutes from the airport. Each room is ___ (2) decorated and equipped with free Wi-Fi. Our staff will ___ (3) assist you with luggage and transportation. Guests who book ___ (4) through our website receive a complimentary breakfast.\n\nWe look forward to welcoming you.",
      questions: [
        q("(1)", ["convenient", "conveniently", "convenience", "conveniencing"], 1, "conveniently located — trạng từ bổ nghĩa located."),
        q("(2)", ["tasteful", "tastefully", "taste", "tasting"], 1, "tastefully decorated — trạng từ + V3."),
        q("(3)", ["glad", "gladly", "gladness", "gladding"], 1, "will gladly assist — trạng từ bổ nghĩa động từ."),
        q("(4)", ["direct", "directly", "direction", "directing"], 1, "book directly through the website — đặt trực tiếp qua web."),
      ],
    },
  },
];

GRAMMAR_LESSONS.push(
  {
    id: "g6-infinitives-gerunds",
    num: 6,
    title: "Infinitives and Gerunds",
    vi: "Động từ nguyên mẫu và danh động từ",
    notes: [
      { point: "Động từ đi với to V: want, decide, plan, hope, agree, offer, promise, manage, afford, expect.", structure: "We decided to postpone the meeting.", example: "She offered to help with the presentation.", exampleVi: "Cô ấy đề nghị giúp bài trình bày.", trap: "Look forward to + V-ing (to là giới từ): look forward to hearing from you." },
      { point: "Động từ đi với V-ing: enjoy, avoid, consider, suggest, finish, mind, practice, keep, admit, deny.", structure: "He suggested changing the schedule.", example: "Please avoid using personal email for work.", exampleVi: "Hãy tránh dùng email cá nhân cho công việc.", trap: "Suggest + V-ing hoặc suggest that S + V; không dùng suggest to do." },
      { point: "Sau giới từ luôn là V-ing; một số cụm: be used to, be responsible for, be interested in, thank you for.", structure: "Thank you for coming. She is used to working late.", example: "He is responsible for managing the team.", exampleVi: "Anh ấy chịu trách nhiệm quản lý đội.", trap: "Used to + V (thói quen cũ) khác be used to + V-ing (quen với)." },
      { point: "Stop/remember/forget/try + to V khác + V-ing về nghĩa.", structure: "Stop to rest (dừng để nghỉ) · Stop resting (ngừng nghỉ)", example: "Remember to lock the door. / I remember locking it.", exampleVi: "Nhớ khóa cửa. / Tôi nhớ đã khóa rồi.", trap: "Regret to inform you là cụm trang trọng báo tin xấu trong thư TOEIC." },
    ],
    mini: [
      q("We look forward to ___ from you soon.", ["hear", "hearing", "heard", "hears"], 1, "look forward to + V-ing: hearing."),
      q("The manager suggested ___ the deadline by two days.", ["extend", "to extend", "extending", "extended"], 2, "suggest + V-ing: extending."),
      q("She decided ___ the job offer in Singapore.", ["accept", "to accept", "accepting", "accepted"], 1, "decide + to V: to accept."),
      q("Thank you for ___ our workshop last week.", ["attend", "attending", "attended", "attends"], 1, "Sau giới từ for dùng V-ing: attending."),
      q("He is used to ___ up early for his morning shift.", ["get", "gets", "getting", "got"], 2, "be used to + V-ing: getting up."),
      q("Please remember ___ the lights before leaving the office.", ["turn off", "to turn off", "turning off", "turned off"], 1, "remember + to V = nhớ phải làm việc sắp tới."),
      q("The company plans ___ a new branch in Da Nang.", ["open", "opening", "to open", "opened"], 2, "plan + to V: to open."),
      q("Avoid ___ personal information on public computers.", ["enter", "to enter", "entering", "entered"], 2, "avoid + V-ing: entering."),
      q("She stopped ___ coffee because it kept her awake.", ["drink", "to drink", "drinking", "drank"], 2, "stop + V-ing = ngừng thói quen uống cà phê. stop to drink = dừng lại để uống, sai nghĩa."),
      q("He is responsible for ___ the monthly sales reports.", ["prepare", "preparing", "prepared", "prepares"], 1, "be responsible for + V-ing: preparing."),
    ],
    passage6: {
      id: "g6p6",
      passage:
        "Dear Ms. Tran,\n\nThank you for ___ (1) to our advertisement. We would like ___ (2) you to an interview next Tuesday at 10 a.m. Please bring copies of your certificates. If you need ___ (3) the appointment, contact us as soon as possible. We look forward to ___ (4) you.\n\nBest regards,\nHuman Resources",
      questions: [
        q("(1)", ["respond", "responding", "responded", "responds"], 1, "thank you for + V-ing: responding."),
        q("(2)", ["invite", "inviting", "to invite", "invited"], 2, "would like + to V: to invite."),
        q("(3)", ["change", "changing", "to change", "changed"], 2, "need + to V: need to change."),
        q("(4)", ["meet", "meeting", "met", "meets"], 1, "look forward to + V-ing: meeting."),
      ],
    },
  },
  {
    id: "g7-participles",
    num: 7,
    title: "Participles and Participle Clauses",
    vi: "Phân từ và mệnh đề phân từ",
    notes: [
      { point: "Hiện tại phân từ V-ing bổ nghĩa chủ động; quá khứ phân từ V3 bổ nghĩa bị động.", structure: "the man standing by the door · the report written by the team", example: "The documents submitted yesterday are being reviewed.", exampleVi: "Tài liệu nộp hôm qua đang được xem xét.", trap: "Câu rút gọn phải cùng chủ ngữ: Walking to work, she met a client (không phải the client walking)." },
      { point: "Mệnh đề phân từ đầu câu chỉ thời gian/lý do: Having finished..., Being late..., Written in simple English...", structure: "Having completed the course, he received a certificate.", example: "Located near the station, the hotel is popular with travelers.", exampleVi: "Nằm gần ga, khách sạn được du khách ưa chuộng.", trap: "Having + V3 cho việc xong trước; Being + tính từ/danh từ cho lý do." },
      { point: "Sau động từ giác quan và keep/leave + tân ngữ + V-ing/V3.", structure: "Keep the door closed. Leave the engine running.", example: "Please keep your phone switched off during the flight.", exampleVi: "Hãy giữ điện thoại tắt trong chuyến bay.", trap: "Interested/interesting, bored/boring là phân từ làm tính từ — xem lại bài Modification." },
    ],
    mini: [
      q("The woman ___ at the front desk will help you check in.", ["stand", "standing", "stood", "stands"], 1, "Rút gọn chủ động: the woman standing at the front desk."),
      q("The products ___ in Vietnam are exported to many countries.", ["make", "making", "made", "makes"], 2, "Sản phẩm được sản xuất → quá khứ phân từ made in Vietnam."),
      q("___ the report, she sent it to her manager.", ["Finish", "Finishing", "Finished", "Finishes"], 1, "Mệnh đề phân từ chủ động cùng chủ ngữ she: Finishing the report, she sent..."),
      q("The hotel, ___ near the beach, attracts many tourists.", ["locate", "locating", "located", "locates"], 2, "Khách sạn nằm (bị động vị trí) → located near the beach."),
      q("Please keep the windows ___ during the storm.", ["close", "closing", "closed", "closes"], 2, "keep + tân ngữ + V3: keep the windows closed."),
      q("___ in 2010, the company now has offices in five countries.", ["Found", "Founding", "Founded", "Founds"], 2, "Công ty được thành lập → Founded in 2010."),
      q("The instructions ___ on the box are easy to follow.", ["print", "printing", "printed", "prints"], 2, "Hướng dẫn được in trên hộp → printed on the box."),
      q("___ tired after the long flight, he went straight to bed.", ["Feel", "Feeling", "Felt", "Feels"], 1, "Feeling tired... mệnh đề phân từ chỉ lý do, cùng chủ ngữ he."),
      q("Customers ___ online will receive a ten percent discount.", ["order", "ordering", "ordered", "orders"], 1, "Khách đặt hàng online (chủ động) → ordering online."),
      q("The meeting ___ for Monday has been postponed.", ["schedule", "scheduling", "scheduled", "schedules"], 2, "Cuộc họp được lên lịch → scheduled for Monday."),
    ],
    passage6: {
      id: "g7p6",
      passage:
        "___ (1) in the heart of the business district, the Grand Plaza Hotel offers modern rooms and excellent service. Guests ___ (2) at the hotel can use the fitness center free of charge. The restaurant, ___ (3) on the top floor, serves both local and international dishes. Rooms ___ (4) before March 31 will receive a special discount.",
      questions: [
        q("(1)", ["Locate", "Locating", "Located", "Locates"], 2, "Located in the heart... khách sạn nằm ở trung tâm."),
        q("(2)", ["stay", "staying", "stayed", "stays"], 1, "Guests staying at the hotel — khách đang ở (chủ động)."),
        q("(3)", ["situate", "situating", "situated", "situates"], 2, "situated on the top floor — nhà hàng nằm ở tầng trên."),
        q("(4)", ["book", "booking", "booked", "books"], 2, "Rooms booked before March 31 — phòng được đặt trước."),
      ],
    },
  },
  {
    id: "g8-conjunctions-prepositions",
    num: 8,
    title: "Conjunctions and Prepositions",
    vi: "Liên từ và giới từ",
    notes: [
      { point: "Liên từ + mệnh đề: although, because, while, unless, so that, in order that. Giới từ + danh từ/V-ing: despite/in spite of, because of, during, due to.", structure: "Although it rained, we went out. Despite the rain, we went out.", example: "The flight was delayed because of fog.", exampleVi: "Chuyến bay bị hoãn vì sương mù.", trap: "Despite/in spite of + danh từ/V-ing, không đi với mệnh đề đầy đủ; although + mệnh đề." },
      { point: "Giới từ thời gian: at + giờ, on + ngày/thứ, in + tháng/năm/buổi; by = trước hạn, until = đến khi, within = trong vòng.", structure: "by Friday · within three days · until further notice", example: "Please reply within five business days.", exampleVi: "Hãy trả lời trong vòng năm ngày làm việc.", trap: "By the time + mệnh đề; by + mốc thời gian. In time = kịp lúc, on time = đúng giờ." },
      { point: "Cặp cố định: both...and, either...or, neither...nor, not only...but also; so...that, such...that.", structure: "The room was so crowded that we stood outside.", example: "She is responsible for both sales and marketing.", exampleVi: "Cô ấy phụ trách cả bán hàng và marketing.", trap: "As soon as, as long as, in case + mệnh đề hiện tại cho tương lai." },
    ],
    mini: [
      q("___ the heavy traffic, she arrived at the meeting on time.", ["Although", "Despite", "Because", "Unless"], 1, "Sau chỗ trống là cụm danh từ the heavy traffic → Despite."),
      q("The event was canceled ___ the venue was unavailable.", ["because of", "due to", "because", "despite"], 2, "Sau là mệnh đề đầy đủ → because. because of/due to cần danh từ."),
      q("Please submit the form ___ Friday at the latest.", ["until", "by", "within", "since"], 1, "Hạn chót → by Friday."),
      q("___ you finish the report, you may leave the office.", ["As soon as", "Despite", "Because of", "During"], 0, "As soon as + mệnh đề: ngay khi xong báo cáo."),
      q("The workshop runs ___ 9 a.m. to 4 p.m.", ["between", "from", "during", "since"], 1, "from...to... cho khoảng thời gian."),
      q("He is interested ___ learning about digital marketing.", ["on", "in", "at", "for"], 1, "be interested in + V-ing."),
      q("___ the manager was away, her assistant handled the complaints.", ["During", "While", "Despite", "Because of"], 1, "While + mệnh đề: trong khi quản lý đi vắng."),
      q("The price includes delivery ___ installation.", ["or", "but", "and", "so"], 2, "delivery and installation — liệt kê hai khoản."),
      q("You will not be admitted ___ you show your identification.", ["if", "unless", "because", "although"], 1, "unless = if not: không được vào trừ khi xuất trình giấy tờ."),
      q("The new office is located ___ the bank and the post office.", ["among", "between", "through", "across"], 1, "between A and B: giữa ngân hàng và bưu điện."),
    ],
    passage6: {
      id: "g8p6",
      passage:
        "Dear Customers,\n\n___ (1) the renovation of our store, we will remain open as usual. The work will take place ___ (2) the night so that shoppers are not disturbed. ___ (3) some sections may be temporarily closed, our staff will be happy to assist you. We apologize for any inconvenience and thank you ___ (4) your understanding.",
      questions: [
        q("(1)", ["During", "While", "Although", "Because"], 0, "During + danh từ the renovation."),
        q("(2)", ["at", "on", "in", "by"], 0, "at night — cụm cố định."),
        q("(3)", ["Despite", "Although", "Because of", "During"], 1, "Although + mệnh đề some sections may be closed."),
        q("(4)", ["to", "for", "with", "about"], 1, "thank you for your understanding."),
      ],
    },
  },
  {
    id: "g9-comparisons",
    num: 9,
    title: "Comparisons",
    vi: "So sánh hơn, nhất và so sánh bằng",
    notes: [
      { point: "Tính từ ngắn + -er than; tính từ dài: more + tính từ + than. Nhất: the + -est / the most + tính từ.", structure: "larger than · more efficient than · the most efficient", example: "This model is more efficient than the old one.", exampleVi: "Mẫu này hiệu quả hơn mẫu cũ.", trap: "Không dùng kép: more larger, most easiest đều sai." },
      { point: "So sánh bằng: as + tính từ/trạng từ + as; phủ định not as...as. Gấp bội: twice as...as.", structure: "as quickly as possible · twice as expensive as", example: "Please reply as soon as possible.", exampleVi: "Hãy trả lời sớm nhất có thể.", trap: "The + so sánh hơn..., the + so sánh hơn...: The earlier, the better." },
      { point: "Bất quy tắc: good/well → better → best; bad/badly → worse → worst; far → farther/further.", structure: "better than · the best solution", example: "Sales this quarter are better than last quarter.", exampleVi: "Doanh số quý này tốt hơn quý trước.", trap: "Much/far/a lot + so sánh hơn để nhấn mạnh: much faster." },
    ],
    mini: [
      q("This year's sales figures are ___ than last year's.", ["high", "higher", "highest", "more high"], 1, "So sánh hơn với than: higher than."),
      q("Of the three proposals, hers was the ___ detailed.", ["more", "most", "much", "many"], 1, "So sánh nhất trong ba: the most detailed."),
      q("Please complete the form as ___ as possible.", ["quick", "quickly", "quicker", "quickest"], 1, "as + trạng từ + as: as quickly as possible."),
      q("The new office is much ___ than the old one.", ["large", "larger", "largest", "more large"], 1, "much + so sánh hơn: much larger than."),
      q("This is the ___ hotel in the city.", ["good", "better", "best", "well"], 2, "So sánh nhất của good → the best."),
      q("The earlier you book, the ___ the price will be.", ["low", "lower", "lowest", "more low"], 1, "The + so sánh hơn, the + so sánh hơn: the lower."),
      q("Online advertising is ___ expensive than television advertising.", ["less", "least", "few", "little"], 0, "less + tính từ + than: ít tốn kém hơn."),
      q("She speaks English ___ than her brother.", ["fluent", "more fluently", "most fluent", "fluency"], 1, "Bổ nghĩa speaks + than → more fluently than."),
      q("This apartment is twice as ___ as our old one.", ["big", "bigger", "biggest", "more big"], 0, "twice as + tính từ nguyên + as: twice as big as."),
      q("Traffic was ___ today than yesterday morning.", ["bad", "worse", "worst", "badly"], 1, "So sánh hơn của bad → worse than."),
    ],
    passage6: {
      id: "g9p6",
      passage:
        "Our new delivery service is ___ (1) than ever. Orders placed before noon arrive the same day, and our prices are ___ (2) than those of most competitors. In fact, we offer the ___ (3) rates in the city for packages under five kilograms. Try us today and see why more customers choose us ___ (4) any other delivery company.",
      questions: [
        q("(1)", ["fast", "faster", "fastest", "more fast"], 1, "faster than ever — so sánh hơn."),
        q("(2)", ["low", "lower", "lowest", "more low"], 1, "lower than those of competitors."),
        q("(3)", ["good", "better", "best", "well"], 2, "the best rates — so sánh nhất."),
        q("(4)", ["than", "then", "as", "to"], 0, "choose us more than any other company — than sau so sánh hơn more."),
      ],
    },
  },
  {
    id: "g10-relative-clauses",
    num: 10,
    title: "Relative Clauses",
    vi: "Mệnh đề quan hệ",
    notes: [
      { point: "Who cho người, which cho vật, that cho cả hai (mệnh đề xác định), whose chỉ sở hữu, where chỉ nơi, when chỉ thời gian.", structure: "the employee who called · the report which/that we sent", example: "The candidate whose resume impressed us was hired.", exampleVi: "Ứng viên có hồ sơ gây ấn tượng đã được tuyển.", trap: "Sau dấu phẩy (mệnh đề không xác định) không dùng that." },
      { point: "Đại từ quan hệ làm tân ngữ có thể lược bỏ: the book (that) I bought. Làm chủ ngữ thì không lược.", structure: "the manager (whom) we met · the manager who met us", example: "The hotel we stayed at was excellent.", exampleVi: "Khách sạn chúng tôi ở rất tốt.", trap: "Giới từ + which/whom trang trọng: the day on which..., the person to whom..." },
      { point: "Which thay cả mệnh đề trước, sau dấu phẩy: He passed the exam, which surprised everyone.", structure: "S + V, which + V", example: "Sales rose by ten percent, which pleased the director.", exampleVi: "Doanh số tăng mười phần trăm, điều làm giám đốc hài lòng.", trap: "What = the thing that: What we need is more time." },
    ],
    mini: [
      q("The employee ___ suggested the new idea received a bonus.", ["which", "who", "whose", "where"], 1, "Người + chủ ngữ của suggested → who."),
      q("The report ___ you sent yesterday contains several errors.", ["who", "whose", "that", "where"], 2, "Vật + tân ngữ của sent → that (hoặc which)."),
      q("She is the designer ___ work won the national award.", ["who", "which", "whose", "whom"], 2, "Sở hữu: whose work = tác phẩm của cô ấy."),
      q("This is the office ___ the interviews will be held.", ["which", "where", "whose", "whom"], 1, "Nơi chốn → where."),
      q("Mr. Brown, ___ joined the company in 2015, is now the director.", ["that", "who", "which", "whose"], 1, "Mệnh đề không xác định về người → who, không dùng that sau dấu phẩy."),
      q("The hotel ___ we stayed last summer has been renovated.", ["where", "which", "whose", "who"], 0, "Nơi đã ở → where we stayed."),
      q("Sales increased by twenty percent, ___ surprised the management team.", ["that", "which", "who", "what"], 1, "Which thay cả mệnh đề trước sau dấu phẩy."),
      q("___ we need most is a clear marketing strategy.", ["Which", "That", "What", "Who"], 2, "What = điều mà: What we need most is..."),
      q("The candidates ___ resumes were selected will be interviewed next week.", ["who", "whose", "which", "whom"], 1, "whose resumes = hồ sơ của các ứng viên."),
      q("I remember the day ___ we first met at the conference.", ["where", "which", "when", "whose"], 2, "Thời gian → when we first met."),
    ],
    passage6: {
      id: "g10p6",
      passage:
        "We are looking for a marketing specialist ___ (1) has experience with social media campaigns. The successful candidate, ___ (2) will report to the marketing director, must be creative and organized. This is a position ___ (3) offers excellent opportunities for growth. Applicants ___ (4) resumes meet the requirements will be contacted within two weeks.",
      questions: [
        q("(1)", ["which", "who", "whose", "where"], 1, "Chuyên viên (người) + chủ ngữ has → who."),
        q("(2)", ["that", "who", "which", "whose"], 1, "Sau dấu phẩy, người → who."),
        q("(3)", ["who", "whose", "that", "where"], 2, "Vị trí (vật) + chủ ngữ offers → that/which; that đúng trong các lựa chọn."),
        q("(4)", ["who", "whose", "which", "whom"], 1, "whose resumes — hồ sơ của ứng viên."),
      ],
    },
  },

  {
    id: "g11-articles-quantifiers",
    num: 11,
    title: "Articles and Quantifiers",
    vi: "Mạo từ và từ chỉ lượng",
    notes: [
      { point: "A/an cho danh từ đếm được số ít nhắc lần đầu; the cho vật đã xác định/duy nhất; không mạo từ cho danh từ trừu tượng và số nhiều nói chung.", structure: "a report · the report we discussed · information", example: "She sent an email. The email contained the schedule.", exampleVi: "Cô ấy gửi một email. Email đó chứa lịch trình.", trap: "An trước âm nguyên âm: an hour, a university (âm /ju/)." },
      { point: "Much + không đếm được, many + đếm được số nhiều; few/little mang nghĩa phủ định (hầu như không), a few/a little nghĩa tích cực (một ít).", structure: "much time · many emails · a few questions", example: "We have a little time left, so let us review the figures.", exampleVi: "Chúng ta còn một ít thời gian, hãy rà lại số liệu.", trap: "Few people came = rất ít người đến (tiêu cực); a few people came = có vài người đến." },
      { point: "Each/every + danh từ số ít + động từ số ít; all/both + số nhiều; either/neither + số ít trong văn viết chuẩn.", structure: "each employee has · both offices are", example: "Each department must submit its budget by Friday.", exampleVi: "Mỗi phòng ban phải nộp ngân sách trước thứ Sáu.", trap: "Every day (mỗi ngày) khác everyday (hằng ngày, tính từ)." },
    ],
    mini: [
      q("Please send me ___ copy of the contract.", ["a", "an", "the", "some"], 0, "Nhắc lần đầu, danh từ đếm được số ít → a copy."),
      q("___ manager who called you is in a meeting now.", ["A", "An", "The", "Some"], 2, "Người quản lý đã xác định (who called you) → the."),
      q("How ___ time do we have before the flight?", ["many", "much", "few", "several"], 1, "Time không đếm được → much."),
      q("There are ___ seats left, so book soon.", ["little", "much", "few", "a little"], 2, "Seats đếm được, nghĩa hầu như không còn → few."),
      q("She has ___ experience in marketing, so she can lead the project.", ["few", "a little", "many", "several"], 1, "Experience không đếm được, nghĩa tích cực một ít → a little."),
      q("___ employee received a copy of the new policy.", ["Each", "All", "Both", "Many"], 0, "Each + danh từ số ít received."),
      q("Both offices ___ closed on public holidays.", ["is", "are", "was", "has"], 1, "Both + số nhiều → are."),
      q("It took ___ hour to reach the airport.", ["a", "an", "the", "one of"], 1, "Hour bắt đầu bằng âm nguyên âm → an hour."),
      q("___ information in this report is confidential.", ["A", "An", "The", "Many"], 2, "Thông tin đã xác định trong báo cáo này → the."),
      q("Neither answer ___ correct.", ["are", "is", "were", "have"], 1, "Neither + số ít → is."),
    ],
    passage6: {
      id: "g11p6",
      passage:
        "Our company will open ___ (1) new branch in Da Nang next month. ___ (2) branch will employ about thirty people. Each employee will receive training during the first week. There are still ___ (3) positions available, so interested candidates should apply soon. Applicants need ___ (4) experience in customer service.",
      questions: [
        q("(1)", ["a", "an", "the", "some"], 0, "Nhắc lần đầu → a new branch."),
        q("(2)", ["A", "An", "The", "Each"], 2, "Chi nhánh đã nhắc → the branch."),
        q("(3)", ["little", "much", "a few", "a little"], 2, "Positions đếm được, còn một vài vị trí → a few."),
        q("(4)", ["many", "some", "few", "several"], 1, "Experience không đếm được → some experience."),
      ],
    },
  },
  {
    id: "g12-conditionals",
    num: 12,
    title: "Conditionals",
    vi: "Câu điều kiện",
    notes: [
      { point: "Loại 1 (có thể xảy ra): If + hiện tại đơn, will + V. Loại 2 (không thật hiện tại): If + quá khứ đơn, would + V. Loại 3 (không thật quá khứ): If + quá khứ hoàn thành, would have + V3.", structure: "If it rains, we will cancel. · If I had time, I would help.", example: "If the shipment arrives tomorrow, we will deliver on Friday.", exampleVi: "Nếu hàng đến mai, chúng ta giao thứ Sáu.", trap: "Không dùng will trong mệnh đề If loại 1: If it will rain là sai." },
      { point: "Unless = if not. Provided/as long as = miễn là. In case = phòng khi. Đảo ngữ trang trọng: Should you need help, ...; Had we known, ...", structure: "Unless you hurry, you will miss the train.", example: "As long as the price is reasonable, we will sign the contract.", exampleVi: "Miễn giá hợp lý, chúng ta ký hợp đồng.", trap: "Unless đã mang phủ định, không thêm not: Unless you don't hurry là sai." },
      { point: "Wish/regret: I wish + quá khứ đơn (ước hiện tại), I wish + quá khứ hoàn thành (tiếc quá khứ). If only nhấn mạnh hơn wish.", structure: "I wish I knew. · If only we had left earlier.", example: "I wish the office were closer to my home.", exampleVi: "Ước gì văn phòng gần nhà hơn.", trap: "Sau wish dùng were cho mọi ngôi trong văn chuẩn: if I were you." },
    ],
    mini: [
      q("If the weather ___ good tomorrow, we will hold the event outdoors.", ["is", "will be", "would be", "were"], 0, "Điều kiện loại 1: If + hiện tại đơn."),
      q("If I ___ you, I would accept the offer.", ["am", "were", "will be", "have been"], 1, "Điều kiện loại 2: if I were you."),
      q("If we had left earlier, we ___ the train.", ["will catch", "would catch", "would have caught", "catch"], 2, "Loại 3: would have + V3."),
      q("You will miss the deadline ___ you start now.", ["if", "unless", "provided", "in case"], 1, "Unless = nếu không bắt đầu ngay."),
      q("Take an umbrella ___ it rains later.", ["unless", "in case", "as long as", "provided"], 1, "In case = phòng khi trời mưa."),
      q("I wish I ___ more time to prepare.", ["have", "had", "will have", "has"], 1, "Wish + quá khứ đơn cho ước hiện tại."),
      q("___ you need assistance, please contact the front desk.", ["Should", "Would", "Had", "Were"], 0, "Đảo ngữ loại 1 trang trọng: Should you need..."),
      q("If the price were lower, we ___ more units.", ["will order", "would order", "order", "have ordered"], 1, "Loại 2: would + V."),
      q("She would have passed if she ___ harder.", ["studied", "studies", "had studied", "would study"], 2, "Loại 3: If + quá khứ hoàn thành."),
      q("As long as you ___ the form, we can process your request.", ["complete", "will complete", "completed", "would complete"], 0, "As long as + hiện tại đơn."),
    ],
    passage6: {
      id: "g12p6",
      passage:
        "If the new system ___ (1) ready by Monday, staff will start using it immediately. Training sessions will be held ___ (2) employees need help. If we had ordered the equipment earlier, we ___ (3) delays. Please contact IT ___ (4) you have any questions.",
      questions: [
        q("(1)", ["is", "will be", "would be", "were"], 0, "Loại 1: If + hiện tại đơn."),
        q("(2)", ["unless", "in case", "although", "despite"], 1, "In case = phòng khi nhân viên cần hỗ trợ."),
        q("(3)", ["will avoid", "would avoid", "would have avoided", "avoid"], 2, "Loại 3: would have avoided."),
        q("(4)", ["if", "unless not", "despite", "because of"], 0, "If you have any questions — điều kiện thông thường."),
      ],
    },
  },
);

// ---------- Chapter 3 · Part 7 Mini-Tests ----------
export const CH_PART7: PartGroup[] = [
  {
    id: "ch3p7a",
    passage:
      "From: Facilities Management\nTo: All Staff\nSubject: Elevator Maintenance\n\nPlease note that Elevator B will be out of service from Monday, June 9, to Wednesday, June 11, for scheduled maintenance. Elevator A will operate as usual, but longer waiting times are expected during peak hours. Staff who work on the eighth floor or above are encouraged to arrive before 8:30 a.m. to avoid delays. We apologize for any inconvenience.\n\nFacilities Management",
    questions: [
      q("What is the purpose of the email?", ["To announce a new elevator.", "To inform staff about elevator maintenance.", "To ask staff to arrive earlier every day.", "To report a problem on the eighth floor."], 1, "Email thông báo bảo trì thang máy B từ 9-11/6. Đến sớm chỉ là khuyến nghị trong thời gian bảo trì."),
      q("How long will Elevator B be out of service?", ["One day.", "Two days.", "Three days.", "One week."], 2, "Từ thứ Hai 9/6 đến thứ Tư 11/6 là ba ngày."),
      q("What are some staff encouraged to do?", ["Use the stairs.", "Arrive before 8:30 a.m.", "Work from home.", "Avoid Elevator A."], 1, "Nhân viên tầng 8 trở lên được khuyến khích đến trước 8:30 để tránh chờ lâu."),
    ],
  },
  {
    id: "ch3p7b",
    passage:
      "RIVERSIDE HOTEL — WEEKEND PACKAGE\n\nStay two nights and receive the third night free! The package includes daily breakfast for two, free parking, and late checkout until 2 p.m. on the day of departure. Offer valid for stays between September 1 and November 30. Reservations must be made at least seven days in advance. Cancellations made within 48 hours of arrival will be charged one night's stay. To book, call 555-0142 or visit our website.",
    questions: [
      q("What does the weekend package include?", ["Free dinner for two.", "A third night at no charge.", "Airport transportation.", "A guided city tour."], 1, "Ở hai đêm tặng đêm thứ ba, kèm bữa sáng, đỗ xe miễn phí, trả phòng muộn. Bữa tối/đưa đón/tour không có."),
      q("When must reservations be made?", ["At least seven days in advance.", "Within 48 hours of arrival.", "Before September 1.", "On the day of departure."], 0, "Đặt phòng trước ít nhất bảy ngày. 48 giờ là hạn hủy phòng — bẫy số liệu."),
      q("What happens if a guest cancels one day before arrival?", ["The full package is refunded.", "One night's stay is charged.", "The reservation is moved automatically.", "A free night is added."], 1, "Hủy trong vòng 48 giờ trước khi đến bị tính một đêm; hủy trước một ngày thuộc trường hợp này."),
    ],
  },
  {
    id: "ch3p7c",
    passage:
      "JOB OPENING: Customer Service Representative\n\nBrightHome Appliances is seeking a full-time customer service representative for its downtown branch. Responsibilities include answering customer inquiries by phone and email, processing returns, and updating customer records. Candidates must have at least two years of experience in customer service and strong communication skills. Knowledge of a second language is an advantage but not required. The position offers a competitive salary, health insurance, and annual leave of fifteen days. To apply, send your resume and cover letter to careers@brighthome.example by July 15.",
    questions: [
      q("What is NOT mentioned as a responsibility?", ["Answering customer inquiries.", "Processing returns.", "Updating customer records.", "Repairing appliances."], 3, "Ba trách nhiệm được nêu: trả lời thắc mắc, xử lý đổi trả, cập nhật hồ sơ. Sửa thiết bị không được nhắc — câu NOT."),
      q("What is required of candidates?", ["A second language.", "Two years of customer service experience.", "A university degree in business.", "Experience repairing appliances."], 1, "Yêu cầu bắt buộc: ít nhất hai năm kinh nghiệm chăm sóc khách hàng. Ngoại ngữ hai chỉ là lợi thế."),
      q("How should interested people apply?", ["Visit the downtown branch.", "Call the customer service line.", "Email a resume and cover letter.", "Complete an online test."], 2, "Gửi hồ sơ và thư xin việc qua email trước 15/7."),
    ],
  },
  {
    id: "ch3p7d",
    passage:
      "NOTICE: Library Hours Change\n\nBeginning October 1, the Central Library will extend its weekday hours. The library will open at 8 a.m. instead of 9 a.m. and close at 9 p.m. instead of 8 p.m., Monday through Friday. Weekend hours remain unchanged: Saturday 10 a.m. to 6 p.m., and Sunday noon to 5 p.m. The change responds to requests from students who need quiet study space before morning classes. [1] Group study rooms can be reserved online up to one week in advance. [2]",
    questions: [
      q("What change will take place on October 1?", ["Weekend hours will be extended.", "Weekday hours will be longer.", "The library will close on Sundays.", "Study rooms will be removed."], 1, "Giờ ngày thường dài hơn: mở 8 giờ thay vì 9, đóng 21 giờ thay vì 20. Cuối tuần giữ nguyên."),
      q("Why are the hours being changed?", ["To reduce operating costs.", "Because students requested earlier study space.", "To allow more cleaning time.", "Because of staff shortages."], 1, "Thay đổi đáp ứng yêu cầu của học sinh cần không gian học yên tĩnh trước giờ học sáng."),
      q("What time does the library close on Saturdays?", ["At 5 p.m.", "At 6 p.m.", "At 8 p.m.", "At 9 p.m."], 1, "Thứ Bảy 10 giờ đến 18 giờ. Bẫy: 17 giờ là Chủ Nhật, 21 giờ là ngày thường mới."),
    ],
  },
  {
    id: "ch3p7e",
    passage:
      "From: Daniel Kim\nTo: Marketing Team\nSubject: Trade Show Booth\n\nHi everyone,\n\nOur booth at the National Trade Show has been confirmed. The event runs from November 12 to 14 at the City Convention Center. We need two staff members at the booth at all times, so please sign up for shifts on the shared schedule by Friday. Product samples will be shipped directly to the venue and should arrive on November 11. If you plan to stay overnight, book your hotel through the company travel portal to receive the corporate rate.\n\nThanks,\nDaniel",
    questions: [
      q("What is the email mainly about?", ["Booking hotel rooms.", "Preparing for a trade show.", "Shipping product samples.", "Hiring booth staff."], 1, "Email chủ yếu về chuẩn bị gian hàng hội chợ: ca trực, mẫu sản phẩm, khách sạn."),
      q("What must team members do by Friday?", ["Book their hotels.", "Sign up for booth shifts.", "Ship the samples.", "Confirm the booth."], 1, "Đăng ký ca trực trên lịch chung trước thứ Sáu. Gian hàng đã được xác nhận rồi."),
      q("When will the samples arrive at the venue?", ["On November 11.", "On November 12.", "On November 14.", "On Friday."], 0, "Mẫu sản phẩm đến địa điểm ngày 11/11, trước hội chợ một ngày."),
    ],
  },
  {
    id: "ch3p7f",
    passage:
      "NEW FITNESS CLASSES AT CITY GYM\n\nCity Gym is adding three classes to its schedule this spring. Sunrise Yoga meets at 6:30 a.m. on Mondays and Wednesdays and is suitable for all levels. Spin Circuit, a high-intensity cycling class, is held at noon on Tuesdays and Thursdays. Evening Pilates takes place at 7 p.m. on Fridays and focuses on core strength and flexibility. All classes are free for members; non-members may attend for ten dollars per class. Space is limited, so members are advised to reserve a spot through the gym's app.",
    questions: [
      q("Which class is held at noon?", ["Sunrise Yoga.", "Spin Circuit.", "Evening Pilates.", "Core Strength."], 1, "Spin Circuit lúc trưa thứ Ba và thứ Năm."),
      q("What is true about Evening Pilates?", ["It is for advanced members only.", "It focuses on flexibility and core strength.", "It meets twice a week.", "It costs members ten dollars."], 1, "Pilates tối thứ Sáu tập trung sức mạnh cơ lõi và độ dẻo. Hội viên miễn phí; mười đô là cho người không phải hội viên."),
      q("How can members reserve a spot?", ["By calling the gym.", "Through the gym's app.", "At the front desk only.", "By emailing the instructor."], 1, "Đặt chỗ qua ứng dụng của phòng gym vì số lượng có hạn."),
    ],
  },
  {
    id: "ch3p7g",
    passage:
      "【Đoạn 1】\nFrom: Sara Lopez\nTo: Ocean View Hotel\nSubject: Group Booking Inquiry\n\nHello,\n\nI am organizing a company retreat for 25 employees from October 3 to 5. Do you have a conference room that can hold 30 people, and what is the nightly rate for single rooms? We would also need breakfast included.\n\nThank you,\nSara Lopez\n\n【Đoạn 2】\nFrom: Ocean View Hotel\nTo: Sara Lopez\nSubject: Re: Group Booking Inquiry\n\nDear Ms. Lopez,\n\nThank you for your inquiry. Our Harbor Room seats 40 people and is available on your dates. Single rooms are $120 per night including breakfast. For groups booking ten or more rooms, we offer a 15 percent discount on room rates. The conference room rental is $200 per day, but it is free for groups staying two or more nights.\n\nBest regards,\nReservations Team",
    questions: [
      q("Why did Sara Lopez write to the hotel?", ["To complain about a room.", "To ask about a group booking.", "To cancel a reservation.", "To apply for a job."], 1, "Cô ấy hỏi đặt phòng nhóm cho chuyến retreat 25 nhân viên."),
      q("How many people can the Harbor Room seat?", ["25 people.", "30 people.", "40 people.", "50 people."], 2, "Phòng Harbor chứa 40 người. Bẫy: 25 là số nhân viên, 30 là sức chứa cô ấy yêu cầu."),
      q("What discount is offered?", ["15 percent off room rates for groups of ten or more rooms.", "Free breakfast for all guests.", "200 dollars off the total bill.", "15 percent off conference room rental."], 0, "Giảm 15% giá phòng cho nhóm đặt từ mười phòng. Bữa sáng đã gồm trong giá, không phải giảm giá."),
      q("How much will the group pay for the conference room?", ["$200 per day.", "$120 per day.", "Nothing, because they stay two nights.", "15 percent less than the regular rate."], 2, "Phòng họp miễn phí cho nhóm ở từ hai đêm; nhóm ở 3-5/10 là hai đêm nên không phải trả. Câu hỏi chéo hai đoạn."),
      q("What is included in the single room rate?", ["Dinner.", "Breakfast.", "Parking.", "Conference room use."], 1, "Giá phòng đơn 120 đô gồm bữa sáng."),
    ],
  },
  {
    id: "ch3p7h",
    passage:
      "【Đoạn 1】\nGREEN MARKET — FRESH & LOCAL\n\nGreen Market opens its new branch at 45 River Road on Saturday, April 6. The first 100 customers will receive a free reusable shopping bag. Opening week specials include 20 percent off all organic vegetables and buy-one-get-one-free on fresh bread. The store is open daily from 7 a.m. to 10 p.m.\n\n【Đoạn 2】\nFrom: Tom Becker\nTo: Green Market\nSubject: Opening Day\n\nHello, I visited your new branch on April 6 and received a shopping bag. The vegetables were excellent, but the bread section had sold out by 10 a.m. Will the bread offer continue this week? Also, do you plan to add a delivery service?\n\nTom Becker\n\n【Đoạn 3】\nFrom: Green Market\nTo: Tom Becker\nSubject: Re: Opening Day\n\nDear Mr. Becker,\n\nThank you for visiting. The bread offer continues until Sunday, April 14, and we now bake twice daily to avoid shortages. A delivery service for orders over $30 will begin on May 1 within a five-kilometer radius.\n\nGreen Market Team",
    questions: [
      q("When did the new branch open?", ["On April 6.", "On April 14.", "On May 1.", "Last Saturday evening."], 0, "Chi nhánh mở thứ Bảy 6/4. Bẫy: 14/4 hết khuyến mãi bánh, 1/5 bắt đầu giao hàng."),
      q("What did Tom Becker receive on opening day?", ["A discount coupon.", "A reusable shopping bag.", "Free bread.", "Organic vegetables."], 1, "Anh ấy là một trong 100 khách đầu nhận túi mua sắm tái sử dụng."),
      q("What problem did Mr. Becker mention?", ["The vegetables were not fresh.", "The bread had sold out by 10 a.m.", "The store opened late.", "Parking was unavailable."], 1, "Quầy bánh hết hàng lúc 10 giờ sáng."),
      q("Until when does the bread offer continue?", ["April 6.", "April 14.", "May 1.", "The end of April."], 1, "Ưu đãi bánh kéo dài đến Chủ Nhật 14/4 — thông tin ở đoạn 3 trả lời câu hỏi đoạn 2."),
      q("What will begin on May 1?", ["A new branch opening.", "A delivery service for orders over $30.", "Discounts on organic vegetables.", "Twice-daily baking."], 1, "Dịch vụ giao hàng cho đơn trên 30 đô trong bán kính 5 km bắt đầu 1/5. Nướng bánh hai lần mỗi ngày đã áp dụng ngay."),
    ],
  },
];

// ---------- Từ vựng mở rộng đợt chương (240 từ, hướng 1.128 thẻ) ----------
export const CH_VOCAB_TOPICS = ["Sản xuất & chất lượng", "Y tế & an toàn"];

const cv = (
  id: string,
  word: string,
  pos: string,
  ipa: string,
  meaning: string,
  topic: string,
  usage: string,
  example: string,
  exampleVi: string,
  mistake: string,
): Vocab => ({ id, word, pos, ipa, meaning, topic, usage, example, exampleVi, mistake });

const T_OFFICE = "Công việc & văn phòng";
const T_CONTENT = "Content & Marketing";
const T_MEETING = "Họp & giao tiếp";
const T_BIZ = "Kinh doanh & khách hàng";
const T_HR = "Nhân sự & tuyển dụng";
const T_TRAVEL = "Du lịch & khách sạn";
const T_FIN = "Tài chính & thanh toán";
const T_SHIP = "Vận chuyển & kho bãi";
const T_FOOD = "Nhà hàng & dịch vụ";
const T_TECH = "Công nghệ & thiết bị";
const T_PROD = CH_VOCAB_TOPICS[0]!;
const T_HEALTH = CH_VOCAB_TOPICS[1]!;

export const CH_VOCAB: Vocab[] = [
  cv("arrange", "arrange", "v", "/əˈreɪndʒ/", "sắp xếp, thu xếp", T_OFFICE, "arrange a meeting; arrange for something to be done", "She arranged a meeting with the supplier.", "Cô ấy đã sắp xếp cuộc họp với nhà cung cấp.", "arrange + danh từ; arrangement là danh từ."),
  cv("commute", "commute", "v/n", "/kəˈmjuːt/", "đi lại hằng ngày đi làm", T_OFFICE, "commute to work; a long commute", "He commutes to work by train every day.", "Anh ấy đi tàu đi làm mỗi ngày.", "commute to + nơi; commuter là người đi lại hằng ngày."),
  cv("document", "document", "n/v", "/ˈdɑːkjumənt/", "tài liệu; ghi lại bằng văn bản", T_OFFICE, "attach a document; document the process", "Please attach the document to your email.", "Hãy đính kèm tài liệu vào email.", "document nhấn âm đầu khi là danh từ."),
  cv("efficiently", "efficiently", "adv", "/ɪˈfɪʃntli/", "một cách hiệu quả", T_OFFICE, "work efficiently; handle something efficiently", "The team handled the complaints efficiently.", "Đội đã xử lý khiếu nại hiệu quả.", "efficient (adj) → efficiently (adv)."),
  cv("headquarters", "headquarters", "n", "/ˈhedkwɔːrtərz/", "trụ sở chính", T_OFFICE, "company headquarters; be based at headquarters", "The company's headquarters are in Seoul.", "Trụ sở công ty ở Seoul.", "headquarters dùng như số ít hoặc số nhiều đều được."),
  cv("memo", "memo", "n", "/ˈmemoʊ/", "bản ghi nhớ nội bộ", T_OFFICE, "send a memo; an internal memo", "The director sent a memo about the new policy.", "Giám đốc gửi bản ghi nhớ về chính sách mới.", "memo là thông báo nội bộ ngắn, khác email cho khách."),
  cv("occasionally", "occasionally", "adv", "/əˈkeɪʒnəli/", "thỉnh thoảng", T_OFFICE, "occasionally work from home", "She occasionally works from home on Fridays.", "Cô ấy thỉnh thoảng làm việc tại nhà vào thứ Sáu.", "occasionally = sometimes, trang trọng hơn."),
  cv("organize", "organize", "v", "/ˈɔːrɡənaɪz/", "tổ chức, sắp xếp", T_OFFICE, "organize an event; well-organized", "They organized a workshop for new staff.", "Họ tổ chức hội thảo cho nhân viên mới.", "organized (adj): an organized person."),
  cv("priority", "priority", "n", "/praɪˈɔːrəti/", "ưu tiên", T_OFFICE, "top priority; give priority to something", "Customer safety is our top priority.", "An toàn khách hàng là ưu tiên hàng đầu.", "prioritize (v): prioritize tasks."),
  cv("procedure", "procedure", "n", "/prəˈsiːdʒər/", "quy trình, thủ tục", T_OFFICE, "follow the procedure; standard procedure", "Please follow the procedure for requesting leave.", "Hãy tuân theo quy trình xin nghỉ.", "procedure là các bước chính thức; process là quá trình chung."),
  cv("promptly", "promptly", "adv", "/ˈprɑːmptli/", "nhanh chóng, đúng lúc", T_OFFICE, "reply promptly; arrive promptly", "Please reply promptly to customer emails.", "Hãy trả lời email khách hàng nhanh chóng.", "prompt (adj) = nhanh, đúng giờ."),
  cv("register", "register", "v/n", "/ˈredʒɪstər/", "đăng ký", T_OFFICE, "register for a course; registration (n)", "You can register for the course online.", "Bạn có thể đăng ký khóa học trực tuyến.", "register for + khóa/sự kiện."),
  cv("reminder", "reminder", "n", "/rɪˈmaɪndər/", "lời nhắc", T_OFFICE, "send a reminder; a friendly reminder", "I sent a reminder about tomorrow's meeting.", "Tôi đã gửi lời nhắc về cuộc họp ngày mai.", "remind someone of/about something."),
  cv("request", "request", "n/v", "/rɪˈkwest/", "yêu cầu, đề nghị", T_OFFICE, "make a request; request something from someone", "We received a request for more information.", "Chúng tôi nhận được yêu cầu thêm thông tin.", "request trang trọng hơn ask for."),
  cv("stationery", "stationery", "n", "/ˈsteɪʃəneri/", "văn phòng phẩm", T_OFFICE, "office stationery; order stationery", "The office ordered new stationery for the team.", "Văn phòng đặt văn phòng phẩm mới cho đội.", "stationery (văn phòng phẩm) khác stationary (đứng yên)."),
  cv("supplies", "supplies", "n", "/səˈplaɪz/", "vật tư, đồ dùng", T_OFFICE, "office supplies; run out of supplies", "We are running out of office supplies.", "Chúng ta sắp hết đồ dùng văn phòng.", "supply (v): supply something to someone."),
  cv("task", "task", "n", "/tæsk/", "nhiệm vụ, công việc cụ thể", T_OFFICE, "complete a task; daily tasks", "She completed all her tasks before noon.", "Cô ấy hoàn thành mọi nhiệm vụ trước trưa.", "task là việc cụ thể; job là công việc/nghề."),
  cv("urgent", "urgent", "adj", "/ˈɜːrdʒənt/", "khẩn cấp", T_OFFICE, "an urgent matter; urgently (adv)", "This is an urgent matter that needs attention.", "Đây là việc khẩn cần xử lý.", "urgent đi với matter/request/message."),
  cv("vacation", "vacation", "n", "/veɪˈkeɪʃn/", "kỳ nghỉ", T_OFFICE, "take a vacation; on vacation", "He is on vacation until next Monday.", "Anh ấy đang nghỉ phép đến thứ Hai tới.", "on vacation không có mạo từ."),
  cv("workforce", "workforce", "n", "/ˈwɜːrkfɔːrs/", "lực lượng lao động", T_OFFICE, "a skilled workforce; workforce of 500", "The company has a workforce of five hundred.", "Công ty có lực lượng lao động năm trăm người.", "workforce là tập thể nhân viên của một tổ chức."),

  cv("advertisement", "advertisement", "n", "/ˌædvərˈtaɪzmənt/", "mẩu quảng cáo", T_CONTENT, "place an advertisement; an online advertisement", "They placed an advertisement in the local newspaper.", "Họ đăng quảng cáo trên báo địa phương.", "advertise (v), advertising (ngành quảng cáo)."),
  cv("analytics", "analytics", "n", "/ˌænəˈlɪtɪks/", "phân tích dữ liệu", T_CONTENT, "web analytics; analyze the data", "Analytics show that most viewers watch on phones.", "Phân tích cho thấy đa số người xem bằng điện thoại.", "analyze (v) — phân tích."),
  cv("banner", "banner", "n", "/ˈbænər/", "băng rôn, banner quảng cáo", T_CONTENT, "a banner advertisement; hang a banner", "A banner hangs above the store entrance.", "Băng rôn treo trên lối vào cửa hàng.", "banner ad là quảng cáo hình chữ nhật trên web."),
  cv("brochure", "brochure", "n", "/broʊˈʃʊr/", "tờ rơi giới thiệu", T_CONTENT, "a product brochure; hand out brochures", "Please take a brochure about our services.", "Hãy lấy tờ rơi về dịch vụ của chúng tôi.", "brochure dày/nhiều trang hơn leaflet."),
  cv("click", "click", "v/n", "/klɪk/", "nhấp chuột; lượt nhấp", T_CONTENT, "click on a link; click-through rate", "Click on the link to see the full report.", "Nhấp vào liên kết để xem báo cáo đầy đủ.", "click on + liên kết/nút."),
  cv("commercial", "commercial", "n/adj", "/kəˈmɜːrʃl/", "quảng cáo truyền hình; thương mại", T_CONTENT, "a TV commercial; commercial use", "The commercial airs during the evening news.", "Quảng cáo phát trong bản tin tối.", "commercial là quảng cáo trên TV/radio."),
  cv("convert", "convert", "v", "/kənˈvɜːrt/", "chuyển đổi (khách tiềm năng thành khách)", T_CONTENT, "convert visitors into customers; conversion rate", "Good captions convert viewers into followers.", "Caption tốt biến người xem thành người theo dõi.", "conversion (n): tỉ lệ chuyển đổi."),
  cv("demographic", "demographic", "n/adj", "/ˌdeməˈɡræfɪk/", "nhân khẩu học; nhóm khách hàng", T_CONTENT, "target demographic; demographic data", "Our target demographic is young professionals.", "Nhóm khách mục tiêu là người trẻ đi làm.", "demographic thường dùng trong marketing/research."),
  cv("influencer", "influencer", "n", "/ˈɪnfluənsər/", "người có ảnh hưởng trên mạng", T_CONTENT, "work with influencers; influencer marketing", "The brand works with local influencers.", "Thương hiệu hợp tác với influencer địa phương.", "influence (v/n): ảnh hưởng."),
  cv("launch", "launch", "v/n", "/lɔːntʃ/", "ra mắt (sản phẩm/chiến dịch)", T_CONTENT, "launch a product/campaign; product launch", "We will launch the new product in June.", "Chúng ta ra mắt sản phẩm mới vào tháng Sáu.", "launch a campaign, không nói open a campaign."),
  cv("market research", "market research", "n", "/ˈmɑːrkɪt rɪˈsɜːrtʃ/", "nghiên cứu thị trường", T_CONTENT, "conduct market research", "Market research shows strong demand.", "Nghiên cứu thị trường cho thấy nhu cầu cao.", "conduct research, không nói make research."),
  cv("newsletter", "newsletter", "n", "/ˈnuːzletər/", "bản tin gửi email", T_CONTENT, "subscribe to a newsletter; send a newsletter", "Subscribers receive a weekly newsletter.", "Người đăng ký nhận bản tin hằng tuần.", "subscribe to + bản tin/kênh."),
  cv("post", "post", "v/n", "/poʊst/", "đăng bài; bài đăng", T_CONTENT, "post a video; a social media post", "She posts a video every evening.", "Cô ấy đăng video mỗi tối.", "post on + nền tảng."),
  cv("reach", "reach", "v/n", "/riːtʃ/", "tiếp cận; lượng tiếp cận", T_CONTENT, "reach an audience; organic reach", "The post reached fifty thousand people.", "Bài đăng tiếp cận năm mươi nghìn người.", "reach + tân ngữ trực tiếp, không có to."),
  cv("segment", "segment", "n/v", "/ˈseɡmənt/", "phân khúc (thị trường)", T_CONTENT, "a market segment; segment customers", "This segment prefers short videos.", "Phân khúc này thích video ngắn.", "segment nhấn âm đầu khi là danh từ."),
  cv("slogan", "slogan", "n", "/ˈsloʊɡən/", "khẩu hiệu", T_CONTENT, "an advertising slogan; a catchy slogan", "The slogan is short and easy to remember.", "Khẩu hiệu ngắn và dễ nhớ.", "slogan đi kèm thương hiệu/chiến dịch."),
  cv("sponsor", "sponsor", "v/n", "/ˈspɑːnsər/", "tài trợ; nhà tài trợ", T_CONTENT, "sponsor an event; sponsored content", "A local bank sponsors the festival.", "Ngân hàng địa phương tài trợ lễ hội.", "sponsorship (n): sự tài trợ."),
  cv("survey", "survey", "n/v", "/ˈsɜːrveɪ/", "khảo sát", T_CONTENT, "conduct a survey; survey results", "A survey showed customers want lower prices.", "Khảo sát cho thấy khách muốn giá thấp hơn.", "survey nhấn âm đầu khi là danh từ."),
  cv("target", "target", "v/n", "/ˈtɑːrɡɪt/", "nhắm tới; mục tiêu", T_CONTENT, "target young customers; sales target", "The campaign targets young customers.", "Chiến dịch nhắm tới khách hàng trẻ.", "target audience = tệp mục tiêu."),
  cv("thumbnail", "thumbnail", "n", "/ˈθʌmneɪl/", "ảnh bìa video", T_CONTENT, "design a thumbnail; click on the thumbnail", "A bright thumbnail attracts more clicks.", "Ảnh bìa sáng thu hút nhiều lượt nhấp hơn.", "thumbnail quyết định tỉ lệ nhấp của video."),

  cv("adjourn", "adjourn", "v", "/əˈdʒɜːrn/", "kết thúc/tạm hoãn cuộc họp", T_MEETING, "adjourn the meeting; the meeting adjourned", "The meeting adjourned at four o'clock.", "Cuộc họp kết thúc lúc bốn giờ.", "adjourn trang trọng hơn end cho cuộc họp."),
  cv("attendee", "attendee", "n", "/əˌtenˈdiː/", "người tham dự", T_MEETING, "conference attendees; registered attendees", "Attendees received a welcome kit.", "Người tham dự nhận bộ quà chào mừng.", "attend (v) → attendee (người tham dự)."),
  cv("brainstorm", "brainstorm", "v", "/ˈbreɪnstɔːrm/", "động não tìm ý tưởng", T_MEETING, "brainstorm ideas; a brainstorming session", "The team brainstormed ideas for the campaign.", "Đội động não tìm ý tưởng cho chiến dịch.", "brainstorm + ideas/solutions."),
  cv("chairperson", "chairperson", "n", "/ˈtʃerˌpɜːrsn/", "chủ tọa cuộc họp", T_MEETING, "the chairperson opened the meeting", "The chairperson opened the meeting with a summary.", "Chủ tọa mở đầu cuộc họp bằng phần tóm tắt.", "chair (v): chủ trì cuộc họp."),
  cv("consensus", "consensus", "n", "/kənˈsensəs/", "sự đồng thuận", T_MEETING, "reach a consensus; general consensus", "The team reached a consensus on the plan.", "Đội đạt đồng thuận về kế hoạch.", "reach a consensus, không nói make consensus."),
  cv("delegate", "delegate", "v/n", "/ˈdelɪɡət/", "ủy quyền giao việc; đại biểu", T_MEETING, "delegate tasks to someone; conference delegates", "A good manager delegates tasks to the team.", "Quản lý giỏi giao việc cho đội.", "delegate to + người."),
  cv("minutes", "minutes", "n", "/ˈmɪnɪts/", "biên bản cuộc họp", T_MEETING, "take the minutes; meeting minutes", "She took the minutes during the meeting.", "Cô ấy ghi biên bản trong cuộc họp.", "minutes (biên bản) luôn số nhiều."),
  cv("participant", "participant", "n", "/pɑːrˈtɪsɪpənt/", "người tham gia", T_MEETING, "workshop participants; participate in", "Participants asked many questions.", "Người tham gia đặt nhiều câu hỏi.", "participate in + sự kiện."),
  cv("presentation", "presentation", "n", "/ˌprezənˈteɪʃn/", "bài thuyết trình", T_MEETING, "give a presentation; presentation slides", "He gave a presentation on sales results.", "Anh ấy thuyết trình về kết quả bán hàng.", "give/make a presentation."),
  cv("reschedule", "reschedule", "v", "/ˌriːˈskedʒuːl/", "đổi lịch, dời lịch", T_MEETING, "reschedule a meeting for Friday", "We rescheduled the meeting for Friday.", "Chúng ta dời cuộc họp sang thứ Sáu.", "reschedule something for + thời gian mới."),
  cv("seminar", "seminar", "n", "/ˈsemɪnɑːr/", "hội thảo chuyên đề", T_MEETING, "attend a seminar; a training seminar", "She attended a seminar on leadership.", "Cô ấy dự hội thảo về lãnh đạo.", "seminar nhỏ/chuyên sâu hơn conference."),
  cv("session", "session", "n", "/ˈseʃn/", "buổi, phiên", T_MEETING, "a training session; question-and-answer session", "The morning session starts at nine.", "Buổi sáng bắt đầu lúc chín giờ.", "session là một buổi trong chương trình."),
  cv("sum up", "sum up", "phr v", "/sʌm ʌp/", "tóm tắt, tổng kết", T_MEETING, "sum up the main points; to sum up", "To sum up, sales grew in every region.", "Tóm lại, doanh số tăng ở mọi khu vực.", "summary (n): bản tóm tắt."),
  cv("venue", "venue", "n", "/ˈvenjuː/", "địa điểm tổ chức", T_MEETING, "book a venue; the event venue", "The venue can hold three hundred guests.", "Địa điểm chứa được ba trăm khách.", "venue là nơi tổ chức sự kiện."),
  cv("workshop", "workshop", "n", "/ˈwɜːrkʃɑːp/", "hội thảo thực hành", T_MEETING, "a hands-on workshop; attend a workshop", "The workshop includes practical exercises.", "Hội thảo gồm bài tập thực hành.", "workshop nhấn thực hành, seminar nhấn trình bày."),
  cv("follow up", "follow up", "phr v", "/ˈfɑːloʊ ʌp/", "theo dõi tiếp, nhắc lại", T_MEETING, "follow up on an email; a follow-up meeting", "I will follow up on your request tomorrow.", "Tôi sẽ theo dõi yêu cầu của bạn ngày mai.", "follow up on + việc; follow-up là tính từ/danh từ."),
  cv("clarify", "clarify", "v", "/ˈklærəfaɪ/", "làm rõ", T_MEETING, "clarify a point; ask for clarification", "Could you clarify the last point?", "Bạn làm rõ điểm cuối được không?", "clarification (n): sự làm rõ."),
  cv("emphasize", "emphasize", "v", "/ˈemfəsaɪz/", "nhấn mạnh", T_MEETING, "emphasize the importance of something", "She emphasized the importance of teamwork.", "Cô ấy nhấn mạnh tầm quan trọng của làm việc nhóm.", "emphasis (n): put emphasis on."),
  cv("propose", "propose", "v", "/prəˈpoʊz/", "đề xuất", T_MEETING, "propose a plan; propose doing something", "He proposed a new schedule for the team.", "Anh ấy đề xuất lịch mới cho đội.", "proposal (n): bản đề xuất."),
  cv("unanimous", "unanimous", "adj", "/juːˈnænɪməs/", "nhất trí", T_MEETING, "a unanimous decision; unanimously agreed", "The decision was unanimous.", "Quyết định được nhất trí thông qua.", "unanimously (adv)."),

  cv("brand loyalty", "brand loyalty", "n", "/brænd ˈlɔɪəlti/", "lòng trung thành thương hiệu", T_BIZ, "build brand loyalty; loyal customers", "Good service builds brand loyalty.", "Dịch vụ tốt tạo lòng trung thành thương hiệu.", "loyal (adj) to a brand."),
  cv("competitor", "competitor", "n", "/kəmˈpetɪtər/", "đối thủ cạnh tranh", T_BIZ, "a strong competitor; compete with", "Our main competitor lowered its prices.", "Đối thủ chính đã giảm giá.", "competition (n): sự cạnh tranh; competitive (adj)."),
  cv("consumer", "consumer", "n", "/kənˈsuːmər/", "người tiêu dùng", T_BIZ, "consumer demand; consumer behavior", "Consumer demand for organic food is rising.", "Nhu cầu thực phẩm hữu cơ của người tiêu dùng tăng.", "consumer là người dùng cuối; customer là khách mua."),
  cv("demand", "demand", "n/v", "/dɪˈmɑːnd/", "nhu cầu; yêu cầu mạnh", T_BIZ, "high demand for; meet demand", "Demand for the product exceeded supply.", "Nhu cầu sản phẩm vượt nguồn cung.", "in demand = được săn đón."),
  cv("distributor", "distributor", "n", "/dɪˈstrɪbjətər/", "nhà phân phối", T_BIZ, "an authorized distributor; distribution network", "The distributor supplies stores nationwide.", "Nhà phân phối cung cấp cho cửa hàng toàn quốc.", "distribute (v): phân phối."),
  cv("estimate", "estimate", "n/v", "/ˈestɪmət/", "ước tính, báo giá ước lượng", T_BIZ, "a rough estimate; estimate the cost", "Can you give us an estimate for the repairs?", "Bạn cho chúng tôi ước tính chi phí sửa chữa được không?", "estimate nhấn âm đầu khi là danh từ."),
  cv("guarantee", "guarantee", "n/v", "/ˌɡærənˈtiː/", "bảo hành, cam kết", T_BIZ, "a two-year guarantee; guarantee quality", "The product comes with a two-year guarantee.", "Sản phẩm kèm bảo hành hai năm.", "guarantee gần nghĩa warranty."),
  cv("market share", "market share", "n", "/ˈmɑːrkɪt ʃer/", "thị phần", T_BIZ, "gain market share; a 20 percent market share", "The company gained market share last year.", "Công ty tăng thị phần năm ngoái.", "market share tính theo phần trăm."),
  cv("merchandise", "merchandise", "n", "/ˈmɜːrtʃəndaɪz/", "hàng hóa", T_BIZ, "display merchandise; merchandise sales", "Merchandise is displayed near the entrance.", "Hàng hóa trưng bày gần lối vào.", "merchandise không đếm được."),
  cv("outlet", "outlet", "n", "/ˈaʊtlet/", "cửa hàng bán lẻ, điểm bán", T_BIZ, "a retail outlet; factory outlet", "The brand opened a new outlet downtown.", "Thương hiệu mở điểm bán mới ở trung tâm.", "outlet còn là ổ cắm điện theo ngữ cảnh."),
  cv("retail", "retail", "n/adj", "/ˈriːteɪl/", "bán lẻ", T_BIZ, "retail price; retail sales", "Retail sales rose during the holiday season.", "Doanh số bán lẻ tăng mùa lễ.", "retail trái nghĩa wholesale (bán sỉ)."),
  cv("satisfaction", "satisfaction", "n", "/ˌsætɪsˈfækʃn/", "sự hài lòng", T_BIZ, "customer satisfaction; satisfaction survey", "Customer satisfaction is our main goal.", "Hài lòng của khách hàng là mục tiêu chính.", "satisfied (adj) with; satisfying (adj)."),
  cv("supplier relationship", "vendor", "n", "/ˈvendər/", "nhà cung cấp, bên bán", T_BIZ, "a software vendor; vendor contract", "The software vendor provides technical support.", "Nhà cung cấp phần mềm hỗ trợ kỹ thuật.", "vendor thường là bên bán dịch vụ/phần mềm."),
  cv("warranty", "warranty", "n", "/ˈwɔːrənti/", "bảo hành", T_BIZ, "under warranty; a one-year warranty", "The printer is still under warranty.", "Máy in vẫn còn bảo hành.", "under warranty = trong thời hạn bảo hành."),
  cv("wholesale", "wholesale", "adj/adv", "/ˈhoʊlseɪl/", "bán sỉ", T_BIZ, "wholesale price; buy wholesale", "Stores buy the goods at wholesale prices.", "Cửa hàng mua hàng với giá sỉ.", "wholesale trái nghĩa retail."),
  cv("branch", "branch", "n", "/bræntʃ/", "chi nhánh", T_BIZ, "a local branch; open a branch", "The bank opened a branch near the station.", "Ngân hàng mở chi nhánh gần ga.", "branch manager = quản lý chi nhánh."),
  cv("client", "client", "n", "/ˈklaɪənt/", "khách hàng (dịch vụ chuyên nghiệp)", T_BIZ, "a regular client; client meeting", "She meets clients every afternoon.", "Cô ấy gặp khách hàng mỗi chiều.", "client cho dịch vụ; customer cho mua lẻ."),
  cv("deal", "deal", "n/v", "/diːl/", "thỏa thuận, giao dịch", T_BIZ, "close a deal; deal with a problem", "They closed a deal with a foreign partner.", "Họ chốt thỏa thuận với đối tác nước ngoài.", "deal with = xử lý; a good deal = món hời."),
  cv("growth", "growth", "n", "/ɡroʊθ/", "sự tăng trưởng", T_BIZ, "sales growth; economic growth", "The company reported strong growth.", "Công ty báo cáo tăng trưởng mạnh.", "grow (v) → growth (n)."),
  cv("partnership", "partnership", "n", "/ˈpɑːrtnərʃɪp/", "quan hệ đối tác", T_BIZ, "form a partnership; business partnership", "The two firms formed a partnership.", "Hai công ty lập quan hệ đối tác.", "partner (n/v): đối tác; hợp tác."),
];

CH_VOCAB.push(
  cv("applicant", "applicant", "n", "/ˈæplɪkənt/", "người nộp đơn ứng tuyển", T_HR, "job applicants; apply for a position", "Applicants should send a resume by Friday.", "Ứng viên gửi hồ sơ trước thứ Sáu.", "apply for a job; application (n)."),
  cv("appoint", "appoint", "v", "/əˈpɔɪnt/", "bổ nhiệm", T_HR, "appoint someone as manager; appointment (n)", "She was appointed as head of marketing.", "Cô ấy được bổ nhiệm làm trưởng phòng marketing.", "appoint someone to a position."),
  cv("bonus", "bonus", "n", "/ˈboʊnəs/", "tiền thưởng", T_HR, "an annual bonus; performance bonus", "Employees receive a bonus at year-end.", "Nhân viên nhận thưởng cuối năm.", "bonus là thưởng thêm ngoài lương."),
  cv("career", "career", "n", "/kəˈrɪər/", "sự nghiệp", T_HR, "career development; a career in marketing", "She wants a career in marketing.", "Cô ấy muốn sự nghiệp trong marketing.", "career là đường dài; job là công việc cụ thể."),
  cv("colleague-support", "teammate", "n", "/ˈtiːmmeɪt/", "đồng đội", T_HR, "support your teammates; a reliable teammate", "A good teammate shares information openly.", "Đồng đội tốt chia sẻ thông tin cởi mở.", "teammate là người cùng đội dự án."),
  cv("compensation", "compensation", "n", "/ˌkɑːmpənˈseɪʃn/", "đãi ngộ, bồi thường", T_HR, "compensation package; receive compensation", "The compensation package includes insurance.", "Gói đãi ngộ gồm bảo hiểm.", "compensate (v) for something."),
  cv("contract-worker", "agreement", "n", "/əˈɡriːmənt/", "thỏa thuận, hiệp định", T_HR, "reach an agreement; sign an agreement", "The two sides reached an agreement.", "Hai bên đạt thỏa thuận.", "agree (v) with someone; agreement (n)."),
  cv("dismiss", "dismiss", "v", "/dɪsˈmɪs/", "sa thải", T_HR, "dismiss an employee; be dismissed from", "The employee was dismissed for repeated lateness.", "Nhân viên bị sa thải vì đi muộn nhiều lần.", "dismiss trang trọng hơn fire."),
  cv("eligible", "eligible", "adj", "/ˈelɪdʒəbl/", "đủ điều kiện", T_HR, "eligible for a promotion; eligibility (n)", "After two years, she is eligible for promotion.", "Sau hai năm, cô ấy đủ điều kiện thăng chức.", "eligible for + danh từ."),
  cv("employee", "employee", "n", "/ɪmˈplɔɪiː/", "nhân viên", T_HR, "full-time employee; employer (người sử dụng lao động)", "The company has two hundred employees.", "Công ty có hai trăm nhân viên.", "employee là người làm; employer là chủ."),
  cv("evaluate", "evaluate", "v", "/ɪˈvæljueɪt/", "đánh giá", T_HR, "evaluate performance; evaluation (n)", "Managers evaluate staff twice a year.", "Quản lý đánh giá nhân viên hai lần mỗi năm.", "evaluate gần nghĩa assess."),
  cv("hire", "hire", "v", "/ˈhaɪər/", "thuê, tuyển vào làm", T_HR, "hire new staff; hiring process", "We plan to hire five more designers.", "Chúng ta dự định tuyển thêm năm nhà thiết kế.", "hire là nhận vào làm; recruit là tìm ứng viên."),
  cv("intern", "intern", "n", "/ˈɪntɜːrn/", "thực tập sinh", T_HR, "a summer intern; internship (n)", "The intern helps with social media posts.", "Thực tập sinh hỗ trợ bài đăng mạng xã hội.", "internship là kỳ thực tập."),
  cv("leave", "leave", "n/v", "/liːv/", "nghỉ phép; rời đi", T_HR, "annual leave; take leave; sick leave", "She took three days of annual leave.", "Cô ấy nghỉ phép năm ba ngày.", "leave (nghỉ phép) không đếm được."),
  cv("overtime-pay", "allowance", "n", "/əˈlaʊəns/", "phụ cấp", T_HR, "travel allowance; monthly allowance", "Staff receive a travel allowance.", "Nhân viên nhận phụ cấp đi lại.", "allowance là khoản phụ cấp thêm ngoài lương."),
  cv("personnel", "personnel", "n", "/ˌpɜːrsəˈnel/", "nhân sự (tập thể)", T_HR, "personnel department; personnel records", "Personnel records are kept confidential.", "Hồ sơ nhân sự được giữ bí mật.", "personnel là tập thể, không nói a personnel."),
  cv("probation", "probation", "n", "/proʊˈbeɪʃn/", "thời gian thử việc", T_HR, "a three-month probation period", "New staff have a three-month probation.", "Nhân viên mới thử việc ba tháng.", "on probation = đang thử việc."),
  cv("promotion-path", "advancement", "n", "/ədˈvænsmənt/", "sự thăng tiến", T_HR, "career advancement; advancement opportunities", "The job offers advancement opportunities.", "Công việc có cơ hội thăng tiến.", "advance (v): tiến lên, thăng tiến."),
  cv("shift", "shift", "n", "/ʃɪft/", "ca làm việc", T_HR, "night shift; cover a shift", "She works the night shift this week.", "Cô ấy làm ca đêm tuần này.", "shift worker = công nhân theo ca."),
  cv("vacancy-post", "opening", "n", "/ˈoʊpənɪŋ/", "vị trí tuyển dụng trống", T_HR, "a job opening; current openings", "Check our website for current openings.", "Xem website để biết vị trí đang tuyển.", "opening còn là lễ khai trương theo ngữ cảnh."),

  cv("aisle", "aisle", "n", "/aɪl/", "lối đi (máy bay/siêu thị)", T_TRAVEL, "an aisle seat; down the aisle", "I prefer an aisle seat on long flights.", "Tôi thích ghế lối đi trên chuyến bay dài.", "aisle đọc như I will rút gọn /aɪl/."),
  cv("amenity", "amenity", "n", "/əˈmenəti/", "tiện nghi", T_TRAVEL, "hotel amenities; modern amenities", "The hotel offers amenities such as a pool and gym.", "Khách sạn có tiện nghi như hồ bơi và phòng gym.", "amenities thường số nhiều."),
  cv("baggage", "baggage", "n", "/ˈbæɡɪdʒ/", "hành lý", T_TRAVEL, "baggage claim; carry-on baggage", "Please collect your baggage at carousel three.", "Hãy lấy hành lý ở băng chuyền ba.", "baggage/luggage không đếm được."),
  cv("check-in", "check-in", "n", "/ˈtʃek ɪn/", "làm thủ tục nhận phòng/lên máy bay", T_TRAVEL, "check-in counter; online check-in", "Online check-in opens twenty-four hours before departure.", "Làm thủ tục trực tuyến mở trước giờ bay 24 giờ.", "check in (v), check-in (n/adj)."),
  cv("checkout", "checkout", "n", "/ˈtʃekaʊt/", "trả phòng; quầy thanh toán", T_TRAVEL, "late checkout; checkout time is noon", "Checkout time is noon.", "Giờ trả phòng là trưa.", "check out (v) khỏi khách sạn."),
  cv("concierge", "concierge", "n", "/ˌkɑːnsiˈerʒ/", "nhân viên hỗ trợ khách ở khách sạn", T_TRAVEL, "ask the concierge for recommendations", "The concierge recommended a local restaurant.", "Nhân viên hỗ trợ giới thiệu nhà hàng địa phương.", "concierge giúp đặt bàn, tour, xe."),
  cv("customs-check", "border", "n", "/ˈbɔːrdər/", "biên giới", T_TRAVEL, "cross the border; border control", "Trucks cross the border every day.", "Xe tải qua biên giới mỗi ngày.", "border là đường biên giữa hai nước."),
  cv("delayed", "delayed", "adj", "/dɪˈleɪd/", "bị hoãn, chậm", T_TRAVEL, "a delayed flight; be delayed by an hour", "The flight was delayed by heavy rain.", "Chuyến bay bị hoãn vì mưa lớn.", "delay (n/v): sự hoãn; hoãn."),
  cv("destination-trip", "journey", "n", "/ˈdʒɜːrni/", "hành trình, chuyến đi", T_TRAVEL, "a long journey; journey time", "The journey takes about three hours.", "Hành trình mất khoảng ba giờ.", "journey nhấn quá trình đi; trip là chuyến đi nói chung."),
  cv("domestic", "domestic", "adj", "/dəˈmestɪk/", "nội địa", T_TRAVEL, "a domestic flight; domestic travel", "Domestic flights depart from Terminal One.", "Chuyến bay nội địa khởi hành từ nhà ga một.", "domestic trái nghĩa international."),
  cv("fare-price", "ticket", "n", "/ˈtɪkɪt/", "vé", T_TRAVEL, "buy a ticket; ticket price; one-way ticket", "Buy tickets online to save time.", "Mua vé trực tuyến để tiết kiệm thời gian.", "one-way ticket vé một chiều; round-trip vé khứ hồi."),
  cv("guest", "guest", "n", "/ɡest/", "khách (khách sạn/sự kiện)", T_TRAVEL, "hotel guests; guest room", "Guests can use the pool free of charge.", "Khách được dùng hồ bơi miễn phí.", "guest khác customer/client theo ngữ cảnh."),
  cv("lobby", "lobby", "n", "/ˈlɑːbi/", "sảnh chờ", T_TRAVEL, "hotel lobby; wait in the lobby", "Please wait in the lobby.", "Hãy đợi ở sảnh.", "lobby là sảnh khách sạn/tòa nhà."),
  cv("occupancy", "occupancy", "n", "/ˈɑːkjəpənsi/", "tỉ lệ phòng có khách", T_TRAVEL, "occupancy rate; double occupancy", "Occupancy reached ninety percent in July.", "Tỉ lệ phòng đầy đạt chín mươi phần trăm tháng Bảy.", "occupied (adj): đã có người/đang bận."),
  cv("passport", "passport", "n", "/ˈpæspɔːrt/", "hộ chiếu", T_TRAVEL, "show your passport; passport control", "Please show your passport at the counter.", "Hãy xuất trình hộ chiếu tại quầy.", "passport control = kiểm soát hộ chiếu."),
  cv("platform", "platform", "n", "/ˈplætfɔːrm/", "sân ga", T_TRAVEL, "platform five; wait on the platform", "The train leaves from platform five.", "Tàu rời ga từ sân ga năm.", "platform còn là nền tảng số theo ngữ cảnh."),
  cv("shuttle", "shuttle", "n", "/ˈʃʌtl/", "xe đưa đón", T_TRAVEL, "airport shuttle; shuttle bus service", "A free shuttle runs to the airport hourly.", "Xe đưa đón miễn phí chạy tới sân bay mỗi giờ.", "shuttle service = dịch vụ đưa đón."),
  cv("suite", "suite", "n", "/swiːt/", "phòng suite khách sạn", T_TRAVEL, "a luxury suite; book a suite", "They booked a suite with a sea view.", "Họ đặt phòng suite view biển.", "suite đọc /swiːt/ như sweet."),
  cv("terminal", "terminal", "n", "/ˈtɜːrmɪnl/", "nhà ga", T_TRAVEL, "airport terminal; Terminal Two", "International flights use Terminal Two.", "Chuyến bay quốc tế dùng nhà ga hai.", "terminal là nhà ga sân bay/bến xe."),
  cv("tourist", "tourist", "n", "/ˈtʊrɪst/", "khách du lịch", T_TRAVEL, "tourist attraction; tourists visit", "Tourists visit the old town every summer.", "Khách du lịch thăm phố cổ mỗi mùa hè.", "tourism (n): ngành du lịch."),

  cv("asset", "asset", "n", "/ˈæset/", "tài sản", T_FIN, "company assets; fixed assets", "The building is the company's largest asset.", "Tòa nhà là tài sản lớn nhất của công ty.", "asset trái nghĩa liability (nợ)."),
  cv("balance", "balance", "n/v", "/ˈbæləns/", "số dư; cân đối", T_FIN, "account balance; balance the budget", "Please check your account balance.", "Hãy kiểm tra số dư tài khoản.", "balance sheet = bảng cân đối kế toán."),
  cv("bill", "bill", "n", "/bɪl/", "hóa đơn phải trả", T_FIN, "pay the bill; electricity bill", "He paid the electricity bill online.", "Anh ấy trả hóa đơn điện trực tuyến.", "bill là hóa đơn cần trả; receipt là biên lai đã trả."),
  cv("cash", "cash", "n", "/kæʃ/", "tiền mặt", T_FIN, "pay in cash; cash payment", "We accept cash and credit cards.", "Chúng tôi nhận tiền mặt và thẻ tín dụng.", "in cash, không nói by cash."),
  cv("credit", "credit", "n", "/ˈkredɪt/", "tín dụng; ghi có", T_FIN, "credit card; on credit", "She paid by credit card.", "Cô ấy trả bằng thẻ tín dụng.", "by credit card; in cash."),
  cv("currency", "currency", "n", "/ˈkɜːrənsi/", "tiền tệ", T_FIN, "foreign currency; exchange currency", "You can exchange currency at the airport.", "Bạn có thể đổi tiền ở sân bay.", "currency là đơn vị tiền của một nước."),
  cv("debt", "debt", "n", "/det/", "khoản nợ", T_FIN, "pay off a debt; be in debt", "The company paid off its debt last year.", "Công ty trả hết nợ năm ngoái.", "debt đọc /det/, b câm."),
  cv("discount-rate", "coupon", "n", "/ˈkuːpɑːn/", "phiếu giảm giá", T_FIN, "use a coupon; discount coupon", "Use this coupon for ten percent off.", "Dùng phiếu này để giảm mười phần trăm.", "coupon là phiếu/mã giảm giá cụ thể."),
  cv("dividend", "dividend", "n", "/ˈdɪvɪdend/", "cổ tức", T_FIN, "pay dividends; dividend income", "Shareholders receive dividends twice a year.", "Cổ đông nhận cổ tức hai lần mỗi năm.", "dividend là phần lợi nhuận chia cho cổ đông."),
  cv("fee", "fee", "n", "/fiː/", "phí dịch vụ", T_FIN, "a service fee; membership fee", "There is a small fee for late payment.", "Có phí nhỏ cho thanh toán trễ.", "fee cho dịch vụ; fare cho vé xe."),
  cv("fund", "fund", "n/v", "/fʌnd/", "quỹ; cấp vốn", T_FIN, "raise funds; fund a project", "The city funded the new library.", "Thành phố cấp vốn cho thư viện mới.", "funding (n): nguồn vốn."),
  cv("installment", "installment", "n", "/ɪnˈstɔːlmənt/", "khoản trả góp", T_FIN, "pay in installments; monthly installment", "You can pay in six monthly installments.", "Bạn có thể trả góp sáu tháng.", "in installments = trả góp nhiều kỳ."),
  cv("invoice-pay", "billing", "n", "/ˈbɪlɪŋ/", "việc lập hóa đơn thanh toán", T_FIN, "billing department; billing cycle", "Contact billing if the amount is wrong.", "Liên hệ bộ phận thanh toán nếu số tiền sai.", "bill (v): lập hóa đơn cho khách."),
  cv("revenue-growth", "income", "n", "/ˈɪnkʌm/", "thu nhập", T_FIN, "monthly income; income tax", "His monthly income increased this year.", "Thu nhập tháng của anh ấy tăng năm nay.", "income là thu nhập cá nhân/doanh nghiệp."),
  cv("share", "share", "n/v", "/ʃer/", "cổ phần; chia sẻ", T_FIN, "buy shares; share price; share information", "Share prices rose after the announcement.", "Giá cổ phiếu tăng sau thông báo.", "shareholder = cổ đông."),
  cv("stock", "stock", "n", "/stɑːk/", "cổ phiếu; hàng tồn kho", T_FIN, "stock market; in stock; out of stock", "The item is currently out of stock.", "Mặt hàng hiện hết hàng.", "in stock/out of stock là cụm kho hàng."),
  cv("transaction", "transaction", "n", "/trænˈzækʃn/", "giao dịch", T_FIN, "a bank transaction; transaction fee", "Each transaction is recorded automatically.", "Mỗi giao dịch được ghi tự động.", "transaction là một lần mua/bán/chuyển tiền."),
  cv("transfer", "transfer", "v/n", "/trænsˈfɜːr/", "chuyển tiền; chuyển", T_FIN, "transfer money to an account; bank transfer", "She transferred money to her savings account.", "Cô ấy chuyển tiền vào tài khoản tiết kiệm.", "transfer to + tài khoản/người."),
  cv("withdraw", "withdraw", "v", "/wɪðˈdrɔː/", "rút tiền", T_FIN, "withdraw cash from an ATM; withdrawal (n)", "He withdrew cash from the ATM.", "Anh ấy rút tiền mặt từ ATM.", "withdraw trái nghĩa deposit (gửi tiền)."),
  cv("profit-margin", "margin", "n", "/ˈmɑːrdʒɪn/", "biên lợi nhuận; lề", T_FIN, "profit margin; narrow margin", "The profit margin improved this quarter.", "Biên lợi nhuận cải thiện quý này.", "margin còn là lề trang giấy."),

  cv("cargo", "cargo", "n", "/ˈkɑːrɡoʊ/", "hàng hóa vận chuyển", T_SHIP, "cargo ship; load cargo", "The cargo was loaded onto the ship.", "Hàng hóa được chất lên tàu.", "cargo là hàng trên tàu/máy bay."),
  cv("container", "container", "n", "/kənˈteɪnər/", "thùng chứa, container", T_SHIP, "shipping container; container port", "Containers are stacked at the port.", "Container xếp chồng ở cảng.", "container chứa hàng vận chuyển đường biển."),
  cv("courier", "courier", "n", "/ˈkʊriər/", "người/đơn vị chuyển phát nhanh", T_SHIP, "courier service; send by courier", "We sent the documents by courier.", "Chúng tôi gửi tài liệu qua chuyển phát nhanh.", "courier nhanh hơn bưu điện thường."),
  cv("deliver-goods", "ship", "v", "/ʃɪp/", "gửi hàng, vận chuyển", T_SHIP, "ship goods overseas; shipping costs", "We ship goods overseas by air.", "Chúng tôi gửi hàng ra nước ngoài bằng đường hàng không.", "ship (v) gửi hàng; shipment (n) lô hàng."),
  cv("dispatch", "dispatch", "v", "/dɪˈspætʃ/", "gửi đi, điều đi", T_SHIP, "dispatch an order; dispatch center", "Orders are dispatched within twenty-four hours.", "Đơn hàng được gửi đi trong 24 giờ.", "dispatch gần nghĩa send out."),
  cv("freight", "freight", "n", "/freɪt/", "hàng vận tải; cước vận chuyển", T_SHIP, "air freight; freight charges", "Air freight is faster but more expensive.", "Vận tải hàng không nhanh nhưng đắt hơn.", "freight là hàng/cước vận chuyển lớn."),
  cv("handling", "handling", "n", "/ˈhændlɪŋ/", "xử lý, bốc xếp", T_SHIP, "handling fee; careful handling", "A handling fee applies to large items.", "Phí xử lý áp dụng cho hàng lớn.", "handle (v): xử lý, cầm nắm."),
  cv("label", "label", "n/v", "/ˈleɪbl/", "nhãn; dán nhãn", T_SHIP, "shipping label; label the boxes", "Please label each box clearly.", "Hãy dán nhãn rõ ràng từng thùng.", "label (n/v) cùng cách viết."),
  cv("logistics", "logistics", "n", "/ləˈdʒɪstɪks/", "hậu cần, logistics", T_SHIP, "logistics company; logistics costs", "Logistics costs rose this year.", "Chi phí logistics tăng năm nay.", "logistics dùng như danh từ số ít."),
  cv("parcel", "parcel", "n", "/ˈpɑːrsl/", "bưu kiện", T_SHIP, "send a parcel; parcel delivery", "The parcel arrived this morning.", "Bưu kiện đến sáng nay.", "parcel nhỏ hơn package thường dùng."),
  cv("recipient", "recipient", "n", "/rɪˈsɪpiənt/", "người nhận", T_SHIP, "the recipient's address; receive (v)", "Write the recipient's address clearly.", "Viết rõ địa chỉ người nhận.", "recipient là người nhận; sender là người gửi."),
  cv("sender", "sender", "n", "/ˈsendər/", "người gửi", T_SHIP, "the sender's name; return to sender", "The package was returned to the sender.", "Gói hàng bị trả lại người gửi.", "send (v) → sender (n)."),
  cv("shipment-goods", "consignment", "n", "/kənˈsaɪnmənt/", "lô hàng gửi", T_SHIP, "a consignment of goods; consignment note", "A consignment of shoes arrived today.", "Lô giày đến hôm nay.", "consignment là lô hàng gửi đi bán/giao."),
  cv("storage-space", "shelf", "n", "/ʃelf/", "kệ, giá để hàng", T_SHIP, "on the shelf; shelf space", "Products are arranged on the shelf.", "Sản phẩm xếp trên kệ.", "shelf số nhiều shelves."),
  cv("tracking-number", "trace", "v", "/treɪs/", "truy vết, theo dấu", T_SHIP, "trace a package; trace the source", "We can trace the package online.", "Chúng ta truy vết gói hàng trực tuyến.", "trace gần nghĩa track."),
  cv("warehouse-space", "depot", "n", "/ˈdiːpoʊ/", "kho, trạm chứa hàng", T_SHIP, "bus depot; supply depot", "Buses return to the depot at night.", "Xe buýt về trạm ban đêm.", "depot là kho/trạm tập kết."),
  cv("weight", "weight", "n", "/weɪt/", "trọng lượng", T_SHIP, "package weight; lose weight", "The package weight is five kilograms.", "Trọng lượng gói hàng là năm kilôgam.", "weigh (v): cân nặng."),
  cv("fragile-goods", "delicate", "adj", "/ˈdelɪkət/", "mỏng manh, tinh tế", T_SHIP, "delicate equipment; delicate flavor", "The equipment is delicate and costly.", "Thiết bị mỏng manh và đắt tiền.", "delicate gần nghĩa fragile nhưng rộng hơn."),
  cv("inventory-check", "stocktake", "n", "/ˈstɑːkteɪk/", "kiểm kê kho", T_SHIP, "annual stocktake; do a stocktake", "The store closes for stocktake on Sunday.", "Cửa hàng đóng cửa kiểm kê Chủ Nhật.", "stocktake là đợt kiểm kê toàn bộ."),
  cv("supplier-ship", "freight forwarder", "n", "/freɪt ˈfɔːrwərdər/", "đơn vị giao nhận vận tải", T_SHIP, "hire a freight forwarder", "A freight forwarder handles customs paperwork.", "Đơn vị giao nhận xử lý giấy tờ hải quan.", "freight forwarder lo vận chuyển quốc tế."),

  cv("appetizer-menu", "starter", "n", "/ˈstɑːrtər/", "món khai vị", T_FOOD, "order a starter; starter menu", "Soup is a popular starter.", "Súp là món khai vị phổ biến.", "starter (Anh) = appetizer (Mỹ)."),
  cv("beverage-menu", "refreshment", "n", "/rɪˈfrɛʃmənt/", "đồ ăn thức uống nhẹ", T_FOOD, "light refreshments; refreshment stand", "Light refreshments will be served after the meeting.", "Đồ ăn nhẹ phục vụ sau cuộc họp.", "refreshments thường số nhiều."),
  cv("bill-restaurant", "check", "n", "/tʃek/", "hóa đơn nhà hàng (Mỹ)", T_FOOD, "ask for the check; pay the check", "Could we have the check, please?", "Cho chúng tôi hóa đơn được không?", "check (Mỹ) = bill (Anh) trong nhà hàng."),
  cv("catering-service", "banquet", "n", "/ˈbæŋkwɪt/", "tiệc lớn, yến tiệc", T_FOOD, "a wedding banquet; banquet hall", "The banquet hall holds five hundred guests.", "Sảnh tiệc chứa năm trăm khách.", "banquet là tiệc trang trọng đông người."),
  cv("chef-restaurant", "cook", "n/v", "/kʊk/", "đầu bếp; nấu ăn", T_FOOD, "a professional cook; cook dinner", "He works as a cook at a hotel.", "Anh ấy làm đầu bếp khách sạn.", "cook là người nấu nói chung; chef là bếp trưởng chuyên nghiệp."),
  cv("cuisine", "cuisine", "n", "/kwɪˈziːn/", "ẩm thực, phong cách nấu ăn", T_FOOD, "Vietnamese cuisine; local cuisine", "The restaurant serves Vietnamese cuisine.", "Nhà hàng phục vụ ẩm thực Việt Nam.", "cuisine là phong cách ẩm thực của một vùng."),
  cv("dessert", "dessert", "n", "/dɪˈzɜːrt/", "món tráng miệng", T_FOOD, "order dessert; dessert menu", "Would you like dessert after the meal?", "Bạn muốn tráng miệng sau bữa ăn không?", "dessert (tráng miệng) khác desert (sa mạc)."),
  cv("dine", "dine", "v", "/daɪn/", "ăn tối, dùng bữa", T_FOOD, "dine at a restaurant; dining room", "Guests can dine on the terrace.", "Khách có thể dùng bữa trên sân thượng.", "dining room = phòng ăn."),
  cv("flavor-taste", "taste", "n/v", "/teɪst/", "vị; nếm", T_FOOD, "a sweet taste; taste the soup", "The soup has a mild taste.", "Món súp có vị nhẹ.", "taste (n/v); tasty (adj) ngon."),
  cv("ingredient-food", "recipe book", "n", "/ˈresəpi bʊk/", "sách nấu ăn", T_FOOD, "a recipe book; follow recipes", "She bought a recipe book for beginners.", "Cô ấy mua sách nấu ăn cho người mới.", "recipe là công thức; recipe book là sách."),
  cv("menu-item", "dish", "n", "/dɪʃ/", "món ăn; đĩa", T_FOOD, "a signature dish; main dish", "Grilled fish is our signature dish.", "Cá nướng là món đặc trưng của quán.", "dish là món ăn hoặc cái đĩa."),
  cv("portion-size", "serving", "n", "/ˈsɜːrvɪŋ/", "khẩu phần ăn", T_FOOD, "a serving of rice; serving size", "One serving contains two hundred calories.", "Một khẩu phần chứa hai trăm calo.", "serving dùng trên nhãn dinh dưỡng."),
  cv("recipe", "recipe", "n", "/ˈresəpi/", "công thức nấu ăn", T_FOOD, "follow a recipe; a family recipe", "She followed her grandmother's recipe.", "Cô ấy làm theo công thức của bà.", "recipe cho nấu ăn; prescription cho thuốc."),
  cv("reservation-table", "booking", "n", "/ˈbʊkɪŋ/", "việc đặt chỗ", T_FOOD, "make a booking; booking confirmation", "Your booking is confirmed for Friday.", "Đặt chỗ của bạn đã xác nhận thứ Sáu.", "book (v) a table/room."),
  cv("seasoning", "seasoning", "n", "/ˈsiːzənɪŋ/", "gia vị nêm nếm", T_FOOD, "add seasoning; seasoning mix", "Add seasoning to taste.", "Nêm gia vị vừa khẩu vị.", "season (v): nêm gia vị."),
  cv("serve", "serve", "v", "/sɜːrv/", "phục vụ (món ăn/khách)", T_FOOD, "serve customers; serve breakfast", "Breakfast is served from six to ten.", "Bữa sáng phục vụ từ sáu đến mười giờ.", "service (n): dịch vụ."),
  cv("specialty", "specialty", "n", "/ˈspeʃəlti/", "món đặc sản, chuyên môn", T_FOOD, "house specialty; local specialty", "Grilled fish is the house specialty.", "Cá nướng là món đặc sản của quán.", "specialty là món nổi tiếng nhất của quán."),
  cv("takeout", "takeout", "n/adj", "/ˈteɪkaʊt/", "đồ ăn mang đi", T_FOOD, "order takeout; takeout menu", "We ordered takeout for the office.", "Chúng tôi đặt đồ ăn mang đi cho văn phòng.", "takeout (Mỹ) = takeaway (Anh)."),
  cv("tip-service", "gratuity", "n", "/ɡrəˈtuːəti/", "tiền boa (trang trọng)", T_FOOD, "gratuity included; add a gratuity", "A gratuity is included in the bill.", "Tiền boa đã gồm trong hóa đơn.", "gratuity là từ trang trọng của tip trên hóa đơn."),
  cv("waiter", "waiter", "n", "/ˈweɪtər/", "nhân viên phục vụ bàn", T_FOOD, "call the waiter; waiter service", "The waiter brought our drinks quickly.", "Phục vụ mang đồ uống nhanh chóng.", "server là từ trung tính hiện đại."),

  cv("application", "application", "n", "/ˌæplɪˈkeɪʃn/", "ứng dụng; đơn đăng ký", T_TECH, "mobile application; job application", "Download the application from the store.", "Tải ứng dụng từ cửa hàng.", "app là viết tắt của application phần mềm."),
  cv("backup", "backup", "n", "/ˈbækʌp/", "bản sao lưu", T_TECH, "make a backup; backup files", "Make a backup of important files weekly.", "Sao lưu file quan trọng hằng tuần.", "back up (v), backup (n/adj)."),
  cv("browser", "browser", "n", "/ˈbraʊzər/", "trình duyệt web", T_TECH, "web browser; open in a browser", "Open the link in your browser.", "Mở liên kết trong trình duyệt.", "browse (v): duyệt web."),
  cv("database", "database", "n", "/ˈdeɪtəbeɪs/", "cơ sở dữ liệu", T_TECH, "customer database; update the database", "Customer records are stored in a database.", "Hồ sơ khách hàng lưu trong cơ sở dữ liệu.", "data là dữ liệu; database là hệ lưu trữ."),
  cv("device-tech", "gadget", "n", "/ˈɡædʒɪt/", "thiết bị tiện ích nhỏ", T_TECH, "electronic gadgets; kitchen gadget", "The gadget saves time in the kitchen.", "Thiết bị nhỏ tiết kiệm thời gian bếp núc.", "gadget là đồ công nghệ nhỏ tiện ích."),
  cv("download-file", "install an app", "v", "/ɪnˈstɔːl ən æp/", "cài đặt ứng dụng", T_TECH, "install an app; installation guide", "Install the app to track your order.", "Cài ứng dụng để theo dõi đơn hàng.", "install an app on your phone."),
  cv("file-document", "folder", "n", "/ˈfoʊldər/", "thư mục, bìa hồ sơ", T_TECH, "create a folder; file folder", "Save the document in the shared folder.", "Lưu tài liệu vào thư mục chung.", "folder chứa nhiều file."),
  cv("hardware", "hardware", "n", "/ˈhɑːrdwer/", "phần cứng", T_TECH, "computer hardware; hardware store", "The hardware needs upgrading.", "Phần cứng cần nâng cấp.", "hardware trái nghĩa software."),
  cv("install-software", "setup", "n", "/ˈsɛtʌp/", "việc cài đặt, thiết lập", T_TECH, "easy setup; setup guide", "Setup takes only five minutes.", "Cài đặt chỉ mất năm phút.", "set up (v), setup (n/adj)."),
  cv("network-system", "server", "n", "/ˈsɜːrvər/", "máy chủ", T_TECH, "web server; server downtime", "The server will restart at midnight.", "Máy chủ khởi động lại lúc nửa đêm.", "server phục vụ dữ liệu cho máy khách."),
  cv("password-account", "login", "n", "/ˈlɔːɡɪn/", "đăng nhập; thông tin đăng nhập", T_TECH, "login details; login page", "Enter your login details to continue.", "Nhập thông tin đăng nhập để tiếp tục.", "log in (v), login (n/adj)."),
  cv("printer", "printer", "n", "/ˈprɪntər/", "máy in", T_TECH, "color printer; printer paper", "The printer is out of paper.", "Máy in hết giấy.", "print (v): in; printing (n)."),
  cv("screen-device", "display", "n/v", "/dɪˈspleɪ/", "màn hình hiển thị; trưng bày", T_TECH, "touch display; display products", "The display shows flight information.", "Màn hình hiển thị thông tin chuyến bay.", "display còn là trưng bày sản phẩm."),
  cv("software-update", "program", "n", "/ˈproʊɡræm/", "chương trình máy tính; chương trình sự kiện", T_TECH, "computer program; training program", "The program runs on all devices.", "Chương trình chạy trên mọi thiết bị.", "program còn là chương trình đào tạo/sự kiện."),
  cv("update", "update", "v/n", "/ʌpˈdeɪt/", "cập nhật", T_TECH, "update the system; latest update", "Please update your contact information.", "Hãy cập nhật thông tin liên lạc.", "up-to-date (adj): mới nhất."),
  cv("upload", "upload", "v", "/ʌpˈloʊd/", "tải lên", T_TECH, "upload a video; upload speed", "Upload the video before noon.", "Tải video lên trước trưa.", "upload trái nghĩa download."),
  cv("user", "user", "n", "/ˈjuːzər/", "người dùng", T_TECH, "user account; user-friendly", "The app is user-friendly for beginners.", "Ứng dụng thân thiện với người mới.", "user-friendly = dễ dùng."),
  cv("website", "website", "n", "/ˈwebsaɪt/", "trang web", T_TECH, "visit our website; website address", "Visit our website for more details.", "Truy cập website để biết thêm chi tiết.", "website là cả trang; web page là một trang con."),
  cv("wireless-network", "broadband", "n", "/ˈbrɔːdbænd/", "internet băng thông rộng", T_TECH, "broadband connection; broadband speed", "Broadband speed doubled this year.", "Tốc độ băng thông rộng tăng gấp đôi năm nay.", "broadband là kết nối internet nhanh."),
  cv("access-system", "permission", "n", "/pərˈmɪʃn/", "quyền, sự cho phép", T_TECH, "ask for permission; access permission", "You need permission to edit the file.", "Bạn cần quyền để sửa file.", "permit (v/n): cho phép; giấy phép."),

  cv("assembly", "assembly", "n", "/əˈsembli/", "lắp ráp; buổi tập hợp", T_PROD, "assembly line; assembly plant", "Workers on the assembly line wear gloves.", "Công nhân dây chuyền lắp ráp đeo găng tay.", "assemble (v): lắp ráp."),
  cv("component", "component", "n", "/kəmˈpoʊnənt/", "linh kiện, bộ phận", T_PROD, "electronic components; key component", "The factory imports electronic components.", "Nhà máy nhập linh kiện điện tử.", "component là bộ phận cấu thành."),
  cv("defect", "defect", "n", "/ˈdiːfekt/", "khuyết điểm, lỗi sản phẩm", T_PROD, "manufacturing defect; defective (adj)", "The defect was found during inspection.", "Lỗi được phát hiện khi kiểm tra.", "defective product = sản phẩm lỗi."),
  cv("factory", "factory", "n", "/ˈfæktəri/", "nhà máy", T_PROD, "factory workers; factory outlet", "The factory employs three hundred workers.", "Nhà máy thuê ba trăm công nhân.", "factory sản xuất; warehouse lưu trữ."),
  cv("inspect", "inspect", "v", "/ɪnˈspekt/", "kiểm tra kỹ", T_PROD, "inspect products; inspection (n)", "Inspectors check every batch.", "Kiểm tra viên kiểm tra từng lô.", "inspection (n): cuộc kiểm tra."),
  cv("machinery", "machinery", "n", "/məˈʃiːnəri/", "máy móc", T_PROD, "heavy machinery; operate machinery", "Only trained staff may operate the machinery.", "Chỉ nhân viên đã đào tạo mới vận hành máy móc.", "machinery không đếm được."),
  cv("manufacture", "manufacture", "v", "/ˌmænjəˈfæktʃər/", "sản xuất chế tạo", T_PROD, "manufacture cars; manufacturer (n)", "The company manufactures office furniture.", "Công ty sản xuất đồ nội thất văn phòng.", "manufacturer là nhà sản xuất."),
  cv("output", "output", "n", "/ˈaʊtpʊt/", "sản lượng, đầu ra", T_PROD, "production output; increase output", "Output increased after the new machines arrived.", "Sản lượng tăng sau khi máy mới đến.", "output trái nghĩa input."),
  cv("packaging", "packaging", "n", "/ˈpækɪdʒɪŋ/", "bao bì đóng gói", T_PROD, "product packaging; packaging materials", "New packaging reduced shipping damage.", "Bao bì mới giảm hư hỏng khi vận chuyển.", "package (n/v): gói hàng; đóng gói."),
  cv("plant", "plant", "n", "/plænt/", "nhà máy; cây", T_PROD, "manufacturing plant; plant manager", "The plant produces one thousand units daily.", "Nhà máy sản xuất một nghìn đơn vị mỗi ngày.", "plant còn nghĩa cây theo ngữ cảnh."),
  cv("product-line", "product", "n", "/ˈprɑːdʌkt/", "sản phẩm", T_PROD, "new product; product line", "The new product line launches in May.", "Dòng sản phẩm mới ra mắt tháng Năm.", "produce (v) → product (n)."),
  cv("quality-control", "quality", "n", "/ˈkwɑːləti/", "chất lượng", T_PROD, "quality control; high quality", "Quality control checks every item.", "Kiểm soát chất lượng kiểm tra từng món.", "quality là danh từ/tính từ bổ nghĩa."),
  cv("raw material", "raw material", "n", "/rɔː məˈtɪriəl/", "nguyên liệu thô", T_PROD, "raw material costs; import raw materials", "Raw material costs have risen sharply.", "Chi phí nguyên liệu thô tăng mạnh.", "raw = thô, chưa chế biến."),
  cv("safety-standard", "safety", "n", "/ˈseɪfti/", "an toàn", T_PROD, "safety standards; safety equipment", "Workers must follow safety standards.", "Công nhân phải tuân theo tiêu chuẩn an toàn.", "safe (adj) → safety (n)."),
  cv("sample", "sample", "n", "/ˈsæmpl/", "mẫu thử", T_PROD, "product sample; free sample", "We sent samples to potential clients.", "Chúng tôi gửi mẫu cho khách tiềm năng.", "sample là mẫu đại diện để thử."),
  cv("standard", "standard", "n/adj", "/ˈstændərd/", "tiêu chuẩn", T_PROD, "meet the standard; standard procedure", "Products must meet international standards.", "Sản phẩm phải đạt tiêu chuẩn quốc tế.", "standardize (v): chuẩn hóa."),
  cv("supervise", "supervise", "v", "/ˈsuːpərvaɪz/", "giám sát", T_PROD, "supervise workers; supervisor (n)", "She supervises a team of twenty.", "Cô ấy giám sát đội hai mươi người.", "supervisor là người giám sát/quản lý trực tiếp."),
  cv("test-product", "test", "v/n", "/test/", "kiểm tra, thử nghiệm", T_PROD, "test the product; quality test", "Products are tested before shipping.", "Sản phẩm được kiểm tra trước khi giao.", "testing (n): quá trình thử nghiệm."),
  cv("unit", "unit", "n", "/ˈjuːnɪt/", "đơn vị sản phẩm", T_PROD, "units produced; per unit cost", "Cost per unit fell this year.", "Chi phí mỗi đơn vị giảm năm nay.", "unit là một đơn vị đếm sản phẩm."),
  cv("waste", "waste", "n/v", "/weɪst/", "chất thải; lãng phí", T_PROD, "reduce waste; waste materials", "The factory recycles most of its waste.", "Nhà máy tái chế phần lớn chất thải.", "waste time/money = lãng phí."),

  cv("clinic", "clinic", "n", "/ˈklɪnik/", "phòng khám", T_HEALTH, "dental clinic; visit a clinic", "The dental clinic opens at eight.", "Phòng khám nha khoa mở lúc tám giờ.", "clinic nhỏ hơn hospital."),
  cv("dental", "dental", "adj", "/ˈdentl/", "thuộc về răng", T_HEALTH, "dental appointment; dental care", "She has a dental appointment on Friday.", "Cô ấy có hẹn nha khoa thứ Sáu.", "dentist là nha sĩ."),
  cv("emergency", "emergency", "n", "/iˈmɜːrdʒənsi/", "trường hợp khẩn cấp", T_HEALTH, "emergency room; in an emergency", "Call this number in an emergency.", "Gọi số này khi khẩn cấp.", "emergency exit = lối thoát hiểm."),
  cv("exercise", "exercise", "n/v", "/ˈeksərsaɪz/", "tập thể dục; bài tập", T_HEALTH, "regular exercise; exercise daily", "Regular exercise improves health.", "Tập thể dục đều đặn cải thiện sức khỏe.", "exercise không đếm được khi chỉ hoạt động."),
  cv("first aid", "first aid", "n", "/fɜːrst eɪd/", "sơ cứu", T_HEALTH, "first aid kit; first aid training", "Every office should have a first aid kit.", "Mỗi văn phòng nên có bộ sơ cứu.", "first aid là xử lý ban đầu trước khi đến viện."),
  cv("fitness", "fitness", "n", "/ˈfɪtnəs/", "thể lực, thể hình", T_HEALTH, "fitness center; fitness program", "The fitness center offers yoga classes.", "Trung tâm thể hình có lớp yoga.", "fit (adj): khỏe, vừa vặn."),
  cv("health insurance", "health insurance", "n", "/helθ ɪnˈʃʊrəns/", "bảo hiểm y tế", T_HEALTH, "health insurance coverage; insurance policy", "Employees receive health insurance.", "Nhân viên được bảo hiểm y tế.", "insurance (n): bảo hiểm nói chung."),
  cv("hospital", "hospital", "n", "/ˈhɑːspɪtl/", "bệnh viện", T_HEALTH, "go to the hospital; hospital staff", "He was taken to the hospital.", "Anh ấy được đưa đến bệnh viện.", "in hospital (Anh) / in the hospital (Mỹ)."),
  cv("injury", "injury", "n", "/ˈɪndʒəri/", "chấn thương", T_HEALTH, "workplace injury; injured (adj)", "The injury happened during the game.", "Chấn thương xảy ra trong trận đấu.", "injure (v) → injury (n) → injured (adj)."),
  cv("medical", "medical", "adj", "/ˈmedɪkl/", "thuộc y tế", T_HEALTH, "medical checkup; medical records", "Staff receive an annual medical checkup.", "Nhân viên khám sức khỏe hằng năm.", "medicine là thuốc/ngành y."),
  cv("patient", "patient", "n/adj", "/ˈpeɪʃnt/", "bệnh nhân; kiên nhẫn", T_HEALTH, "hospital patients; be patient", "Patients wait in the lobby.", "Bệnh nhân đợi ở sảnh.", "patient (n) bệnh nhân; patient (adj) kiên nhẫn."),
  cv("pharmacy", "pharmacy", "n", "/ˈfɑːrməsi/", "nhà thuốc", T_HEALTH, "go to the pharmacy; pharmacist (n)", "The pharmacy is next to the clinic.", "Nhà thuốc cạnh phòng khám.", "pharmacist là dược sĩ."),
  cv("prescription", "prescription", "n", "/prɪˈskrɪpʃn/", "đơn thuốc", T_HEALTH, "fill a prescription; prescription medicine", "The pharmacist filled the prescription.", "Dược sĩ cấp thuốc theo đơn.", "prescription cho thuốc; recipe cho nấu ăn."),
  cv("recover", "recover", "v", "/rɪˈkʌvər/", "hồi phục", T_HEALTH, "recover from illness; recovery (n)", "She recovered quickly from the flu.", "Cô ấy hồi phục nhanh sau cúm.", "recover from + bệnh/tai nạn."),
  cv("safety-helmet", "helmet", "n", "/ˈhelmɪt/", "mũ bảo hộ", T_HEALTH, "wear a helmet; safety helmet", "Workers must wear helmets on site.", "Công nhân phải đội mũ bảo hộ tại công trường.", "helmet bảo vệ đầu."),
  cv("symptom", "symptom", "n", "/ˈsɪmptəm/", "triệu chứng", T_HEALTH, "flu symptoms; show symptoms", "Fever is a common symptom of flu.", "Sốt là triệu chứng phổ biến của cúm.", "symptom là dấu hiệu bệnh."),
  cv("treatment", "treatment", "n", "/ˈtriːtmənt/", "điều trị", T_HEALTH, "medical treatment; receive treatment", "The treatment takes about two weeks.", "Việc điều trị mất khoảng hai tuần.", "treat (v): điều trị, đối xử."),
  cv("vaccine", "vaccine", "n", "/vækˈsiːn/", "vắc xin", T_HEALTH, "flu vaccine; vaccination (n)", "The flu vaccine is available in October.", "Vắc xin cúm có vào tháng Mười.", "vaccinate (v): tiêm chủng."),
  cv("vitamin", "vitamin", "n", "/ˈvaɪtəmɪn/", "vitamin", T_HEALTH, "vitamin supplements; rich in vitamins", "Oranges are rich in vitamin C.", "Cam giàu vitamin C.", "rich in + chất dinh dưỡng."),
  cv("wellness", "wellness", "n", "/ˈwelnəs/", "sức khỏe toàn diện", T_HEALTH, "wellness program; employee wellness", "The company launched a wellness program.", "Công ty ra mắt chương trình sức khỏe.", "wellness gồm thể chất và tinh thần."),
);

// ---------- Dictation mở rộng (16 câu, audio thu riêng) ----------
export const CH_DICTATION: DictationItem[] = [
  { id: "chd1", audio: "chd1", text: "The board of directors will meet on Thursday to discuss the annual budget.", meaning: "Hội đồng quản trị họp thứ Năm để thảo luận ngân sách năm.", focus: "will + V; discuss something (không có about)" },
  { id: "chd2", audio: "chd2", text: "All employees are required to complete the safety training by the end of March.", meaning: "Mọi nhân viên phải hoàn thành đào tạo an toàn trước cuối tháng Ba.", focus: "be required to; by the end of" },
  { id: "chd3", audio: "chd3", text: "The shipment was delayed because the supplier ran out of packaging materials.", meaning: "Lô hàng bị hoãn vì nhà cung cấp hết vật liệu đóng gói.", focus: "bị động quá khứ; run out of" },
  { id: "chd4", audio: "chd4", text: "Customers who order online will receive a fifteen percent discount this week.", meaning: "Khách đặt hàng trực tuyến được giảm mười lăm phần trăm tuần này.", focus: "mệnh đề quan hệ who; receive a discount" },
  { id: "chd5", audio: "chd5", text: "Please make sure the conference room is reserved before you send the invitations.", meaning: "Hãy chắc chắn phòng họp đã được đặt trước khi gửi thư mời.", focus: "make sure + mệnh đề; before + hiện tại đơn" },
  { id: "chd6", audio: "chd6", text: "The new branch will create more than fifty jobs in the local community.", meaning: "Chi nhánh mới tạo hơn năm mươi việc làm cho cộng đồng địa phương.", focus: "more than + số; create jobs" },
  { id: "chd7", audio: "chd7", text: "She has been working on the presentation since early this morning.", meaning: "Cô ấy làm bài trình bày từ sáng sớm nay.", focus: "hiện tại hoàn thành tiếp diễn + since" },
  { id: "chd8", audio: "chd8", text: "The hotel offers a free shuttle service to the airport every hour.", meaning: "Khách sạn có xe đưa đón sân bay miễn phí mỗi giờ.", focus: "offer something; every hour" },
  { id: "chd9", audio: "chd9", text: "Applicants must submit their resumes through the company website.", meaning: "Ứng viên phải nộp hồ sơ qua website công ty.", focus: "must + V; submit through" },
  { id: "chd10", audio: "chd10", text: "The price of raw materials has increased sharply over the past six months.", meaning: "Giá nguyên liệu thô tăng mạnh trong sáu tháng qua.", focus: "hiện tại hoàn thành; over the past + khoảng" },
  { id: "chd11", audio: "chd11", text: "We apologize for the inconvenience caused by the temporary closure.", meaning: "Chúng tôi xin lỗi vì bất tiện do đóng cửa tạm thời.", focus: "apologize for; caused by" },
  { id: "chd12", audio: "chd12", text: "The workshop will be held at the convention center downtown.", meaning: "Hội thảo tổ chức tại trung tâm hội nghị ở trung tâm thành phố.", focus: "bị động tương lai will be held" },
  { id: "chd13", audio: "chd13", text: "He suggested postponing the product launch until the samples arrive.", meaning: "Anh ấy đề xuất hoãn ra mắt sản phẩm đến khi mẫu đến.", focus: "suggest + V-ing; until + hiện tại đơn" },
  { id: "chd14", audio: "chd14", text: "Passengers are reminded to keep their luggage with them at all times.", meaning: "Hành khách được nhắc giữ hành lý bên mình mọi lúc.", focus: "be reminded to; at all times" },
  { id: "chd15", audio: "chd15", text: "The survey results will be announced at the meeting next Monday.", meaning: "Kết quả khảo sát sẽ được công bố tại cuộc họp thứ Hai tới.", focus: "will be announced; at the meeting" },
  { id: "chd16", audio: "chd16", text: "Employees who work overtime will receive additional pay at the end of the month.", meaning: "Nhân viên làm thêm giờ nhận thêm lương cuối tháng.", focus: "mệnh đề quan hệ; work overtime" },
];

// Audio thu riêng cho bộ chương: nhiều accent Mỹ/Anh/Úc/Ireland, nam/nữ luân phiên,
// nhịp đọc khoảng 140-160 từ/phút như phòng thi, không nhạc nền.
export const DIRECTIONS_AUDIO: Record<string, string> = {};
const CH_AUDIO: Record<string, string> = {};
import audio_ch1p1a from "./assets/ch1p1a.mp3";
CH_AUDIO["ch1p1a"] = audio_ch1p1a;
import audio_ch1p1b from "./assets/ch1p1b.mp3";
CH_AUDIO["ch1p1b"] = audio_ch1p1b;
import audio_ch1p1c from "./assets/ch1p1c.mp3";
CH_AUDIO["ch1p1c"] = audio_ch1p1c;
import audio_ch1p1d from "./assets/ch1p1d.mp3";
CH_AUDIO["ch1p1d"] = audio_ch1p1d;
import audio_ch1p1e from "./assets/ch1p1e.mp3";
CH_AUDIO["ch1p1e"] = audio_ch1p1e;
import audio_ch1p1f from "./assets/ch1p1f.mp3";
CH_AUDIO["ch1p1f"] = audio_ch1p1f;
import audio_ch1p2a from "./assets/ch1p2a.mp3";
CH_AUDIO["ch1p2a"] = audio_ch1p2a;
import audio_ch1p2b from "./assets/ch1p2b.mp3";
CH_AUDIO["ch1p2b"] = audio_ch1p2b;
import audio_ch1p2c from "./assets/ch1p2c.mp3";
CH_AUDIO["ch1p2c"] = audio_ch1p2c;
import audio_ch1p2d from "./assets/ch1p2d.mp3";
CH_AUDIO["ch1p2d"] = audio_ch1p2d;
import audio_ch1p2e from "./assets/ch1p2e.mp3";
CH_AUDIO["ch1p2e"] = audio_ch1p2e;
import audio_ch1p2f from "./assets/ch1p2f.mp3";
CH_AUDIO["ch1p2f"] = audio_ch1p2f;
import audio_ch1p2g from "./assets/ch1p2g.mp3";
CH_AUDIO["ch1p2g"] = audio_ch1p2g;
import audio_ch1p2h from "./assets/ch1p2h.mp3";
CH_AUDIO["ch1p2h"] = audio_ch1p2h;
import audio_ch1p2i from "./assets/ch1p2i.mp3";
CH_AUDIO["ch1p2i"] = audio_ch1p2i;
import audio_ch1p2j from "./assets/ch1p2j.mp3";
CH_AUDIO["ch1p2j"] = audio_ch1p2j;
import audio_ch1p2k from "./assets/ch1p2k.mp3";
CH_AUDIO["ch1p2k"] = audio_ch1p2k;
import audio_ch1p2l from "./assets/ch1p2l.mp3";
CH_AUDIO["ch1p2l"] = audio_ch1p2l;
import audio_ch1p2m from "./assets/ch1p2m.mp3";
CH_AUDIO["ch1p2m"] = audio_ch1p2m;
import audio_ch1p2n from "./assets/ch1p2n.mp3";
CH_AUDIO["ch1p2n"] = audio_ch1p2n;
import audio_ch1p2o from "./assets/ch1p2o.mp3";
CH_AUDIO["ch1p2o"] = audio_ch1p2o;
import audio_ch1p2p from "./assets/ch1p2p.mp3";
CH_AUDIO["ch1p2p"] = audio_ch1p2p;
import audio_ch1p2q from "./assets/ch1p2q.mp3";
CH_AUDIO["ch1p2q"] = audio_ch1p2q;
import audio_ch1p2r from "./assets/ch1p2r.mp3";
CH_AUDIO["ch1p2r"] = audio_ch1p2r;
import audio_ch1p2s from "./assets/ch1p2s.mp3";
CH_AUDIO["ch1p2s"] = audio_ch1p2s;
import audio_ch1p2t from "./assets/ch1p2t.mp3";
CH_AUDIO["ch1p2t"] = audio_ch1p2t;
import audio_ch1p2u from "./assets/ch1p2u.mp3";
CH_AUDIO["ch1p2u"] = audio_ch1p2u;
import audio_ch1p2v from "./assets/ch1p2v.mp3";
CH_AUDIO["ch1p2v"] = audio_ch1p2v;
import audio_ch1p2w from "./assets/ch1p2w.mp3";
CH_AUDIO["ch1p2w"] = audio_ch1p2w;
import audio_ch1p2x from "./assets/ch1p2x.mp3";
CH_AUDIO["ch1p2x"] = audio_ch1p2x;
import audio_ch1p2y from "./assets/ch1p2y.mp3";
CH_AUDIO["ch1p2y"] = audio_ch1p2y;
import audio_ch1p3a from "./assets/ch1p3a.mp3";
CH_AUDIO["ch1p3a"] = audio_ch1p3a;
import audio_ch1p3b from "./assets/ch1p3b.mp3";
CH_AUDIO["ch1p3b"] = audio_ch1p3b;
import audio_ch1p3c from "./assets/ch1p3c.mp3";
CH_AUDIO["ch1p3c"] = audio_ch1p3c;
import audio_ch1p3d from "./assets/ch1p3d.mp3";
CH_AUDIO["ch1p3d"] = audio_ch1p3d;
import audio_ch1p3e from "./assets/ch1p3e.mp3";
CH_AUDIO["ch1p3e"] = audio_ch1p3e;
import audio_ch1p3f from "./assets/ch1p3f.mp3";
CH_AUDIO["ch1p3f"] = audio_ch1p3f;
import audio_ch1p4a from "./assets/ch1p4a.mp3";
CH_AUDIO["ch1p4a"] = audio_ch1p4a;
import audio_ch1p4b from "./assets/ch1p4b.mp3";
CH_AUDIO["ch1p4b"] = audio_ch1p4b;
import audio_ch1p4c from "./assets/ch1p4c.mp3";
CH_AUDIO["ch1p4c"] = audio_ch1p4c;
import audio_ch1p4d from "./assets/ch1p4d.mp3";
CH_AUDIO["ch1p4d"] = audio_ch1p4d;
import audio_ch1p4e from "./assets/ch1p4e.mp3";
CH_AUDIO["ch1p4e"] = audio_ch1p4e;
import audio_chd1 from "./assets/chd1.mp3";
CH_AUDIO["chd1"] = audio_chd1;
import audio_chd10 from "./assets/chd10.mp3";
CH_AUDIO["chd10"] = audio_chd10;
import audio_chd11 from "./assets/chd11.mp3";
CH_AUDIO["chd11"] = audio_chd11;
import audio_chd12 from "./assets/chd12.mp3";
CH_AUDIO["chd12"] = audio_chd12;
import audio_chd13 from "./assets/chd13.mp3";
CH_AUDIO["chd13"] = audio_chd13;
import audio_chd14 from "./assets/chd14.mp3";
CH_AUDIO["chd14"] = audio_chd14;
import audio_chd15 from "./assets/chd15.mp3";
CH_AUDIO["chd15"] = audio_chd15;
import audio_chd16 from "./assets/chd16.mp3";
CH_AUDIO["chd16"] = audio_chd16;
import audio_chd2 from "./assets/chd2.mp3";
CH_AUDIO["chd2"] = audio_chd2;
import audio_chd3 from "./assets/chd3.mp3";
CH_AUDIO["chd3"] = audio_chd3;
import audio_chd4 from "./assets/chd4.mp3";
CH_AUDIO["chd4"] = audio_chd4;
import audio_chd5 from "./assets/chd5.mp3";
CH_AUDIO["chd5"] = audio_chd5;
import audio_chd6 from "./assets/chd6.mp3";
CH_AUDIO["chd6"] = audio_chd6;
import audio_chd7 from "./assets/chd7.mp3";
CH_AUDIO["chd7"] = audio_chd7;
import audio_chd8 from "./assets/chd8.mp3";
CH_AUDIO["chd8"] = audio_chd8;
import audio_chd9 from "./assets/chd9.mp3";
CH_AUDIO["chd9"] = audio_chd9;
import audio_dir_part1 from "./assets/dir-part1.mp3";
DIRECTIONS_AUDIO["dir-part1"] = audio_dir_part1;
import audio_dir_part2 from "./assets/dir-part2.mp3";
DIRECTIONS_AUDIO["dir-part2"] = audio_dir_part2;
import audio_dir_part3 from "./assets/dir-part3.mp3";
DIRECTIONS_AUDIO["dir-part3"] = audio_dir_part3;
import audio_dir_part4 from "./assets/dir-part4.mp3";
DIRECTIONS_AUDIO["dir-part4"] = audio_dir_part4;

for (const group of [...CH_PART1, ...CH_PART2, ...CH_PART3, ...CH_PART4]) {
  if (group.audio) group.audio = CH_AUDIO[group.audio] ?? group.audio;
}
for (const item of CH_DICTATION) {
  item.audio = CH_AUDIO[item.audio] ?? item.audio;
}

// Cân bằng vị trí đáp án A-D cho câu in trong đề (Part 3-7, Grammar):
// xáo trộn thứ tự đáp án theo hạt giống cố định để không lộ đáp án theo vị trí.
// Part 1-2 giữ nguyên vì thứ tự đáp án khớp audio đã thu.
function balanceAnswers(questions: Mcq[], seedStart: number) {
  let seed = seedStart;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (const question of questions) {
    const order = question.options.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [order[i], order[j]] = [order[j]!, order[i]!];
    }
    question.options = order.map((i) => question.options[i]!);
    question.answer = order.indexOf(question.answer);
  }
}
balanceAnswers(CH_PART3.flatMap((g) => g.questions), 1234567);
balanceAnswers(CH_PART4.flatMap((g) => g.questions), 7654321);
balanceAnswers(CH_PART7.flatMap((g) => g.questions), 2468135);
balanceAnswers(
  GRAMMAR_LESSONS.flatMap((l) => [...l.mini, ...l.passage6.questions]),
  1357924,
);
