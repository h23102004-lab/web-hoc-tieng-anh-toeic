// Ngân hàng Part 1-7 đợt 2 — biên soạn mới 100% theo dạng bài TOEIC thật,
// ảnh người thật đa bối cảnh, audio TTS nhiều accent (Mỹ/Anh/Úc/Canada/Ireland).
import type { Mcq, PartGroup } from "./data";
import photo_airport from "./assets/photo-airport.jpg";
import photo_bus from "./assets/photo-bus.jpg";
import photo_cafe from "./assets/photo-cafe.jpg";
import photo_hospital from "./assets/photo-hospital.jpg";
import photo_hotel from "./assets/photo-hotel.jpg";
import photo_kitchen from "./assets/photo-kitchen.jpg";
import photo_library from "./assets/photo-library.jpg";
import photo_meeting from "./assets/photo-meeting.jpg";
import photo_office from "./assets/photo-office.jpg";
import photo_painting from "./assets/photo-painting.jpg";
import photo_park from "./assets/photo-park.jpg";
import photo_restaurant from "./assets/photo-restaurant.jpg";
import photo_school from "./assets/photo-school.jpg";
import photo_shopping from "./assets/photo-shopping.jpg";
import photo_station from "./assets/photo-station.jpg";
import photo_street from "./assets/photo-street.jpg";
import photo_supermarket from "./assets/photo-supermarket.jpg";
import photo_warehouse from "./assets/photo-warehouse.jpg";
import audio_p1x1 from "./assets/p1x1.mp3";
import audio_p1x2 from "./assets/p1x2.mp3";
import audio_p1x3 from "./assets/p1x3.mp3";
import audio_p1x4 from "./assets/p1x4.mp3";
import audio_p1x5 from "./assets/p1x5.mp3";
import audio_p1x6 from "./assets/p1x6.mp3";
import audio_p1x7 from "./assets/p1x7.mp3";
import audio_p1x8 from "./assets/p1x8.mp3";
import audio_p1x9 from "./assets/p1x9.mp3";
import audio_p1x10 from "./assets/p1x10.mp3";
import audio_p1x11 from "./assets/p1x11.mp3";
import audio_p1x12 from "./assets/p1x12.mp3";
import audio_p2x1 from "./assets/p2x1.mp3";
import audio_p2x2 from "./assets/p2x2.mp3";
import audio_p2x3 from "./assets/p2x3.mp3";
import audio_p2x4 from "./assets/p2x4.mp3";
import audio_p2x5 from "./assets/p2x5.mp3";
import audio_p2x6 from "./assets/p2x6.mp3";
import audio_p2x7 from "./assets/p2x7.mp3";
import audio_p2x8 from "./assets/p2x8.mp3";
import audio_p2x9 from "./assets/p2x9.mp3";
import audio_p2x10 from "./assets/p2x10.mp3";
import audio_p2x11 from "./assets/p2x11.mp3";
import audio_p2x12 from "./assets/p2x12.mp3";
import audio_p2x13 from "./assets/p2x13.mp3";
import audio_p2x14 from "./assets/p2x14.mp3";
import audio_p2x15 from "./assets/p2x15.mp3";
import audio_p3x1 from "./assets/p3x1.mp3";
import audio_p3x2 from "./assets/p3x2.mp3";
import audio_p3x3 from "./assets/p3x3.mp3";
import audio_p4x1 from "./assets/p4x1.mp3";
import audio_p4x2 from "./assets/p4x2.mp3";
import audio_p4x3 from "./assets/p4x3.mp3";

const q = (text: string, options: string[], answer: number, explain: string): Mcq => ({
  q: text, options, answer, explain,
});

