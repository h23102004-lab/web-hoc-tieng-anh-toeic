// Ngân hàng câu TOEIC tự biên soạn theo cấu trúc đề thật (Part 1: 6, Part 2: 25,
// Part 3: 39, Part 4: 30, Part 5: 30, Part 6: 16, Part 7: 54 = 200 câu).
// Chỉ tham khảo dạng bài/chủ đề công sở, không sao chép sách hay đề thi nào.
import type {
  DictationItem,
  Mcq,
  PartGroup,
  SentencePattern,
  SpeakingTask,
  TranslationItem,
  Vocab,
} from "./data";

import part1Warehouse from "./assets/photo-warehouse.jpg";
import part1Meeting from "./assets/photo-meeting.jpg";
import part1Hotel from "./assets/photo-hotel.jpg";
import part1Office from "./assets/photo-office.jpg";
import part1Cafe from "./assets/photo-cafe.jpg";
import part1Airport from "./assets/photo-airport.jpg";

const q = (text: string, options: string[], answer: number, explain: string): Mcq => ({
  q: text,
  options,
  answer,
  explain,
});

export const EXTRA_PART1: PartGroup[] = [
  {
    id: "p1g4",
    image: part1Warehouse,
    imageAlt: "Ảnh thật kho hàng: công nhân xử lý thùng carton trong lối đi giữa các kệ hàng cao",
    audio: "p1g4",
    transcript:
      "A. A worker is moving boxes in a warehouse aisle. B. A man is driving a truck through the warehouse. C. The shelves are completely empty. D. A woman is checking a list on a clipboard.",
    questions: [
      q(
        "Chọn câu mô tả đúng nhất bức tranh.",
        [
          "A worker is moving boxes in a warehouse aisle.",
          "A man is driving a truck through the warehouse.",
          "The shelves are completely empty.",
          "A woman is checking a list on a clipboard.",
        ],
        0,
        "Người công nhân đang đặt một thùng lên trên chồng thùng. Bẫy: có xe đẩy tay (hand truck) nhưng không ai lái xe tải; kệ đầy thùng chứ không trống.",
      ),
    ],
  },
  {
    id: "p1g5",
    image: part1Meeting,
    imageAlt: "Ảnh thật phòng họp: bốn đồng nghiệp ngồi quanh bàn họp với laptop và tài liệu",
    audio: "p1g5",
    transcript:
      "A. Some people are leaving the meeting room. B. Several colleagues are sitting around a table with laptops. C. A man is writing on the board. D. The laptops on the table are closed.",
    questions: [
      q(
        "Chọn câu mô tả đúng nhất bức tranh.",
        [
          "Some people are leaving the meeting room.",
          "Several colleagues are sitting around a table with laptops.",
          "A man is writing on the board.",
          "The laptops on the table are closed.",
        ],
        1,
        "Người phụ nữ đứng chỉ vào biểu đồ cột, ba đồng nghiệp ngồi nhìn. Bẫy: laptop đang mở, không ai rời phòng hay viết lên bảng.",
      ),
    ],
  },
  {
    id: "p1g6",
    image: part1Hotel,
    imageAlt: "Ảnh thật sảnh khách sạn: khách nữ kéo vali đứng trước quầy lễ tân",
    audio: "p1g6",
    transcript:
      "A. A guest is carrying her suitcase up the stairs. B. A woman with a suitcase is standing at the reception desk. C. A man is sitting on the sofa in the lobby. D. A woman is watering the plants near the window.",
    questions: [
      q(
        "Chọn câu mô tả đúng nhất bức tranh.",
        [
          "A guest is carrying his suitcase up the stairs.",
          "A woman with a suitcase is standing at the reception desk.",
          "A man is sitting on the sofa in the lobby.",
          "A woman is watering the plants near the window.",
        ],
        1,
        "Lễ tân đang trao thẻ khóa phòng cho khách. Bẫy: có vali và ghế sofa trong tranh nhưng khách đang đứng, không xách vali lên cầu thang hay ngồi sofa.",
      ),
    ],
  },
];

// Part 2: 21 câu bổ sung — đủ dạng: Wh-, Yes/No, lựa chọn, đề nghị, phủ định, câu trần thuật.
const p2 = (
  id: string,
  transcript: string,
  options: string[],
  answer: number,
  explain: string,
): PartGroup => ({
  id,
  audio: id,
  transcript,
  questions: [q("Nghe câu hỏi và chọn câu đáp phù hợp nhất.", options, answer, explain)],
});

export const EXTRA_PART2: PartGroup[] = [
  p2("p2g5", "Where can I find the conference room? A. It is on the third floor, next to the elevator. B. The conference starts at nine. C. Yes, I found it yesterday.", ["It is on the third floor, next to the elevator.", "The conference starts at nine.", "Yes, I found it yesterday."], 0, "Where hỏi nơi chốn → tầng ba, cạnh thang máy. Bẫy: conference lặp lại nhưng trả lời thời gian."),
  p2("p2g6", "Who is in charge of the new project? A. It starts next week. B. Ms. Carter from the design team. C. In the main office.", ["It starts next week.", "Ms. Carter from the design team.", "In the main office."], 1, "Who hỏi người → Ms. Carter. be in charge of = phụ trách."),
  p2("p2g7", "Did you finish the sales report? A. The sales increased last month. B. Not yet, I need one more day. C. Yes, the report is long.", ["The sales increased last month.", "Not yet, I need one more day.", "Yes, the report is long."], 1, "Câu hỏi Yes/No về việc đã xong chưa → Not yet. Bẫy lặp từ sales/report nhưng không trả lời đúng ý."),
  p2("p2g8", "Would you like tea or coffee? A. Yes, please. B. Coffee, please, with a little milk. C. The cafe is downstairs.", ["Yes, please.", "Coffee, please, with a little milk.", "The cafe is downstairs."], 1, "Câu hỏi lựa chọn or → chọn một trong hai. Yes, please là bẫy kinh điển cho câu hỏi lựa chọn."),
  p2("p2g9", "How much does the training course cost? A. It lasts three weeks. B. About two hundred dollars per person. C. Twenty people joined.", ["It lasts three weeks.", "About two hundred dollars per person.", "Twenty people joined."], 1, "How much hỏi giá → 200 đô. Bẫy: thời lượng và số người đều là số nhưng sai loại thông tin."),
  p2("p2g10", "Why don't we take a short break? A. That sounds good, I need some water. B. Because the office is closed. C. The break room is upstairs.", ["That sounds good, I need some water.", "Because the office is closed.", "The break room is upstairs."], 0, "Why don't we... là lời đề nghị, không hỏi lý do → đồng ý. Bẫy Because cho câu hỏi Why giả."),
  p2("p2g11", "The printer on the second floor is not working again. A. I will call the repair service right away. B. Yes, I printed it yesterday. C. The second floor is quiet.", ["I will call the repair service right away.", "Yes, I printed it yesterday.", "The second floor is quiet."], 0, "Câu trần thuật báo sự cố → đáp bằng hành động xử lý. Bẫy âm giống printed/printer."),
  p2("p2g12", "When is the deadline for the application? A. At the human resources office. B. Applications are free. C. By the end of this month.", ["At the human resources office.", "Applications are free.", "By the end of this month."], 2, "When hỏi thời gian → cuối tháng này. by the end of = trước cuối..."),
  p2("p2g13", "Could you help me carry these boxes? A. Sure, where should I put them? B. The boxes are heavy. C. I carried them last week.", ["Sure, where should I put them?", "The boxes are heavy.", "I carried them last week."], 0, "Lời nhờ giúp → đồng ý và hỏi để ở đâu."),
  p2("p2g14", "How long will the renovation take? A. About two months. B. The building is old. C. Next Monday morning.", ["About two months.", "The building is old.", "Next Monday morning."], 0, "How long hỏi độ dài thời gian → khoảng hai tháng. Bẫy: Next Monday là mốc bắt đầu, không phải độ dài."),
  p2("p2g15", "Isn't the new manager starting today? A. No, she starts next Monday. B. Yes, the manager is new. C. She is in charge of sales.", ["No, she starts next Monday.", "Yes, the manager is new.", "She is in charge of sales."], 0, "Câu hỏi phủ định Isn't... → trả lời theo sự thật: chưa, thứ Hai tới mới bắt đầu."),
  p2("p2g16", "What time does the workshop begin? A. In room two hundred four. B. At one thirty in the afternoon. C. About thirty people.", ["In room two hundred four.", "At one thirty in the afternoon.", "About thirty people."], 1, "What time hỏi giờ → 1:30 chiều. Bẫy số 204 và 30 người."),
  p2("p2g17", "You have not met our new director yet, have you? A. No, I hope to meet her this week. B. Yes, the director is busy. C. The meeting was long.", ["No, I hope to meet her this week.", "Yes, the director is busy.", "The meeting was long."], 0, "Câu hỏi đuôi have you? với mệnh đề phủ định → No, chưa gặp."),
  p2("p2g18", "Which bus goes to the airport? A. The airport is far from here. B. Number forty-two, from the stop across the street. C. I took a taxi yesterday.", ["The airport is far from here.", "Number forty-two, from the stop across the street.", "I took a taxi yesterday."], 1, "Which bus hỏi tuyến xe cụ thể → xe số 42."),
  p2("p2g19", "Shall I book the meeting room for Friday? A. Yes, please book the larger one. B. The meeting was on Friday. C. I booked a hotel room.", ["Yes, please book the larger one.", "The meeting was on Friday.", "I booked a hotel room."], 0, "Shall I...? là lời đề nghị giúp → đồng ý và chỉ rõ phòng lớn hơn."),
  p2("p2g20", "How was your business trip to Singapore? A. By plane. B. It went well, we signed two contracts. C. Three days ago.", ["By plane.", "It went well, we signed two contracts.", "Three days ago."], 1, "How was... hỏi cảm nhận/kết quả → chuyến đi tốt. Bẫy phương tiện và thời gian."),
  p2("p2g21", "Whose laptop is this on the desk? A. It belongs to Mr. Park. B. The desk is new. C. Yes, it is a laptop.", ["It belongs to Mr. Park.", "The desk is new.", "Yes, it is a laptop."], 0, "Whose hỏi sở hữu → belong to Mr. Park."),
  p2("p2g22", "Do you mind if I open the window? A. The window is large. B. Not at all, go ahead. C. I opened it this morning.", ["The window is large.", "Not at all, go ahead.", "I opened it this morning."], 1, "Do you mind if...? → Not at all = không phiền, cứ mở. Bẫy: trả lời Yes lại nghĩa là có phiền."),
  p2("p2g23", "The clients will arrive earlier than expected. A. Then let's prepare the documents now. B. The clients are from Japan. C. I expected a call.", ["Then let's prepare the documents now.", "The clients are from Japan.", "I expected a call."], 0, "Thông tin khách đến sớm → đề xuất chuẩn bị tài liệu ngay."),
  p2("p2g24", "How many people are coming to the seminar? A. It is about marketing. B. Around eighty have registered so far. C. Next Thursday afternoon.", ["It is about marketing.", "Around eighty have registered so far.", "Next Thursday afternoon."], 1, "How many hỏi số lượng → khoảng 80 người đã đăng ký."),
  p2("p2g25", "Why was the flight to Chicago canceled? A. At gate twelve. B. Because of the snowstorm. C. Tomorrow morning.", ["At gate twelve.", "Because of the snowstorm.", "Tomorrow morning."], 1, "Why hỏi lý do → because of + danh từ (bão tuyết). Bẫy cổng và thời gian."),
];

// Part 3: 12 hội thoại bổ sung (36 câu) — công sở, khách sạn, nhà hàng, vận chuyển,
// tuyển dụng, sự kiện; có câu hỏi suy luận ý định và việc làm tiếp theo.
const p3 = (id: string, transcript: string, questions: Mcq[], passage?: string): PartGroup => ({
  id,
  audio: id,
  transcript,
  passage,
  questions,
});

