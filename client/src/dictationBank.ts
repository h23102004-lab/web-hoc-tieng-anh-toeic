// Ngân hàng Dictation mở rộng: câu đơn + hội thoại theo chủ đề công sở TOEIC,
// cấp A2/B1/B2, audio tự thu nhiều accent (Mỹ/Anh/Úc/Canada/Ireland, nam/nữ).
// Nội dung tự biên soạn mới, không sao chép sách hay đề thi nào.
import type { DictationItem } from "./data";

import audio_dx1 from "./assets/dx1.mp3";
import audio_dx2 from "./assets/dx2.mp3";
import audio_dx3 from "./assets/dx3.mp3";
import audio_dx4 from "./assets/dx4.mp3";
import audio_dx5 from "./assets/dx5.mp3";
import audio_dx6 from "./assets/dx6.mp3";
import audio_dx7 from "./assets/dx7.mp3";
import audio_dx8 from "./assets/dx8.mp3";
import audio_dx9 from "./assets/dx9.mp3";
import audio_dx10 from "./assets/dx10.mp3";
import audio_dx11 from "./assets/dx11.mp3";
import audio_dx12 from "./assets/dx12.mp3";
import audio_dx13 from "./assets/dx13.mp3";
import audio_dx14 from "./assets/dx14.mp3";
import audio_dx15 from "./assets/dx15.mp3";
import audio_dx16 from "./assets/dx16.mp3";
import audio_dx17 from "./assets/dx17.mp3";
import audio_dx18 from "./assets/dx18.mp3";
import audio_dx19 from "./assets/dx19.mp3";
import audio_dx20 from "./assets/dx20.mp3";
import audio_dx21 from "./assets/dx21.mp3";
import audio_dx22 from "./assets/dx22.mp3";
import audio_dx23 from "./assets/dx23.mp3";
import audio_dx24 from "./assets/dx24.mp3";
import audio_dx25 from "./assets/dx25.mp3";
import audio_dx26 from "./assets/dx26.mp3";
import audio_dx27 from "./assets/dx27.mp3";
import audio_dx28 from "./assets/dx28.mp3";
import audio_dx29 from "./assets/dx29.mp3";
import audio_dx30 from "./assets/dx30.mp3";
import audio_dx31 from "./assets/dx31.mp3";
import audio_dx32 from "./assets/dx32.mp3";
import audio_dx33 from "./assets/dx33.mp3";
import audio_dx34 from "./assets/dx34.mp3";
import audio_dx35 from "./assets/dx35.mp3";
import audio_dx36 from "./assets/dx36.mp3";
import audio_dx37 from "./assets/dx37.mp3";
import audio_dx38 from "./assets/dx38.mp3";
import audio_dx39 from "./assets/dx39.mp3";
import audio_dx40 from "./assets/dx40.mp3";
import audio_dx41 from "./assets/dx41.mp3";
import audio_dx42 from "./assets/dx42.mp3";
import audio_dx43 from "./assets/dx43.mp3";
import audio_dx44 from "./assets/dx44.mp3";
import audio_dx45 from "./assets/dx45.mp3";
import audio_dx46 from "./assets/dx46.mp3";
import audio_dx47 from "./assets/dx47.mp3";
import audio_dx48 from "./assets/dx48.mp3";
import audio_dx49 from "./assets/dx49.mp3";
import audio_dx50 from "./assets/dx50.mp3";
import audio_dx51 from "./assets/dx51.mp3";
import audio_dx52 from "./assets/dx52.mp3";
import audio_dx53 from "./assets/dx53.mp3";
import audio_dx54 from "./assets/dx54.mp3";
import audio_dx55 from "./assets/dx55.mp3";
import audio_dx56 from "./assets/dx56.mp3";
import audio_dx57 from "./assets/dx57.mp3";
import audio_dx58 from "./assets/dx58.mp3";
import audio_dx59 from "./assets/dx59.mp3";
import audio_dx60 from "./assets/dx60.mp3";
import audio_dx61 from "./assets/dx61.mp3";
import audio_dx62 from "./assets/dx62.mp3";
import audio_dx63 from "./assets/dx63.mp3";
import audio_dx64 from "./assets/dx64.mp3";
import audio_dx65 from "./assets/dx65.mp3";
import audio_dx66 from "./assets/dx66.mp3";
import audio_dx67 from "./assets/dx67.mp3";
import audio_dx68 from "./assets/dx68.mp3";
import audio_dx69 from "./assets/dx69.mp3";
import audio_dx70 from "./assets/dx70.mp3";
import audio_dx71 from "./assets/dx71.mp3";
import audio_dx72 from "./assets/dx72.mp3";
import audio_dc1_1 from "./assets/dc1-1.mp3";
import audio_dc1_2 from "./assets/dc1-2.mp3";
import audio_dc1_3 from "./assets/dc1-3.mp3";
import audio_dc1_4 from "./assets/dc1-4.mp3";
import audio_dc1_5 from "./assets/dc1-5.mp3";
import audio_dc2_1 from "./assets/dc2-1.mp3";
import audio_dc2_2 from "./assets/dc2-2.mp3";
import audio_dc2_3 from "./assets/dc2-3.mp3";
import audio_dc2_4 from "./assets/dc2-4.mp3";
import audio_dc2_5 from "./assets/dc2-5.mp3";
import audio_dc3_1 from "./assets/dc3-1.mp3";
import audio_dc3_2 from "./assets/dc3-2.mp3";
import audio_dc3_3 from "./assets/dc3-3.mp3";
import audio_dc3_4 from "./assets/dc3-4.mp3";
import audio_dc3_5 from "./assets/dc3-5.mp3";
import audio_dc4_1 from "./assets/dc4-1.mp3";
import audio_dc4_2 from "./assets/dc4-2.mp3";
import audio_dc4_3 from "./assets/dc4-3.mp3";
import audio_dc4_4 from "./assets/dc4-4.mp3";
import audio_dc4_5 from "./assets/dc4-5.mp3";
import audio_dc5_1 from "./assets/dc5-1.mp3";
import audio_dc5_2 from "./assets/dc5-2.mp3";
import audio_dc5_3 from "./assets/dc5-3.mp3";
import audio_dc5_4 from "./assets/dc5-4.mp3";
import audio_dc5_5 from "./assets/dc5-5.mp3";
import audio_dc6_1 from "./assets/dc6-1.mp3";
import audio_dc6_2 from "./assets/dc6-2.mp3";
import audio_dc6_3 from "./assets/dc6-3.mp3";
import audio_dc6_4 from "./assets/dc6-4.mp3";
import audio_dc6_5 from "./assets/dc6-5.mp3";
import audio_dc7_1 from "./assets/dc7-1.mp3";
import audio_dc7_2 from "./assets/dc7-2.mp3";
import audio_dc7_3 from "./assets/dc7-3.mp3";
import audio_dc7_4 from "./assets/dc7-4.mp3";
import audio_dc7_5 from "./assets/dc7-5.mp3";
import audio_dc8_1 from "./assets/dc8-1.mp3";
import audio_dc8_2 from "./assets/dc8-2.mp3";
import audio_dc8_3 from "./assets/dc8-3.mp3";
import audio_dc8_4 from "./assets/dc8-4.mp3";
import audio_dc8_5 from "./assets/dc8-5.mp3";
import audio_dc9_1 from "./assets/dc9-1.mp3";
import audio_dc9_2 from "./assets/dc9-2.mp3";
import audio_dc9_3 from "./assets/dc9-3.mp3";
import audio_dc9_4 from "./assets/dc9-4.mp3";
import audio_dc9_5 from "./assets/dc9-5.mp3";
import audio_dc10_1 from "./assets/dc10-1.mp3";
import audio_dc10_2 from "./assets/dc10-2.mp3";
import audio_dc10_3 from "./assets/dc10-3.mp3";
import audio_dc10_4 from "./assets/dc10-4.mp3";
import audio_dc10_5 from "./assets/dc10-5.mp3";
import audio_dc11_1 from "./assets/dc11-1.mp3";
import audio_dc11_2 from "./assets/dc11-2.mp3";
import audio_dc11_3 from "./assets/dc11-3.mp3";
import audio_dc11_4 from "./assets/dc11-4.mp3";
import audio_dc11_5 from "./assets/dc11-5.mp3";
import audio_dc12_1 from "./assets/dc12-1.mp3";
import audio_dc12_2 from "./assets/dc12-2.mp3";
import audio_dc12_3 from "./assets/dc12-3.mp3";
import audio_dc12_4 from "./assets/dc12-4.mp3";
import audio_dc12_5 from "./assets/dc12-5.mp3";