export const BANK2_PART1: PartGroup[] = [
  { id: "p1x1", image: photo_restaurant, imageAlt: "Ảnh thật nhà hàng: nhân viên phục vụ bưng nhiều đĩa thức ăn qua phòng ăn", audio: audio_p1x1,
    transcript: "A. A waiter is carrying plates of food. B. Some customers are reading menus at a table. C. A chef is cooking in the kitchen. D. The tables have been cleared away.",
    questions: [q("Choose the statement that best describes the picture.", ["A waiter is carrying plates of food.", "Some customers are reading menus at a table.", "A chef is cooking in the kitchen.", "The tables have been cleared away."], 0, "Nhân viên phục vụ đang bưng các đĩa thức ăn. Bẫy: không thấy khách đọc thực đơn, đầu bếp nấu ăn hay bàn đã dọn.")] },
  { id: "p1x2", image: photo_street, imageAlt: "Ảnh thật đường phố: nhiều người đi bộ qua vạch sang đường ở ngã tư thành phố", audio: audio_p1x2,
    transcript: "A. Cars are parked along both sides of the street. B. Pedestrians are crossing the street at a crosswalk. C. A man is riding a bicycle on the sidewalk. D. Workers are repairing the road surface.",
    questions: [q("Choose the statement that best describes the picture.", ["Cars are parked along both sides of the street.", "Pedestrians are crossing the street at a crosswalk.", "A man is riding a bicycle on the sidewalk.", "Workers are repairing the road surface."], 1, "Người đi bộ đang qua đường trên vạch sang đường. Bẫy: xe đang dừng chờ, không ai đạp xe hay sửa đường.")] },
  { id: "p1x3", image: photo_park, imageAlt: "Ảnh thật công viên: người phụ nữ chạy bộ trên lối đi rợp bóng cây", audio: audio_p1x3,
    transcript: "A. A woman is riding a bicycle through the park. B. Children are playing on the grass. C. A woman is jogging along a tree-lined path. D. Some people are having a picnic under a tree.",
    questions: [q("Choose the statement that best describes the picture.", ["A woman is riding a bicycle through the park.", "Children are playing on the grass.", "A woman is jogging along a tree-lined path.", "Some people are having a picnic under a tree."], 2, "Người phụ nữ chạy bộ trên lối đi giữa hàng cây. Bẫy: không có xe đạp, trẻ em chơi hay buổi dã ngoại.")] },
  { id: "p1x4", image: photo_hospital, imageAlt: "Ảnh thật bệnh viện: bác sĩ áo trắng đứng cạnh giường nói chuyện với bệnh nhân", audio: audio_p1x4,
    transcript: "A. A doctor is talking to a patient in a hospital room. B. A nurse is pushing a wheelchair down a hall. C. The patient is leaving the hospital. D. Some visitors are waiting outside the room.",
    questions: [q("Choose the statement that best describes the picture.", ["A doctor is talking to a patient in a hospital room.", "A nurse is pushing a wheelchair down a hall.", "The patient is leaving the hospital.", "Some visitors are waiting outside the room."], 0, "Bác sĩ đứng cạnh giường trao đổi với bệnh nhân. Bẫy: không có xe lăn, bệnh nhân chưa xuất viện, không có khách thăm.")] },
  { id: "p1x5", image: photo_school, imageAlt: "Ảnh thật trường học: thầy giáo cúi xuống bàn hướng dẫn học sinh trong lớp", audio: audio_p1x5,
    transcript: "A. Students are taking an exam in silence. B. A teacher is helping a student at her desk. C. The classroom is empty. D. A student is writing on the board.",
    questions: [q("Choose the statement that best describes the picture.", ["Students are taking an exam in silence.", "A teacher is helping a student at her desk.", "The classroom is empty.", "A student is writing on the board."], 1, "Thầy giáo cúi xuống bàn hỗ trợ học sinh. Bẫy: lớp không trống, không ai viết bảng hay làm bài kiểm tra im lặng.")] },
  { id: "p1x6", image: photo_shopping, imageAlt: "Ảnh thật cửa hàng quần áo: người phụ nữ xem trang phục trên giá treo cạnh gương", audio: audio_p1x6,
    transcript: "A. A woman is paying at the checkout counter. B. Clothes are being folded on a table. C. A woman is examining clothes on a rack. D. A salesperson is wrapping a gift.",
    questions: [q("Choose the statement that best describes the picture.", ["A woman is paying at the checkout counter.", "Clothes are being folded on a table.", "A woman is examining clothes on a rack.", "A salesperson is wrapping a gift."], 2, "Người phụ nữ đang xem quần áo trên giá treo. Bẫy: không thanh toán, không gấp đồ, không gói quà.")] },
  { id: "p1x7", image: photo_bus, imageAlt: "Ảnh thật giao thông: hành khách đang lên xe buýt qua cửa mở ở trạm dừng", audio: audio_p1x7,
    transcript: "A. Passengers are getting on a bus. B. The bus is being repaired at a garage. C. A driver is checking tickets inside the bus. D. People are waiting at a train platform.",
    questions: [q("Choose the statement that best describes the picture.", ["Passengers are getting on a bus.", "The bus is being repaired at a garage.", "A driver is checking tickets inside the bus.", "People are waiting at a train platform."], 0, "Hành khách đang bước lên xe buýt. Bẫy: xe không sửa chữa, đây là trạm xe buýt không phải sân ga.")] },
  { id: "p1x8", image: photo_kitchen, imageAlt: "Ảnh thật nhà bếp: người phụ nữ nấu ăn với chảo trên bếp trong căn bếp sáng", audio: audio_p1x8,
    transcript: "A. A woman is washing dishes in the sink. B. A woman is cooking with a pan on the stove. C. Groceries have been left on the floor. D. A man is setting the dining table.",
    questions: [q("Choose the statement that best describes the picture.", ["A woman is washing dishes in the sink.", "A woman is cooking with a pan on the stove.", "Groceries have been left on the floor.", "A man is setting the dining table."], 1, "Người phụ nữ đang nấu bằng chảo trên bếp. Bẫy: cô không rửa bát, không có túi đồ dưới sàn hay người bày bàn ăn.")] },
  { id: "p1x9", image: photo_office, imageAlt: "Ảnh thật văn phòng: người phụ nữ trao tài liệu cho đồng nghiệp nam", audio: audio_p1x9,
    transcript: "A. A woman is talking on the phone. B. Some chairs have been stacked in a corner. C. A man is opening a window. D. A woman is handing a document to a colleague.",
    questions: [q("Choose the statement that best describes the picture.", ["A woman is talking on the phone.", "Some chairs have been stacked in a corner.", "A man is opening a window.", "A woman is handing a document to a colleague."], 3, "Người phụ nữ trao tài liệu cho đồng nghiệp. Bẫy vị trí/hành động: không ai nghe điện thoại, xếp ghế hay mở cửa sổ.")] },
  { id: "p1x10", image: photo_cafe, imageAlt: "Ảnh thật quán cà phê: nhân viên pha chế rót nước nóng qua phễu lọc cà phê", audio: audio_p1x10,
    transcript: "A. A barista is pouring hot water over coffee grounds. B. Customers are ordering at the counter. C. A man is wiping a table. D. Cups are being washed in the sink.",
    questions: [q("Choose the statement that best describes the picture.", ["A barista is pouring hot water over coffee grounds.", "Customers are ordering at the counter.", "A man is wiping a table.", "Cups are being washed in the sink."], 0, "Nhân viên rót nước nóng qua phễu lọc. Bẫy: không thấy khách gọi món, lau bàn hay rửa tách.")] },
  { id: "p1x11", image: photo_supermarket, imageAlt: "Ảnh thật siêu thị: người phụ nữ với tay lấy hàng trên kệ cao", audio: audio_p1x11,
    transcript: "A. A woman is reaching for an item on a shelf. B. A cashier is scanning groceries. C. A man is pushing a shopping cart. D. The shelves are completely empty.",
    questions: [q("Choose the statement that best describes the picture.", ["A woman is reaching for an item on a shelf.", "A cashier is scanning groceries.", "A man is pushing a shopping cart.", "The shelves are completely empty."], 0, "Người phụ nữ với tay lấy món hàng trên kệ. Bẫy: kệ đầy hàng, không có thu ngân hay xe đẩy.")] },
  { id: "p1x12", image: photo_library, imageAlt: "Ảnh thật thư viện: sinh viên ngồi học quanh bàn trước kệ sách", audio: audio_p1x12,
    transcript: "A. Books are being returned to a shelf. B. Some students are studying at a table. C. A librarian is checking out books. D. The reading room is empty.",
    questions: [q("Choose the statement that best describes the picture.", ["Books are being returned to a shelf.", "Some students are studying at a table.", "A librarian is checking out books.", "The reading room is empty."], 1, "Sinh viên ngồi học quanh bàn. Bẫy: không ai trả sách lên kệ hay làm thủ tục mượn, phòng đọc không trống.")] },
];

