// Dictation đợt 2: +24 conversation (120 câu) theo 12 chủ đề TOEIC, cấp A2/B1/B2.
// Audio hai giọng nam/nữ luân phiên accent Mỹ/Anh/Úc/Canada/Ireland, thu bằng bundled TTS.
// Nội dung tự biên soạn mới, không sao chép DailyDictation/sách/đề thi.
import type { DictationItem } from "./data";

import dy1 from "./assets/dy1.mp3";
import dy2 from "./assets/dy2.mp3";
import dy3 from "./assets/dy3.mp3";
import dy4 from "./assets/dy4.mp3";
import dy5 from "./assets/dy5.mp3";
import dy6 from "./assets/dy6.mp3";
import dy7 from "./assets/dy7.mp3";
import dy8 from "./assets/dy8.mp3";
import dy9 from "./assets/dy9.mp3";
import dy10 from "./assets/dy10.mp3";
import dy11 from "./assets/dy11.mp3";
import dy12 from "./assets/dy12.mp3";
import dy13 from "./assets/dy13.mp3";
import dy14 from "./assets/dy14.mp3";
import dy15 from "./assets/dy15.mp3";
import dy16 from "./assets/dy16.mp3";
import dy17 from "./assets/dy17.mp3";
import dy18 from "./assets/dy18.mp3";
import dy19 from "./assets/dy19.mp3";
import dy20 from "./assets/dy20.mp3";
import dy21 from "./assets/dy21.mp3";
import dy22 from "./assets/dy22.mp3";
import dy23 from "./assets/dy23.mp3";
import dy24 from "./assets/dy24.mp3";
import dy25 from "./assets/dy25.mp3";
import dy26 from "./assets/dy26.mp3";
import dy27 from "./assets/dy27.mp3";
import dy28 from "./assets/dy28.mp3";
import dy29 from "./assets/dy29.mp3";
import dy30 from "./assets/dy30.mp3";
import dy31 from "./assets/dy31.mp3";
import dy32 from "./assets/dy32.mp3";
import dy33 from "./assets/dy33.mp3";
import dy34 from "./assets/dy34.mp3";
import dy35 from "./assets/dy35.mp3";
import dy36 from "./assets/dy36.mp3";
import dy37 from "./assets/dy37.mp3";
import dy38 from "./assets/dy38.mp3";
import dy39 from "./assets/dy39.mp3";
import dy40 from "./assets/dy40.mp3";
import dy41 from "./assets/dy41.mp3";
import dy42 from "./assets/dy42.mp3";
import dy43 from "./assets/dy43.mp3";
import dy44 from "./assets/dy44.mp3";
import dy45 from "./assets/dy45.mp3";
import dy46 from "./assets/dy46.mp3";
import dy47 from "./assets/dy47.mp3";
import dy48 from "./assets/dy48.mp3";
import dy49 from "./assets/dy49.mp3";
import dy50 from "./assets/dy50.mp3";
import dy51 from "./assets/dy51.mp3";
import dy52 from "./assets/dy52.mp3";
import dy53 from "./assets/dy53.mp3";
import dy54 from "./assets/dy54.mp3";
import dy55 from "./assets/dy55.mp3";
import dy56 from "./assets/dy56.mp3";
import dy57 from "./assets/dy57.mp3";
import dy58 from "./assets/dy58.mp3";
import dy59 from "./assets/dy59.mp3";
import dy60 from "./assets/dy60.mp3";
import dy61 from "./assets/dy61.mp3";
import dy62 from "./assets/dy62.mp3";
import dy63 from "./assets/dy63.mp3";
import dy64 from "./assets/dy64.mp3";
import dy65 from "./assets/dy65.mp3";
import dy66 from "./assets/dy66.mp3";
import dy67 from "./assets/dy67.mp3";
import dy68 from "./assets/dy68.mp3";
import dy69 from "./assets/dy69.mp3";
import dy70 from "./assets/dy70.mp3";
import dy71 from "./assets/dy71.mp3";
import dy72 from "./assets/dy72.mp3";
import dy73 from "./assets/dy73.mp3";
import dy74 from "./assets/dy74.mp3";
import dy75 from "./assets/dy75.mp3";
import dy76 from "./assets/dy76.mp3";
import dy77 from "./assets/dy77.mp3";
import dy78 from "./assets/dy78.mp3";
import dy79 from "./assets/dy79.mp3";
import dy80 from "./assets/dy80.mp3";
import dy81 from "./assets/dy81.mp3";
import dy82 from "./assets/dy82.mp3";
import dy83 from "./assets/dy83.mp3";
import dy84 from "./assets/dy84.mp3";
import dy85 from "./assets/dy85.mp3";
import dy86 from "./assets/dy86.mp3";
import dy87 from "./assets/dy87.mp3";
import dy88 from "./assets/dy88.mp3";
import dy89 from "./assets/dy89.mp3";
import dy90 from "./assets/dy90.mp3";
import dy91 from "./assets/dy91.mp3";
import dy92 from "./assets/dy92.mp3";
import dy93 from "./assets/dy93.mp3";
import dy94 from "./assets/dy94.mp3";
import dy95 from "./assets/dy95.mp3";
import dy96 from "./assets/dy96.mp3";
import dy97 from "./assets/dy97.mp3";
import dy98 from "./assets/dy98.mp3";
import dy99 from "./assets/dy99.mp3";
import dy100 from "./assets/dy100.mp3";
import dy101 from "./assets/dy101.mp3";
import dy102 from "./assets/dy102.mp3";
import dy103 from "./assets/dy103.mp3";
import dy104 from "./assets/dy104.mp3";
import dy105 from "./assets/dy105.mp3";
import dy106 from "./assets/dy106.mp3";
import dy107 from "./assets/dy107.mp3";
import dy108 from "./assets/dy108.mp3";
import dy109 from "./assets/dy109.mp3";
import dy110 from "./assets/dy110.mp3";
import dy111 from "./assets/dy111.mp3";
import dy112 from "./assets/dy112.mp3";
import dy113 from "./assets/dy113.mp3";
import dy114 from "./assets/dy114.mp3";
import dy115 from "./assets/dy115.mp3";
import dy116 from "./assets/dy116.mp3";
import dy117 from "./assets/dy117.mp3";
import dy118 from "./assets/dy118.mp3";
import dy119 from "./assets/dy119.mp3";
import dy120 from "./assets/dy120.mp3";