export const NEW_DICTATION: DictationItem[] = [
  { id: "dx1", audio: audio_dx1, text: "Please turn off the lights when you leave the office.", meaning: "Hãy tắt đèn khi rời văn phòng.", focus: "turn off; when + mệnh đề", topic: "Công việc & văn phòng", level: "A2", accent: "Mỹ · nữ" },
  { id: "dx2", audio: audio_dx2, text: "My desk is next to the window on the third floor.", meaning: "Bàn của tôi cạnh cửa sổ ở tầng ba.", focus: "next to; on the third floor", topic: "Công việc & văn phòng", level: "A2", accent: "Mỹ · nam" },
  { id: "dx3", audio: audio_dx3, text: "The printer is out of paper again.", meaning: "Máy in lại hết giấy rồi.", focus: "be out of something", topic: "Công việc & văn phòng", level: "A2", accent: "Anh · nữ" },
  { id: "dx4", audio: audio_dx4, text: "Could you send me the updated schedule before noon today?", meaning: "Bạn gửi cho tôi lịch đã cập nhật trước trưa nay được không?", focus: "Could you + V; before noon", topic: "Công việc & văn phòng", level: "B1", accent: "Anh · nam" },
  { id: "dx5", audio: audio_dx5, text: "The new manager starts work at the beginning of next month.", meaning: "Quản lý mới bắt đầu làm việc vào đầu tháng tới.", focus: "at the beginning of", topic: "Công việc & văn phòng", level: "B1", accent: "Úc · nữ" },
  { id: "dx6", audio: audio_dx6, text: "We need to book a bigger room for Friday's workshop.", meaning: "Chúng ta cần đặt phòng lớn hơn cho buổi workshop thứ Sáu.", focus: "book a room; so sánh hơn bigger", topic: "Công việc & văn phòng", level: "B1", accent: "Úc · nam" },
  { id: "dx7", audio: audio_dx7, text: "All staff members are requested to update their contact information by the end of this week.", meaning: "Mọi nhân viên được yêu cầu cập nhật thông tin liên lạc trước cuối tuần này.", focus: "be requested to; by the end of", topic: "Công việc & văn phòng", level: "B2", accent: "Canada · nam" },
  { id: "dx8", audio: audio_dx8, text: "Due to the ongoing renovation, the main entrance will remain closed until further notice.", meaning: "Do việc sửa chữa đang diễn ra, lối vào chính sẽ đóng cho đến khi có thông báo mới.", focus: "due to; until further notice", topic: "Công việc & văn phòng", level: "B2", accent: "Ireland · nam" },
  { id: "dx9", audio: audio_dx9, text: "Employees who wish to work from home must obtain approval from their department head in advance.", meaning: "Nhân viên muốn làm việc tại nhà phải được trưởng bộ phận phê duyệt trước.", focus: "mệnh đề quan hệ who; in advance", topic: "Công việc & văn phòng", level: "B2", accent: "Mỹ · nữ" },
  { id: "dx10", audio: audio_dx10, text: "The meeting starts at nine o'clock in the morning.", meaning: "Cuộc họp bắt đầu lúc chín giờ sáng.", focus: "at + giờ; in the morning", topic: "Họp & giao tiếp", level: "A2", accent: "Mỹ · nam" },
  { id: "dx11", audio: audio_dx11, text: "Please speak slowly so everyone can understand.", meaning: "Hãy nói chậm để mọi người đều hiểu.", focus: "so + mệnh đề chỉ mục đích", topic: "Họp & giao tiếp", level: "A2", accent: "Anh · nữ" },
  { id: "dx12", audio: audio_dx12, text: "Can we meet again tomorrow afternoon?", meaning: "Ngày mai chúng ta gặp lại vào buổi chiều được không?", focus: "Can we + V; tomorrow afternoon", topic: "Họp & giao tiếp", level: "A2", accent: "Anh · nam" },
  { id: "dx13", audio: audio_dx13, text: "Let's go over the main points before we make a decision.", meaning: "Hãy điểm lại các ý chính trước khi quyết định.", focus: "go over; make a decision", topic: "Họp & giao tiếp", level: "B1", accent: "Úc · nữ" },
  { id: "dx14", audio: audio_dx14, text: "She asked me to present the results at tomorrow's meeting.", meaning: "Cô ấy nhờ tôi trình bày kết quả tại cuộc họp ngày mai.", focus: "ask someone to do something", topic: "Họp & giao tiếp", level: "B1", accent: "Úc · nam" },
  { id: "dx15", audio: audio_dx15, text: "The director will join the call from the Singapore office.", meaning: "Giám đốc sẽ tham gia cuộc gọi từ văn phòng Singapore.", focus: "join the call; will + V", topic: "Họp & giao tiếp", level: "B1", accent: "Canada · nam" },
  { id: "dx16", audio: audio_dx16, text: "Before we wrap up, I'd like to summarize the action items we agreed on today.", meaning: "Trước khi kết thúc, tôi muốn tóm tắt các đầu việc đã thống nhất hôm nay.", focus: "wrap up; action items; agree on", topic: "Họp & giao tiếp", level: "B2", accent: "Ireland · nam" },
  { id: "dx17", audio: audio_dx17, text: "If the client raises any concerns, please take notes and share them with the team afterward.", meaning: "Nếu khách hàng nêu lo ngại, hãy ghi chú và chia sẻ với đội sau đó.", focus: "câu điều kiện loại 1; raise concerns", topic: "Họp & giao tiếp", level: "B2", accent: "Mỹ · nữ" },
  { id: "dx18", audio: audio_dx18, text: "The proposal was approved after a lengthy discussion about the projected costs.", meaning: "Đề xuất được phê duyệt sau cuộc thảo luận dài về chi phí dự kiến.", focus: "bị động quá khứ; projected costs", topic: "Họp & giao tiếp", level: "B2", accent: "Mỹ · nam" },
  { id: "dx19", audio: audio_dx19, text: "She works in the human resources department.", meaning: "Cô ấy làm ở bộ phận nhân sự.", focus: "work in + bộ phận", topic: "Nhân sự & tuyển dụng", level: "A2", accent: "Anh · nữ" },
  { id: "dx20", audio: audio_dx20, text: "Please bring your identification card on the first day.", meaning: "Hãy mang thẻ căn cước vào ngày đầu tiên.", focus: "bring something; on the first day", topic: "Nhân sự & tuyển dụng", level: "A2", accent: "Anh · nam" },
  { id: "dx21", audio: audio_dx21, text: "The new employee starts training next week.", meaning: "Nhân viên mới bắt đầu đào tạo tuần tới.", focus: "start + danh từ/V-ing", topic: "Nhân sự & tuyển dụng", level: "A2", accent: "Úc · nữ" },
  { id: "dx22", audio: audio_dx22, text: "We received more than two hundred applications for the sales position.", meaning: "Chúng tôi nhận hơn hai trăm hồ sơ cho vị trí bán hàng.", focus: "more than; application for", topic: "Nhân sự & tuyển dụng", level: "B1", accent: "Úc · nam" },
  { id: "dx23", audio: audio_dx23, text: "Candidates should have at least two years of relevant experience.", meaning: "Ứng viên nên có ít nhất hai năm kinh nghiệm liên quan.", focus: "at least; relevant experience", topic: "Nhân sự & tuyển dụng", level: "B1", accent: "Canada · nam" },
  { id: "dx24", audio: audio_dx24, text: "The interview has been rescheduled for Thursday morning.", meaning: "Buổi phỏng vấn đã được dời sang sáng thứ Năm.", focus: "bị động hiện tại hoàn thành; reschedule for", topic: "Nhân sự & tuyển dụng", level: "B1", accent: "Ireland · nam" },
  { id: "dx25", audio: audio_dx25, text: "Applicants who meet the minimum qualifications will be contacted for an interview within two weeks.", meaning: "Ứng viên đáp ứng yêu cầu tối thiểu sẽ được liên hệ phỏng vấn trong hai tuần.", focus: "meet the qualifications; bị động tương lai", topic: "Nhân sự & tuyển dụng", level: "B2", accent: "Mỹ · nữ" },
  { id: "dx26", audio: audio_dx26, text: "The company offers a competitive salary along with comprehensive health insurance benefits.", meaning: "Công ty offer lương cạnh tranh kèm phúc lợi bảo hiểm y tế toàn diện.", focus: "along with; comprehensive benefits", topic: "Nhân sự & tuyển dụng", level: "B2", accent: "Mỹ · nam" },
  { id: "dx27", audio: audio_dx27, text: "Performance reviews are conducted twice a year to evaluate each employee's progress.", meaning: "Đánh giá hiệu quả được thực hiện hai lần một năm để xem xét tiến bộ của từng nhân viên.", focus: "bị động; twice a year; to + V mục đích", topic: "Nhân sự & tuyển dụng", level: "B2", accent: "Anh · nữ" },
  { id: "dx28", audio: audio_dx28, text: "Thank you for shopping with us today.", meaning: "Cảm ơn quý khách đã mua sắm với chúng tôi hôm nay.", focus: "thank you for + V-ing", topic: "Kinh doanh & khách hàng", level: "A2", accent: "Anh · nam" },
  { id: "dx29", audio: audio_dx29, text: "This item is on sale until Sunday.", meaning: "Mặt hàng này giảm giá đến Chủ nhật.", focus: "be on sale; until + thời gian", topic: "Kinh doanh & khách hàng", level: "A2", accent: "Úc · nữ" },
  { id: "dx30", audio: audio_dx30, text: "Please wait here while I check the price.", meaning: "Xin chờ ở đây trong lúc tôi kiểm tra giá.", focus: "while + mệnh đề", topic: "Kinh doanh & khách hàng", level: "A2", accent: "Úc · nam" },
  { id: "dx31", audio: audio_dx31, text: "If you are not satisfied, you can return the product within fourteen days.", meaning: "Nếu không hài lòng, quý khách có thể trả sản phẩm trong mười bốn ngày.", focus: "be satisfied; within + thời gian", topic: "Kinh doanh & khách hàng", level: "B1", accent: "Canada · nam" },
  { id: "dx32", audio: audio_dx32, text: "Our customer service team replies to emails within one business day.", meaning: "Đội chăm sóc khách hàng trả lời email trong một ngày làm việc.", focus: "reply to; business day", topic: "Kinh doanh & khách hàng", level: "B1", accent: "Ireland · nam" },
  { id: "dx33", audio: audio_dx33, text: "The store offers free delivery for orders over one million dong.", meaning: "Cửa hàng giao hàng miễn phí cho đơn trên một triệu đồng.", focus: "free delivery; orders over", topic: "Kinh doanh & khách hàng", level: "B1", accent: "Mỹ · nữ" },
  { id: "dx34", audio: audio_dx34, text: "We sincerely apologize for the inconvenience caused by the recent system upgrade.", meaning: "Chúng tôi chân thành xin lỗi vì bất tiện do đợt nâng cấp hệ thống gần đây gây ra.", focus: "apologize for; caused by", topic: "Kinh doanh & khách hàng", level: "B2", accent: "Mỹ · nam" },
  { id: "dx35", audio: audio_dx35, text: "Loyal customers who register for the membership program will receive exclusive offers every month.", meaning: "Khách hàng thân thiết đăng ký chương trình thành viên sẽ nhận ưu đãi độc quyền mỗi tháng.", focus: "mệnh đề quan hệ; exclusive offers", topic: "Kinh doanh & khách hàng", level: "B2", accent: "Anh · nữ" },
  { id: "dx36", audio: audio_dx36, text: "The survey results indicate that most clients prefer online support to phone calls.", meaning: "Kết quả khảo sát cho thấy đa số khách hàng thích hỗ trợ trực tuyến hơn gọi điện.", focus: "indicate that; prefer A to B", topic: "Kinh doanh & khách hàng", level: "B2", accent: "Anh · nam" },
  { id: "dx37", audio: audio_dx37, text: "Please pay at the counter near the door.", meaning: "Hãy thanh toán tại quầy gần cửa.", focus: "pay at; near", topic: "Tài chính & thanh toán", level: "A2", accent: "Úc · nữ" },
  { id: "dx38", audio: audio_dx38, text: "The total comes to three hundred thousand dong.", meaning: "Tổng cộng là ba trăm nghìn đồng.", focus: "come to + số tiền", topic: "Tài chính & thanh toán", level: "A2", accent: "Úc · nam" },
  { id: "dx39", audio: audio_dx39, text: "Do you accept credit cards here?", meaning: "Ở đây có chấp nhận thẻ tín dụng không?", focus: "accept credit cards", topic: "Tài chính & thanh toán", level: "A2", accent: "Canada · nam" },
  { id: "dx40", audio: audio_dx40, text: "The invoice must be paid within thirty days of receipt.", meaning: "Hóa đơn phải được thanh toán trong ba mươi ngày kể từ khi nhận.", focus: "bị động với must; within", topic: "Tài chính & thanh toán", level: "B1", accent: "Ireland · nam" },
  { id: "dx41", audio: audio_dx41, text: "Our department spent less than expected on advertising this quarter.", meaning: "Bộ phận của chúng tôi chi cho quảng cáo quý này ít hơn dự kiến.", focus: "spend on; less than expected", topic: "Tài chính & thanh toán", level: "B1", accent: "Mỹ · nữ" },
  { id: "dx42", audio: audio_dx42, text: "Please keep the receipt in case you need a refund.", meaning: "Hãy giữ biên lai phòng khi cần hoàn tiền.", focus: "in case; a refund", topic: "Tài chính & thanh toán", level: "B1", accent: "Mỹ · nam" },
  { id: "dx43", audio: audio_dx43, text: "Quarterly revenue increased by twelve percent compared with the same period last year.", meaning: "Doanh thu quý tăng mười hai phần trăm so với cùng kỳ năm ngoái.", focus: "increase by; compared with", topic: "Tài chính & thanh toán", level: "B2", accent: "Anh · nữ" },
  { id: "dx44", audio: audio_dx44, text: "All expense reports must be submitted with original receipts attached.", meaning: "Mọi báo cáo chi phí phải nộp kèm biên lai gốc đính kèm.", focus: "bị động; with + danh từ + phân từ", topic: "Tài chính & thanh toán", level: "B2", accent: "Anh · nam" },
  { id: "dx45", audio: audio_dx45, text: "The finance team is reviewing the budget proposal before approving additional funding.", meaning: "Đội tài chính đang xem xét đề xuất ngân sách trước khi phê duyệt thêm kinh phí.", focus: "before + V-ing; additional funding", topic: "Tài chính & thanh toán", level: "B2", accent: "Úc · nữ" },
  { id: "dx46", audio: audio_dx46, text: "Breakfast is served from six to ten in the morning.", meaning: "Bữa sáng phục vụ từ sáu đến mười giờ sáng.", focus: "bị động; from... to...", topic: "Du lịch & khách sạn", level: "A2", accent: "Úc · nam" },
  { id: "dx47", audio: audio_dx47, text: "Your room is on the fifth floor, near the elevator.", meaning: "Phòng của quý khách ở tầng năm, gần thang máy.", focus: "on the fifth floor; near", topic: "Du lịch & khách sạn", level: "A2", accent: "Canada · nam" },
  { id: "dx48", audio: audio_dx48, text: "The bus to the airport leaves every thirty minutes.", meaning: "Xe buýt ra sân bay chạy mỗi ba mươi phút.", focus: "every + thời gian; leave", topic: "Du lịch & khách sạn", level: "A2", accent: "Ireland · nam" },
  { id: "dx49", audio: audio_dx49, text: "Guests can check in any time after two in the afternoon.", meaning: "Khách có thể nhận phòng bất cứ lúc nào sau hai giờ chiều.", focus: "check in; any time after", topic: "Du lịch & khách sạn", level: "B1", accent: "Mỹ · nữ" },
  { id: "dx50", audio: audio_dx50, text: "I would like to change my reservation to a double room.", meaning: "Tôi muốn đổi đặt phòng sang phòng đôi.", focus: "would like to; change to", topic: "Du lịch & khách sạn", level: "B1", accent: "Mỹ · nam" },
  { id: "dx51", audio: audio_dx51, text: "The flight to Da Nang has been delayed by forty minutes.", meaning: "Chuyến bay đi Đà Nẵng bị hoãn bốn mươi phút.", focus: "bị động hiện tại hoàn thành; by + khoảng thời gian", topic: "Du lịch & khách sạn", level: "B1", accent: "Anh · nữ" },
  { id: "dx52", audio: audio_dx52, text: "Passengers are reminded that boarding will begin thirty minutes prior to departure.", meaning: "Hành khách được nhắc rằng việc lên máy bay bắt đầu ba mươi phút trước giờ khởi hành.", focus: "be reminded that; prior to", topic: "Du lịch & khách sạn", level: "B2", accent: "Anh · nam" },
  { id: "dx53", audio: audio_dx53, text: "The hotel provides complimentary shuttle service to the convention center upon request.", meaning: "Khách sạn cung cấp xe đưa đón miễn phí tới trung tâm hội nghị theo yêu cầu.", focus: "complimentary; upon request", topic: "Du lịch & khách sạn", level: "B2", accent: "Úc · nữ" },
  { id: "dx54", audio: audio_dx54, text: "Travelers whose flights were canceled may rebook without paying an additional fee.", meaning: "Khách có chuyến bay bị hủy có thể đặt lại mà không phải trả thêm phí.", focus: "mệnh đề quan hệ whose; without + V-ing", topic: "Du lịch & khách sạn", level: "B2", accent: "Úc · nam" },
  { id: "dx55", audio: audio_dx55, text: "The boxes are stored near the loading dock.", meaning: "Các thùng hàng được lưu gần khu bốc xếp.", focus: "bị động; loading dock", topic: "Vận chuyển & kho bãi", level: "A2", accent: "Canada · nam" },
  { id: "dx56", audio: audio_dx56, text: "Please sign here to confirm delivery.", meaning: "Hãy ký ở đây để xác nhận giao hàng.", focus: "sign to confirm", topic: "Vận chuyển & kho bãi", level: "A2", accent: "Ireland · nam" },
  { id: "dx57", audio: audio_dx57, text: "This package is too heavy for one person.", meaning: "Gói hàng này quá nặng cho một người.", focus: "too + tính từ + for", topic: "Vận chuyển & kho bãi", level: "A2", accent: "Mỹ · nữ" },
  { id: "dx58", audio: audio_dx58, text: "The shipment should arrive at the warehouse by Friday afternoon.", meaning: "Lô hàng sẽ tới kho trước chiều thứ Sáu.", focus: "should arrive; by + thời gian", topic: "Vận chuyển & kho bãi", level: "B1", accent: "Mỹ · nam" },
  { id: "dx59", audio: audio_dx59, text: "Workers must wear safety helmets inside the storage area.", meaning: "Công nhân phải đội mũ bảo hộ trong khu lưu trữ.", focus: "must + V; inside", topic: "Vận chuyển & kho bãi", level: "B1", accent: "Anh · nữ" },
  { id: "dx60", audio: audio_dx60, text: "We are running low on packaging materials this week.", meaning: "Tuần này chúng ta sắp hết vật liệu đóng gói.", focus: "run low on", topic: "Vận chuyển & kho bãi", level: "B1", accent: "Anh · nam" },
  { id: "dx61", audio: audio_dx61, text: "Due to unexpected demand, the distribution center has extended its operating hours this month.", meaning: "Do nhu cầu bất ngờ tăng, trung tâm phân phối đã kéo dài giờ hoạt động tháng này.", focus: "due to; extend operating hours", topic: "Vận chuyển & kho bãi", level: "B2", accent: "Úc · nữ" },
  { id: "dx62", audio: audio_dx62, text: "All outgoing shipments are inspected carefully before being loaded onto trucks.", meaning: "Mọi lô hàng xuất đi đều được kiểm tra kỹ trước khi chất lên xe tải.", focus: "bị động; before being + phân từ", topic: "Vận chuyển & kho bãi", level: "B2", accent: "Úc · nam" },
  { id: "dx63", audio: audio_dx63, text: "The supplier confirmed that the replacement parts would be delivered no later than Monday.", meaning: "Nhà cung cấp xác nhận linh kiện thay thế sẽ giao không muộn hơn thứ Hai.", focus: "câu tường thuật; no later than", topic: "Vận chuyển & kho bãi", level: "B2", accent: "Canada · nam" },
  { id: "dx64", audio: audio_dx64, text: "We post a new video every evening.", meaning: "Chúng tôi đăng video mới mỗi tối.", focus: "hiện tại đơn; every evening", topic: "Content & Marketing", level: "A2", accent: "Ireland · nam" },
  { id: "dx65", audio: audio_dx65, text: "The photo looks bright and clear.", meaning: "Bức ảnh trông sáng và rõ.", focus: "look + tính từ", topic: "Content & Marketing", level: "A2", accent: "Mỹ · nữ" },
  { id: "dx66", audio: audio_dx66, text: "Please add our logo to the poster.", meaning: "Hãy thêm logo của chúng ta vào poster.", focus: "add something to something", topic: "Content & Marketing", level: "A2", accent: "Mỹ · nam" },
  { id: "dx67", audio: audio_dx67, text: "The campaign reached more viewers than we expected.", meaning: "Chiến dịch tiếp cận nhiều người xem hơn mong đợi.", focus: "reach viewers; more... than", topic: "Content & Marketing", level: "B1", accent: "Anh · nữ" },
  { id: "dx68", audio: audio_dx68, text: "Short videos usually get more comments than long ones.", meaning: "Video ngắn thường nhận nhiều bình luận hơn video dài.", focus: "so sánh hơn; ones thay danh từ", topic: "Content & Marketing", level: "B1", accent: "Anh · nam" },
  { id: "dx69", audio: audio_dx69, text: "We need a stronger hook in the first three seconds.", meaning: "Chúng ta cần hook mạnh hơn trong ba giây đầu.", focus: "so sánh hơn; in the first...", topic: "Content & Marketing", level: "B1", accent: "Úc · nữ" },
  { id: "dx70", audio: audio_dx70, text: "Engagement increased significantly after the team began posting consistently at peak hours.", meaning: "Tương tác tăng đáng kể sau khi đội bắt đầu đăng đều đặn vào giờ cao điểm.", focus: "significantly; after + mệnh đề; peak hours", topic: "Content & Marketing", level: "B2", accent: "Úc · nam" },
  { id: "dx71", audio: audio_dx71, text: "The brand plans to collaborate with local creators whose audiences match its target market.", meaning: "Thương hiệu dự định hợp tác với nhà sáng tạo địa phương có khán giả khớp thị trường mục tiêu.", focus: "collaborate with; mệnh đề whose", topic: "Content & Marketing", level: "B2", accent: "Canada · nam" },
  { id: "dx72", audio: audio_dx72, text: "Analyzing viewer retention helps editors identify exactly where audiences lose interest.", meaning: "Phân tích độ giữ chân người xem giúp biên tập viên xác định chính xác điểm khán giả mất hứng thú.", focus: "danh động từ làm chủ ngữ; retention", topic: "Content & Marketing", level: "B2", accent: "Ireland · nam" },
  { id: "dc1-1", audio: audio_dc1_1, text: "Excuse me, is the meeting room free this afternoon?", meaning: "Xin lỗi, phòng họp chiều nay có trống không?", focus: "be free = trống lịch", topic: "Công việc & văn phòng", level: "A2", accent: "Mỹ · nữ", conversationId: "conv1", conversationTitle: "Đặt phòng họp", speaker: "Nữ", lineIndex: 1, totalLines: 5 },
  { id: "dc1-2", audio: audio_dc1_2, text: "Yes, it is free after three o'clock.", meaning: "Vâng, trống sau ba giờ.", focus: "after + giờ", topic: "Công việc & văn phòng", level: "A2", accent: "Mỹ · nam", conversationId: "conv1", conversationTitle: "Đặt phòng họp", speaker: "Nam", lineIndex: 2, totalLines: 5 },
  { id: "dc1-3", audio: audio_dc1_3, text: "Great. Please book it for our team.", meaning: "Tốt quá. Hãy đặt phòng cho đội của chúng tôi.", focus: "book something for someone", topic: "Công việc & văn phòng", level: "A2", accent: "Mỹ · nữ", conversationId: "conv1", conversationTitle: "Đặt phòng họp", speaker: "Nữ", lineIndex: 3, totalLines: 5 },
  { id: "dc1-4", audio: audio_dc1_4, text: "Of course. How many people will come?", meaning: "Tất nhiên. Sẽ có bao nhiêu người đến?", focus: "How many + danh từ đếm được", topic: "Công việc & văn phòng", level: "A2", accent: "Mỹ · nam", conversationId: "conv1", conversationTitle: "Đặt phòng họp", speaker: "Nam", lineIndex: 4, totalLines: 5 },
  { id: "dc1-5", audio: audio_dc1_5, text: "About eight people. Thank you very much.", meaning: "Khoảng tám người. Cảm ơn bạn nhiều.", focus: "about = khoảng", topic: "Công việc & văn phòng", level: "A2", accent: "Mỹ · nữ", conversationId: "conv1", conversationTitle: "Đặt phòng họp", speaker: "Nữ", lineIndex: 5, totalLines: 5 },
  { id: "dc2-1", audio: audio_dc2_1, text: "Hello, can we move today's meeting to tomorrow?", meaning: "Xin chào, chúng ta dời cuộc họp hôm nay sang ngày mai được không?", focus: "move something to + thời gian", topic: "Họp & giao tiếp", level: "A2", accent: "Anh · nam", conversationId: "conv2", conversationTitle: "Dời cuộc họp", speaker: "Nam", lineIndex: 1, totalLines: 5 },
  { id: "dc2-2", audio: audio_dc2_2, text: "Sure. What time is good for you?", meaning: "Được. Mấy giờ tiện cho bạn?", focus: "What time is good for you?", topic: "Họp & giao tiếp", level: "A2", accent: "Anh · nữ", conversationId: "conv2", conversationTitle: "Dời cuộc họp", speaker: "Nữ", lineIndex: 2, totalLines: 5 },
  { id: "dc2-3", audio: audio_dc2_3, text: "Ten in the morning is perfect.", meaning: "Mười giờ sáng là hoàn hảo.", focus: "giờ + in the morning", topic: "Họp & giao tiếp", level: "A2", accent: "Anh · nam", conversationId: "conv2", conversationTitle: "Dời cuộc họp", speaker: "Nam", lineIndex: 3, totalLines: 5 },
  { id: "dc2-4", audio: audio_dc2_4, text: "Okay, I will send a new invitation.", meaning: "Được, tôi sẽ gửi thư mời mới.", focus: "will + V; invitation", topic: "Họp & giao tiếp", level: "A2", accent: "Anh · nữ", conversationId: "conv2", conversationTitle: "Dời cuộc họp", speaker: "Nữ", lineIndex: 4, totalLines: 5 },
  { id: "dc2-5", audio: audio_dc2_5, text: "Thank you. See you tomorrow.", meaning: "Cảm ơn. Hẹn gặp bạn ngày mai.", focus: "See you + thời gian", topic: "Họp & giao tiếp", level: "A2", accent: "Anh · nam", conversationId: "conv2", conversationTitle: "Dời cuộc họp", speaker: "Nam", lineIndex: 5, totalLines: 5 },
  { id: "dc3-1", audio: audio_dc3_1, text: "Good evening. I have a reservation under the name Anh.", meaning: "Chào buổi tối. Tôi có đặt phòng dưới tên Anh.", focus: "a reservation under the name", topic: "Du lịch & khách sạn", level: "A2", accent: "Úc · nữ", conversationId: "conv3", conversationTitle: "Nhận phòng khách sạn", speaker: "Nữ", lineIndex: 1, totalLines: 5 },
  { id: "dc3-2", audio: audio_dc3_2, text: "Welcome. May I see your identification, please?", meaning: "Chào mừng quý khách. Cho tôi xem giấy tờ tùy thân được không?", focus: "May I + V lịch sự", topic: "Du lịch & khách sạn", level: "A2", accent: "Úc · nam", conversationId: "conv3", conversationTitle: "Nhận phòng khách sạn", speaker: "Nam", lineIndex: 2, totalLines: 5 },
  { id: "dc3-3", audio: audio_dc3_3, text: "Here you are. Is breakfast included?", meaning: "Đây ạ. Bữa sáng có bao gồm không?", focus: "be included", topic: "Du lịch & khách sạn", level: "A2", accent: "Úc · nữ", conversationId: "conv3", conversationTitle: "Nhận phòng khách sạn", speaker: "Nữ", lineIndex: 3, totalLines: 5 },
  { id: "dc3-4", audio: audio_dc3_4, text: "Yes, breakfast is served on the second floor.", meaning: "Vâng, bữa sáng phục vụ ở tầng hai.", focus: "bị động; on the second floor", topic: "Du lịch & khách sạn", level: "A2", accent: "Úc · nam", conversationId: "conv3", conversationTitle: "Nhận phòng khách sạn", speaker: "Nam", lineIndex: 4, totalLines: 5 },
  { id: "dc3-5", audio: audio_dc3_5, text: "Perfect. What time does it start?", meaning: "Tuyệt. Bữa sáng bắt đầu lúc mấy giờ?", focus: "What time does... start?", topic: "Du lịch & khách sạn", level: "A2", accent: "Úc · nữ", conversationId: "conv3", conversationTitle: "Nhận phòng khách sạn", speaker: "Nữ", lineIndex: 5, totalLines: 5 },
  { id: "dc4-1", audio: audio_dc4_1, text: "How much is this jacket?", meaning: "Chiếc áo khoác này giá bao nhiêu?", focus: "How much is...?", topic: "Kinh doanh & khách hàng", level: "A2", accent: "Ireland · nam", conversationId: "conv4", conversationTitle: "Hỏi giá và giảm giá", speaker: "Nam", lineIndex: 1, totalLines: 5 },
  { id: "dc4-2", audio: audio_dc4_2, text: "It is eight hundred thousand dong.", meaning: "Giá tám trăm nghìn đồng.", focus: "số tiền", topic: "Kinh doanh & khách hàng", level: "A2", accent: "Anh · nữ", conversationId: "conv4", conversationTitle: "Hỏi giá và giảm giá", speaker: "Nữ", lineIndex: 2, totalLines: 5 },
  { id: "dc4-3", audio: audio_dc4_3, text: "Is there a discount today?", meaning: "Hôm nay có giảm giá không?", focus: "a discount", topic: "Kinh doanh & khách hàng", level: "A2", accent: "Ireland · nam", conversationId: "conv4", conversationTitle: "Hỏi giá và giảm giá", speaker: "Nam", lineIndex: 3, totalLines: 5 },
  { id: "dc4-4", audio: audio_dc4_4, text: "Yes, members get ten percent off.", meaning: "Vâng, thành viên được giảm mười phần trăm.", focus: "percent off", topic: "Kinh doanh & khách hàng", level: "A2", accent: "Anh · nữ", conversationId: "conv4", conversationTitle: "Hỏi giá và giảm giá", speaker: "Nữ", lineIndex: 4, totalLines: 5 },
  { id: "dc4-5", audio: audio_dc4_5, text: "Great, I will take it.", meaning: "Tốt, tôi sẽ lấy chiếc này.", focus: "I will take it = tôi mua cái này", topic: "Kinh doanh & khách hàng", level: "A2", accent: "Ireland · nam", conversationId: "conv4", conversationTitle: "Hỏi giá và giảm giá", speaker: "Nam", lineIndex: 5, totalLines: 5 },
  { id: "dc5-1", audio: audio_dc5_1, text: "Thanks for coming in today. Could you tell me about your experience?", meaning: "Cảm ơn bạn đã đến hôm nay. Bạn kể về kinh nghiệm của mình được không?", focus: "thanks for + V-ing; Could you...?", topic: "Nhân sự & tuyển dụng", level: "B1", accent: "Mỹ · nữ", conversationId: "conv5", conversationTitle: "Phỏng vấn ứng viên", speaker: "Nữ", lineIndex: 1, totalLines: 5 },
  { id: "dc5-2", audio: audio_dc5_2, text: "Certainly. I worked in customer service for three years.", meaning: "Chắc chắn rồi. Tôi làm chăm sóc khách hàng ba năm.", focus: "for + khoảng thời gian", topic: "Nhân sự & tuyển dụng", level: "B1", accent: "Mỹ · nam", conversationId: "conv5", conversationTitle: "Phỏng vấn ứng viên", speaker: "Nam", lineIndex: 2, totalLines: 5 },
  { id: "dc5-3", audio: audio_dc5_3, text: "Why are you interested in this position?", meaning: "Vì sao bạn quan tâm vị trí này?", focus: "be interested in", topic: "Nhân sự & tuyển dụng", level: "B1", accent: "Mỹ · nữ", conversationId: "conv5", conversationTitle: "Phỏng vấn ứng viên", speaker: "Nữ", lineIndex: 3, totalLines: 5 },
  { id: "dc5-4", audio: audio_dc5_4, text: "I enjoy helping customers and solving problems quickly.", meaning: "Tôi thích giúp khách hàng và giải quyết vấn đề nhanh chóng.", focus: "enjoy + V-ing", topic: "Nhân sự & tuyển dụng", level: "B1", accent: "Mỹ · nam", conversationId: "conv5", conversationTitle: "Phỏng vấn ứng viên", speaker: "Nam", lineIndex: 4, totalLines: 5 },
  { id: "dc5-5", audio: audio_dc5_5, text: "We will contact you by the end of the week.", meaning: "Chúng tôi sẽ liên hệ bạn trước cuối tuần.", focus: "by the end of the week", topic: "Nhân sự & tuyển dụng", level: "B1", accent: "Mỹ · nữ", conversationId: "conv5", conversationTitle: "Phỏng vấn ứng viên", speaker: "Nữ", lineIndex: 5, totalLines: 5 },
  { id: "dc6-1", audio: audio_dc6_1, text: "Hello, I have a question about this invoice.", meaning: "Xin chào, tôi có câu hỏi về hóa đơn này.", focus: "a question about", topic: "Tài chính & thanh toán", level: "B1", accent: "Anh · nam", conversationId: "conv6", conversationTitle: "Hỏi về hóa đơn", speaker: "Nam", lineIndex: 1, totalLines: 5 },
  { id: "dc6-2", audio: audio_dc6_2, text: "Of course. Which part is unclear?", meaning: "Tất nhiên. Phần nào chưa rõ ạ?", focus: "which part", topic: "Tài chính & thanh toán", level: "B1", accent: "Anh · nữ", conversationId: "conv6", conversationTitle: "Hỏi về hóa đơn", speaker: "Nữ", lineIndex: 2, totalLines: 5 },
  { id: "dc6-3", audio: audio_dc6_3, text: "The delivery fee seems higher than last month.", meaning: "Phí giao hàng có vẻ cao hơn tháng trước.", focus: "seem + tính từ; higher than", topic: "Tài chính & thanh toán", level: "B1", accent: "Anh · nam", conversationId: "conv6", conversationTitle: "Hỏi về hóa đơn", speaker: "Nam", lineIndex: 3, totalLines: 5 },
  { id: "dc6-4", audio: audio_dc6_4, text: "Prices increased slightly at the beginning of June.", meaning: "Giá tăng nhẹ vào đầu tháng Sáu.", focus: "increase slightly; at the beginning of", topic: "Tài chính & thanh toán", level: "B1", accent: "Anh · nữ", conversationId: "conv6", conversationTitle: "Hỏi về hóa đơn", speaker: "Nữ", lineIndex: 4, totalLines: 5 },
  { id: "dc6-5", audio: audio_dc6_5, text: "I see. Could you send me the updated price list?", meaning: "Tôi hiểu rồi. Gửi tôi bảng giá cập nhật được không?", focus: "Could you send me...?", topic: "Tài chính & thanh toán", level: "B1", accent: "Anh · nam", conversationId: "conv6", conversationTitle: "Hỏi về hóa đơn", speaker: "Nam", lineIndex: 5, totalLines: 5 },
  { id: "dc7-1", audio: audio_dc7_1, text: "Has the shipment from the supplier arrived yet?", meaning: "Lô hàng từ nhà cung cấp đã tới chưa?", focus: "hiện tại hoàn thành + yet", topic: "Vận chuyển & kho bãi", level: "B1", accent: "Úc · nữ", conversationId: "conv7", conversationTitle: "Kiểm tra lô hàng", speaker: "Nữ", lineIndex: 1, totalLines: 5 },
  { id: "dc7-2", audio: audio_dc7_2, text: "Not yet. The truck is stuck in traffic downtown.", meaning: "Chưa. Xe tải kẹt xe ở trung tâm.", focus: "be stuck in traffic", topic: "Vận chuyển & kho bãi", level: "B1", accent: "Úc · nam", conversationId: "conv7", conversationTitle: "Kiểm tra lô hàng", speaker: "Nam", lineIndex: 2, totalLines: 5 },
  { id: "dc7-3", audio: audio_dc7_3, text: "When do you expect it to arrive?", meaning: "Bạn dự kiến khi nào hàng tới?", focus: "expect something to do", topic: "Vận chuyển & kho bãi", level: "B1", accent: "Úc · nữ", conversationId: "conv7", conversationTitle: "Kiểm tra lô hàng", speaker: "Nữ", lineIndex: 3, totalLines: 5 },
  { id: "dc7-4", audio: audio_dc7_4, text: "Probably within the next two hours.", meaning: "Có lẽ trong hai giờ tới.", focus: "within the next...", topic: "Vận chuyển & kho bãi", level: "B1", accent: "Úc · nam", conversationId: "conv7", conversationTitle: "Kiểm tra lô hàng", speaker: "Nam", lineIndex: 4, totalLines: 5 },
  { id: "dc7-5", audio: audio_dc7_5, text: "Please call me as soon as it gets here.", meaning: "Hãy gọi tôi ngay khi hàng tới.", focus: "as soon as + mệnh đề", topic: "Vận chuyển & kho bãi", level: "B1", accent: "Úc · nữ", conversationId: "conv7", conversationTitle: "Kiểm tra lô hàng", speaker: "Nữ", lineIndex: 5, totalLines: 5 },
  { id: "dc8-1", audio: audio_dc8_1, text: "Our last video performed really well this weekend.", meaning: "Video gần nhất của chúng ta hiệu quả rất tốt cuối tuần này.", focus: "perform well", topic: "Content & Marketing", level: "B1", accent: "Ireland · nam", conversationId: "conv8", conversationTitle: "Lên ý tưởng video", speaker: "Nam", lineIndex: 1, totalLines: 5 },
  { id: "dc8-2", audio: audio_dc8_2, text: "The hook in the first seconds kept viewers watching.", meaning: "Hook ở những giây đầu giữ người xem ở lại.", focus: "keep someone + V-ing", topic: "Content & Marketing", level: "B1", accent: "Anh · nữ", conversationId: "conv8", conversationTitle: "Lên ý tưởng video", speaker: "Nữ", lineIndex: 2, totalLines: 5 },
  { id: "dc8-3", audio: audio_dc8_3, text: "Should we make a second part this week?", meaning: "Tuần này chúng ta làm phần hai không?", focus: "Should we + V?", topic: "Content & Marketing", level: "B1", accent: "Ireland · nam", conversationId: "conv8", conversationTitle: "Lên ý tưởng video", speaker: "Nam", lineIndex: 3, totalLines: 5 },
  { id: "dc8-4", audio: audio_dc8_4, text: "Yes, and let's reply to the top comments first.", meaning: "Có, và hãy trả lời các bình luận nổi bật trước.", focus: "reply to comments", topic: "Content & Marketing", level: "B1", accent: "Anh · nữ", conversationId: "conv8", conversationTitle: "Lên ý tưởng video", speaker: "Nữ", lineIndex: 4, totalLines: 5 },
  { id: "dc8-5", audio: audio_dc8_5, text: "I'll draft the script and send it tonight.", meaning: "Tôi sẽ soạn kịch bản và gửi tối nay.", focus: "draft a script; will rút gọn", topic: "Content & Marketing", level: "B1", accent: "Ireland · nam", conversationId: "conv8", conversationTitle: "Lên ý tưởng video", speaker: "Nam", lineIndex: 5, totalLines: 5 },
  { id: "dc9-1", audio: audio_dc9_1, text: "Before we approve the budget, we need to review the projected expenses in detail.", meaning: "Trước khi phê duyệt ngân sách, chúng ta cần rà soát chi phí dự kiến chi tiết.", focus: "before + mệnh đề; in detail", topic: "Họp & giao tiếp", level: "B2", accent: "Mỹ · nữ", conversationId: "conv9", conversationTitle: "Thảo luận ngân sách dự án", speaker: "Nữ", lineIndex: 1, totalLines: 5 },
  { id: "dc9-2", audio: audio_dc9_2, text: "The largest cost is production, which accounts for nearly half of the total.", meaning: "Chi phí lớn nhất là sản xuất, chiếm gần một nửa tổng số.", focus: "account for; nearly half", topic: "Họp & giao tiếp", level: "B2", accent: "Mỹ · nam", conversationId: "conv9", conversationTitle: "Thảo luận ngân sách dự án", speaker: "Nam", lineIndex: 2, totalLines: 5 },
  { id: "dc9-3", audio: audio_dc9_3, text: "If we reduce the number of locations, we could save a considerable amount.", meaning: "Nếu giảm số địa điểm, chúng ta có thể tiết kiệm đáng kể.", focus: "điều kiện loại 2; a considerable amount", topic: "Họp & giao tiếp", level: "B2", accent: "Mỹ · nữ", conversationId: "conv9", conversationTitle: "Thảo luận ngân sách dự án", speaker: "Nữ", lineIndex: 3, totalLines: 5 },
  { id: "dc9-4", audio: audio_dc9_4, text: "That makes sense, provided the quality of the final product is not affected.", meaning: "Hợp lý, miễn là chất lượng sản phẩm cuối không bị ảnh hưởng.", focus: "provided that; bị động", topic: "Họp & giao tiếp", level: "B2", accent: "Mỹ · nam", conversationId: "conv9", conversationTitle: "Thảo luận ngân sách dự án", speaker: "Nam", lineIndex: 4, totalLines: 5 },
  { id: "dc9-5", audio: audio_dc9_5, text: "Let's revise the plan and present the updated figures tomorrow morning.", meaning: "Hãy sửa kế hoạch và trình bày số liệu cập nhật sáng mai.", focus: "Let's + V; updated figures", topic: "Họp & giao tiếp", level: "B2", accent: "Mỹ · nữ", conversationId: "conv9", conversationTitle: "Thảo luận ngân sách dự án", speaker: "Nữ", lineIndex: 5, totalLines: 5 },
  { id: "dc10-1", audio: audio_dc10_1, text: "All new hires are required to complete the online training modules before their first shift.", meaning: "Mọi nhân viên mới phải hoàn thành các học phần đào tạo trực tuyến trước ca đầu tiên.", focus: "be required to; before + danh từ", topic: "Nhân sự & tuyển dụng", level: "B2", accent: "Anh · nam", conversationId: "conv10", conversationTitle: "Đào tạo nhân viên mới", speaker: "Nam", lineIndex: 1, totalLines: 5 },
  { id: "dc10-2", audio: audio_dc10_2, text: "Will a mentor be assigned to each employee during the probation period?", meaning: "Mỗi nhân viên có được phân công người hướng dẫn trong thời gian thử việc không?", focus: "bị động tương lai; probation period", topic: "Nhân sự & tuyển dụng", level: "B2", accent: "Anh · nữ", conversationId: "conv10", conversationTitle: "Đào tạo nhân viên mới", speaker: "Nữ", lineIndex: 2, totalLines: 5 },
  { id: "dc10-3", audio: audio_dc10_3, text: "Yes, experienced staff members will guide them through the daily procedures.", meaning: "Có, nhân viên giàu kinh nghiệm sẽ hướng dẫn họ qua các quy trình hằng ngày.", focus: "guide someone through", topic: "Nhân sự & tuyển dụng", level: "B2", accent: "Anh · nam", conversationId: "conv10", conversationTitle: "Đào tạo nhân viên mới", speaker: "Nam", lineIndex: 3, totalLines: 5 },
  { id: "dc10-4", audio: audio_dc10_4, text: "That should help them become productive much more quickly.", meaning: "Điều đó giúp họ làm việc hiệu quả nhanh hơn nhiều.", focus: "become + tính từ; much more quickly", topic: "Nhân sự & tuyển dụng", level: "B2", accent: "Anh · nữ", conversationId: "conv10", conversationTitle: "Đào tạo nhân viên mới", speaker: "Nữ", lineIndex: 4, totalLines: 5 },
  { id: "dc10-5", audio: audio_dc10_5, text: "Exactly. We also schedule a feedback session after the first month.", meaning: "Đúng vậy. Chúng tôi cũng xếp buổi phản hồi sau tháng đầu tiên.", focus: "schedule a session; feedback", topic: "Nhân sự & tuyển dụng", level: "B2", accent: "Anh · nam", conversationId: "conv10", conversationTitle: "Đào tạo nhân viên mới", speaker: "Nam", lineIndex: 5, totalLines: 5 },
  { id: "dc11-1", audio: audio_dc11_1, text: "I'm calling because the software update caused several problems for our team.", meaning: "Tôi gọi vì bản cập nhật phần mềm gây nhiều vấn đề cho đội của chúng tôi.", focus: "cause problems for", topic: "Kinh doanh & khách hàng", level: "B2", accent: "Úc · nữ", conversationId: "conv11", conversationTitle: "Xử lý khiếu nại khách hàng", speaker: "Nữ", lineIndex: 1, totalLines: 5 },
  { id: "dc11-2", audio: audio_dc11_2, text: "I'm very sorry to hear that. Could you describe exactly what happened?", meaning: "Tôi rất tiếc khi nghe vậy. Chị mô tả chính xác điều đã xảy ra được không?", focus: "sorry to hear; describe what happened", topic: "Kinh doanh & khách hàng", level: "B2", accent: "Úc · nam", conversationId: "conv11", conversationTitle: "Xử lý khiếu nại khách hàng", speaker: "Nam", lineIndex: 2, totalLines: 5 },
  { id: "dc11-3", audio: audio_dc11_3, text: "The system kept freezing whenever we tried to upload large files.", meaning: "Hệ thống cứ bị treo mỗi khi chúng tôi tải tệp lớn lên.", focus: "keep + V-ing; whenever", topic: "Kinh doanh & khách hàng", level: "B2", accent: "Úc · nữ", conversationId: "conv11", conversationTitle: "Xử lý khiếu nại khách hàng", speaker: "Nữ", lineIndex: 3, totalLines: 5 },
  { id: "dc11-4", audio: audio_dc11_4, text: "Our engineers have already identified the issue and are preparing a fix.", meaning: "Kỹ sư của chúng tôi đã xác định vấn đề và đang chuẩn bị bản sửa.", focus: "hiện tại hoàn thành; prepare a fix", topic: "Kinh doanh & khách hàng", level: "B2", accent: "Úc · nam", conversationId: "conv11", conversationTitle: "Xử lý khiếu nại khách hàng", speaker: "Nam", lineIndex: 4, totalLines: 5 },
  { id: "dc11-5", audio: audio_dc11_5, text: "Thank you. Please notify us as soon as the update is available.", meaning: "Cảm ơn. Hãy thông báo cho chúng tôi ngay khi bản cập nhật có sẵn.", focus: "notify someone; as soon as; available", topic: "Kinh doanh & khách hàng", level: "B2", accent: "Úc · nữ", conversationId: "conv11", conversationTitle: "Xử lý khiếu nại khách hàng", speaker: "Nữ", lineIndex: 5, totalLines: 5 },
  { id: "dc12-1", audio: audio_dc12_1, text: "I'd like to change my return flight to an earlier departure, if possible.", meaning: "Tôi muốn đổi chuyến bay về sang chuyến khởi hành sớm hơn nếu có thể.", focus: "would like to; if possible", topic: "Du lịch & khách sạn", level: "B2", accent: "Ireland · nam", conversationId: "conv12", conversationTitle: "Đổi lịch chuyến bay công tác", speaker: "Nam", lineIndex: 1, totalLines: 5 },
  { id: "dc12-2", audio: audio_dc12_2, text: "Let me check availability. There is a seat on the six o'clock flight.", meaning: "Để tôi kiểm tra chỗ trống. Có một ghế trên chuyến sáu giờ.", focus: "availability; a seat on the flight", topic: "Du lịch & khách sạn", level: "B2", accent: "Anh · nữ", conversationId: "conv12", conversationTitle: "Đổi lịch chuyến bay công tác", speaker: "Nữ", lineIndex: 2, totalLines: 5 },
  { id: "dc12-3", audio: audio_dc12_3, text: "That would be ideal, since my meeting ends at four thirty.", meaning: "Vậy thì lý tưởng, vì cuộc họp của tôi kết thúc lúc bốn giờ ba mươi.", focus: "since = vì; ends at", topic: "Du lịch & khách sạn", level: "B2", accent: "Ireland · nam", conversationId: "conv12", conversationTitle: "Đổi lịch chuyến bay công tác", speaker: "Nam", lineIndex: 3, totalLines: 5 },
  { id: "dc12-4", audio: audio_dc12_4, text: "A small change fee applies, but the difference in fare will be refunded.", meaning: "Có một khoản phí đổi nhỏ, nhưng chênh lệch giá vé sẽ được hoàn.", focus: "apply; bị động tương lai; refund", topic: "Du lịch & khách sạn", level: "B2", accent: "Anh · nữ", conversationId: "conv12", conversationTitle: "Đổi lịch chuyến bay công tác", speaker: "Nữ", lineIndex: 4, totalLines: 5 },
  { id: "dc12-5", audio: audio_dc12_5, text: "That's acceptable. Please send the revised itinerary to my email.", meaning: "Chấp nhận được. Hãy gửi lịch trình đã sửa vào email của tôi.", focus: "revised itinerary", topic: "Du lịch & khách sạn", level: "B2", accent: "Ireland · nam", conversationId: "conv12", conversationTitle: "Đổi lịch chuyến bay công tác", speaker: "Nam", lineIndex: 5, totalLines: 5 },
];