export const BANK2_PART2: PartGroup[] = [
  { id: "p2x1", audio: audio_p2x1, transcript: "How often do you visit the branch office? A. About twice a month. B. It is near the station. C. Yes, I visited it yesterday.",
    questions: [q("How often do you visit the branch office?", ["About twice a month.", "It is near the station.", "Yes, I visited it yesterday."], 0, "How often hỏi tần suất → khoảng hai lần/tháng. Bẫy: địa điểm và quá khứ.")] },
  { id: "p2x2", audio: audio_p2x2, transcript: "Who approved the budget for this project? A. It was approved last Friday. B. The finance director did. C. In the meeting room.",
    questions: [q("Who approved the budget for this project?", ["It was approved last Friday.", "The finance director did.", "In the meeting room."], 1, "Who hỏi người phê duyệt → giám đốc tài chính. Bẫy thời gian/nơi chốn.")] },
  { id: "p2x3", audio: audio_p2x3, transcript: "Could you send me the updated price list? A. The prices went up last month. B. Yes, I sent the old one. C. Sure, I will email it this afternoon.",
    questions: [q("Could you send me the updated price list?", ["The prices went up last month.", "Yes, I sent the old one.", "Sure, I will email it this afternoon."], 2, "Lời nhờ gửi bảng giá cập nhật → đồng ý gửi chiều nay.")] },
  { id: "p2x4", audio: audio_p2x4, transcript: "Why is the workshop postponed until May? A. Because the trainer is unavailable in April. B. At the training center downtown. C. It starts at nine in the morning.",
    questions: [q("Why is the workshop postponed until May?", ["Because the trainer is unavailable in April.", "At the training center downtown.", "It starts at nine in the morning."], 0, "Why hỏi lý do hoãn → giảng viên bận tháng Tư.")] },
  { id: "p2x5", audio: audio_p2x5, transcript: "Have you booked a hotel for the conference yet? A. The conference was very useful. B. Not yet, I am comparing prices online. C. Yes, the hotel is near the airport.",
    questions: [q("Have you booked a hotel for the conference yet?", ["The conference was very useful.", "Not yet, I am comparing prices online.", "Yes, the hotel is near the airport."], 1, "Have you... yet? → Not yet + đang so giá. Bẫy lặp hotel/conference.")] },
  { id: "p2x6", audio: audio_p2x6, transcript: "Which department handles customer complaints? A. Complaints increased this year. B. By email or by phone. C. The customer service team does.",
    questions: [q("Which department handles customer complaints?", ["Complaints increased this year.", "By email or by phone.", "The customer service team does."], 2, "Which department hỏi bộ phận phụ trách → đội chăm sóc khách hàng.")] },
  { id: "p2x7", audio: audio_p2x7, transcript: "The new software is easier to use than the old one. A. I agree, the training took only an hour. B. The software company is in Canada. C. Yes, I used the old one.",
    questions: [q("The new software is easier to use than the old one.", ["I agree, the training took only an hour.", "The software company is in Canada.", "Yes, I used the old one."], 0, "Câu nhận xét → đồng ý kèm chi tiết đào tạo ngắn.")] },
  { id: "p2x8", audio: audio_p2x8, transcript: "When will the results be announced? A. In the main hall. B. By email next Monday morning. C. The results were surprising.",
    questions: [q("When will the results be announced?", ["In the main hall.", "By email next Monday morning.", "The results were surprising."], 1, "When hỏi thời điểm công bố → sáng thứ Hai tới qua email.")] },
  { id: "p2x9", audio: audio_p2x9, transcript: "Would you prefer a window seat or an aisle seat? A. Yes, I would. B. The flight leaves at noon. C. An aisle seat, please.",
    questions: [q("Would you prefer a window seat or an aisle seat?", ["Yes, I would.", "The flight leaves at noon.", "An aisle seat, please."], 2, "Câu hỏi lựa chọn or → chọn ghế lối đi. Yes, I would là bẫy.")] },
  { id: "p2x10", audio: audio_p2x10, transcript: "How much time do we have before the presentation? A. About twenty minutes. B. It is about the new product. C. At two o'clock.",
    questions: [q("How much time do we have before the presentation?", ["About twenty minutes.", "It is about the new product.", "At two o'clock."], 0, "How much time hỏi khoảng thời gian còn lại → 20 phút.")] },
  { id: "p2x11", audio: audio_p2x11, transcript: "Is the report ready for the director? A. The director is in a meeting. B. Almost, I just need to check the figures. C. Yes, the report is twenty pages.",
    questions: [q("Is the report ready for the director?", ["The director is in a meeting.", "Almost, I just need to check the figures.", "Yes, the report is twenty pages."], 1, "Câu hỏi sẵn sàng chưa → gần xong, cần kiểm tra số liệu.")] },
  { id: "p2x12", audio: audio_p2x12, transcript: "Where should I park my car during the event? A. The event starts at seven. B. Parking is free on weekends. C. In the lot behind the building.",
    questions: [q("Where should I park my car during the event?", ["The event starts at seven.", "Parking is free on weekends.", "In the lot behind the building."], 2, "Where hỏi nơi đỗ xe → bãi sau tòa nhà.")] },
  { id: "p2x13", audio: audio_p2x13, transcript: "What did the manager say about the schedule? A. She wants us to finish by Thursday. B. The schedule is on the wall. C. At the staff meeting.",
    questions: [q("What did the manager say about the schedule?", ["She wants us to finish by Thursday.", "The schedule is on the wall.", "At the staff meeting."], 0, "What did... say hỏi nội dung → hoàn thành trước thứ Năm.")] },
  { id: "p2x14", audio: audio_p2x14, transcript: "Aren't you attending the seminar tomorrow? A. Yes, the seminar is tomorrow. B. No, I have to visit a client instead. C. The seminar room is large.",
    questions: [q("Aren't you attending the seminar tomorrow?", ["Yes, the seminar is tomorrow.", "No, I have to visit a client instead.", "The seminar room is large."], 1, "Câu hỏi phủ định → No + lý do thay thế.")] },
  { id: "p2x15", audio: audio_p2x15, transcript: "How can I get to the exhibition center from here? A. The exhibition opens next week. B. It is a large building. C. Take the subway to Central Station and walk five minutes.",
    questions: [q("How can I get to the exhibition center from here?", ["The exhibition opens next week.", "It is a large building.", "Take the subway to Central Station and walk five minutes."], 2, "How can I get to... hỏi đường → tàu điện ngầm rồi đi bộ.")] },
];