export const EXTRA_PART3: PartGroup[] = [
  p3(
    "p3g2",
    "Woman: Excuse me, I booked a room for two nights, but the air conditioner in my room is not working. Man: I am very sorry about that, Ms. Lee. We can move you to a room on the fifth floor right away. Woman: That would be great. Could someone help me with my luggage? Man: Of course. I will send a staff member to your room in five minutes.",
    [
      q("What is the woman's problem?", ["Her room is too small", "The air conditioner is not working", "She lost her room key", "The hotel is fully booked"], 1, "Máy lạnh trong phòng không hoạt động."),
      q("What does the man offer to do?", ["Give her a discount", "Repair the air conditioner tonight", "Move her to another room", "Extend her stay for free"], 2, "Người đàn ông đề nghị chuyển cô sang phòng tầng năm ngay."),
      q("What will happen in five minutes?", ["A staff member will come to help with luggage", "The woman will check out", "The air conditioner will be fixed", "Breakfast will be served"], 0, "Nhân viên sẽ tới giúp hành lý sau năm phút."),
    ],
  ),
  p3(
    "p3g3",
    "Man: Hi Sarah, the client moved our meeting from Tuesday to Thursday afternoon. Woman: Thursday? I have a training session that day until three. Man: The meeting starts at four, so you should be fine. Woman: Good. I will update the calendar invitation and book a larger room, since two more people are joining.",
    [
      q("When will the meeting take place?", ["Tuesday morning", "Thursday afternoon", "Friday at three", "Next week"], 1, "Khách dời họp sang chiều thứ Năm."),
      q("Why was Sarah worried at first?", ["She has training on Thursday", "She lost the documents", "The room is too small", "She is on vacation"], 0, "Cô có buổi đào tạo thứ Năm tới 3 giờ, nhưng họp 4 giờ nên vẫn kịp."),
      q("What will Sarah do next?", ["Call the client", "Update the invitation and book a larger room", "Cancel the training", "Prepare lunch"], 1, "Cô sẽ cập nhật lịch mời và đặt phòng lớn hơn vì thêm hai người."),
    ],
  ),
  p3(
    "p3g4",
    "Woman: I would like to return this jacket. I bought it last week, but the size is too small. Man: Do you have the receipt with you? Woman: Yes, here it is. Can I exchange it for a medium? Man: Let me check. We have medium in blue, but the black one is out of stock. Woman: Blue is fine, thank you.",
    [
      q("Why does the woman want to return the jacket?", ["It is damaged", "The size is too small", "She dislikes the color", "It was too expensive"], 1, "Áo quá chật, cô muốn đổi size M."),
      q("What does the man ask for?", ["Her credit card", "The receipt", "Her phone number", "A larger bag"], 1, "Nhân viên hỏi biên lai."),
      q("What color jacket will the woman take?", ["Black", "Red", "Blue", "Green"], 2, "Màu đen hết hàng nên cô lấy màu xanh dương. Bẫy: black được nhắc nhưng out of stock."),
    ],
  ),
  p3(
    "p3g5",
    "Man: The delivery truck is stuck in traffic, so the boxes will arrive an hour late. Woman: That is a problem. The store opens at nine and the shelves are almost empty. Man: I can ask two staff members to come in early and unpack quickly when the truck arrives. Woman: Good idea. I will call them now and explain the situation.",
    [
      q("Why will the boxes arrive late?", ["The truck broke down", "The driver is sick", "Traffic is heavy", "The warehouse is closed"], 2, "Xe tải kẹt xe (stuck in traffic)."),
      q("What is the woman worried about?", ["The store opens soon and shelves are empty", "The boxes are damaged", "Staff are on vacation", "Prices are too high"], 0, "Cửa hàng mở lúc 9 giờ mà kệ gần như trống."),
      q("What does the man suggest?", ["Closing the store", "Asking staff to come in early", "Ordering more boxes", "Calling the customers"], 1, "Anh đề nghị hai nhân viên đến sớm để dỡ hàng nhanh."),
    ],
  ),
  p3(
    "p3g6",
    "Woman: Thank you for coming in today. Could you tell me about your experience in marketing? Man: I worked at an advertising agency for three years, mainly managing social media campaigns. Woman: That is exactly what we need. The position also requires writing short reports every week. Man: That is fine. I wrote weekly reports in my last job as well.",
    [
      q("Where is this conversation most likely taking place?", ["At a job interview", "At a training center", "In a restaurant", "At a trade fair"], 0, "Đây là buổi phỏng vấn việc làm."),
      q("What experience does the man have?", ["Managing social media campaigns", "Designing websites", "Selling products in stores", "Teaching marketing"], 0, "Anh từng quản lý chiến dịch mạng xã hội ba năm."),
      q("What else does the position require?", ["Traveling every week", "Writing weekly reports", "Speaking three languages", "Working on weekends"], 1, "Vị trí yêu cầu viết báo cáo ngắn mỗi tuần."),
    ],
  ),
  p3(
    "p3g7",
    "Man: Excuse me, does this train stop at Central Station? Woman: No, this is an express train. You need the local train on platform four. Man: How often does the local train run? Woman: Every fifteen minutes. The next one leaves at ten twenty. Man: Thanks, I still have time to buy a coffee then.",
    [
      q("What does the man want to know?", ["The ticket price", "Whether the train stops at Central Station", "Where to buy coffee", "When the station closes"], 1, "Anh hỏi tàu có dừng ở ga Central không."),
      q("Where should the man go?", ["Platform two", "Platform four", "The ticket office", "Central Station"], 1, "Tàu địa phương ở sân ga số bốn."),
      q("What does the man imply when he says he has time for coffee?", ["He will miss the train", "The next train is not leaving immediately", "Coffee is free at the station", "He prefers coffee to tea"], 1, "Câu suy luận: tàu tiếp theo chưa chạy ngay nên anh còn thời gian."),
    ],
  ),
  p3(
    "p3g8",
    "Woman: Our website traffic dropped twenty percent last month. Man: Did we change anything on the homepage? Woman: We removed the search bar to make the page look cleaner. Man: That may be the reason. Visitors cannot find products easily. Let's put the search bar back and check the numbers again in two weeks.",
    [
      q("What problem are the speakers discussing?", ["Website traffic decreased", "The homepage is too colorful", "Products are out of stock", "The server is slow"], 0, "Lượng truy cập web giảm 20% tháng trước."),
      q("What change was made to the homepage?", ["A search bar was added", "The search bar was removed", "Prices were lowered", "Photos were replaced"], 1, "Họ đã bỏ thanh tìm kiếm để trang trông gọn hơn."),
      q("What will they do?", ["Redesign the whole website", "Hire a new designer", "Restore the search bar and check again", "Stop selling online"], 2, "Đưa thanh tìm kiếm trở lại và kiểm tra số liệu sau hai tuần."),
    ],
  ),
  p3(
    "p3g9",
    "Man: I would like to reserve a table for eight people this Saturday evening. Woman: We have a private room available at seven, or a table in the main hall at eight thirty. Man: The private room sounds better. It is a company dinner, so we may be a bit loud. Woman: No problem. I will reserve the private room for seven o'clock under your name.",
    [
      q("What is the man doing?", ["Ordering food for delivery", "Reserving a table at a restaurant", "Planning a company trip", "Applying for a job"], 1, "Anh đặt bàn nhà hàng cho tám người tối thứ Bảy."),
      q("Which option does the man choose?", ["A table at eight thirty", "The private room at seven", "Lunch on Saturday", "A table near the window"], 1, "Anh chọn phòng riêng lúc bảy giờ."),
      q("Why does he prefer the private room?", ["It is cheaper", "The group may be loud", "It has a better view", "It is near the kitchen"], 1, "Vì là tiệc công ty, nhóm có thể hơi ồn."),
    ],
  ),
  p3(
    "p3g10",
    "Woman: The new software update will be installed tonight, so the system will be unavailable from ten p.m. Man: Will that affect the online orders? Woman: Orders can still be placed, but staff cannot process them until tomorrow morning. Man: Then I will inform the customer service team to expect some delays tomorrow.",
    [
      q("When will the system be unavailable?", ["From ten p.m. tonight", "Tomorrow afternoon", "All weekend", "Next Monday"], 0, "Hệ thống không dùng được từ 10 giờ tối nay để cập nhật."),
      q("What can customers still do?", ["Call the office", "Place orders online", "Visit the store", "Get refunds"], 1, "Khách vẫn đặt hàng được, nhân viên xử lý vào sáng hôm sau."),
      q("What will the man do?", ["Install the update", "Inform the customer service team", "Cancel all orders", "Work overnight"], 1, "Anh sẽ báo đội chăm sóc khách hàng về khả năng chậm trễ."),
    ],
  ),
  p3(
    "p3g11",
    "Man: Have you seen the budget for the workshop? The venue costs more than we expected. Woman: We could hold it in our own training room instead of renting a hotel room. Man: That saves a lot. But the room only fits thirty people, and fifty registered. Woman: We can run the workshop twice, once in the morning and once in the afternoon.",
    [
      q("What is the problem with the workshop budget?", ["The venue is more expensive than expected", "Too few people registered", "The speaker canceled", "Materials are unavailable"], 0, "Chi phí địa điểm cao hơn dự kiến."),
      q("What does the woman suggest first?", ["Renting a bigger hotel", "Using the company training room", "Canceling the workshop", "Raising the ticket price"], 1, "Cô đề xuất dùng phòng đào tạo của công ty."),
      q("How will they handle the fifty participants?", ["Run the workshop twice", "Ask some to stay home", "Move to a park", "Record it online only"], 0, "Chạy workshop hai lượt sáng và chiều vì phòng chỉ chứa 30 người."),
    ],
  ),
  p3(
    "p3g12",
    "Woman: I am calling about the invoice you sent last week. The total seems higher than our agreement. Man: Let me check. Ah, we added the delivery fee twice by mistake. Woman: I see. Could you send a corrected invoice? Man: Certainly. I will email it to you this afternoon, and you can pay within fourteen days as usual.",
    [
      q("Why is the woman calling?", ["To place a new order", "The invoice total is too high", "Delivery was late", "She wants a discount"], 1, "Tổng hóa đơn cao hơn thỏa thuận."),
      q("What mistake was made?", ["The wrong address was used", "The delivery fee was added twice", "The price list was old", "Tax was not included"], 1, "Phí giao hàng bị cộng hai lần."),
      q("When will the corrected invoice be sent?", ["Next week", "This afternoon", "In fourteen days", "Tomorrow morning"], 1, "Hóa đơn sửa sẽ gửi chiều nay; 14 ngày là hạn thanh toán — bẫy mốc thời gian."),
    ],
  ),
  p3(
    "p3g13",
    "Man: The conference registration closes on Friday, but our team list is not final yet. Woman: How many people are confirmed so far? Man: Six. Two more are waiting for their managers to approve the travel budget. Woman: Register the six now to get the early discount. We can add the others later if there are seats left.",
    [
      q("What closes on Friday?", ["The conference venue", "Registration for the conference", "The travel budget", "The team meeting"], 1, "Đăng ký hội nghị đóng vào thứ Sáu."),
      q("Why are two people not confirmed?", ["They are on vacation", "Their travel budget is not approved yet", "They lost their passports", "The conference is full"], 1, "Hai người chờ quản lý duyệt ngân sách đi lại."),
      q("What does the woman advise?", ["Wait until Friday", "Register six people now for the discount", "Cancel the trip", "Choose a different conference"], 1, "Đăng ký sáu người ngay để được giảm giá sớm."),
    ],
    "Bảng thông tin kèm theo:\nĐăng ký sớm (trước thứ Sáu): 180 USD/người\nĐăng ký thường: 240 USD/người\nSố chỗ còn lại: 40",
  ),
];

// Part 4: 9 bài nói bổ sung (27 câu) — thông báo, tin nhắn thoại, quảng cáo,
// bản tin, hướng dẫn tham quan, giới thiệu diễn giả; 3 bài kèm bảng thông tin.
export const EXTRA_PART4: PartGroup[] = [
  p3(
    "p4g2",
    "Attention, passengers. Flight seven two four to Bangkok has been delayed by forty minutes due to heavy rain. The new departure time is three fifteen. Please remain near gate nine and listen for further announcements. Passengers who need to change connecting flights should visit the service desk near the information counter. We apologize for the inconvenience.",
    [
      q("Why has the flight been delayed?", ["A technical problem", "Heavy rain", "A late crew", "Airport security"], 1, "Chuyến bay chậm 40 phút vì mưa lớn."),
      q("What is the new departure time?", ["Two fifteen", "Three fifteen", "Three fifty", "Four forty"], 1, "Giờ khởi hành mới là 3:15. Bẫy: forty minutes là độ chậm, không phải giờ."),
      q("Who should visit the service desk?", ["Passengers with heavy luggage", "Passengers changing connecting flights", "All passengers", "Passengers without tickets"], 1, "Hành khách cần đổi chuyến nối chuyến tới quầy dịch vụ."),
    ],
  ),
  p3(
    "p4g3",
    "Hi, this is Daniel from Bright Print. I am calling about your order of five hundred brochures. The printing is finished, but we noticed a small spelling error on the back page. Could you call me back to confirm whether we should reprint them? Reprinting would take two extra days but there would be no additional charge. My number is on the order form. Thank you.",
    [
      q("Who is calling?", ["A customer", "An employee of a printing company", "A delivery driver", "A designer"], 1, "Daniel gọi từ công ty in Bright Print."),
      q("What problem was found?", ["The color is wrong", "A spelling error on the back page", "Pages are missing", "The order is too small"], 1, "Có lỗi chính tả nhỏ ở trang cuối tờ rơi."),
      q("What does Daniel ask the listener to do?", ["Pay an extra fee", "Pick up the brochures today", "Call back to confirm reprinting", "Send a new design"], 2, "Anh nhờ gọi lại xác nhận có in lại không; in lại miễn phí, chậm hai ngày."),
    ],
  ),
  p3(
    "p4g4",
    "Are you looking for a quiet place to work in the city center? City Hub offers private desks, fast internet, and free coffee for members. This month, new members receive the first week free, and there is no long-term contract required. Visit our website to book a tour, or simply drop by our office on Green Street. City Hub, work better, together.",
    [
      q("What is being advertised?", ["A coffee shop", "A shared workspace", "A hotel", "An internet service"], 1, "Quảng cáo không gian làm việc chung City Hub."),
      q("What do new members receive this month?", ["A free desk", "The first week free", "A free computer", "A long-term discount"], 1, "Thành viên mới được miễn phí tuần đầu."),
      q("How can listeners arrange a visit?", ["Call the manager", "Book a tour on the website or drop by", "Send an email", "Wait for an invitation"], 1, "Đặt lịch tham quan trên web hoặc ghé trực tiếp văn phòng Green Street."),
    ],
  ),
  p3(
    "p4g5",
    "Good evening and welcome to the City Business Awards. Tonight we honor companies that have shown outstanding growth this year. Our first award, for Best New Company, goes to FreshBox, a food delivery service that started only eighteen months ago and now employs over two hundred people. Please welcome their director, Ms. Anna Tran, to the stage.",
    [
      q("What event is taking place?", ["A product launch", "An awards ceremony", "A job fair", "A company anniversary"], 1, "Đây là lễ trao giải doanh nghiệp."),
      q("Which award is presented first?", ["Best Employer", "Best New Company", "Fastest Growth", "Best Service"], 1, "Giải đầu tiên là Công ty mới xuất sắc nhất."),
      q("What is true about FreshBox?", ["It has over two hundred employees", "It is eighteen years old", "It sells office supplies", "It has offices in ten cities"], 0, "FreshBox mới 18 tháng tuổi và có hơn 200 nhân viên. Bẫy: eighteen months, không phải years."),
    ],
  ),
  p3(
    "p4g6",
    "Welcome to the Riverside Museum. Our tour will begin in the main hall, where you can see paintings from the nineteenth century. After that, we will visit the photography exhibition on the second floor. Please note that photography is not allowed in the special exhibition area. The tour lasts about forty-five minutes and ends at the museum cafe, where you can buy souvenirs.",
    [
      q("Where does the tour begin?", ["At the cafe", "In the main hall", "On the second floor", "At the entrance shop"], 1, "Tour bắt đầu ở sảnh chính với tranh thế kỷ 19."),
      q("What are visitors NOT allowed to do in the special exhibition area?", ["Talk", "Take photographs", "Carry bags", "Use the stairs"], 1, "Không được chụp ảnh ở khu triển lãm đặc biệt."),
      q("How long does the tour last?", ["Thirty minutes", "Forty-five minutes", "One hour", "Two hours"], 1, "Tour kéo dài khoảng 45 phút."),
    ],
  ),
  p3(
    "p4g7",
    "This is a message for all employees. The company picnic scheduled for this Saturday has been moved to next Saturday because of the weather forecast. The location remains the same, Lakeside Park, and buses will leave from the office at eight thirty. Please inform the human resources department by Wednesday if you cannot attend on the new date.",
    [
      q("Why has the picnic been moved?", ["The park is closed", "The weather forecast is bad", "Buses are unavailable", "Too few people signed up"], 1, "Picnic dời vì dự báo thời tiết."),
      q("What remains unchanged?", ["The date", "The location", "The departure time of buses", "The menu"], 1, "Địa điểm Lakeside Park giữ nguyên, chỉ đổi ngày."),
      q("What should employees do by Wednesday?", ["Book a bus seat", "Inform HR if they cannot attend", "Prepare food", "Pay for the picnic"], 1, "Báo phòng nhân sự trước thứ Tư nếu không tham dự được ngày mới."),
    ],
    "Bảng thông tin kèm theo:\nPicnic công ty — Lakeside Park\nNgày cũ: thứ Bảy này · Ngày mới: thứ Bảy tuần tới\nXe buýt rời văn phòng: 8:30",
  ),
  p3(
    "p4g8",
    "In local news, the city library will extend its opening hours starting next month. The library will now stay open until ten p.m. on weekdays, two hours later than before. The change follows a survey in which students asked for more evening study space. Weekend hours will remain the same, from nine a.m. to six p.m.",
    [
      q("What change will the library make?", ["Open on Sundays", "Stay open later on weekdays", "Move to a new building", "Offer free classes"], 1, "Thư viện mở tới 10 giờ tối các ngày trong tuần."),
      q("Why was the change made?", ["More staff were hired", "Students requested evening study space", "A new manager arrived", "Weekend visitors increased"], 1, "Khảo sát cho thấy học sinh cần thêm chỗ học buổi tối."),
      q("What time does the library close on weekends?", ["Six p.m.", "Eight p.m.", "Nine p.m.", "Ten p.m."], 0, "Cuối tuần đóng cửa 6 giờ tối, giữ nguyên. Bẫy: ten p.m. chỉ áp dụng ngày thường."),
    ],
  ),
  p3(
    "p4g9",
    "Thank you for calling Green Valley Hotel. Our reception desk is open twenty-four hours. To book a room, press one. For questions about an existing reservation, press two. To speak to the restaurant, press three. If you know the room number of the guest you wish to reach, you may dial it at any time. Please hold, and we will connect you shortly.",
    [
      q("What should callers press to book a room?", ["One", "Two", "Three", "The room number"], 0, "Đặt phòng bấm phím 1."),
      q("Which option is for existing reservations?", ["Press one", "Press two", "Press three", "Hold the line"], 1, "Hỏi về đặt phòng sẵn có bấm phím 2."),
      q("What can callers do at any time?", ["Order food", "Dial a guest room number directly", "Book a taxi", "Ask for a refund"], 1, "Có thể bấm thẳng số phòng của khách bất cứ lúc nào."),
    ],
    "Bảng thông tin kèm theo:\nPhím 1: Đặt phòng · Phím 2: Đặt phòng đã có\nPhím 3: Nhà hàng · Lễ tân: 24 giờ",
  ),
  p3(
    "p4g10",
    "Good morning, everyone. Before we start the training, let me explain the schedule. We will cover customer communication skills in the morning, then break for lunch at twelve thirty. In the afternoon, you will practice in small groups and receive feedback from the trainers. Please turn off your phones during the sessions, and feel free to ask questions at any time.",
    [
      q("What is the morning topic?", ["Product knowledge", "Customer communication skills", "Sales reports", "Computer skills"], 1, "Buổi sáng học kỹ năng giao tiếp với khách hàng."),
      q("What will participants do in the afternoon?", ["Take a written test", "Practice in small groups", "Visit a client", "Watch a film"], 1, "Buổi chiều thực hành theo nhóm nhỏ và nhận góp ý."),
      q("What are participants asked to do with their phones?", ["Leave them at home", "Turn them off during sessions", "Use them for exercises", "Charge them at lunch"], 1, "Tắt điện thoại trong các buổi học."),
    ],
    "Bảng thông tin kèm theo:\nSáng: Kỹ năng giao tiếp khách hàng\n12:30: Nghỉ trưa · Chiều: Thực hành nhóm nhỏ",
  ),
];