const AUDIO: string[] = [dy1, dy2, dy3, dy4, dy5, dy6, dy7, dy8, dy9, dy10, dy11, dy12, dy13, dy14, dy15, dy16, dy17, dy18, dy19, dy20, dy21, dy22, dy23, dy24, dy25, dy26, dy27, dy28, dy29, dy30, dy31, dy32, dy33, dy34, dy35, dy36, dy37, dy38, dy39, dy40, dy41, dy42, dy43, dy44, dy45, dy46, dy47, dy48, dy49, dy50, dy51, dy52, dy53, dy54, dy55, dy56, dy57, dy58, dy59, dy60, dy61, dy62, dy63, dy64, dy65, dy66, dy67, dy68, dy69, dy70, dy71, dy72, dy73, dy74, dy75, dy76, dy77, dy78, dy79, dy80, dy81, dy82, dy83, dy84, dy85, dy86, dy87, dy88, dy89, dy90, dy91, dy92, dy93, dy94, dy95, dy96, dy97, dy98, dy99, dy100, dy101, dy102, dy103, dy104, dy105, dy106, dy107, dy108, dy109, dy110, dy111, dy112, dy113, dy114, dy115, dy116, dy117, dy118, dy119, dy120];

type Line = [string, string, string, string];
const CONVERSATIONS: { title: string; topic: string; level: string; accent: string; lines: Line[] }[] = [
  { title: "Nhờ in tài liệu họp", topic: "Công việc & văn phòng", level: "A2", accent: "Mỹ", lines: [
    ["W", "Could you print twenty copies of the agenda for me?", "Bạn in giúp tôi hai mươi bản chương trình họp được không?", "Could you + V; copies of"],
    ["M", "Sure, but the printer on this floor is out of paper.", "Được, nhưng máy in ở tầng này hết giấy rồi.", "be out of paper"],
    ["W", "There is another printer near the entrance.", "Có một máy in khác gần lối vào.", "There is + danh từ số ít"],
    ["M", "I will use that one and bring the copies to your desk.", "Tôi sẽ dùng máy đó và mang bản in đến bàn của bạn.", "will + V; bring something to"],
    ["W", "Thanks, please leave them beside my computer.", "Cảm ơn, hãy để chúng cạnh máy tính của tôi.", "leave something beside"],
  ] },
  { title: "Sửa lịch làm việc tuần tới", topic: "Công việc & văn phòng", level: "B1", accent: "Anh", lines: [
    ["M", "The deadline for the monthly report has been moved to Thursday.", "Hạn nộp báo cáo tháng đã được dời sang thứ Năm.", "hiện tại hoàn thành bị động; move to"],
    ["W", "That gives us one more day to check the figures.", "Vậy chúng ta có thêm một ngày để kiểm tra số liệu.", "give someone time to V"],
    ["M", "I have already updated the shared schedule.", "Tôi đã cập nhật lịch dùng chung rồi.", "already + hiện tại hoàn thành"],
    ["W", "Could you also notify the branch office by email?", "Bạn cũng thông báo cho văn phòng chi nhánh qua email được không?", "notify someone by email"],
    ["M", "I will send the message before I leave today.", "Tôi sẽ gửi tin nhắn trước khi ra về hôm nay.", "before + mệnh đề"],
  ] },
  { title: "Chuẩn bị thuyết trình", topic: "Họp & giao tiếp", level: "B1", accent: "Úc", lines: [
    ["W", "Have you finished the slides for tomorrow's presentation?", "Bạn đã làm xong slide cho bài thuyết trình ngày mai chưa?", "hiện tại hoàn thành; slides for"],
    ["M", "Almost, but I still need the latest sales chart.", "Gần xong, nhưng tôi vẫn cần biểu đồ doanh số mới nhất.", "still need; latest"],
    ["W", "The manager sent it to us this morning.", "Quản lý đã gửi nó cho chúng ta sáng nay.", "send something to someone"],
    ["M", "Then I can add it to the final section.", "Vậy tôi có thể thêm nó vào phần cuối.", "add something to"],
    ["W", "Please send me the file so I can review it tonight.", "Hãy gửi tôi file để tối nay tôi xem lại.", "so + mệnh đề mục đích"],
  ] },
  { title: "Thương lượng hợp đồng", topic: "Họp & giao tiếp", level: "B2", accent: "Canada", lines: [
    ["M", "We are prepared to extend the contract if the price remains unchanged.", "Chúng tôi sẵn sàng gia hạn hợp đồng nếu giá không đổi.", "be prepared to V; remain unchanged"],
    ["W", "That would be acceptable, provided delivery is guaranteed within a week.", "Điều đó có thể chấp nhận được, miễn là giao hàng được bảo đảm trong một tuần.", "provided + mệnh đề; within"],
    ["M", "We can include that condition in the revised agreement.", "Chúng tôi có thể đưa điều kiện đó vào thỏa thuận đã sửa.", "include something in"],
    ["W", "Our director will need to approve the final version.", "Giám đốc của chúng tôi sẽ cần phê duyệt bản cuối.", "need to approve"],
    ["M", "I will email it to you as soon as it is ready.", "Tôi sẽ gửi email cho bạn ngay khi nó sẵn sàng.", "as soon as"],
  ] },
  { title: "Lên lịch đăng bài", topic: "Content & Marketing", level: "A2", accent: "Ireland", lines: [
    ["W", "When should we post the new product video?", "Khi nào chúng ta nên đăng video sản phẩm mới?", "should + V; post a video"],
    ["M", "Our audience is most active at seven in the evening.", "Khán giả của chúng ta hoạt động nhiều nhất lúc bảy giờ tối.", "be most active at"],
    ["W", "I will prepare the caption this afternoon.", "Tôi sẽ chuẩn bị chú thích chiều nay.", "prepare something"],
    ["M", "Please add a question to encourage comments.", "Hãy thêm một câu hỏi để khuyến khích bình luận.", "encourage + danh từ"],
    ["W", "I will also pin the price list at the top.", "Tôi cũng sẽ ghim bảng giá ở trên cùng.", "pin something at the top"],
  ] },
  { title: "Đánh giá chiến dịch quảng cáo", topic: "Content & Marketing", level: "B2", accent: "Mỹ", lines: [
    ["M", "Engagement increased sharply after we shortened the opening scene.", "Tương tác tăng mạnh sau khi chúng ta rút ngắn cảnh mở đầu.", "increase sharply; after + mệnh đề"],
    ["W", "However, the conversion rate is still below our target.", "Tuy nhiên, tỉ lệ chuyển đổi vẫn dưới mục tiêu của chúng ta.", "below our target"],
    ["M", "Perhaps the offer appears too late in the video.", "Có lẽ ưu đãi xuất hiện quá muộn trong video.", "appear too late"],
    ["W", "Let us move it to the first ten seconds.", "Hãy chuyển nó lên mười giây đầu tiên.", "Let us + V; move to"],
    ["M", "We should test that version before increasing the budget.", "Chúng ta nên thử phiên bản đó trước khi tăng ngân sách.", "before + V-ing"],
  ] },
  { title: "Khách hỏi đổi sản phẩm", topic: "Kinh doanh & khách hàng", level: "A2", accent: "Anh", lines: [
    ["W", "I bought this jacket yesterday, but it is too small.", "Tôi mua chiếc áo này hôm qua, nhưng nó quá nhỏ.", "too + tính từ"],
    ["M", "Would you like a larger size or a refund?", "Bạn muốn size lớn hơn hay hoàn tiền?", "Would you like... or...?"],
    ["W", "A larger size would be better.", "Size lớn hơn sẽ tốt hơn.", "would be better"],
    ["M", "We have one in blue at the front counter.", "Chúng tôi có một chiếc màu xanh ở quầy phía trước.", "have something in + màu"],
    ["W", "That color is fine, thank you.", "Màu đó được, cảm ơn bạn.", "be fine"],
  ] },
  { title: "Khảo sát mức hài lòng", topic: "Kinh doanh & khách hàng", level: "B1", accent: "Úc", lines: [
    ["M", "Most customers said the staff were helpful and polite.", "Hầu hết khách hàng nói nhân viên nhiệt tình và lịch sự.", "said + mệnh đề"],
    ["W", "Did anyone mention the long waiting time?", "Có ai nhắc đến thời gian chờ lâu không?", "mention + danh từ"],
    ["M", "Several people asked us to open another checkout counter.", "Một số người yêu cầu chúng ta mở thêm quầy thanh toán.", "ask someone to V"],
    ["W", "We can do that during the weekend rush.", "Chúng ta có thể làm vậy vào giờ đông cuối tuần.", "during + danh từ"],
    ["M", "I will include the suggestion in my report.", "Tôi sẽ đưa đề xuất vào báo cáo của mình.", "include something in"],
  ] },
  { title: "Hẹn phỏng vấn", topic: "Nhân sự & tuyển dụng", level: "A2", accent: "Canada", lines: [
    ["W", "Thank you for applying for the sales position.", "Cảm ơn bạn đã ứng tuyển vị trí bán hàng.", "apply for a position"],
    ["M", "I am available for an interview on Friday morning.", "Tôi rảnh phỏng vấn vào sáng thứ Sáu.", "be available for"],
    ["W", "Please bring a copy of your resume.", "Hãy mang theo một bản sơ yếu lý lịch.", "bring a copy of"],
    ["M", "Should I arrive a few minutes early?", "Tôi có nên đến sớm vài phút không?", "arrive early"],
    ["W", "Yes, our office is on the fifth floor.", "Vâng, văn phòng của chúng tôi ở tầng năm.", "on the fifth floor"],
  ] },
  { title: "Đánh giá nhân viên mới", topic: "Nhân sự & tuyển dụng", level: "B2", accent: "Ireland", lines: [
    ["M", "She has adapted to the team more quickly than we expected.", "Cô ấy hòa nhập với đội nhanh hơn chúng ta mong đợi.", "adapt to; more quickly than"],
    ["W", "Her reports are accurate, although she still needs guidance with clients.", "Báo cáo của cô ấy chính xác, dù cô ấy vẫn cần hướng dẫn khi làm việc với khách hàng.", "although + mệnh đề"],
    ["M", "We could assign her a mentor for the next month.", "Chúng ta có thể chỉ định một người hướng dẫn cho cô ấy trong tháng tới.", "assign someone a mentor"],
    ["W", "That would help her handle difficult requests with confidence.", "Điều đó sẽ giúp cô ấy xử lý các yêu cầu khó một cách tự tin.", "help someone V; with confidence"],
    ["M", "I will discuss the plan with her supervisor tomorrow.", "Tôi sẽ thảo luận kế hoạch với cấp trên của cô ấy ngày mai.", "discuss something with someone"],
  ] },
  { title: "Hỏi đường đến khách sạn", topic: "Du lịch & khách sạn", level: "A2", accent: "Mỹ", lines: [
    ["W", "Excuse me, how can I get to the Riverside Hotel?", "Xin lỗi, tôi đến khách sạn Riverside bằng cách nào?", "How can I get to...?"],
    ["M", "Take the airport shuttle and get off at the second stop.", "Hãy đi xe đưa đón sân bay và xuống ở điểm dừng thứ hai.", "take a shuttle; get off at"],
    ["W", "How long does the trip take?", "Chuyến đi mất bao lâu?", "How long does it take?"],
    ["M", "It takes about twenty minutes in normal traffic.", "Mất khoảng hai mươi phút khi giao thông bình thường.", "It takes + thời gian"],
    ["W", "Thank you, I will wait by the main entrance.", "Cảm ơn, tôi sẽ đợi ở lối vào chính.", "wait by"],
  ] },
  { title: "Khiếu nại phòng khách sạn", topic: "Du lịch & khách sạn", level: "B1", accent: "Anh", lines: [
    ["M", "The air conditioner in my room is making a loud noise.", "Máy lạnh trong phòng tôi đang phát ra tiếng ồn lớn.", "hiện tại tiếp diễn"],
    ["W", "I apologize for the inconvenience, sir.", "Tôi xin lỗi vì sự bất tiện này, thưa ông.", "apologize for"],
    ["M", "Could someone repair it this evening?", "Có ai sửa nó tối nay được không?", "Could someone + V?"],
    ["W", "Our technician is busy, but we can move you to another room.", "Kỹ thuật viên của chúng tôi đang bận, nhưng chúng tôi có thể chuyển ông sang phòng khác.", "move someone to"],
    ["M", "That would be fine if the room is on the same floor.", "Vậy được nếu phòng ở cùng tầng.", "on the same floor"],
  ] },
  { title: "Thanh toán hóa đơn", topic: "Tài chính & thanh toán", level: "A2", accent: "Úc", lines: [
    ["W", "Can I pay this invoice by credit card?", "Tôi thanh toán hóa đơn này bằng thẻ tín dụng được không?", "pay by credit card"],
    ["M", "Yes, or you can transfer the money to our bank account.", "Được, hoặc bạn có thể chuyển tiền vào tài khoản ngân hàng của chúng tôi.", "transfer money to"],
    ["W", "Please send me a receipt after the payment.", "Hãy gửi tôi biên lai sau khi thanh toán.", "send someone something"],
    ["M", "I will email it to you right away.", "Tôi sẽ gửi email cho bạn ngay lập tức.", "right away"],
    ["W", "Thank you for your help.", "Cảm ơn sự giúp đỡ của bạn.", "thank someone for"],
  ] },
  { title: "Cắt giảm chi phí", topic: "Tài chính & thanh toán", level: "B2", accent: "Canada", lines: [
    ["M", "Our travel expenses exceeded the budget by nearly ten percent.", "Chi phí đi lại của chúng ta vượt ngân sách gần mười phần trăm.", "exceed by; nearly"],
    ["W", "Most of the increase came from last-minute flight bookings.", "Phần lớn mức tăng đến từ việc đặt chuyến bay vào phút cuối.", "come from"],
    ["M", "Employees should book flights at least two weeks in advance.", "Nhân viên nên đặt chuyến bay trước ít nhất hai tuần.", "at least; in advance"],
    ["W", "We also need to review the cost of office supplies.", "Chúng ta cũng cần xem lại chi phí văn phòng phẩm.", "review the cost of"],
    ["M", "I will prepare a detailed report for the finance team.", "Tôi sẽ chuẩn bị báo cáo chi tiết cho đội tài chính.", "prepare something for someone"],
  ] },
  { title: "Kiểm tra hàng trong kho", topic: "Vận chuyển & kho bãi", level: "B1", accent: "Ireland", lines: [
    ["W", "Have all the boxes from the supplier arrived?", "Tất cả hộp từ nhà cung cấp đã đến chưa?", "hiện tại hoàn thành"],
    ["M", "Thirty boxes arrived, but two are still missing.", "Ba mươi hộp đã đến, nhưng hai hộp vẫn còn thiếu.", "still missing"],
    ["W", "Please check the delivery note again.", "Hãy kiểm tra lại phiếu giao hàng.", "check something again"],
    ["M", "The note says the remaining boxes will come tomorrow.", "Phiếu ghi các hộp còn lại sẽ đến ngày mai.", "remaining + danh từ"],
    ["W", "Store the received goods on the shelves near the dock.", "Hãy cất hàng đã nhận lên kệ gần khu bốc dỡ.", "store something on"],
  ] },
  { title: "Giao hàng bị chậm", topic: "Vận chuyển & kho bãi", level: "B2", accent: "Mỹ", lines: [
    ["M", "The shipment was delayed because the truck broke down on the highway.", "Lô hàng bị chậm vì xe tải hỏng trên đường cao tốc.", "bị động quá khứ; break down"],
    ["W", "Have the customers been informed about the new delivery time?", "Khách hàng đã được thông báo về thời gian giao mới chưa?", "hiện tại hoàn thành bị động"],
    ["M", "We contacted the largest clients this morning.", "Chúng tôi đã liên hệ các khách hàng lớn nhất sáng nay.", "contact someone"],
    ["W", "Please offer a discount to anyone affected by the delay.", "Hãy giảm giá cho bất kỳ ai bị ảnh hưởng bởi sự chậm trễ.", "anyone affected by"],
    ["M", "I will update the tracking system before noon.", "Tôi sẽ cập nhật hệ thống theo dõi trước buổi trưa.", "before + thời gian"],
  ] },
  { title: "Đặt bàn nhà hàng", topic: "Nhà hàng & dịch vụ", level: "A2", accent: "Anh", lines: [
    ["W", "I would like to reserve a table for six people.", "Tôi muốn đặt bàn cho sáu người.", "reserve a table for"],
    ["M", "What time would you prefer?", "Bạn muốn lúc mấy giờ?", "would prefer"],
    ["W", "Seven thirty on Saturday evening, please.", "Bảy giờ ba mươi tối thứ Bảy, làm ơn.", "giờ + on + thứ"],
    ["M", "We have a table near the window.", "Chúng tôi có một bàn gần cửa sổ.", "near the window"],
    ["W", "That sounds perfect.", "Nghe tuyệt vời.", "That sounds + tính từ"],
  ] },
  { title: "Phục vụ tiệc công ty", topic: "Nhà hàng & dịch vụ", level: "B1", accent: "Úc", lines: [
    ["M", "The company dinner will begin with a short speech.", "Bữa tối công ty sẽ bắt đầu bằng một bài phát biểu ngắn.", "begin with"],
    ["W", "Should we serve the main course immediately afterward?", "Chúng ta có nên phục vụ món chính ngay sau đó không?", "immediately afterward"],
    ["M", "Wait about ten minutes so guests can finish their salads.", "Hãy đợi khoảng mười phút để khách ăn xong salad.", "so + mệnh đề"],
    ["W", "Two guests have requested vegetarian meals.", "Hai vị khách đã yêu cầu món chay.", "request something"],
    ["M", "The chef has already prepared those dishes separately.", "Đầu bếp đã chuẩn bị riêng các món đó rồi.", "already + hiện tại hoàn thành"],
  ] },
  { title: "Máy tính bị lỗi", topic: "Công nghệ & thiết bị", level: "A2", accent: "Canada", lines: [
    ["W", "My computer screen went black during the meeting.", "Màn hình máy tính của tôi bị đen trong cuộc họp.", "go black; during"],
    ["M", "Did you try restarting the device?", "Bạn đã thử khởi động lại thiết bị chưa?", "try + V-ing"],
    ["W", "Yes, but the problem happened again.", "Rồi, nhưng vấn đề lại xảy ra.", "happen again"],
    ["M", "I will send a technician to your office.", "Tôi sẽ cử kỹ thuật viên đến văn phòng của bạn.", "send someone to"],
    ["W", "Please ask him to bring a spare monitor.", "Hãy nhờ anh ấy mang theo màn hình dự phòng.", "ask someone to V"],
  ] },
  { title: "Cập nhật phần mềm", topic: "Công nghệ & thiết bị", level: "B2", accent: "Ireland", lines: [
    ["M", "The new software will be installed on all computers this weekend.", "Phần mềm mới sẽ được cài trên mọi máy tính cuối tuần này.", "tương lai bị động"],
    ["W", "Employees should save their work before leaving on Friday.", "Nhân viên nên lưu công việc trước khi ra về vào thứ Sáu.", "before + V-ing"],
    ["M", "The update is expected to improve network security.", "Bản cập nhật được kỳ vọng sẽ cải thiện bảo mật mạng.", "be expected to V"],
    ["W", "Will the system be unavailable during the installation?", "Hệ thống có không dùng được trong lúc cài đặt không?", "be unavailable during"],
    ["M", "Only for about two hours on Saturday night.", "Chỉ khoảng hai giờ vào tối thứ Bảy.", "only for + thời gian"],
  ] },
  { title: "Kiểm tra chất lượng", topic: "Sản xuất & chất lượng", level: "B1", accent: "Mỹ", lines: [
    ["W", "How many defective products did the inspection find?", "Cuộc kiểm tra phát hiện bao nhiêu sản phẩm lỗi?", "How many + danh từ đếm được"],
    ["M", "Only three out of five hundred units.", "Chỉ ba trong năm trăm đơn vị.", "out of"],
    ["W", "That is much better than last month.", "Tốt hơn nhiều so với tháng trước.", "much better than"],
    ["M", "The new machine has reduced errors on the assembly line.", "Máy mới đã giảm lỗi trên dây chuyền lắp ráp.", "hiện tại hoàn thành; reduce errors"],
    ["W", "Please record the results in the quality report.", "Hãy ghi kết quả vào báo cáo chất lượng.", "record something in"],
  ] },
  { title: "Thay đổi vật liệu sản xuất", topic: "Sản xuất & chất lượng", level: "B2", accent: "Anh", lines: [
    ["M", "The proposed material is lighter but considerably more expensive.", "Vật liệu đề xuất nhẹ hơn nhưng đắt hơn đáng kể.", "considerably + so sánh hơn"],
    ["W", "Would it make the final product more durable?", "Nó có làm sản phẩm cuối bền hơn không?", "make something + tính từ"],
    ["M", "Tests suggest it could last twice as long.", "Các thử nghiệm cho thấy nó có thể bền gấp đôi.", "twice as long"],
    ["W", "Then the higher cost may be justified.", "Vậy chi phí cao hơn có thể hợp lý.", "be justified"],
    ["M", "We should present the evidence to the production manager.", "Chúng ta nên trình bằng chứng cho quản lý sản xuất.", "present something to someone"],
  ] },
  { title: "Đào tạo an toàn lao động", topic: "Y tế & an toàn", level: "B1", accent: "Úc", lines: [
    ["W", "All new employees must attend the safety training.", "Mọi nhân viên mới phải tham dự đào tạo an toàn.", "must + V; attend training"],
    ["M", "When is the next session scheduled?", "Buổi tiếp theo được lên lịch khi nào?", "be scheduled"],
    ["W", "It will be held in the main hall on Monday.", "Nó sẽ được tổ chức ở hội trường chính vào thứ Hai.", "be held in"],
    ["M", "Should participants bring their identification cards?", "Người tham dự có nên mang thẻ nhận dạng không?", "bring something"],
    ["W", "Yes, attendance will be recorded at the entrance.", "Có, việc tham dự sẽ được ghi nhận ở lối vào.", "tương lai bị động"],
  ] },
  { title: "Khám sức khỏe định kỳ", topic: "Y tế & an toàn", level: "B2", accent: "Canada", lines: [
    ["M", "The annual health examinations will begin next week.", "Khám sức khỏe hằng năm sẽ bắt đầu tuần tới.", "annual + danh từ"],
    ["W", "Employees can choose an appointment through the company website.", "Nhân viên có thể chọn lịch hẹn qua website công ty.", "through + kênh"],
    ["M", "Those who work night shifts need special arrangements.", "Những người làm ca đêm cần sắp xếp đặc biệt.", "those who + mệnh đề"],
    ["W", "The clinic has agreed to open earlier for them.", "Phòng khám đã đồng ý mở sớm hơn cho họ.", "agree to V"],
    ["M", "Please remind everyone to bring their insurance cards.", "Hãy nhắc mọi người mang thẻ bảo hiểm.", "remind someone to V"],
  ] },
];

export const NEW_DICTATION_2: DictationItem[] = CONVERSATIONS.flatMap((conv, ci) =>
  conv.lines.map(([speaker, text, meaning, focus], li) => ({
    id: `dy${ci * 5 + li + 1}`,
    audio: AUDIO[ci * 5 + li]!,
    text,
    meaning,
    focus,
    topic: conv.topic,
    level: conv.level,
    accent: `${conv.accent} · ${speaker === "W" ? "nữ" : "nam"}`,
    conversationId: `conv-new-${ci + 1}`,
    conversationTitle: conv.title,
    speaker: speaker === "W" ? "Woman" : "Man",
    lineIndex: li + 1,
    totalLines: conv.lines.length,
  })),
);