export const BANK2_PART3: PartGroup[] = [
  { id: "p3x1", audio: audio_p3x1, transcript: "Woman: Excuse me, does this bus go to the university? Man: No, this one goes downtown. You need the number twelve bus from the stop across the street. Woman: How often does it come? Man: Every fifteen minutes. The next one should arrive in about five minutes.", questions: [q("Where does the woman want to go?", ["Downtown", "The university", "The airport", "Across the street"], 1, "Cô hỏi xe có tới trường đại học không."), q("Which bus should she take?", ["Number two", "Number twelve", "Number fifteen", "Number five"], 1, "Xe số 12 ở trạm bên kia đường. Bẫy số 15 phút và 5 phút."), q("When will the next bus arrive?", ["In about five minutes", "In fifteen minutes", "At noon", "Tomorrow morning"], 0, "Chuyến tiếp theo khoảng năm phút nữa.")] },
  { id: "p3x2", audio: audio_p3x2, transcript: "Man: I would like to reserve a table for six people this Friday evening. Woman: Certainly. We have a table available at seven or at eight thirty. Man: Seven is better, since some guests have a flight later that night. Woman: All right, a table for six at seven. May I have your name and phone number?", questions: [q("What is the man doing?", ["Ordering food to take away", "Reserving a table", "Asking about a job", "Paying a bill"], 1, "Anh đặt bàn cho sáu người tối thứ Sáu."), q("Why does he choose seven o'clock?", ["The restaurant closes early", "Some guests have a flight later", "The food is cheaper then", "Eight thirty is fully booked"], 1, "Một số khách có chuyến bay muộn hơn tối đó."), q("What does the woman ask for next?", ["His credit card", "His name and phone number", "A deposit", "The menu"], 1, "Cô hỏi tên và số điện thoại để giữ bàn.")] },
  { id: "p3x3", audio: audio_p3x3, transcript: "Woman: Our team needs a larger office by September. The new hires start then. Man: There is a space on the fourth floor, but it needs new carpet and paint. Woman: How long would the renovation take? Man: About three weeks, so if we sign the lease this month, it will be ready in time.", questions: [q("Why does the team need a larger office?", ["New employees are starting", "The rent is increasing", "The building is closing", "Clients visit often"], 0, "Nhân viên mới bắt đầu vào tháng Chín."), q("What does the fourth-floor space need?", ["New windows", "Carpet and paint", "More desks", "A larger door"], 1, "Không gian tầng bốn cần thảm và sơn mới."), q("How long will the renovation take?", ["Three days", "About three weeks", "One month", "Until September"], 1, "Cải tạo khoảng ba tuần.")] },
];

export const BANK2_PART4: PartGroup[] = [
  { id: "p4x1", audio: audio_p4x1, transcript: "Good morning, passengers. Due to heavy rain, trains on the green line are running about twenty minutes late. If you are traveling to the airport, please use the express bus from platform three. We apologize for the inconvenience and will update you again in thirty minutes.", questions: [q("Why are the trains delayed?", ["Heavy rain", "A power failure", "Construction work", "A strike"], 0, "Mưa lớn khiến tàu tuyến xanh chậm khoảng 20 phút."), q("What should airport passengers do?", ["Wait on platform one", "Take the express bus from platform three", "Call a taxi", "Change to the red line"], 1, "Hành khách đi sân bay dùng xe buýt nhanh ở sân ga 3."), q("When will the next update be given?", ["In ten minutes", "In twenty minutes", "In thirty minutes", "Tomorrow"], 2, "Thông báo tiếp theo sau 30 phút.")] },
  { id: "p4x2", audio: audio_p4x2, transcript: "Welcome to the annual design conference. Registration begins at eight in the lobby, and the first session starts at nine in Hall A. Please pick up your name badge and program at the welcome desk. Lunch will be served on the second floor at twelve thirty.", questions: [q("Where does registration take place?", ["In Hall A", "In the lobby", "On the second floor", "At the welcome desk only"], 1, "Đăng ký bắt đầu lúc 8 giờ ở sảnh."), q("What should attendees pick up?", ["A name badge and program", "A lunch ticket", "A conference bag", "A parking pass"], 0, "Nhận thẻ tên và chương trình ở bàn đón tiếp."), q("When is lunch served?", ["At nine", "At twelve", "At twelve thirty", "At one"], 2, "Bữa trưa phục vụ 12:30 ở tầng hai.")] },
  { id: "p4x3", audio: audio_p4x3, transcript: "Attention shoppers. Our store will close early today at six o'clock for inventory. Tomorrow we will reopen at nine with discounts of up to thirty percent on selected electronics. Thank you for shopping with us, and we look forward to seeing you tomorrow.", questions: [q("Why will the store close early today?", ["For a holiday", "For inventory", "For repairs", "For a staff party"], 1, "Cửa hàng đóng sớm để kiểm kê hàng."), q("What time does it reopen tomorrow?", ["At six", "At eight", "At nine", "At ten"], 2, "Ngày mai mở lại lúc 9 giờ."), q("What will be discounted tomorrow?", ["Clothing", "Selected electronics", "Furniture", "Groceries"], 1, "Giảm tới 30% một số đồ điện tử.")] },
];