// Part 5: 24 câu bổ sung theo nhóm điểm ngữ pháp/từ vựng hay ra thi.
export const EXTRA_PART5: PartGroup[] = [
  {
    id: "p5g2",
    questions: [
      q("The marketing team gave a ___ presentation to the new clients.", ["success", "succeed", "successful", "successfully"], 2, "Trước danh từ presentation cần tính từ successful. Bẫy loại từ kinh điển Part 5."),
      q("All employees must complete the safety training ___ the end of June.", ["by", "until", "since", "from"], 0, "by + mốc thời gian = hoàn thành trước hạn. until là kéo dài tới, không hợp với complete."),
      q("The new software is ___ than the old system.", ["efficient", "more efficient", "most efficient", "efficiency"], 1, "Có than → so sánh hơn: more efficient."),
      q("Ms. Lopez, ___ joined the company last year, now leads the sales team.", ["who", "which", "whose", "whom"], 0, "Mệnh đề quan hệ chỉ người làm chủ ngữ → who."),
      q("The report was prepared ___ the finance department.", ["from", "by", "with", "for"], 1, "Câu bị động: was prepared by + người thực hiện."),
      q("Please review the attached file ___ you attend the meeting.", ["before", "during", "despite", "unless"], 0, "before + mệnh đề: xem file trước khi dự họp."),
    ],
  },
  {
    id: "p5g3",
    questions: [
      q("The manager is looking for someone ___ experience in social media marketing.", ["with", "by", "for", "of"], 0, "someone with experience = người có kinh nghiệm."),
      q("Sales increased ___ after the company lowered its prices.", ["significant", "significance", "significantly", "signify"], 2, "Sau động từ increased cần trạng từ significantly."),
      q("___ the training session was long, most participants found it useful.", ["Because", "Although", "Therefore", "Unless"], 1, "Hai ý trái ngược (dài nhưng hữu ích) → Although."),
      q("The documents need to be signed ___ returned to the office today.", ["and", "but", "or else", "so that"], 0, "signed and returned: hai động từ bị động song song nối bằng and."),
      q("Our office is located ___ the central station.", ["near", "nearly", "nearness", "nearer than"], 0, "located near + địa điểm. nearly = gần như, là bẫy âm/nghĩa."),
      q("The company plans ___ a new branch in Da Nang next year.", ["open", "opens", "to open", "opened"], 2, "plan to do something."),
    ],
  },
  {
    id: "p5g4",
    questions: [
      q("Applicants should submit their resumes ___ the application form.", ["along with", "instead", "rather", "besides of"], 0, "along with = kèm theo. besides không đi với of."),
      q("The director asked for a ___ summary of the project.", ["brief", "briefly", "briefness", "briefing"], 0, "Trước danh từ summary cần tính từ brief (ngắn gọn)."),
      q("If the weather ___ tomorrow, the outdoor event will be canceled.", ["will rain", "rains", "rained yesterday", "would rain"], 1, "Câu điều kiện loại 1: If + hiện tại đơn, will + V."),
      q("The new policy applies to ___ employees, including part-time staff.", ["all", "every", "each", "anyone"], 0, "all + danh từ số nhiều (employees). every/each đi với danh từ số ít."),
      q("She has been working on the proposal ___ Monday morning.", ["for", "since", "from", "until"], 1, "since + mốc thời gian (Monday morning) với hiện tại hoàn thành tiếp diễn."),
      q("The hotel offers a free shuttle service ___ guests traveling to the airport.", ["for", "to for", "with", "by"], 0, "offer something for someone: dịch vụ dành cho khách."),
    ],
  },
  {
    id: "p5g5",
    questions: [
      q("The results of the survey were ___ than we expected.", ["good", "better", "best", "well"], 1, "Có than → so sánh hơn của good là better (bất quy tắc)."),
      q("Customers who are not satisfied may request a full ___.", ["refund", "refunded", "refunding", "refundable"], 0, "Sau a full cần danh từ refund (khoản hoàn tiền)."),
      q("The meeting room is ___ for the workshop on Friday.", ["reserve", "reserved", "reservation", "reserving"], 1, "be reserved = đã được đặt trước (bị động)."),
      q("___ finishing the report, he sent it to his manager.", ["After", "During", "While of", "Despite"], 0, "After + V-ing: sau khi hoàn thành báo cáo."),
      q("The instructions are written ___ simple language so everyone can follow them.", ["in", "by", "with", "on"], 0, "written in + ngôn ngữ/cách diễn đạt."),
      q("Neither the manager nor the assistants ___ aware of the schedule change.", ["was", "were", "is being", "has"], 1, "Neither...nor: động từ chia theo chủ ngữ gần nhất (assistants, số nhiều) → were."),
    ],
  },
];

// Part 6: 3 đoạn bổ sung x 4 chỗ trống (đoạn gốc được thêm chỗ trống thứ 4 ở data.ts).
export const EXTRA_PART6: PartGroup[] = [
  {
    id: "p6g2",
    passage:
      "Dear Ms. Nguyen,\n\nThank you for your interest in the marketing assistant position at our company. We were impressed by your experience in social media content, and we would like to (1) ___ you to an interview next week.\n\nThe interview will take about forty-five minutes. Please bring a copy of your resume and (2) ___ examples of your previous work. (3) ___, if the time is not convenient, please let us know and we will arrange another appointment.\n\nWe look forward to (4) ___ you soon.",
    questions: [
      q("(1) we would like to ___ you to an interview", ["invite", "invitation", "invited", "inviting"], 0, "would like to + V gốc: invite someone to an interview."),
      q("(2) bring a copy of your resume and ___ examples of your previous work", ["some", "much", "a little", "every"], 0, "some + danh từ đếm được số nhiều (examples). much/a little dùng cho danh từ không đếm được."),
      q("(3) ___, if the time is not convenient, please let us know", ["However", "Therefore", "For instance", "In addition"], 0, "Ý tương phản với lời mời trước đó → However."),
      q("(4) We look forward to ___ you soon.", ["meet", "meeting", "met", "meets"], 1, "look forward to + V-ing: mong được gặp. Đây là bẫy to + V-ing rất hay ra."),
    ],
  },
  {
    id: "p6g3",
    passage:
      "Green Valley Hotel is pleased to announce the opening of its new fitness center on the second floor. The center is open daily from 6 a.m. to 10 p.m. and is free for all (1) ___. Guests can use modern exercise machines, join morning yoga classes, or relax in the sauna.\n\n(2) ___ safety reasons, children under twelve must be accompanied by an adult. Towels and drinking water are (3) ___ at the entrance. We hope the new facility will make your stay more (4) ___.",
    questions: [
      q("(1) free for all ___", ["guests", "guest", "guesting", "guested"], 0, "all + danh từ số nhiều: guests."),
      q("(2) ___ safety reasons, children must be accompanied by an adult.", ["For", "By", "With", "From"], 0, "for safety reasons = vì lý do an toàn, cụm cố định."),
      q("(3) Towels and drinking water are ___ at the entrance.", ["available", "availability", "availably", "avail"], 0, "be available = có sẵn. Sau be cần tính từ."),
      q("(4) make your stay more ___", ["enjoy", "enjoyable", "enjoyably", "enjoyment"], 1, "more + tính từ: enjoyable. make something + tính từ."),
    ],
  },
  {
    id: "p6g4",
    passage:
      "To: All staff\nSubject: New expense policy\n\nStarting next month, employees who travel for business must submit their expense reports within seven days of returning. Receipts are required for any expense (1) ___ twenty dollars.\n\nManagers will review each report and (2) ___ it before payment is made. (3) ___ a report is submitted late, payment may be delayed until the following month.\n\nThank you for your cooperation in following this (4) ___ policy.",
    questions: [
      q("(1) any expense ___ twenty dollars", ["over", "above of", "more", "beyond of"], 0, "over + số tiền = trên 20 đô. above không đi với of trong cách dùng này."),
      q("(2) Managers will review each report and ___ it before payment", ["approve", "approval", "approved", "approving"], 0, "will review and approve: động từ song song ở dạng gốc sau will."),
      q("(3) ___ a report is submitted late, payment may be delayed", ["If", "Despite", "Because of", "Unless of"], 0, "Câu điều kiện: If + mệnh đề. Because of/Despite cần cụm danh từ."),
      q("(4) following this ___ policy", ["new", "newly", "news", "newness"], 0, "Trước danh từ policy cần tính từ new."),
    ],
  },
];

// Part 7: đoạn đơn (9 bài, 30 câu), đoạn đôi (3 bộ, 15 câu), đoạn ba (1 bộ, 5 câu).
const p7 = (id: string, passage: string, questions: Mcq[]): PartGroup => ({
  id,
  passage,
  questions,
});