export const BANK2_PART5: PartGroup[] = [
  { id: "p5x1", questions: [q("The marketing team will ___ a new campaign next month.", ["launch", "launches", "launched", "launching"], 0, "will + động từ nguyên mẫu: launch a campaign.")] },
  { id: "p5x2", questions: [q("Please submit the form ___ Friday afternoon.", ["by", "until", "since", "from"], 0, "by + mốc thời gian = trước/trước lúc đó.")] },
  { id: "p5x3", questions: [q("The new logo was designed ___ an outside agency.", ["by", "with", "for", "to"], 0, "Câu bị động: was designed by + tác nhân thực hiện.")] },
  { id: "p5x4", questions: [q("Ms. Chen is responsible ___ training new employees.", ["for", "of", "with", "about"], 0, "be responsible for + V-ing.")] },
  { id: "p5x5", questions: [q("The meeting has been moved ___ Tuesday to Thursday.", ["from", "since", "between", "during"], 0, "move from A to B: dời từ... sang...")] },
  { id: "p5x6", questions: [q("Sales increased ___ ten percent last quarter.", ["by", "to", "with", "for"], 0, "increase by + mức tăng.")] },
  { id: "p5x7", questions: [q("Applicants must have at least three years of ___ in sales.", ["experience", "experienced", "experiences", "experiencing"], 0, "experience không đếm được khi chỉ kinh nghiệm.")] },
  { id: "p5x8", questions: [q("The new policy will take ___ on January first.", ["effect", "affect", "effective", "effort"], 0, "take effect = có hiệu lực.")] },
  { id: "p5x9", questions: [q("___ the rain, the outdoor event continued as planned.", ["Despite", "Although", "Because", "Unless"], 0, "Despite + danh từ/cụm danh từ.")] },
  { id: "p5x10", questions: [q("The manager asked us ___ the documents before the meeting.", ["to review", "review", "reviewed", "reviews"], 0, "ask somebody to do something.")] },
  { id: "p5x11", questions: [q("This printer is ___ than the one in the other office.", ["faster", "fast", "fastest", "fastly"], 0, "So sánh hơn với than: faster.")] },
  { id: "p5x12", questions: [q("All employees are required ___ the safety training.", ["to attend", "attend", "attending", "attended"], 0, "be required to do something.")] },
  { id: "p5x13", questions: [q("The package should arrive ___ three business days.", ["within", "among", "throughout", "beside"], 0, "within + khoảng thời gian = trong vòng.")] },
  { id: "p5x14", questions: [q("She spoke ___ during the presentation so everyone could hear.", ["clearly", "clear", "clarity", "clearer"], 0, "Trạng từ bổ nghĩa động từ spoke.")] },
  { id: "p5x15", questions: [q("The company plans to hire fifty ___ workers this year.", ["additional", "addition", "additionally", "add"], 0, "Tính từ additional bổ nghĩa workers.")] },
  { id: "p5x16", questions: [q("___ you have any questions, please contact the support team.", ["If", "Unless", "Despite", "Whether"], 0, "Câu điều kiện If... please contact...")] },
  { id: "p5x17", questions: [q("The documents must be signed ___ they are sent to the client.", ["before", "until", "since", "while"], 0, "before + mệnh đề: trước khi gửi.")] },
  { id: "p5x18", questions: [q("Our office is located ___ the fifth floor of the building.", ["on", "in", "at", "by"], 0, "on the fifth floor: ở tầng năm.")] },
  { id: "p5x19", questions: [q("The director was pleased ___ the results of the survey.", ["with", "of", "for", "about to"], 0, "be pleased with something.")] },
  { id: "p5x20", questions: [q("Please let me know ___ you can attend the workshop.", ["whether", "despite", "unless", "whereas"], 0, "let me know whether... = cho biết liệu có...")] },
];

export const BANK2_PART6: PartGroup[] = [
  { id: "p6x1", passage: "Dear Ms. Rivera,\nThank you for your interest in our training program. The next session begins on March 3 and runs for four weeks. Classes meet every Tuesday and Thursday evening. ___ (1) To reserve your seat, please complete the attached form and return it by February 20. ___ (2) We look forward to welcoming you to the program.\nSincerely,\nThe Training Team", questions: [q("Choose the best sentence for blank (1).", ["Each class lasts two hours and includes practice exercises.", "The building was constructed in 1998.", "Lunch is not provided.", "Parking permits cost extra."], 0, "Câu về thời lượng lớp nối mạch thông tin khóa học."), q("Choose the best sentence for blank (2).", ["Seats are limited, so early registration is recommended.", "The office will be closed next week.", "Please bring your passport.", "Refunds are not available."], 0, "Câu thúc giục đăng ký sớm nối trước lời kết.")] },
  { id: "p6x2", passage: "Notice to all staff:\nThe parking lot behind the main building will be closed for repairs from Monday to Wednesday. During this period, employees may park in the visitor lot on Pine Street. ___ (1) A shuttle will run between the visitor lot and the main entrance every ten minutes. ___ (2) We apologize for any inconvenience.", questions: [q("Choose the best sentence for blank (1).", ["Please display your staff permit on the dashboard.", "The cafeteria menu has changed.", "New computers arrive next month.", "Visitors must sign in at reception."], 0, "Câu về giấy phép đỗ xe nối đúng chủ đề bãi đỗ thay thế."), q("Choose the best sentence for blank (2).", ["Normal parking will resume on Thursday morning.", "The meeting has been canceled.", "Please submit your timesheets.", "The library closes at five."], 0, "Câu thông báo đỗ xe bình thường trở lại thứ Năm khép mạch.")] },
  { id: "p6x3", passage: "Welcome to Greenfield Hotel.\nOur front desk is open twenty-four hours a day. Breakfast is served in the restaurant on the ground floor from six to ten. ___ (1) Guests may also use the fitness center on the second floor at no extra charge. ___ (2) If you need anything during your stay, please dial zero from your room phone.", questions: [q("Choose the best sentence for blank (1).", ["Room service is available until eleven at night.", "Check-out time is at noon.", "The hotel was built in 1975.", "Pets are not allowed."], 0, "Câu dịch vụ phòng nối nhóm tiện ích khách sạn."), q("Choose the best sentence for blank (2).", ["Free wireless Internet is available in all rooms.", "The pool is closed in winter.", "Please keep your key card safe.", "Tours depart from the lobby."], 0, "Câu Wi-Fi miễn phí tiếp nối tiện ích trước hướng dẫn liên hệ.")] },
];

export const BANK2_PART7: PartGroup[] = [
  { id: "p7x1", passage: "MEMO\nTo: All Department Managers\nFrom: Human Resources\nSubject: Annual Performance Reviews\nPerformance reviews will take place from June 2 to June 13. Managers should schedule a thirty-minute meeting with each team member and complete the review form in the HR system before the meeting. Employees will receive a copy of their completed form by email within two days after the meeting.", questions: [q("When will performance reviews take place?", ["In May", "From June 2 to June 13", "In July", "Every Friday"], 1, "Đánh giá diễn ra 2-13/6."), q("What should managers do before the meeting?", ["Send an email to HR", "Complete the review form in the system", "Book a conference room", "Print the forms"], 1, "Hoàn thành biểu mẫu trên hệ thống HR trước buổi họp."), q("How will employees receive their form?", ["By mail", "In person", "By email within two days", "From their manager's office"], 2, "Nhận bản sao qua email trong hai ngày.")] },
  { id: "p7x2", passage: "City Library Announces Extended Hours\nStarting next month, the central library will stay open until nine in the evening on weekdays, two hours later than before. Weekend hours will remain unchanged. The change follows a survey in which many residents asked for more time to use study rooms after work. The library also plans to add evening computer classes in the fall.", questions: [q("What change will the library make?", ["Open earlier on weekends", "Stay open later on weekdays", "Close on Mondays", "Add a new branch"], 1, "Mở tới 9 giờ tối ngày thường, muộn hơn hai giờ."), q("Why is the change being made?", ["To save money", "Residents requested more study time after work", "Staff asked for longer hours", "A new building opened"], 1, "Khảo sát cho thấy người dân cần thêm thời gian học sau giờ làm."), q("What else does the library plan?", ["Evening computer classes in the fall", "A children's festival", "Free parking", "A book sale"], 0, "Thêm lớp máy tính buổi tối vào mùa thu.")] },
  { id: "p7x3", passage: "From: orders@brightoffice.example\nTo: Mr. Daniel Kim\nSubject: Your order has shipped\nDear Mr. Kim,\nYour order of two desk lamps and one office chair was shipped this morning. The package is expected to arrive on Thursday. If no one is available to receive it, the courier will leave a notice with instructions for rescheduling delivery. Thank you for shopping with Bright Office.", questions: [q("What did Mr. Kim order?", ["Two chairs and a lamp", "Two desk lamps and an office chair", "A desk and a chair", "Three lamps"], 1, "Đơn gồm hai đèn bàn và một ghế văn phòng."), q("When is the package expected?", ["This morning", "On Thursday", "Next week", "On Monday"], 1, "Dự kiến giao thứ Năm."), q("What will the courier do if no one is available?", ["Return the package", "Leave a notice with rescheduling instructions", "Call the office", "Leave it outside"], 1, "Để lại giấy báo hướng dẫn hẹn giao lại.")] },
];


export interface Part1ThemeWord { en: string; vi: string; usage: string }
export interface Part1ThemePhoto {
  image: string; imageAlt: string;
  statements: { text: string; isTrue: boolean; explain: string }[];
}
export interface Part1Theme { title: string; words: Part1ThemeWord[]; photos: Part1ThemePhoto[] }