export const EXTRA_PART7: PartGroup[] = [
  p7(
    "p7g2",
    "From: Human Resources\nTo: All employees\nSubject: Annual health check\n\nThe annual health check for all employees will take place from June 10 to June 14 in meeting room B. Please book your appointment through the company website before June 5. The check takes about thirty minutes, and you should not eat for eight hours before your appointment. Results will be sent to your personal email within one week. Employees who cannot attend during this period should contact HR to arrange another date.",
    [
      q("When will the health check take place?", ["June 5", "June 10 to 14", "Within one week", "Next month"], 1, "Khám sức khỏe từ 10 đến 14/6; 5/6 là hạn đặt lịch — bẫy mốc thời gian."),
      q("How should employees book an appointment?", ["By phone", "Through the company website", "At meeting room B", "By personal email"], 1, "Đặt lịch qua website công ty."),
      q("What should employees do before the appointment?", ["Drink a lot of water", "Not eat for eight hours", "Bring their results", "Contact HR"], 1, "Không ăn trong tám giờ trước khi khám."),
      q("How will employees receive their results?", ["By post", "From their managers", "By personal email", "On the website"], 2, "Kết quả gửi về email cá nhân trong một tuần."),
    ],
  ),
  p7(
    "p7g3",
    "JOB POSTING: Customer Service Representative\n\nBrightHome, a growing online furniture store, is looking for a customer service representative to join our team in Ho Chi Minh City. The successful candidate will answer customer questions by phone and email, process orders, and handle complaints. Requirements: at least one year of experience in customer service, good communication skills, and basic computer skills. Working hours are Monday to Friday, 8 a.m. to 5 p.m. To apply, send your resume to jobs@brighthome.example by July 20.",
    [
      q("What kind of company is BrightHome?", ["A furniture store", "A computer company", "A delivery service", "A hotel"], 0, "BrightHome là cửa hàng nội thất trực tuyến."),
      q("Which is NOT listed as a requirement?", ["Customer service experience", "Communication skills", "A university degree", "Basic computer skills"], 2, "Tin tuyển dụng không yêu cầu bằng đại học — dạng câu NOT/EXCEPT."),
      q("How should interested people apply?", ["Visit the office", "Call the company", "Send a resume by email", "Fill in a form online"], 2, "Gửi hồ sơ qua email trước 20/7."),
    ],
  ),
  p7(
    "p7g4",
    "City Library Notice\n\nThe children's reading room on the first floor will be closed for renovation from August 1 to August 20. During this time, children's books will be available in the main hall, and the Saturday storytelling program will move to the community room on the second floor. All other services remain unchanged. We apologize for any inconvenience and thank you for your understanding.",
    [
      q("Why will the children's reading room close?", ["For a holiday", "For renovation", "For a special event", "Because of low visitors"], 1, "Phòng đọc trẻ em đóng để sửa chữa từ 1 đến 20/8."),
      q("Where can children find books during the closure?", ["In the community room", "In the main hall", "On the second floor", "At another library"], 1, "Sách trẻ em chuyển ra sảnh chính; phòng cộng đồng là nơi kể chuyện — bẫy chi tiết."),
      q("When is the storytelling program held?", ["Every day", "On Saturdays", "On August 20", "In the evening"], 1, "Chương trình kể chuyện vào thứ Bảy."),
      q("The word 'remain' in the notice is closest in meaning to:", ["stay", "open", "move", "improve"], 0, "remain unchanged = giữ nguyên, gần nghĩa stay."),
    ],
  ),
  p7(
    "p7g5",
    "Text message conversation\n\nLinh: Hi Tom, are we still meeting the client at 2 p.m. tomorrow?\nTom: Yes, but the location changed. We will meet at their office instead of ours.\nLinh: OK. Should I bring the printed catalogs?\nTom: Please bring ten copies. Also, the client asked about delivery times, so bring the shipping schedule too.\nLinh: Got it. I will print both this afternoon.",
    [
      q("When is the meeting with the client?", ["Today at 2 p.m.", "Tomorrow at 2 p.m.", "Tomorrow morning", "This afternoon"], 1, "Họp với khách 2 giờ chiều ngày mai."),
      q("What changed about the meeting?", ["The time", "The location", "The number of people", "The topic"], 1, "Địa điểm đổi sang văn phòng của khách."),
      q("What will Linh bring?", ["Catalogs and the shipping schedule", "A laptop and a projector", "Coffee for the client", "The contract"], 0, "Linh mang mười bản catalog và lịch giao hàng."),
    ],
  ),
  p7(
    "p7g6",
    "FreshMart Supermarket — Weekly Specials\n\nThis week only: fresh salmon 20 percent off, organic vegetables buy one get one free, and all bakery items half price after 7 p.m. every day. Members who spend over 500,000 dong will receive a free reusable shopping bag. The store is open from 7 a.m. to 10 p.m. daily. Special prices are valid until Sunday while supplies last.",
    [
      q("What discount is offered on salmon?", ["10 percent", "20 percent", "50 percent", "Buy one get one free"], 1, "Cá hồi giảm 20%. Bẫy: buy one get one free là cho rau hữu cơ."),
      q("When are bakery items half price?", ["All day", "After 7 p.m.", "On Sunday only", "In the morning"], 1, "Đồ bánh giảm nửa giá sau 7 giờ tối mỗi ngày."),
      q("How can members get a free shopping bag?", ["Shop on Sunday", "Spend over 500,000 dong", "Buy organic vegetables", "Arrive before 7 a.m."], 1, "Thành viên chi trên 500.000 đồng được tặng túi."),
      q("Until when are the special prices valid?", ["Until Friday", "Until Sunday", "For one month", "While the store is open"], 1, "Giá ưu đãi tới hết Chủ nhật, khi còn hàng."),
    ],
  ),
  p7(
    "p7g7",
    "Dear Mr. Smith,\n\nThank you for staying at the Ocean View Hotel last week. We hope you enjoyed your visit. In your feedback form, you mentioned that the breakfast area was crowded. We are happy to inform you that we will open a second breakfast room next month to solve this problem.\n\nAs a thank-you gift, we would like to offer you a 15 percent discount on your next stay. Please use the code THANKYOU15 when booking on our website. We look forward to welcoming you again.\n\nBest regards,\nOcean View Hotel",
    [
      q("Why did the hotel write to Mr. Smith?", ["To confirm a booking", "To respond to his feedback and offer a discount", "To ask for payment", "To announce a new manager"], 1, "Khách sạn phản hồi góp ý và tặng mã giảm giá."),
      q("What problem did Mr. Smith mention?", ["The room was noisy", "The breakfast area was crowded", "The staff were slow", "The wifi was weak"], 1, "Khu vực ăn sáng đông người."),
      q("How can Mr. Smith use the discount?", ["Show the letter at reception", "Enter a code when booking online", "Call the hotel", "Book two rooms"], 1, "Nhập mã THANKYOU15 khi đặt phòng trên website."),
    ],
  ),
  p7(
    "p7g8",
    "Local Business News\n\nSmall coffee shops in the city center are attracting more customers by offering work-friendly spaces. Many shops now provide free wifi, power outlets at every table, and quiet rooms for online meetings. Shop owners say students and remote workers stay longer and order more drinks. However, some owners worry that customers who stay all day with one coffee reduce profits. A few shops have started limiting wifi to two hours per order.",
    [
      q("What is the article mainly about?", ["Coffee prices in the city", "Coffee shops offering work-friendly spaces", "How to make good coffee", "Students opening coffee shops"], 1, "Bài báo nói về quán cà phê tạo không gian làm việc để hút khách."),
      q("Which is NOT mentioned as a service in the shops?", ["Free wifi", "Power outlets", "Quiet rooms", "Free printing"], 3, "Bài không nhắc in ấn miễn phí."),
      q("What worry do some owners have?", ["Customers stay long but order little", "Wifi is too slow", "Rent is increasing", "Staff are hard to find"], 0, "Khách ngồi cả ngày với một ly cà phê làm giảm lợi nhuận."),
      q("What have a few shops started doing?", ["Closing earlier", "Limiting wifi time per order", "Charging for seats", "Banning laptops"], 1, "Một số quán giới hạn wifi hai giờ mỗi đơn."),
    ],
  ),
  p7(
    "p7g9",
    "INVOICE\n\nCustomer: ABC Trading Company\nDate: May 12\nItems: 200 notebooks — 4,000,000 dong; 50 pens — 500,000 dong; Delivery fee — 100,000 dong\nTotal: 4,600,000 dong\n\nPayment is due within fourteen days of the invoice date. Please transfer the payment to the bank account shown below and write the invoice number in the transfer note. A late fee of two percent per month will be charged for overdue payments.",
    [
      q("What is the total amount on the invoice?", ["4,000,000 dong", "4,500,000 dong", "4,600,000 dong", "4,700,000 dong"], 2, "Tổng cộng 4.600.000 đồng gồm cả phí giao hàng."),
      q("When is payment due?", ["On May 12", "Within fourteen days", "At the end of the month", "Within two months"], 1, "Thanh toán trong vòng 14 ngày kể từ ngày hóa đơn."),
      q("What happens if payment is late?", ["The order is canceled", "A fee of two percent per month is charged", "Delivery is stopped", "The price increases by half"], 1, "Phí chậm thanh toán 2% mỗi tháng."),
    ],
  ),
  p7(
    "p7g10",
    "Community Center Classes\n\nRegistration for summer classes opens on Monday. This year we offer cooking classes on Tuesday evenings, photography on Thursday evenings, and English conversation on Saturday mornings. Each course lasts eight weeks and costs 800,000 dong. Students who register for two courses receive a 10 percent discount. Class sizes are limited to fifteen people, so early registration is recommended.",
    [
      q("Which class is held on Saturday mornings?", ["Cooking", "Photography", "English conversation", "Painting"], 2, "Lớp hội thoại tiếng Anh sáng thứ Bảy."),
      q("How much does one course cost?", ["80,000 dong", "800,000 dong", "1,600,000 dong", "It is free"], 1, "Mỗi khóa 800.000 đồng, kéo dài tám tuần."),
    ],
  ),
];

export const EXTRA_PART7_MULTI: PartGroup[] = [
  p7(
    "p7g11",
    "Passage 1 — Advertisement\n\nSkyline Fitness is opening a new gym in District 3 on September 1. The gym features modern equipment, group classes including yoga and cycling, and personal trainers. Opening offer: the first 100 members pay no registration fee and receive a free fitness assessment.\n\nPassage 2 — Email\n\nFrom: Mai Tran\nTo: Skyline Fitness\nSubject: Membership question\n\nHello, I saw your advertisement and I am interested in joining the new gym. I usually exercise before work, so could you tell me what time the gym opens in the morning? Also, are the group classes included in the monthly fee, or do I need to pay extra? Thank you.",
    [
      q("When does the new gym open?", ["August 1", "September 1", "September 10", "Next year"], 1, "Phòng gym mở ngày 1/9 ở Quận 3."),
      q("What do the first 100 members receive?", ["A free month", "No registration fee and a free fitness assessment", "A personal trainer for a year", "Free group classes"], 1, "100 thành viên đầu miễn phí đăng ký và được đánh giá thể lực miễn phí."),
      q("Why does Mai ask about opening time?", ["She exercises before work", "She works at the gym", "She lives far away", "She wants evening classes"], 0, "Cô tập trước giờ làm nên hỏi giờ mở cửa buổi sáng."),
      q("What does Mai want to know about group classes?", ["The class schedule", "Whether they cost extra", "Who the trainers are", "How many people join"], 1, "Cô hỏi lớp nhóm đã gồm trong phí tháng chưa hay trả thêm."),
      q("Which class is mentioned in the advertisement?", ["Swimming", "Yoga", "Boxing", "Dancing"], 1, "Quảng cáo nhắc yoga và đạp xe."),
    ],
  ),
  p7(
    "p7g12",
    "Passage 1 — Notice\n\nTo: All residents of Green Apartment\n\nThe water supply will be shut off on Thursday from 9 a.m. to 3 p.m. for pipe repairs. Please store enough water for your needs during this time. The building management office will provide bottled water in the lobby for elderly residents. We apologize for the inconvenience.\n\nPassage 2 — Text message\n\nMrs. Hoa: Hello, this is Mrs. Hoa from apartment 1205. I read the notice about Thursday. I am seventy years old and live alone. Could someone bring the bottled water to my apartment? I cannot carry heavy bottles from the lobby.\nManagement: Of course, Mrs. Hoa. A staff member will bring water to your door on Thursday morning.",
    [
      q("Why will the water be shut off?", ["For pipe repairs", "Because of a drought", "For cleaning the building", "Due to unpaid bills"], 0, "Ngắt nước thứ Năm 9 giờ đến 3 giờ để sửa ống."),
      q("How long will the water be off?", ["Three hours", "Six hours", "All day", "Two days"], 1, "Từ 9 giờ sáng đến 3 giờ chiều là sáu giờ — câu tính toán thời gian."),
      q("Who can get bottled water in the lobby?", ["All residents", "Elderly residents", "Building staff", "Visitors"], 1, "Nước đóng chai ở sảnh dành cho cư dân cao tuổi."),
      q("Why does Mrs. Hoa contact management?", ["She did not receive the notice", "She cannot carry water bottles herself", "Her apartment has no water now", "She wants to move"], 1, "Bà 70 tuổi, sống một mình, không mang nổi chai nước nặng."),
      q("What will management do for Mrs. Hoa?", ["Repair her pipes first", "Bring water to her apartment", "Move her to another apartment", "Give her a discount"], 1, "Nhân viên sẽ mang nước tới tận cửa sáng thứ Năm."),
    ],
  ),
  p7(
    "p7g13",
    "Passage 1 — Email\n\nFrom: David Kim\nTo: Events Team\nSubject: Company anniversary party\n\nHi team, our company anniversary party will be held on November 15 at the Riverside Hotel. We expect about 200 guests, including partners from other companies. Please prepare a short video about our history and arrange a photographer. The budget for the event is 50 million dong.\n\nPassage 2 — Reply\n\nFrom: Events Team\nTo: David Kim\n\nThank you for the information. We have contacted two photographers and are waiting for their prices. For the video, we need old photos of the company from 2015 to 2020. Could you ask the administration department to send them to us by Friday? We will share a detailed plan next Monday.",
    [
      q("What event is being planned?", ["A product launch", "A company anniversary party", "A training session", "A job fair"], 1, "Tiệc kỷ niệm công ty ngày 15/11 tại khách sạn Riverside."),
      q("How many guests are expected?", ["About 100", "About 200", "About 500", "About 50"], 1, "Dự kiến khoảng 200 khách. Bẫy: 50 là ngân sách triệu đồng."),
      q("What has the events team already done?", ["Booked the hotel", "Contacted two photographers", "Finished the video", "Sent invitations"], 1, "Đội sự kiện đã liên hệ hai nhiếp ảnh gia, chờ báo giá."),
      q("What does the events team need by Friday?", ["Old company photos", "The guest list", "A larger budget", "A new venue"], 0, "Họ cần ảnh cũ của công ty 2015–2020 để làm video."),
      q("When will the detailed plan be shared?", ["This Friday", "Next Monday", "November 15", "Tomorrow"], 1, "Kế hoạch chi tiết chia sẻ thứ Hai tới."),
    ],
  ),
  p7(
    "p7g14",
    "Passage 1 — Email\n\nFrom: Ms. Carter\nTo: Mr. Nguyen\nSubject: Training schedule\n\nDear Mr. Nguyen, thank you for registering for our customer service training. The course runs for three days, from October 7 to October 9, at our training center. Please arrive by 8:30 a.m. on the first day for registration.\n\nPassage 2 — Schedule\n\nDay 1: Communication basics; handling complaints\nDay 2: Telephone skills; email writing\nDay 3: Practice sessions; final test and certificates\n\nPassage 3 — Text message\n\nMr. Nguyen: Hello, this is Nguyen Van An. I received the training schedule. I have a meeting on the morning of October 8, so I may arrive late that day. Is that a problem?\nMs. Carter: Thank you for letting us know. Day 2 starts with telephone skills, and we will record the session so you can watch it later.",
    [
      q("How long is the training course?", ["One day", "Two days", "Three days", "One week"], 2, "Khóa đào tạo ba ngày, 7–9/10."),
      q("What time should Mr. Nguyen arrive on the first day?", ["8:00 a.m.", "8:30 a.m.", "9:00 a.m.", "9:30 a.m."], 1, "Ngày đầu đến trước 8:30 để đăng ký."),
      q("Which topic is covered on Day 2?", ["Handling complaints", "Telephone skills", "Communication basics", "Final test"], 1, "Ngày 2: kỹ năng điện thoại và viết email."),
      q("Why may Mr. Nguyen arrive late on October 8?", ["He has a meeting that morning", "He lives far away", "His flight is delayed", "He is sick"], 0, "Anh có cuộc họp sáng 8/10."),
      q("What will Ms. Carter do to help him?", ["Move the course", "Record the session", "Send him a certificate early", "Cancel Day 2"], 1, "Buổi học sẽ được ghi lại để anh xem sau."),
    ],
  ),
];