export const PART1_THEMES: Part1Theme[] = [
  { title: "House — Nhà ở",
    words: [{ en: "counter", vi: "quầy/bàn bếp", usage: "on the counter: trên mặt quầy" }, { en: "kitchen appliances", vi: "thiết bị nhà bếp", usage: "small kitchen appliances" }, { en: "sofa / couch", vi: "ghế sô-pha", usage: "sit on the sofa" }, { en: "lamp", vi: "đèn bàn/đèn đứng", usage: "turn on the lamp" }, { en: "to clear away", vi: "dọn đi", usage: "clear away the dishes" }, { en: "to line up", vi: "xếp thành hàng", usage: "line up along the wall" }, { en: "to hang on a wall", vi: "treo trên tường", usage: "a picture hangs on the wall" }, { en: "to wipe", vi: "lau", usage: "wipe the table" }, { en: "to be stored", vi: "được cất giữ", usage: "boxes are stored in the garage" }, { en: "decorations", vi: "đồ trang trí", usage: "holiday decorations" }],
    photos: [
      { image: photo_kitchen, imageAlt: "Ảnh thật nhà bếp: người phụ nữ nấu ăn với chảo trên bếp", statements: [{ text: "A woman is cooking with a pan on the stove.", isTrue: true, explain: "Đúng: cô đang nấu bằng chảo trên bếp." }, { text: "A woman is washing dishes in the sink.", isTrue: false, explain: "Sai: cô đứng ở bếp nấu, không rửa bát ở bồn." }] },
      { image: photo_painting, imageAlt: "Ảnh thật sửa nhà: người phụ nữ đứng thang sơn tường bằng con lăn", statements: [{ text: "A woman is painting a wall with a roller.", isTrue: true, explain: "Đúng: cô dùng con lăn sơn tường trắng." }, { text: "Paint cans are stacked on a table.", isTrue: false, explain: "Sai: không thấy lon sơn xếp trên bàn." }] },
    ] },
  { title: "Workplace — Nơi làm việc",
    words: [{ en: "conference room", vi: "phòng họp", usage: "book a conference room" }, { en: "receptionist", vi: "lễ tân", usage: "ask the receptionist" }, { en: "warehouse", vi: "nhà kho", usage: "in a warehouse aisle" }, { en: "stock", vi: "hàng tồn kho", usage: "check the stock" }, { en: "chart", vi: "biểu đồ", usage: "a chart on the screen" }, { en: "blueprint", vi: "bản vẽ kỹ thuật", usage: "read a blueprint" }, { en: "to give a presentation", vi: "thuyết trình", usage: "give a presentation to clients" }, { en: "to have a meeting", vi: "họp", usage: "have a meeting at nine" }, { en: "to make a copy", vi: "photocopy", usage: "make a copy of the report" }, { en: "to sign a contract", vi: "ký hợp đồng", usage: "sign a contract with a supplier" }, { en: "to supervise", vi: "giám sát", usage: "supervise a team" }, { en: "to take inventory", vi: "kiểm kê", usage: "take inventory at month-end" }, { en: "to take a message", vi: "ghi lại lời nhắn", usage: "take a message for a colleague" }, { en: "to take notes", vi: "ghi chép", usage: "take notes during the meeting" }, { en: "assembly line", vi: "dây chuyền lắp ráp", usage: "work on an assembly line" }, { en: "business card", vi: "danh thiếp", usage: "exchange business cards" }],
    photos: [
      { image: photo_office, imageAlt: "Ảnh thật văn phòng: người phụ nữ trao tài liệu cho đồng nghiệp", statements: [{ text: "A woman is handing a document to a man.", isTrue: true, explain: "Đúng: cô trao tài liệu cho đồng nghiệp nam." }, { text: "The woman is talking on the phone.", isTrue: false, explain: "Sai: cô đang trao giấy tờ, không nghe điện thoại." }] },
      { image: photo_meeting, imageAlt: "Ảnh thật phòng họp: đồng nghiệp ngồi quanh bàn với laptop", statements: [{ text: "Several people are sitting around a table.", isTrue: true, explain: "Đúng: bốn người ngồi quanh bàn họp." }, { text: "A man is writing on the board.", isTrue: false, explain: "Sai: không ai đứng viết bảng." }] },
      { image: photo_warehouse, imageAlt: "Ảnh thật kho hàng: công nhân xử lý thùng carton giữa kệ hàng", statements: [{ text: "A worker is moving boxes in a warehouse aisle.", isTrue: true, explain: "Đúng: công nhân xử lý thùng trong lối đi kho." }, { text: "The shelves are completely empty.", isTrue: false, explain: "Sai: kệ đầy thùng hàng." }] },
    ] },
  { title: "Businesses — Cửa hàng & dịch vụ",
    words: [{ en: "checkout", vi: "quầy thanh toán", usage: "at the checkout counter" }, { en: "shopping cart", vi: "xe đẩy mua hàng", usage: "push a shopping cart" }, { en: "menu", vi: "thực đơn", usage: "read the menu" }, { en: "lobby", vi: "sảnh", usage: "in the hotel lobby" }, { en: "waiter / waitress", vi: "nhân viên phục vụ", usage: "the waiter is carrying plates" }, { en: "food vendor", vi: "người bán đồ ăn", usage: "a street food vendor" }, { en: "container", vi: "hộp/thùng chứa", usage: "a plastic container" }, { en: "to fold", vi: "gấp (quần áo)", usage: "fold the clothes" }, { en: "to try on", vi: "thử (quần áo)", usage: "try on a jacket" }, { en: "to repair", vi: "sửa chữa", usage: "repair the machine" }, { en: "to mix ingredients", vi: "trộn nguyên liệu", usage: "mix the ingredients in a bowl" }, { en: "rack", vi: "giá treo", usage: "clothes on a rack" }],
    photos: [
      { image: photo_shopping, imageAlt: "Ảnh thật cửa hàng quần áo: người phụ nữ xem trang phục trên giá treo", statements: [{ text: "A woman is examining clothes on a rack.", isTrue: true, explain: "Đúng: cô xem quần áo trên giá treo cạnh gương." }, { text: "A woman is paying at the checkout.", isTrue: false, explain: "Sai: cô đang chọn đồ, chưa thanh toán." }] },
      { image: photo_restaurant, imageAlt: "Ảnh thật nhà hàng: nhân viên phục vụ bưng đĩa thức ăn", statements: [{ text: "A waiter is carrying plates of food.", isTrue: true, explain: "Đúng: nhân viên bưng nhiều đĩa qua phòng ăn." }, { text: "Customers are reading menus.", isTrue: false, explain: "Sai: không thấy khách đọc thực đơn." }] },
      { image: photo_cafe, imageAlt: "Ảnh thật quán cà phê: nhân viên pha chế rót nước qua phễu lọc", statements: [{ text: "A barista is pouring hot water over coffee grounds.", isTrue: true, explain: "Đúng: rót nước nóng qua phễu lọc cà phê." }, { text: "A man is wiping a table.", isTrue: false, explain: "Sai: không ai lau bàn trong ảnh." }] },
      { image: photo_hotel, imageAlt: "Ảnh thật khách sạn: khách nữ kéo vali trước quầy lễ tân", statements: [{ text: "A woman with a suitcase is standing at the reception desk.", isTrue: true, explain: "Đúng: khách kéo vali đứng trước quầy lễ tân." }, { text: "A guest is carrying a suitcase up the stairs.", isTrue: false, explain: "Sai: vali kéo trên sàn, không xách lên cầu thang." }] },
      { image: photo_supermarket, imageAlt: "Ảnh thật siêu thị: người phụ nữ với tay lấy hàng trên kệ", statements: [{ text: "A woman is reaching for an item on a shelf.", isTrue: true, explain: "Đúng: cô với tay lấy món hàng trên kệ cao." }, { text: "A cashier is scanning groceries.", isTrue: false, explain: "Sai: không có thu ngân quét mã trong ảnh." }] },
    ] },
  { title: "Public Places & Daily Life — Nơi công cộng & đời sống",
    words: [{ en: "platform", vi: "sân ga", usage: "wait on the platform" }, { en: "crosswalk", vi: "vạch sang đường", usage: "cross at the crosswalk" }, { en: "pedestrian", vi: "người đi bộ", usage: "pedestrians are crossing" }, { en: "suitcase", vi: "vali", usage: "pull a suitcase" }, { en: "terminal", vi: "nhà ga/sảnh sân bay", usage: "through the terminal" }, { en: "to get on / get off", vi: "lên / xuống xe", usage: "get on the bus" }, { en: "to jog", vi: "chạy bộ nhẹ", usage: "jog along a path" }, { en: "patient", vi: "bệnh nhân", usage: "talk to a patient" }, { en: "bookshelf", vi: "kệ sách", usage: "books on a bookshelf" }, { en: "to study", vi: "học", usage: "study at a table" }],
    photos: [
      { image: photo_airport, imageAlt: "Ảnh thật sân bay: người phụ nữ kéo vali trong hành lang nhà ga", statements: [{ text: "A woman is pulling a suitcase through the terminal.", isTrue: true, explain: "Đúng: cô kéo vali trắng trong hành lang." }, { text: "Passengers are boarding the plane.", isTrue: false, explain: "Sai: không thấy máy bay hay hành khách lên máy bay." }] },
      { image: photo_station, imageAlt: "Ảnh thật nhà ga: hành khách đứng chờ trên sân ga", statements: [{ text: "Some passengers are waiting on the platform.", isTrue: true, explain: "Đúng: hành khách đứng chờ cạnh đường ray." }, { text: "A train is arriving at the station.", isTrue: false, explain: "Sai: không thấy tàu đang vào ga." }] },
      { image: photo_street, imageAlt: "Ảnh thật đường phố: người đi bộ qua vạch sang đường", statements: [{ text: "Pedestrians are crossing the street.", isTrue: true, explain: "Đúng: nhiều người qua đường trên vạch kẻ." }, { text: "Workers are repairing the road.", isTrue: false, explain: "Sai: không có công nhân sửa đường." }] },
      { image: photo_park, imageAlt: "Ảnh thật công viên: người phụ nữ chạy bộ trên lối đi", statements: [{ text: "A woman is jogging along a path.", isTrue: true, explain: "Đúng: cô chạy bộ trên lối đi rợp cây." }, { text: "Children are playing on the grass.", isTrue: false, explain: "Sai: không có trẻ em chơi trên cỏ." }] },
      { image: photo_hospital, imageAlt: "Ảnh thật bệnh viện: bác sĩ nói chuyện với bệnh nhân", statements: [{ text: "A doctor is talking to a patient.", isTrue: true, explain: "Đúng: bác sĩ đứng cạnh giường bệnh nhân." }, { text: "The patient is leaving the hospital.", isTrue: false, explain: "Sai: bệnh nhân đang nằm/sồi trên giường." }] },
      { image: photo_school, imageAlt: "Ảnh thật trường học: thầy giáo hướng dẫn học sinh tại bàn", statements: [{ text: "A teacher is helping a student at her desk.", isTrue: true, explain: "Đúng: thầy cúi xuống bàn hỗ trợ học sinh." }, { text: "The classroom is empty.", isTrue: false, explain: "Sai: lớp có thầy và học sinh." }] },
      { image: photo_bus, imageAlt: "Ảnh thật giao thông: hành khách lên xe buýt", statements: [{ text: "Passengers are getting on a bus.", isTrue: true, explain: "Đúng: hành khách bước lên qua cửa mở." }, { text: "The bus is being repaired.", isTrue: false, explain: "Sai: xe đang đón khách ở trạm." }] },
      { image: photo_library, imageAlt: "Ảnh thật thư viện: sinh viên học quanh bàn", statements: [{ text: "Some students are studying at a table.", isTrue: true, explain: "Đúng: ba sinh viên ngồi học trước kệ sách." }, { text: "The reading room is empty.", isTrue: false, explain: "Sai: phòng đọc có người học." }] },
    ] },
];