// Từ vựng bổ sung: 72 từ / 6 chủ đề công sở hay gặp trong TOEIC,
// mỗi từ kèm cách dùng với giới từ/tân ngữ, ví dụ và lỗi hay sai.
const v = (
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

export const EXTRA_VOCAB_TOPICS = [
  "Nhân sự & tuyển dụng",
  "Du lịch & khách sạn",
  "Tài chính & thanh toán",
  "Vận chuyển & kho bãi",
  "Nhà hàng & dịch vụ",
  "Công nghệ & thiết bị",
];

export const EXTRA_VOCAB: Vocab[] = [
  // Nhân sự & tuyển dụng
  v("recruit", "recruit", "v", "/rɪˈkruːt/", "tuyển dụng", EXTRA_VOCAB_TOPICS[0]!, "recruit new staff; recruitment (n)", "The company is recruiting ten new sales staff.", "Công ty đang tuyển mười nhân viên bán hàng mới.", "recruit là tuyển người; hire là thuê/nhận vào làm."),
  v("qualification", "qualification", "n", "/ˌkwɑːlɪfɪˈkeɪʃn/", "bằng cấp, trình độ chuyên môn", EXTRA_VOCAB_TOPICS[0]!, "meet the qualifications; required qualifications", "Candidates must meet the qualifications for the job.", "Ứng viên phải đáp ứng trình độ yêu cầu của công việc.", "qualified (adj): be qualified for a job."),
  v("experience", "experience", "n", "/ɪkˈspɪriəns/", "kinh nghiệm", EXTRA_VOCAB_TOPICS[0]!, "have experience in something; years of experience", "She has three years of experience in marketing.", "Cô ấy có ba năm kinh nghiệm marketing.", "experience in + lĩnh vực; không nói experience about."),
  v("salary", "salary", "n", "/ˈsæləri/", "lương (theo tháng/năm)", EXTRA_VOCAB_TOPICS[0]!, "a monthly salary; negotiate a salary", "The salary will be discussed during the interview.", "Mức lương sẽ được thảo luận trong buổi phỏng vấn.", "salary là lương cố định; wage thường tính theo giờ."),
  v("benefit", "benefit", "n", "/ˈbenɪfɪt/", "phúc lợi; lợi ích", EXTRA_VOCAB_TOPICS[0]!, "employee benefits; benefit from something", "Health insurance is one of our employee benefits.", "Bảo hiểm y tế là một phúc lợi của nhân viên.", "benefit from = hưởng lợi từ; benefits (số nhiều) là phúc lợi."),
  v("training", "training", "n", "/ˈtreɪnɪŋ/", "đào tạo, huấn luyện", EXTRA_VOCAB_TOPICS[0]!, "provide/receive training; a training session", "New staff receive two weeks of training.", "Nhân viên mới được đào tạo hai tuần.", "training không đếm được: không nói trainings."),
  v("supervisor", "supervisor", "n", "/ˈsuːpərvaɪzər/", "người giám sát, cấp trên trực tiếp", EXTRA_VOCAB_TOPICS[0]!, "report to a supervisor; supervise (v)", "Please ask your supervisor for approval.", "Hãy xin cấp trên trực tiếp phê duyệt.", "supervise someone/something; supervisor là danh từ chỉ người."),
  v("performance", "performance", "n", "/pərˈfɔːrməns/", "hiệu suất, kết quả làm việc", EXTRA_VOCAB_TOPICS[0]!, "job performance; a performance review", "Her performance review was excellent.", "Đánh giá hiệu suất của cô ấy rất tốt.", "perform (v); performance còn nghĩa buổi biểu diễn."),
  v("temporary", "temporary", "adj", "/ˈtempəreri/", "tạm thời", EXTRA_VOCAB_TOPICS[0]!, "a temporary job/position; temporarily (adv)", "We hired temporary staff for the holiday season.", "Chúng tôi thuê nhân viên tạm thời cho mùa lễ.", "temporary trái nghĩa permanent (lâu dài, chính thức)."),
  v("permanent", "permanent", "adj", "/ˈpɜːrmənənt/", "lâu dài, chính thức (vị trí)", EXTRA_VOCAB_TOPICS[0]!, "a permanent position; permanently", "After six months, she got a permanent position.", "Sau sáu tháng, cô ấy có vị trí chính thức.", "Đừng nhầm permanent với temporary trong tin tuyển dụng."),
  v("retire", "retire", "v", "/rɪˈtaɪər/", "nghỉ hưu", EXTRA_VOCAB_TOPICS[0]!, "retire from a company; retirement (n)", "He will retire at the end of this year.", "Ông ấy sẽ nghỉ hưu cuối năm nay.", "retire from; retired (adj): a retired teacher."),
  v("workplace", "workplace", "n", "/ˈwɜːrkpleɪs/", "nơi làm việc", EXTRA_VOCAB_TOPICS[0]!, "in the workplace; workplace safety", "The company promotes safety in the workplace.", "Công ty đề cao an toàn nơi làm việc.", "workplace là nơi làm nói chung; office là văn phòng cụ thể."),
  // Du lịch & khách sạn
  v("reservation", "reservation", "n", "/ˌrezərˈveɪʃn/", "việc đặt trước (phòng/bàn)", EXTRA_VOCAB_TOPICS[1]!, "make/cancel a reservation; reserve (v)", "I made a reservation for two nights.", "Tôi đã đặt phòng hai đêm.", "make a reservation, không nói do a reservation."),
  v("luggage", "luggage", "n", "/ˈlʌɡɪdʒ/", "hành lý", EXTRA_VOCAB_TOPICS[1]!, "carry luggage; a piece of luggage", "Please keep your luggage with you at all times.", "Hãy luôn giữ hành lý bên mình.", "luggage không đếm được: không nói luggages hay a luggage."),
  v("departure", "departure", "n", "/dɪˈpɑːrtʃər/", "sự khởi hành; giờ khởi hành", EXTRA_VOCAB_TOPICS[1]!, "departure time/gate; depart (v)", "The departure time is three fifteen.", "Giờ khởi hành là ba giờ mười lăm.", "departure trái nghĩa arrival (sự đến nơi)."),
  v("destination", "destination", "n", "/ˌdestɪˈneɪʃn/", "điểm đến", EXTRA_VOCAB_TOPICS[1]!, "reach a destination; a popular destination", "Da Nang is a popular destination for tourists.", "Đà Nẵng là điểm đến phổ biến với du khách.", "destination là nơi đến cuối, không phải nơi đi."),
  v("itinerary", "itinerary", "n", "/aɪˈtɪnəreri/", "lịch trình chuyến đi", EXTRA_VOCAB_TOPICS[1]!, "plan an itinerary; a travel itinerary", "The itinerary includes two days in Hue.", "Lịch trình gồm hai ngày ở Huế.", "itinerary là lịch trình chi tiết từng ngày của chuyến đi."),
  v("accommodation", "accommodation", "n", "/əˌkɑːməˈdeɪʃn/", "chỗ ở, nơi lưu trú", EXTRA_VOCAB_TOPICS[1]!, "book accommodation; hotel accommodation", "Accommodation is included in the tour price.", "Chỗ ở đã gồm trong giá tour.", "accommodation thường không đếm được trong tiếng Anh Mỹ."),
  v("receptionist", "receptionist", "n", "/rɪˈsepʃənɪst/", "lễ tân", EXTRA_VOCAB_TOPICS[1]!, "ask the receptionist; at reception", "The receptionist handed me the key card.", "Lễ tân trao cho tôi thẻ khóa phòng.", "reception là khu vực lễ tân; receptionist là người."),
  v("vacancy", "vacancy", "n", "/ˈveɪkənsi/", "phòng trống; vị trí tuyển dụng trống", EXTRA_VOCAB_TOPICS[1]!, "no vacancies; a job vacancy", "The hotel has no vacancies this weekend.", "Khách sạn không còn phòng trống cuối tuần này.", "vacancy dùng cả cho khách sạn và tuyển dụng — TOEIC hay bẫy hai nghĩa."),
  v("sightseeing", "sightseeing", "n", "/ˈsaɪtsiːɪŋ/", "việc tham quan ngắm cảnh", EXTRA_VOCAB_TOPICS[1]!, "go sightseeing; a sightseeing tour", "We went sightseeing in the old town.", "Chúng tôi đi tham quan phố cổ.", "go sightseeing là cụm cố định."),
  v("fare", "fare", "n", "/fer/", "giá vé (xe, tàu, máy bay)", EXTRA_VOCAB_TOPICS[1]!, "bus/train fare; a one-way fare", "The bus fare to the airport is fifty thousand dong.", "Giá vé buýt ra sân bay là năm mươi nghìn đồng.", "fare là giá vé đi lại; fee là phí dịch vụ."),
  v("delay", "delay", "n/v", "/dɪˈleɪ/", "sự chậm trễ; làm chậm", EXTRA_VOCAB_TOPICS[1]!, "a flight delay; be delayed by an hour", "The flight was delayed by forty minutes.", "Chuyến bay bị chậm bốn mươi phút.", "be delayed by + khoảng thời gian chậm."),
  v("boarding", "boarding", "n", "/ˈbɔːrdɪŋ/", "việc lên máy bay/tàu", EXTRA_VOCAB_TOPICS[1]!, "boarding pass/gate/time; board (v)", "Please show your boarding pass at the gate.", "Hãy xuất trình thẻ lên máy bay tại cổng.", "board the plane = lên máy bay; boarding pass = thẻ lên máy bay."),
  // Tài chính & thanh toán
  v("payment", "payment", "n", "/ˈpeɪmənt/", "khoản thanh toán, việc thanh toán", EXTRA_VOCAB_TOPICS[2]!, "make a payment; payment is due", "Payment is due within fourteen days.", "Thanh toán đến hạn trong mười bốn ngày.", "make a payment, không nói do a payment."),
  v("expense", "expense", "n", "/ɪkˈspens/", "chi phí", EXTRA_VOCAB_TOPICS[2]!, "travel expenses; an expense report", "Submit your expense report within seven days.", "Nộp báo cáo chi phí trong bảy ngày.", "expenses (số nhiều) thường là các khoản chi công tác."),
  v("account", "account", "n", "/əˈkaʊnt/", "tài khoản", EXTRA_VOCAB_TOPICS[2]!, "a bank account; open an account", "Please transfer the money to our bank account.", "Hãy chuyển tiền vào tài khoản ngân hàng của chúng tôi.", "account còn nghĩa bản tường trình; trong tài chính là tài khoản."),
  v("interest", "interest", "n", "/ˈɪntrəst/", "lãi suất; sự quan tâm", EXTRA_VOCAB_TOPICS[2]!, "interest rate; be interested in", "The bank offers a low interest rate.", "Ngân hàng đưa ra lãi suất thấp.", "interest rate = lãi suất; interested in = quan tâm tới."),
  v("loan", "loan", "n", "/loʊn/", "khoản vay", EXTRA_VOCAB_TOPICS[2]!, "take out a loan; apply for a loan", "The company took out a loan to buy new equipment.", "Công ty vay tiền để mua thiết bị mới.", "take out a loan là cụm cố định; lend là cho vay."),
  v("profit", "profit", "n", "/ˈprɑːfɪt/", "lợi nhuận", EXTRA_VOCAB_TOPICS[2]!, "make a profit; profit margin", "The store made a profit this quarter.", "Cửa hàng có lợi nhuận quý này.", "profit là lợi nhuận sau chi phí; revenue là doanh thu."),
  v("tax", "tax", "n", "/tæks/", "thuế", EXTRA_VOCAB_TOPICS[2]!, "pay tax; income tax; tax is included", "The price includes tax.", "Giá đã gồm thuế.", "tax included / plus tax là cụm hay gặp trong hóa đơn TOEIC."),
  v("receipt", "receipt", "n", "/rɪˈsiːt/", "biên lai", EXTRA_VOCAB_TOPICS[2]!, "keep the receipt; proof of purchase", "Keep the receipt if you want to return the item.", "Giữ biên lai nếu muốn đổi trả hàng.", "receipt đọc là /rɪˈsiːt/, chữ p không phát âm."),
  v("charge", "charge", "n/v", "/tʃɑːrdʒ/", "phí; tính phí", EXTRA_VOCAB_TOPICS[2]!, "a delivery charge; charge extra; free of charge", "There is no extra charge for delivery.", "Không tính thêm phí giao hàng.", "free of charge = miễn phí; charge for something = tính phí cho việc gì."),
  v("deposit", "deposit", "n", "/dɪˈpɑːzɪt/", "tiền đặt cọc; tiền gửi", EXTRA_VOCAB_TOPICS[2]!, "pay a deposit; a security deposit", "You need to pay a deposit to reserve the room.", "Bạn cần đặt cọc để giữ phòng.", "deposit vừa là đặt cọc vừa là tiền gửi ngân hàng."),
  v("financial", "financial", "adj", "/faɪˈnænʃl/", "thuộc tài chính", EXTRA_VOCAB_TOPICS[2]!, "financial report/services; finance (n)", "The financial report will be ready on Friday.", "Báo cáo tài chính sẽ xong vào thứ Sáu.", "finance là danh từ/ngành; financial là tính từ."),
  v("quarter", "quarter", "n", "/ˈkwɔːrtər/", "quý (3 tháng); một phần tư", EXTRA_VOCAB_TOPICS[2]!, "this quarter; quarterly (adj/adv)", "Sales rose in the second quarter.", "Doanh số tăng trong quý hai.", "quarter trong kinh doanh là quý; quarterly report = báo cáo quý."),
  // Vận chuyển & kho bãi
  v("shipment", "shipment", "n", "/ˈʃɪpmənt/", "lô hàng, chuyến hàng", EXTRA_VOCAB_TOPICS[3]!, "a shipment of goods; ship (v)", "The shipment will arrive on Monday.", "Lô hàng sẽ đến vào thứ Hai.", "shipment là lô hàng được gửi; shipping là việc vận chuyển."),
  v("warehouse", "warehouse", "n", "/ˈwerhaʊs/", "nhà kho", EXTRA_VOCAB_TOPICS[3]!, "in the warehouse; warehouse staff", "The boxes are stored in the warehouse.", "Các thùng hàng được lưu trong kho.", "warehouse là kho hàng lớn; store room là phòng chứa đồ nhỏ."),
  v("supplier", "supplier", "n", "/səˈplaɪər/", "nhà cung cấp", EXTRA_VOCAB_TOPICS[3]!, "a supplier of materials; supply (v)", "We order materials from a local supplier.", "Chúng tôi đặt vật liệu từ nhà cung cấp địa phương.", "supply something to someone; supplier là người/công ty cung cấp."),
  v("inventory", "inventory", "n", "/ˈɪnvəntɔːri/", "hàng tồn kho; bản kiểm kê", EXTRA_VOCAB_TOPICS[3]!, "check the inventory; inventory levels", "Staff check the inventory every Friday.", "Nhân viên kiểm tra tồn kho mỗi thứ Sáu.", "inventory là hàng trong kho, không phải hóa đơn (invoice)."),
  v("package", "package", "n", "/ˈpækɪdʒ/", "gói hàng, bưu kiện", EXTRA_VOCAB_TOPICS[3]!, "deliver a package; packaging (n)", "The package was delivered this morning.", "Gói hàng đã được giao sáng nay.", "package là gói hàng; packet thường nhỏ hơn (gói kẹo)."),
  v("tracking", "tracking", "n", "/ˈtrækɪŋ/", "việc theo dõi (đơn hàng)", EXTRA_VOCAB_TOPICS[3]!, "a tracking number; track an order", "Use the tracking number to follow your order.", "Dùng mã vận đơn để theo dõi đơn hàng.", "tracking number = mã vận đơn, cụm rất hay gặp."),
  v("fragile", "fragile", "adj", "/ˈfrædʒl/", "dễ vỡ", EXTRA_VOCAB_TOPICS[3]!, "fragile items; handle with care", "This box contains fragile items.", "Thùng này chứa đồ dễ vỡ.", "fragile thường in trên thùng hàng kèm handle with care."),
  v("storage", "storage", "n", "/ˈstɔːrɪdʒ/", "việc lưu trữ, kho chứa", EXTRA_VOCAB_TOPICS[3]!, "storage space; store (v)", "We need more storage space for the boxes.", "Chúng ta cần thêm chỗ chứa cho các thùng hàng.", "store là động từ lưu trữ; storage là danh từ."),
  v("vehicle", "vehicle", "n", "/ˈviːəkl/", "phương tiện giao thông", EXTRA_VOCAB_TOPICS[3]!, "a delivery vehicle; vehicles are parked", "Delivery vehicles must park at the back.", "Xe giao hàng phải đậu ở phía sau.", "vehicle là từ chung cho xe cộ trong văn bản chính thức."),
  v("route", "route", "n", "/ruːt/", "tuyến đường, lộ trình", EXTRA_VOCAB_TOPICS[3]!, "a delivery route; en route", "The driver changed the route to avoid traffic.", "Tài xế đổi tuyến để tránh kẹt xe.", "route đọc /ruːt/ hoặc /raʊt/ đều được."),
  v("customs", "customs", "n", "/ˈkʌstəmz/", "hải quan", EXTRA_VOCAB_TOPICS[3]!, "go through customs; customs fees", "The shipment is waiting at customs.", "Lô hàng đang chờ ở hải quan.", "customs (có s) là hải quan; custom là phong tục."),
  v("export", "export", "v/n", "/ˈekspɔːrt/", "xuất khẩu", EXTRA_VOCAB_TOPICS[3]!, "export goods to a country; exports", "Vietnam exports coffee to many countries.", "Việt Nam xuất khẩu cà phê sang nhiều nước.", "export trái nghĩa import (nhập khẩu)."),
  // Nhà hàng & dịch vụ
  v("menu", "menu", "n", "/ˈmenjuː/", "thực đơn", EXTRA_VOCAB_TOPICS[4]!, "on the menu; a lunch menu", "Today's special is on the menu.", "Món đặc biệt hôm nay có trong thực đơn.", "on the menu, không nói in the menu khi chỉ món ăn."),
  v("order", "order", "n/v", "/ˈɔːrdər/", "đơn hàng; gọi món/đặt hàng", EXTRA_VOCAB_TOPICS[4]!, "place an order; take an order; in order", "I would like to place an order for ten chairs.", "Tôi muốn đặt hàng mười chiếc ghế.", "place an order là cụm cố định trong TOEIC."),
  v("ingredient", "ingredient", "n", "/ɪnˈɡriːdiənt/", "nguyên liệu, thành phần", EXTRA_VOCAB_TOPICS[4]!, "fresh ingredients; main ingredient", "The soup is made with fresh ingredients.", "Món súp làm từ nguyên liệu tươi.", "ingredient là nguyên liệu nấu ăn/thành phần sản phẩm."),
  v("appetizer", "appetizer", "n", "/ˈæpɪtaɪzər/", "món khai vị", EXTRA_VOCAB_TOPICS[4]!, "order an appetizer; as an appetizer", "We ordered soup as an appetizer.", "Chúng tôi gọi súp làm món khai vị.", "appetizer là món đầu bữa; dessert là món tráng miệng."),
  v("beverage", "beverage", "n", "/ˈbevərɪdʒ/", "đồ uống", EXTRA_VOCAB_TOPICS[4]!, "food and beverages; a hot beverage", "Beverages are not included in the price.", "Đồ uống không gồm trong giá.", "beverage trang trọng hơn drink, hay gặp trong thực đơn/thông báo."),
  v("service", "service", "n", "/ˈsɜːrvɪs/", "dịch vụ", EXTRA_VOCAB_TOPICS[4]!, "customer service; service charge", "The service at this restaurant is excellent.", "Dịch vụ ở nhà hàng này rất tốt.", "service charge = phí dịch vụ cộng vào hóa đơn."),
  v("tip", "tip", "n", "/tɪp/", "tiền boa; mẹo", EXTRA_VOCAB_TOPICS[4]!, "leave a tip; a useful tip", "Customers often leave a tip for good service.", "Khách thường để tiền boa cho dịch vụ tốt.", "tip vừa là tiền boa vừa là mẹo/gợi ý."),
  v("chef", "chef", "n", "/ʃef/", "đầu bếp", EXTRA_VOCAB_TOPICS[4]!, "the head chef; chef's special", "The chef's special today is grilled fish.", "Món đặc biệt của đầu bếp hôm nay là cá nướng.", "chef đọc /ʃef/, không đọc 'chép'."),
  v("catering", "catering", "n", "/ˈkeɪtərɪŋ/", "dịch vụ ăn uống cho sự kiện", EXTRA_VOCAB_TOPICS[4]!, "catering service; cater for an event", "We hired a catering service for the party.", "Chúng tôi thuê dịch vụ ăn uống cho bữa tiệc.", "cater for = phục vụ ăn uống cho (sự kiện/nhóm người)."),
  v("flavor", "flavor", "n", "/ˈfleɪvər/", "hương vị", EXTRA_VOCAB_TOPICS[4]!, "a new flavor; full of flavor", "This ice cream comes in three flavors.", "Kem này có ba hương vị.", "flavor (Mỹ) = flavour (Anh), cùng nghĩa."),
  v("portion", "portion", "n", "/ˈpɔːrʃn/", "khẩu phần, phần ăn", EXTRA_VOCAB_TOPICS[4]!, "a large portion; portion size", "The portions here are quite large.", "Khẩu phần ở đây khá lớn.", "portion là phần ăn cho một người."),
  v("renovation", "renovation", "n", "/ˌrenəˈveɪʃn/", "việc sửa chữa, cải tạo", EXTRA_VOCAB_TOPICS[4]!, "closed for renovation; renovate (v)", "The restaurant is closed for renovation this month.", "Nhà hàng đóng cửa sửa chữa tháng này.", "closed for renovation là cụm thông báo rất hay gặp."),
  // Công nghệ & thiết bị
  v("software", "software", "n", "/ˈsɔːftwer/", "phần mềm", EXTRA_VOCAB_TOPICS[5]!, "install software; a software update", "The software update will be installed tonight.", "Bản cập nhật phần mềm sẽ cài tối nay.", "software không đếm được: không nói softwares."),
  v("device", "device", "n", "/dɪˈvaɪs/", "thiết bị", EXTRA_VOCAB_TOPICS[5]!, "a mobile device; electronic devices", "Please turn off all electronic devices.", "Hãy tắt mọi thiết bị điện tử.", "device là thiết bị; devise là động từ nghĩ ra."),
  v("password", "password", "n", "/ˈpæswɜːrd/", "mật khẩu", EXTRA_VOCAB_TOPICS[5]!, "enter/change a password", "Change your password every three months.", "Đổi mật khẩu mỗi ba tháng.", "enter a password = nhập mật khẩu."),
  v("download", "download", "v", "/ˌdaʊnˈloʊd/", "tải xuống", EXTRA_VOCAB_TOPICS[5]!, "download a file/app; upload (trái nghĩa)", "Download the form from our website.", "Tải biểu mẫu từ website của chúng tôi.", "download là tải về máy; upload là tải lên."),
  v("install", "install", "v", "/ɪnˈstɔːl/", "cài đặt, lắp đặt", EXTRA_VOCAB_TOPICS[5]!, "install software/equipment; installation (n)", "Technicians will install the new computers tomorrow.", "Kỹ thuật viên sẽ lắp máy tính mới ngày mai.", "install dùng cả cho phần mềm và thiết bị."),
  v("repair", "repair", "v/n", "/rɪˈper/", "sửa chữa", EXTRA_VOCAB_TOPICS[5]!, "repair a machine; under repair", "The printer is under repair.", "Máy in đang được sửa.", "under repair = đang sửa; repairman là thợ sửa."),
  v("equipment", "equipment", "n", "/ɪˈkwɪpmənt/", "thiết bị, trang thiết bị", EXTRA_VOCAB_TOPICS[5]!, "office equipment; a piece of equipment", "The gym has modern equipment.", "Phòng gym có thiết bị hiện đại.", "equipment không đếm được: không nói equipments hay an equipment."),
  v("access", "access", "n/v", "/ˈækses/", "quyền truy cập; truy cập", EXTRA_VOCAB_TOPICS[5]!, "have access to something; access a file", "Employees have access to the shared folder.", "Nhân viên có quyền truy cập thư mục chung.", "have access to + danh từ; access là động từ đi thẳng tân ngữ."),
  v("file", "file", "n", "/faɪl/", "tệp tin; hồ sơ", EXTRA_VOCAB_TOPICS[5]!, "attach a file; a file on the computer", "Please attach the file to your email.", "Hãy đính kèm tệp vào email.", "attach a file to an email là cụm cố định."),
  v("network", "network", "n", "/ˈnetwɜːrk/", "mạng lưới, mạng máy tính", EXTRA_VOCAB_TOPICS[5]!, "a computer network; network problems", "The network was down this morning.", "Mạng bị sập sáng nay.", "the network is down = mạng không hoạt động."),
  v("screen", "screen", "n", "/skriːn/", "màn hình", EXTRA_VOCAB_TOPICS[5]!, "on the screen; a touch screen", "The chart is shown on the screen.", "Biểu đồ hiển thị trên màn hình.", "on the screen, không nói in the screen."),
  v("wireless", "wireless", "adj", "/ˈwaɪərləs/", "không dây", EXTRA_VOCAB_TOPICS[5]!, "wireless internet/headphones", "The office provides free wireless internet.", "Văn phòng cung cấp internet không dây miễn phí.", "wireless trái nghĩa wired (có dây)."),
];

// Dictation bổ sung: 8 câu công sở mức A2-B1 (audio thu riêng từng câu).
export const EXTRA_DICTATION: DictationItem[] = [
  { id: "d9", audio: "d9", text: "The meeting has been moved to Thursday afternoon.", meaning: "Cuộc họp đã được dời sang chiều thứ Năm.", focus: "bị động hiện tại hoàn thành: has been moved" },
  { id: "d10", audio: "d10", text: "Please attach the file to your email before sending it.", meaning: "Hãy đính kèm tệp vào email trước khi gửi.", focus: "attach something to; before + V-ing" },
  { id: "d11", audio: "d11", text: "Our office will be closed for renovation next week.", meaning: "Văn phòng sẽ đóng cửa sửa chữa tuần tới.", focus: "be closed for renovation" },
  { id: "d12", audio: "d12", text: "Customers who spend over five hundred thousand dong receive a free bag.", meaning: "Khách chi trên năm trăm nghìn đồng được tặng túi miễn phí.", focus: "mệnh đề quan hệ who; spend over" },
  { id: "d13", audio: "d13", text: "The shipment is expected to arrive at the warehouse on Monday.", meaning: "Lô hàng dự kiến đến kho vào thứ Hai.", focus: "be expected to do; arrive at" },
  { id: "d14", audio: "d14", text: "She is in charge of training new employees.", meaning: "Cô ấy phụ trách đào tạo nhân viên mới.", focus: "be in charge of + V-ing" },
  { id: "d15", audio: "d15", text: "If you have any questions, please contact the front desk.", meaning: "Nếu có thắc mắc, hãy liên hệ quầy lễ tân.", focus: "câu điều kiện If; contact someone" },
  { id: "d16", audio: "d16", text: "The new policy applies to all employees, including part-time staff.", meaning: "Chính sách mới áp dụng cho mọi nhân viên, kể cả nhân viên bán thời gian.", focus: "apply to; including + danh từ" },
];

// Speaking bổ sung theo dạng TOEIC Speaking (11 câu): đọc to, mô tả tranh,
// trả lời câu hỏi, trả lời dựa trên thông tin, đề xuất giải pháp, nêu quan điểm.
export const EXTRA_SPEAKING: SpeakingTask[] = [
  {
    id: "sp5",
    kind: "TOEIC Q1-2: Đọc to đoạn văn",
    level: "Cơ bản",
    prompt: "Đọc to đoạn văn sau trong 45 giây, rõ ràng và tự nhiên: \"Welcome to Green Valley Hotel. Our front desk is open twenty-four hours a day, and breakfast is served from six to ten in the morning. If you need anything during your stay, please do not hesitate to contact us.\"",
    support: ["Chuẩn bị 45 giây, đọc 45 giây", "Ngắt nghỉ ở dấu phẩy và dấu chấm", "Nhấn từ quan trọng: welcome, twenty-four hours, breakfast"],
    sample: "Welcome to Green Valley Hotel. Our front desk is open twenty-four hours a day, and breakfast is served from six to ten in the morning. If you need anything during your stay, please do not hesitate to contact us.",
    seconds: 45,
  },
  {
    id: "sp6",
    kind: "TOEIC Q3: Mô tả tranh khách sạn",
    level: "Trung cấp",
    prompt: "Nhìn tranh sảnh khách sạn ở Part 1 (lễ tân trao thẻ khóa cho khách) và mô tả trong 45 giây: bối cảnh, người, hành động, chi tiết xung quanh.",
    support: ["In the picture, a receptionist is...", "The guest is standing... with a suitcase", "In the background, there are..."],
    sample: "In the picture, a woman with a rolling suitcase is standing at the reception desk of a hotel. A staff member is standing behind the counter. In the background, there are hanging lights and a sign on the wall. The lobby looks bright and welcoming.",
    seconds: 45,
  },
  {
    id: "sp7",
    kind: "TOEIC Q4-6: Trả lời câu hỏi (1)",
    level: "Cơ bản",
    prompt: "How often do you use the internet for work, and what do you usually do online? Trả lời trong 30 giây.",
    support: ["I use the internet every day for...", "Usually, I check... and...", "For example, ..."],
    sample: "I use the internet for work every day. Usually, I check messages from clients, write content, and search for ideas for videos. For example, this morning I looked at trending topics before writing a caption.",
    seconds: 30,
  },
  {
    id: "sp8",
    kind: "TOEIC Q4-6: Trả lời câu hỏi (2)",
    level: "Trung cấp",
    prompt: "What kind of training would help you do your job better? Why? Trả lời trong 30 giây.",
    support: ["I think training in ... would help me because...", "At work, I often need to...", "With better skills, I could..."],
    sample: "I think training in video editing and data analysis would help me do my job better. At work, I often need to check which posts perform well. With better analysis skills, I could plan content more effectively.",
    seconds: 30,
  },
  {
    id: "sp9",
    kind: "TOEIC Q7-9: Trả lời dựa trên lịch trình",
    level: "Trung cấp",
    prompt: "Lịch hội thảo: 9:00 Đăng ký · 9:30 Diễn giả chính · 11:00 Giải lao · 11:15 Thảo luận nhóm · 12:30 Ăn trưa. Câu hỏi: What time does the group discussion start, and what happens before it? Trả lời trong 30 giây.",
    support: ["According to the schedule, ...", "Before that, there is...", "It starts at..."],
    sample: "According to the schedule, the group discussion starts at eleven fifteen. Before that, there is a short break at eleven o'clock, right after the main speaker's talk.",
    seconds: 30,
  },
  {
    id: "sp10",
    kind: "TOEIC Q10: Đề xuất giải pháp",
    level: "Nâng cao",
    prompt: "Tin nhắn thoại: \"Hello, this is Mrs. Hoa. I ordered a desk last week and it was supposed to arrive yesterday, but nothing came. I work from home and I really need it this week. Please call me back.\" Hãy đóng vai nhân viên, đề xuất giải pháp trong 60 giây.",
    support: ["Hello Mrs. Hoa, I am sorry about...", "I have checked your order and...", "We will... by... / As an apology, we would like to..."],
    sample: "Hello Mrs. Hoa, this is Hoai Anh from BrightHome. I am very sorry that your desk did not arrive yesterday. I have checked your order, and the delivery was delayed because of heavy traffic. We will deliver it tomorrow morning between nine and eleven, and we will refund the delivery fee as an apology. Please let me know if that time works for you. Thank you for your patience.",
    seconds: 60,
  },
  {
    id: "sp11",
    kind: "TOEIC Q11: Nêu quan điểm",
    level: "Nâng cao",
    prompt: "Some people prefer to work from home, while others prefer working in an office. Which do you prefer? Give reasons and examples. Nói trong 60 giây.",
    support: ["In my opinion, ...", "First, ... For example, ...", "Second, ... That is why..."],
    sample: "In my opinion, working from home is better for me. First, I save a lot of time because I do not have to travel to the office. For example, I can use that time to study English in the morning. Second, I can focus better in a quiet room when I write content. That is why I prefer working from home, although I still enjoy meeting my team in person sometimes.",
    seconds: 60,
  },
];

// Đề TOEIC Writing đầy đủ: 8 câu / 60 phút (5 viết câu theo tranh kèm 2 từ,
// 2 trả lời email, 1 luận quan điểm) — tự biên soạn theo dạng bài.
export interface WritingExamTask {
  id: string;
  kind: string;
  prompt: string;
  image?: string;
  imageAlt?: string;
  minWords: number;
  minutes: number;
}

export const WRITING_EXAM: WritingExamTask[] = [
  { id: "we1", kind: "Câu 1-5 · Viết câu theo tranh", prompt: "Từ cho sẵn: woman / document. Viết một câu mô tả tranh dùng đủ hai từ.", image: part1Office, imageAlt: "Ảnh thật văn phòng: phụ nữ trao tài liệu cho người đàn ông", minWords: 8, minutes: 2 },
  { id: "we2", kind: "Câu 1-5 · Viết câu theo tranh", prompt: "Từ cho sẵn: barista / cup. Viết một câu mô tả tranh dùng đủ hai từ.", image: part1Cafe, imageAlt: "Ảnh thật quán cà phê: nhân viên pha chế rót cà phê", minWords: 8, minutes: 2 },
  { id: "we3", kind: "Câu 1-5 · Viết câu theo tranh", prompt: "Từ cho sẵn: traveler / counter. Viết một câu mô tả tranh dùng đủ hai từ.", image: part1Airport, imageAlt: "Ảnh thật sân bay: người phụ nữ kéo vali trắng trong hành lang nhà ga", minWords: 8, minutes: 2 },
  { id: "we4", kind: "Câu 1-5 · Viết câu theo tranh", prompt: "Từ cho sẵn: worker / box. Viết một câu mô tả tranh dùng đủ hai từ.", image: part1Warehouse, imageAlt: "Ảnh thật kho hàng: công nhân xếp thùng", minWords: 8, minutes: 2 },
  { id: "we5", kind: "Câu 1-5 · Viết câu theo tranh", prompt: "Từ cho sẵn: guest / suitcase. Viết một câu mô tả tranh dùng đủ hai từ.", image: part1Hotel, imageAlt: "Ảnh thật khách sạn: khách với vali ở quầy lễ tân", minWords: 8, minutes: 2 },
  { id: "we6", kind: "Câu 6-7 · Trả lời email", prompt: "Email đề: \"Dear Ms. Anh, thank you for applying for the content position. We would like to invite you to an interview next week. Please reply to confirm whether Tuesday or Thursday morning works better for you, and bring two examples of your previous work.\" Viết email trả lời: chọn một buổi, xác nhận mang theo ví dụ công việc, cảm ơn lịch sự. (Khoảng 80-120 từ)", minWords: 60, minutes: 10 },
  { id: "we7", kind: "Câu 6-7 · Trả lời email", prompt: "Email đề: \"Hello, I bought a jacket from your store last week, but the size is too small. Can I exchange it for a larger size? I still have the receipt. Also, do you have the same jacket in blue?\" Viết email trả lời khách: xác nhận đổi được, hướng dẫn mang biên lai, trả lời về màu xanh. (Khoảng 80-120 từ)", minWords: 60, minutes: 10 },
  { id: "we8", kind: "Câu 8 · Luận quan điểm", prompt: "Đề: \"Do you agree or disagree with the following statement? Learning English online is more effective than learning in a classroom.\" Viết bài luận nêu quan điểm rõ ràng, hai lý do kèm ví dụ, kết bài. (Khoảng 200-300 từ)", minWords: 150, minutes: 30 },
];

// Luyện thêm cho 12 thì: mỗi thì +3 câu trắc nghiệm (bẫy thì dễ nhầm)
// và +2 câu dịch Việt → Anh theo đúng cấu trúc của thì.
export const EXTRA_TENSE_PRACTICE: Record<string, Mcq[]> = {
  "present-simple": [
    q("The store ___ at nine every morning.", ["open", "opens", "opening", "is open yesterday"], 1, "Thói quen/lịch cố định + chủ ngữ số ít → opens (thêm s)."),
    q("She ___ coffee in the evening.", ["does not drink", "do not drink", "not drinks", "is not drink"], 0, "Phủ định hiện tại đơn với she: does not + V gốc."),
    q("___ your team meet on Mondays?", ["Do", "Does", "Is", "Are"], 1, "your team là số ít → Does your team meet...?"),
  ],
  "present-continuous": [
    q("Look! The clients ___ in the lobby.", ["wait", "are waiting", "waits", "waited yesterday"], 1, "Look! báo hành động đang diễn ra → are waiting."),
    q("I ___ on a new campaign this week.", ["work", "am working", "works", "worked"], 1, "this week = giai đoạn tạm thời quanh hiện tại → am working."),
    q("She ___ to the meeting now because she is sick.", ["is not coming", "does not comes", "not coming", "comes not"], 0, "now + phủ định tiếp diễn: is not coming."),
  ],
  "present-perfect": [
    q("We ___ the report already.", ["finish", "have finished", "finished yesterday", "finishes"], 1, "already + kết quả ở hiện tại → have finished. Bẫy: yesterday mới dùng quá khứ đơn."),
    q("Have you ever ___ to Singapore?", ["go", "went", "been", "going"], 2, "Have you ever been to...? hỏi trải nghiệm từng đến nơi nào."),
    q("She has worked here ___ 2022.", ["for", "since", "from", "until"], 1, "since + mốc thời gian (2022); for + khoảng thời gian."),
  ],
  "present-perfect-continuous": [
    q("It ___ since early morning.", ["rains", "has been raining", "rain", "is rain"], 1, "since + quá trình kéo dài tới hiện tại → has been raining."),
    q("They ___ on this project for three months.", ["have been working", "works", "worked yesterday", "are work"], 0, "for three months nhấn quá trình → have been working."),
    q("Why are you tired? I ___ all day.", ["have been studying", "study yesterday", "studies", "am study"], 0, "Kết quả hiện tại (mệt) do quá trình vừa diễn ra → have been studying."),
  ],
  "past-simple": [
    q("The company ___ a new branch last year.", ["opens", "opened", "has open", "opening"], 1, "last year là mốc quá khứ xác định → opened."),
    q("Did you ___ the email yesterday?", ["sent", "send", "sends", "sending"], 1, "Did + V gốc: Did you send...?"),
    q("She ___ to the office because she was sick.", ["did not go", "does not went", "not go", "goes not"], 0, "Phủ định quá khứ: did not + V gốc."),
  ],
  "past-continuous": [
    q("At eight last night, I ___ dinner.", ["cook", "was cooking", "cooks", "have cook"], 1, "Mốc giờ cụ thể trong quá khứ, hành động đang diễn ra → was cooking."),
    q("While she ___ , the phone rang.", ["was presenting", "presents", "present", "has present"], 0, "While + quá khứ tiếp diễn (nền), quá khứ đơn (sự việc chen vào)."),
    q("They ___ when the manager arrived.", ["were discussing", "discuss", "discusses", "are discuss"], 0, "Hành động đang diễn ra khi việc khác xảy ra → were discussing."),
  ],
  "past-perfect": [
    q("The meeting had started before we ___ .", ["arrive", "arrived", "arrives", "arriving"], 1, "Việc xảy ra trước dùng had + V3, việc sau dùng quá khứ đơn arrived."),
    q("She was hungry because she ___ lunch.", ["has not eaten", "had not eaten", "does not eat", "not eat"], 1, "Lý do xảy ra trước trạng thái quá khứ → had not eaten."),
    q("By the time he called, I ___ the report.", ["had finished", "finish", "finishes", "am finishing"], 0, "By the time + quá khứ đơn → vế chính had + V3."),
  ],
  "past-perfect-continuous": [
    q("He was tired because he ___ all night.", ["had been working", "works", "work", "is working now"], 0, "Quá trình kéo dài trước một mốc quá khứ → had been working."),
    q("They ___ for two hours when the rain stopped.", ["had been waiting", "waits", "wait yesterday", "are wait"], 0, "for two hours + mốc quá khứ → had been waiting."),
    q("Her eyes were red because she ___ .", ["had been crying", "cries", "cry", "is cry"], 0, "Dấu hiệu hiện tại trong quá khứ do quá trình trước đó → had been crying."),
  ],
  "future-simple": [
    q("I ___ you the file this afternoon, I promise.", ["send", "will send", "sends", "sent"], 1, "Lời hứa/quyết định tức thì → will send."),
    q("The train ___ at six tomorrow morning.", ["leaves", "will leaves", "leaving", "left"], 0, "Lịch trình cố định dùng hiện tại đơn leaves dù nói tương lai — bẫy hay gặp."),
    q("Watch out! You ___ the glass.", ["drop", "are going to drop", "drops", "dropped"], 1, "Dự đoán dựa trên dấu hiệu hiện tại → be going to."),
  ],
  "future-continuous": [
    q("At this time tomorrow, we ___ to Da Nang.", ["fly", "will be flying", "flies", "flew"], 1, "Mốc giờ cụ thể trong tương lai, hành động đang diễn ra → will be flying."),
    q("She ___ in a meeting at three, so call her later.", ["will be", "is be", "be", "was be"], 0, "will be + trạng thái tại mốc tương lai."),
    q("This time next week, they ___ on the beach.", ["will be relaxing", "relaxes", "relax yesterday", "are relax"], 0, "this time next week là dấu hiệu tương lai tiếp diễn."),
  ],
  "future-perfect": [
    q("By Friday, we ___ the project.", ["will have finished", "finish", "finishes", "finished yesterday"], 0, "By + mốc tương lai, việc hoàn thành trước mốc đó → will have finished."),
    q("By 2030, she ___ here for ten years.", ["will have worked", "works", "worked", "is work"], 0, "Tính tới mốc tương lai 2030 → will have worked."),
    q("The store ___ by the time we arrive.", ["will have closed", "closes yesterday", "close", "closing"], 0, "Việc đóng cửa xong trước lúc ta đến → will have closed."),
  ],
  "future-perfect-continuous": [
    q("By June, I ___ English for two years.", ["will have been learning", "learn", "learns", "learned yesterday"], 0, "By + mốc tương lai + for + khoảng thời gian nhấn quá trình → will have been learning."),
    q("At midnight, she ___ for twelve hours.", ["will have been working", "works", "work", "is work"], 0, "Quá trình kéo dài tới mốc tương lai → will have been working."),
    q("By the end of the month, they ___ the house for a year.", ["will have been building", "builds", "build yesterday", "are build"], 0, "Nhấn độ dài quá trình tới cuối tháng → will have been building."),
  ],
};

const tr = (vi: string, sample: string, hint: string): TranslationItem => ({ vi, sample, hint });

export const EXTRA_TENSE_TRANSLATIONS: Record<string, TranslationItem[]> = {
  "present-simple": [
    tr("Đội của chúng tôi họp vào mỗi thứ Hai.", "Our team meets every Monday.", "Chủ ngữ số ít + V-s; every Monday."),
    tr("Cô ấy không uống cà phê vào buổi tối.", "She does not drink coffee in the evening.", "does not + V gốc."),
  ],
  "present-continuous": [
    tr("Khách hàng đang chờ ở sảnh.", "The clients are waiting in the lobby.", "are + V-ing."),
    tr("Tuần này tôi đang làm một chiến dịch mới.", "I am working on a new campaign this week.", "am working on something."),
  ],
  "present-perfect": [
    tr("Chúng tôi đã hoàn thành báo cáo rồi.", "We have already finished the report.", "have + V3; already đứng giữa."),
    tr("Bạn đã từng đến Singapore chưa?", "Have you ever been to Singapore?", "Have you ever been to...?"),
  ],
  "present-perfect-continuous": [
    tr("Trời đã mưa từ sáng sớm.", "It has been raining since early morning.", "has been + V-ing; since + mốc."),
    tr("Họ đã làm dự án này được ba tháng.", "They have been working on this project for three months.", "for + khoảng thời gian."),
  ],
  "past-simple": [
    tr("Công ty đã mở chi nhánh mới năm ngoái.", "The company opened a new branch last year.", "opened; last year."),
    tr("Hôm qua bạn có gửi email không?", "Did you send the email yesterday?", "Did + V gốc."),
  ],
  "past-continuous": [
    tr("Lúc tám giờ tối qua, tôi đang nấu bữa tối.", "At eight last night, I was cooking dinner.", "was + V-ing."),
    tr("Trong lúc cô ấy đang thuyết trình, điện thoại reo.", "While she was presenting, the phone rang.", "While + tiếp diễn, vế sau quá khứ đơn."),
  ],
  "past-perfect": [
    tr("Cuộc họp đã bắt đầu trước khi chúng tôi đến.", "The meeting had started before we arrived.", "had + V3 cho việc trước."),
    tr("Cô ấy đói vì chưa ăn trưa.", "She was hungry because she had not eaten lunch.", "had not + V3."),
  ],
  "past-perfect-continuous": [
    tr("Anh ấy mệt vì đã làm việc cả đêm.", "He was tired because he had been working all night.", "had been + V-ing."),
    tr("Họ đã chờ hai tiếng khi mưa tạnh.", "They had been waiting for two hours when the rain stopped.", "had been waiting for..."),
  ],
  "future-simple": [
    tr("Tôi hứa sẽ gửi file cho bạn chiều nay.", "I will send you the file this afternoon.", "will + V gốc; lời hứa."),
    tr("Cẩn thận! Bạn sắp làm rơi cái ly.", "Watch out! You are going to drop the glass.", "be going to cho dự đoán có dấu hiệu."),
  ],
  "future-continuous": [
    tr("Giờ này ngày mai, chúng ta sẽ đang bay đi Đà Nẵng.", "At this time tomorrow, we will be flying to Da Nang.", "will be + V-ing."),
    tr("Tuần tới giờ này, họ sẽ đang thư giãn trên bãi biển.", "This time next week, they will be relaxing on the beach.", "this time next week."),
  ],
  "future-perfect": [
    tr("Trước thứ Sáu, chúng ta sẽ hoàn thành dự án.", "By Friday, we will have finished the project.", "will have + V3."),
    tr("Cửa hàng sẽ đóng cửa trước khi chúng ta đến.", "The store will have closed by the time we arrive.", "by the time + hiện tại đơn."),
  ],
  "future-perfect-continuous": [
    tr("Đến tháng Sáu, tôi sẽ học tiếng Anh được hai năm.", "By June, I will have been learning English for two years.", "will have been + V-ing."),
    tr("Đến nửa đêm, cô ấy sẽ làm việc được mười hai tiếng.", "At midnight, she will have been working for twelve hours.", "for + khoảng thời gian."),
  ],
};

// Mẫu câu nền tảng bổ sung.
export const EXTRA_PATTERNS: SentencePattern[] = [
  {
    id: "can-ability",
    pattern: "S + can/could + V",
    vi: "Nói khả năng hoặc lời nhờ lịch sự: can (hiện tại), could (lịch sự hơn).",
    example: "Could you send me the file?",
    exampleVi: "Bạn gửi file cho tôi được không?",
    build: { words: ["the file", "Could you", "send me"], answer: "Could you send me the file?" },
  },
  {
    id: "comparative",
    pattern: "S + be + tính từ-er/more + than",
    vi: "So sánh hơn: tính từ ngắn thêm -er, tính từ dài dùng more.",
    example: "This room is larger than that one.",
    exampleVi: "Phòng này lớn hơn phòng kia.",
    build: { words: ["larger than", "This room is", "that one"], answer: "This room is larger than that one." },
  },
  {
    id: "passive-basic",
    pattern: "S + be + V3 (+ by ...)",
    vi: "Câu bị động cơ bản: nhấn vào vật/việc được làm, không rõ người làm.",
    example: "The report was sent yesterday.",
    exampleVi: "Báo cáo đã được gửi hôm qua.",
    build: { words: ["was sent", "The report", "yesterday"], answer: "The report was sent yesterday." },
  },
  {
    id: "how-much-many",
    pattern: "How much/many + danh từ + ...?",
    vi: "Hỏi giá/số lượng: much với danh từ không đếm được, many với đếm được.",
    example: "How many people are coming?",
    exampleVi: "Có bao nhiêu người sẽ đến?",
    build: { words: ["are coming", "How many people"], answer: "How many people are coming?" },
  },
  {
    id: "used-to",
    pattern: "S + used to + V",
    vi: "Thói quen/trạng thái trong quá khứ nay không còn nữa.",
    example: "She used to work in a bank.",
    exampleVi: "Trước đây cô ấy từng làm ở ngân hàng.",
    build: { words: ["used to work", "She", "in a bank"], answer: "She used to work in a bank." },
  },
  {
    id: "enough-to",
    pattern: "S + be + tính từ + enough + to V",
    vi: "Đủ ... để làm gì: enough đứng sau tính từ.",
    example: "The room is large enough to hold fifty people.",
    exampleVi: "Phòng đủ lớn để chứa năm mươi người.",
    build: { words: ["large enough", "The room is", "to hold fifty people"], answer: "The room is large enough to hold fifty people." },
  },
];

// Audio thu riêng cho từng bài nghe bổ sung (nhiều giọng Anh-Mỹ/Anh-Anh/Úc/Ireland).
import audio_p1g4 from "./assets/p1g4.mp3";
import audio_p1g5 from "./assets/p1g5.mp3";
import audio_p1g6 from "./assets/p1g6.mp3";
import audio_p2g5 from "./assets/p2g5.mp3";
import audio_p2g6 from "./assets/p2g6.mp3";
import audio_p2g7 from "./assets/p2g7.mp3";
import audio_p2g8 from "./assets/p2g8.mp3";
import audio_p2g9 from "./assets/p2g9.mp3";
import audio_p2g10 from "./assets/p2g10.mp3";
import audio_p2g11 from "./assets/p2g11.mp3";
import audio_p2g12 from "./assets/p2g12.mp3";
import audio_p2g13 from "./assets/p2g13.mp3";
import audio_p2g14 from "./assets/p2g14.mp3";
import audio_p2g15 from "./assets/p2g15.mp3";
import audio_p2g16 from "./assets/p2g16.mp3";
import audio_p2g17 from "./assets/p2g17.mp3";
import audio_p2g18 from "./assets/p2g18.mp3";
import audio_p2g19 from "./assets/p2g19.mp3";
import audio_p2g20 from "./assets/p2g20.mp3";
import audio_p2g21 from "./assets/p2g21.mp3";
import audio_p2g22 from "./assets/p2g22.mp3";
import audio_p2g23 from "./assets/p2g23.mp3";
import audio_p2g24 from "./assets/p2g24.mp3";
import audio_p2g25 from "./assets/p2g25.mp3";
import audio_p3g2 from "./assets/p3g2.mp3";
import audio_p3g3 from "./assets/p3g3.mp3";
import audio_p3g4 from "./assets/p3g4.mp3";
import audio_p3g5 from "./assets/p3g5.mp3";
import audio_p3g6 from "./assets/p3g6.mp3";
import audio_p3g7 from "./assets/p3g7.mp3";
import audio_p3g8 from "./assets/p3g8.mp3";
import audio_p3g9 from "./assets/p3g9.mp3";
import audio_p3g10 from "./assets/p3g10.mp3";
import audio_p3g11 from "./assets/p3g11.mp3";
import audio_p3g12 from "./assets/p3g12.mp3";
import audio_p3g13 from "./assets/p3g13.mp3";
import audio_p4g2 from "./assets/p4g2.mp3";
import audio_p4g3 from "./assets/p4g3.mp3";
import audio_p4g4 from "./assets/p4g4.mp3";
import audio_p4g5 from "./assets/p4g5.mp3";
import audio_p4g6 from "./assets/p4g6.mp3";
import audio_p4g7 from "./assets/p4g7.mp3";
import audio_p4g8 from "./assets/p4g8.mp3";
import audio_p4g9 from "./assets/p4g9.mp3";
import audio_p4g10 from "./assets/p4g10.mp3";
import audio_d9 from "./assets/d9.mp3";
import audio_d10 from "./assets/d10.mp3";
import audio_d11 from "./assets/d11.mp3";
import audio_d12 from "./assets/d12.mp3";
import audio_d13 from "./assets/d13.mp3";
import audio_d14 from "./assets/d14.mp3";
import audio_d15 from "./assets/d15.mp3";
import audio_d16 from "./assets/d16.mp3";

const AUDIO: Record<string, string> = {
  p1g4: audio_p1g4,
  p1g5: audio_p1g5,
  p1g6: audio_p1g6,
  p2g5: audio_p2g5,
  p2g6: audio_p2g6,
  p2g7: audio_p2g7,
  p2g8: audio_p2g8,
  p2g9: audio_p2g9,
  p2g10: audio_p2g10,
  p2g11: audio_p2g11,
  p2g12: audio_p2g12,
  p2g13: audio_p2g13,
  p2g14: audio_p2g14,
  p2g15: audio_p2g15,
  p2g16: audio_p2g16,
  p2g17: audio_p2g17,
  p2g18: audio_p2g18,
  p2g19: audio_p2g19,
  p2g20: audio_p2g20,
  p2g21: audio_p2g21,
  p2g22: audio_p2g22,
  p2g23: audio_p2g23,
  p2g24: audio_p2g24,
  p2g25: audio_p2g25,
  p3g2: audio_p3g2,
  p3g3: audio_p3g3,
  p3g4: audio_p3g4,
  p3g5: audio_p3g5,
  p3g6: audio_p3g6,
  p3g7: audio_p3g7,
  p3g8: audio_p3g8,
  p3g9: audio_p3g9,
  p3g10: audio_p3g10,
  p3g11: audio_p3g11,
  p3g12: audio_p3g12,
  p3g13: audio_p3g13,
  p4g2: audio_p4g2,
  p4g3: audio_p4g3,
  p4g4: audio_p4g4,
  p4g5: audio_p4g5,
  p4g6: audio_p4g6,
  p4g7: audio_p4g7,
  p4g8: audio_p4g8,
  p4g9: audio_p4g9,
  p4g10: audio_p4g10,
  d9: audio_d9,
  d10: audio_d10,
  d11: audio_d11,
  d12: audio_d12,
  d13: audio_d13,
  d14: audio_d14,
  d15: audio_d15,
  d16: audio_d16,
};

for (const group of [...EXTRA_PART1, ...EXTRA_PART2, ...EXTRA_PART3, ...EXTRA_PART4]) {
  group.audio = AUDIO[group.id] ?? group.audio;
}
for (const item of EXTRA_DICTATION) {
  item.audio = AUDIO[item.id] ?? item.audio;
}

