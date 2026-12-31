// Dictation đợt 3: +16 conversation (80 câu), đưa mọi chủ đề lên 25-50 câu,
// bổ sung cấp còn mỏng (Sản xuất/Y tế A2, Công nghệ/Nhà hàng B1-B2...).
// Audio hai giọng nam/nữ accent Mỹ/Anh/Úc/Ireland, thu bằng bundled TTS. Nội dung tự biên soạn mới.
import type { DictationItem } from "./data";

import dz1 from "./assets/dz1.mp3";
import dz2 from "./assets/dz2.mp3";
import dz3 from "./assets/dz3.mp3";
import dz4 from "./assets/dz4.mp3";
import dz5 from "./assets/dz5.mp3";
import dz6 from "./assets/dz6.mp3";
import dz7 from "./assets/dz7.mp3";
import dz8 from "./assets/dz8.mp3";
import dz9 from "./assets/dz9.mp3";
import dz10 from "./assets/dz10.mp3";
import dz11 from "./assets/dz11.mp3";
import dz12 from "./assets/dz12.mp3";
import dz13 from "./assets/dz13.mp3";
import dz14 from "./assets/dz14.mp3";
import dz15 from "./assets/dz15.mp3";
import dz16 from "./assets/dz16.mp3";
import dz17 from "./assets/dz17.mp3";
import dz18 from "./assets/dz18.mp3";
import dz19 from "./assets/dz19.mp3";
import dz20 from "./assets/dz20.mp3";
import dz21 from "./assets/dz21.mp3";
import dz22 from "./assets/dz22.mp3";
import dz23 from "./assets/dz23.mp3";
import dz24 from "./assets/dz24.mp3";
import dz25 from "./assets/dz25.mp3";
import dz26 from "./assets/dz26.mp3";
import dz27 from "./assets/dz27.mp3";
import dz28 from "./assets/dz28.mp3";
import dz29 from "./assets/dz29.mp3";
import dz30 from "./assets/dz30.mp3";
import dz31 from "./assets/dz31.mp3";
import dz32 from "./assets/dz32.mp3";
import dz33 from "./assets/dz33.mp3";
import dz34 from "./assets/dz34.mp3";
import dz35 from "./assets/dz35.mp3";
import dz36 from "./assets/dz36.mp3";
import dz37 from "./assets/dz37.mp3";
import dz38 from "./assets/dz38.mp3";
import dz39 from "./assets/dz39.mp3";
import dz40 from "./assets/dz40.mp3";
import dz41 from "./assets/dz41.mp3";
import dz42 from "./assets/dz42.mp3";
import dz43 from "./assets/dz43.mp3";
import dz44 from "./assets/dz44.mp3";
import dz45 from "./assets/dz45.mp3";
import dz46 from "./assets/dz46.mp3";
import dz47 from "./assets/dz47.mp3";
import dz48 from "./assets/dz48.mp3";
import dz49 from "./assets/dz49.mp3";
import dz50 from "./assets/dz50.mp3";
import dz51 from "./assets/dz51.mp3";
import dz52 from "./assets/dz52.mp3";
import dz53 from "./assets/dz53.mp3";
import dz54 from "./assets/dz54.mp3";
import dz55 from "./assets/dz55.mp3";
import dz56 from "./assets/dz56.mp3";
import dz57 from "./assets/dz57.mp3";
import dz58 from "./assets/dz58.mp3";
import dz59 from "./assets/dz59.mp3";
import dz60 from "./assets/dz60.mp3";
import dz61 from "./assets/dz61.mp3";
import dz62 from "./assets/dz62.mp3";
import dz63 from "./assets/dz63.mp3";
import dz64 from "./assets/dz64.mp3";
import dz65 from "./assets/dz65.mp3";
import dz66 from "./assets/dz66.mp3";
import dz67 from "./assets/dz67.mp3";
import dz68 from "./assets/dz68.mp3";
import dz69 from "./assets/dz69.mp3";
import dz70 from "./assets/dz70.mp3";
import dz71 from "./assets/dz71.mp3";
import dz72 from "./assets/dz72.mp3";
import dz73 from "./assets/dz73.mp3";
import dz74 from "./assets/dz74.mp3";
import dz75 from "./assets/dz75.mp3";
import dz76 from "./assets/dz76.mp3";
import dz77 from "./assets/dz77.mp3";
import dz78 from "./assets/dz78.mp3";
import dz79 from "./assets/dz79.mp3";
import dz80 from "./assets/dz80.mp3";

const AUDIO: string[] = [dz1, dz2, dz3, dz4, dz5, dz6, dz7, dz8, dz9, dz10, dz11, dz12, dz13, dz14, dz15, dz16, dz17, dz18, dz19, dz20, dz21, dz22, dz23, dz24, dz25, dz26, dz27, dz28, dz29, dz30, dz31, dz32, dz33, dz34, dz35, dz36, dz37, dz38, dz39, dz40, dz41, dz42, dz43, dz44, dz45, dz46, dz47, dz48, dz49, dz50, dz51, dz52, dz53, dz54, dz55, dz56, dz57, dz58, dz59, dz60, dz61, dz62, dz63, dz64, dz65, dz66, dz67, dz68, dz69, dz70, dz71, dz72, dz73, dz74, dz75, dz76, dz77, dz78, dz79, dz80];

type Line = [string, string, string, string];
const CONVERSATIONS: { title: string; topic: string; level: string; accent: string; lines: Line[] }[] = [
  {
    "title": "Đổi mật khẩu máy tính",
    "topic": "Công nghệ & thiết bị",
    "level": "B1",
    "accent": "Mỹ",
    "lines": [
      [
        "W",
        "My password will expire tomorrow, so I need to change it today.",
        "Mật khẩu của tôi sẽ hết hạn ngày mai, nên tôi cần đổi hôm nay.",
        "will expire; need to V"
      ],
      [
        "M",
        "Click the security tab and follow the instructions on the screen.",
        "Hãy bấm tab bảo mật và làm theo hướng dẫn trên màn hình.",
        "follow instructions"
      ],
      [
        "W",
        "It says my new password must contain a number and a symbol.",
        "Nó nói mật khẩu mới phải chứa một số và một ký tự đặc biệt.",
        "must contain"
      ],
      [
        "M",
        "Do not use the same password for your email account.",
        "Đừng dùng cùng mật khẩu cho tài khoản email.",
        "the same... for"
      ],
      [
        "W",
        "I will save it in the company password manager.",
        "Tôi sẽ lưu nó trong trình quản lý mật khẩu của công ty.",
        "save something in"
      ]
    ]
  },
  {
    "title": "Máy in không kết nối",
    "topic": "Công nghệ & thiết bị",
    "level": "A2",
    "accent": "Anh",
    "lines": [
      [
        "M",
        "The printer is not working again this morning.",
        "Máy in lại không hoạt động sáng nay.",
        "be not working"
      ],
      [
        "W",
        "Did you check the cable behind the desk?",
        "Bạn đã kiểm tra dây cáp sau bàn chưa?",
        "check the cable"
      ],
      [
        "M",
        "The cable is fine, but the screen shows an error.",
        "Dây cáp ổn, nhưng màn hình hiện lỗi.",
        "show an error"
      ],
      [
        "W",
        "Restart the printer and try again in five minutes.",
        "Hãy khởi động lại máy in và thử lại sau năm phút.",
        "restart; try again"
      ],
      [
        "M",
        "If it still fails, I will call technical support.",
        "Nếu vẫn lỗi, tôi sẽ gọi hỗ trợ kỹ thuật.",
        "still fails; call support"
      ]
    ]
  },
  {
    "title": "Nâng cấp phần mềm",
    "topic": "Công nghệ & thiết bị",
    "level": "B2",
    "accent": "Úc",
    "lines": [
      [
        "W",
        "The software upgrade will be installed on all computers this weekend.",
        "Bản nâng cấp phần mềm sẽ được cài trên mọi máy tính cuối tuần này.",
        "tương lai bị động"
      ],
      [
        "M",
        "Will the new version be compatible with our old files?",
        "Phiên bản mới có tương thích với file cũ của chúng ta không?",
        "be compatible with"
      ],
      [
        "W",
        "Yes, but you should back up important documents beforehand.",
        "Có, nhưng bạn nên sao lưu tài liệu quan trọng trước.",
        "back up; beforehand"
      ],
      [
        "M",
        "I will remind the team to save their work on Friday.",
        "Tôi sẽ nhắc đội lưu công việc vào thứ Sáu.",
        "remind someone to V"
      ],
      [
        "W",
        "Support staff will be available if anyone has trouble on Monday.",
        "Nhân viên hỗ trợ sẽ sẵn sàng nếu ai gặp khó khăn vào thứ Hai.",
        "have trouble"
      ]
    ]
  },
  {
    "title": "Đặt bàn nhà hàng",
    "topic": "Nhà hàng & dịch vụ",
    "level": "A2",
    "accent": "Mỹ",
    "lines": [
      [
        "W",
        "Good evening, I would like to reserve a table for four.",
        "Chào buổi tối, tôi muốn đặt bàn cho bốn người.",
        "would like to reserve"
      ],
      [
        "M",
        "Would you prefer a table near the window?",
        "Bạn muốn bàn gần cửa sổ không?",
        "prefer a table near"
      ],
      [
        "W",
        "Yes, we will arrive at seven thirty.",
        "Vâng, chúng tôi sẽ đến lúc bảy giờ ba mươi.",
        "arrive at + giờ"
      ],
      [
        "M",
        "May I have your name and phone number, please?",
        "Cho tôi xin tên và số điện thoại được không?",
        "May I have...?"
      ],
      [
        "W",
        "My name is Linh, and this is my mobile number.",
        "Tên tôi là Linh, và đây là số di động của tôi.",
        "mobile number"
      ]
    ]
  },
  {
    "title": "Khách phàn nàn món ăn",
    "topic": "Nhà hàng & dịch vụ",
    "level": "B1",
    "accent": "Canada",
    "lines": [
      [
        "M",
        "Excuse me, this soup is cold and a little too salty.",
        "Xin lỗi, món súp này nguội và hơi mặn quá.",
        "too salty"
      ],
      [
        "W",
        "I am very sorry, sir. I will bring you a fresh bowl.",
        "Tôi rất xin lỗi, thưa ông. Tôi sẽ mang cho ông một bát mới.",
        "bring someone something"
      ],
      [
        "M",
        "Thank you. Could you also bring some more bread?",
        "Cảm ơn. Bạn mang thêm ít bánh mì được không?",
        "some more + danh từ"
      ],
      [
        "W",
        "Certainly, and the dessert will be free today.",
        "Chắc chắn rồi, và món tráng miệng hôm nay sẽ miễn phí.",
        "will be free"
      ],
      [
        "M",
        "That is very kind of you.",
        "Bạn thật tốt bụng.",
        "kind of you"
      ]
    ]
  },
  {
    "title": "Lên thực đơn tiệc công ty",
    "topic": "Nhà hàng & dịch vụ",
    "level": "B2",
    "accent": "Ireland",
    "lines": [
      [
        "W",
        "We need a set menu for sixty guests with two vegetarian options.",
        "Chúng tôi cần thực đơn suất cho sáu mươi khách với hai lựa chọn chay.",
        "set menu; vegetarian options"
      ],
      [
        "M",
        "Our chef can prepare a seasonal menu within your budget.",
        "Bếp trưởng của chúng tôi có thể chuẩn bị thực đơn theo mùa trong ngân sách của bạn.",
        "within your budget"
      ],
      [
        "W",
        "Please include drinks and a small dessert for each guest.",
        "Hãy gồm đồ uống và một món tráng miệng nhỏ cho mỗi khách.",
        "include; each guest"
      ],
      [
        "M",
        "I will send a detailed quotation by tomorrow afternoon.",
        "Tôi sẽ gửi báo giá chi tiết trước chiều mai.",
        "detailed quotation; by"
      ],
      [
        "W",
        "If the price is reasonable, we will confirm the booking immediately.",
        "Nếu giá hợp lý, chúng tôi sẽ xác nhận đặt tiệc ngay lập tức.",
        "reasonable; confirm the booking"
      ]
    ]
  },
  {
    "title": "Kiểm tra dây chuyền",
    "topic": "Sản xuất & chất lượng",
    "level": "A2",
    "accent": "Mỹ",
    "lines": [
      [
        "M",
        "Please wear your helmet on the factory floor.",
        "Hãy đội mũ bảo hộ trong khu sản xuất.",
        "wear a helmet"
      ],
      [
        "W",
        "The machine stopped ten minutes ago.",
        "Máy đã dừng mười phút trước.",
        "quá khứ đơn; ago"
      ],
      [
        "M",
        "Call the technician to check the motor.",
        "Hãy gọi kỹ thuật viên kiểm tra động cơ.",
        "call someone to V"
      ],
      [
        "W",
        "I have already reported the problem to the supervisor.",
        "Tôi đã báo vấn đề cho giám sát rồi.",
        "already + hiện tại hoàn thành"
      ],
      [
        "M",
        "Do not restart the line until it is safe.",
        "Đừng khởi động lại dây chuyền cho đến khi an toàn.",
        "until + mệnh đề"
      ]
    ]
  },
  {
    "title": "Lỗi đóng gói sản phẩm",
    "topic": "Sản xuất & chất lượng",
    "level": "B1",
    "accent": "Anh",
    "lines": [
      [
        "W",
        "Several boxes were damaged during packaging last night.",
        "Một số thùng bị hỏng trong lúc đóng gói tối qua.",
        "bị động quá khứ; during"
      ],
      [
        "M",
        "We need to inspect every box before it leaves the warehouse.",
        "Chúng ta cần kiểm tra mọi thùng trước khi rời kho.",
        "inspect; before + mệnh đề"
      ],
      [
        "W",
        "The labels on two pallets are also incorrect.",
        "Nhãn trên hai pallet cũng không đúng.",
        "incorrect"
      ],
      [
        "M",
        "Please replace them and record the batch numbers.",
        "Hãy thay chúng và ghi số lô.",
        "replace; batch numbers"
      ],
      [
        "W",
        "I will update the quality report this afternoon.",
        "Tôi sẽ cập nhật báo cáo chất lượng chiều nay.",
        "update a report"
      ]
    ]
  },
  {
    "title": "Cải tiến quy trình sản xuất",
    "topic": "Sản xuất & chất lượng",
    "level": "B2",
    "accent": "Úc",
    "lines": [
      [
        "M",
        "Automation has reduced defects, although maintenance costs have risen.",
        "Tự động hóa đã giảm lỗi, dù chi phí bảo trì đã tăng.",
        "although; hiện tại hoàn thành"
      ],
      [
        "W",
        "Overall, the new process is still more efficient than the old one.",
        "Nhìn chung, quy trình mới vẫn hiệu quả hơn quy trình cũ.",
        "more efficient than"
      ],
      [
        "M",
        "We should train every operator before expanding production.",
        "Chúng ta nên đào tạo mọi công nhân vận hành trước khi mở rộng sản xuất.",
        "before + V-ing"
      ],
      [
        "W",
        "The training department has prepared a two-day program.",
        "Phòng đào tạo đã chuẩn bị chương trình hai ngày.",
        "prepare a program"
      ],
      [
        "M",
        "If the trial succeeds, we will apply it to the second plant.",
        "Nếu thử nghiệm thành công, chúng ta sẽ áp dụng cho nhà máy thứ hai.",
        "apply something to"
      ]
    ]
  },
  {
    "title": "Khám sức khỏe nhân viên",
    "topic": "Y tế & an toàn",
    "level": "A2",
    "accent": "Canada",
    "lines": [
      [
        "W",
        "Your health check is scheduled for Monday morning.",
        "Khám sức khỏe của bạn được xếp vào sáng thứ Hai.",
        "be scheduled for"
      ],
      [
        "M",
        "Should I eat breakfast before the blood test?",
        "Tôi có nên ăn sáng trước xét nghiệm máu không?",
        "before + danh từ"
      ],
      [
        "W",
        "Please do not eat after ten o'clock tonight.",
        "Hãy không ăn sau mười giờ tối nay.",
        "do not eat after"
      ],
      [
        "M",
        "Where is the clinic located?",
        "Phòng khám nằm ở đâu?",
        "be located"
      ],
      [
        "W",
        "It is next to the main office building.",
        "Nó ở cạnh tòa nhà văn phòng chính.",
        "next to"
      ]
    ]
  },
  {
    "title": "Báo cáo tai nạn lao động",
    "topic": "Y tế & an toàn",
    "level": "B1",
    "accent": "Ireland",
    "lines": [
      [
        "M",
        "A worker slipped near the loading dock this morning.",
        "Một công nhân bị trượt gần khu bốc hàng sáng nay.",
        "slip near"
      ],
      [
        "W",
        "Was he seriously injured?",
        "Anh ấy có bị thương nghiêm trọng không?",
        "seriously injured"
      ],
      [
        "M",
        "He hurt his ankle, so we took him to the clinic.",
        "Anh ấy đau mắt cá chân, nên chúng tôi đưa anh ấy đến phòng khám.",
        "hurt; take someone to"
      ],
      [
        "W",
        "Please complete an incident report before the end of your shift.",
        "Hãy hoàn thành báo cáo sự cố trước khi hết ca.",
        "incident report; shift"
      ],
      [
        "M",
        "I will also check whether the floor needs warning signs.",
        "Tôi cũng sẽ kiểm tra xem sàn có cần biển cảnh báo không.",
        "whether + mệnh đề"
      ]
    ]
  },
  {
    "title": "Đào tạo an toàn mới",
    "topic": "Y tế & an toàn",
    "level": "B2",
    "accent": "Mỹ",
    "lines": [
      [
        "W",
        "All new employees must complete safety training before entering the plant.",
        "Mọi nhân viên mới phải hoàn thành đào tạo an toàn trước khi vào nhà máy.",
        "must complete; before + V-ing"
      ],
      [
        "M",
        "The course covers fire drills and protective equipment.",
        "Khóa học bao gồm diễn tập chữa cháy và thiết bị bảo hộ.",
        "cover a topic"
      ],
      [
        "W",
        "Managers are responsible for checking attendance records.",
        "Quản lý chịu trách nhiệm kiểm tra hồ sơ tham dự.",
        "be responsible for + V-ing"
      ],
      [
        "M",
        "Anyone who misses the session will have to attend next month.",
        "Ai bỏ lỡ buổi học sẽ phải tham dự tháng tới.",
        "anyone who; have to"
      ],
      [
        "W",
        "That policy helps us maintain a safer workplace.",
        "Chính sách đó giúp chúng ta duy trì nơi làm việc an toàn hơn.",
        "maintain; safer"
      ]
    ]
  },
  {
    "title": "Quay video sản phẩm",
    "topic": "Content & Marketing",
    "level": "B1",
    "accent": "Anh",
    "lines": [
      [
        "W",
        "We need a short video that shows the product in daily use.",
        "Chúng ta cần video ngắn cho thấy sản phẩm trong sử dụng hằng ngày.",
        "that + mệnh đề quan hệ"
      ],
      [
        "M",
        "I can film it in the office kitchen tomorrow.",
        "Tôi có thể quay ở bếp văn phòng ngày mai.",
        "film something in"
      ],
      [
        "W",
        "Please keep the opening under three seconds.",
        "Hãy giữ phần mở đầu dưới ba giây.",
        "under + thời gian"
      ],
      [
        "M",
        "I will add subtitles so viewers can watch without sound.",
        "Tôi sẽ thêm phụ đề để người xem xem không cần tiếng.",
        "so + mệnh đề mục đích"
      ],
      [
        "W",
        "Send me the first version before you publish it.",
        "Hãy gửi tôi bản đầu tiên trước khi đăng.",
        "before you publish"
      ]
    ]
  },
  {
    "title": "Hỏi về khoản hoàn tiền",
    "topic": "Tài chính & thanh toán",
    "level": "B1",
    "accent": "Úc",
    "lines": [
      [
        "M",
        "I returned the item last week, but I have not received a refund.",
        "Tôi trả hàng tuần trước, nhưng chưa nhận hoàn tiền.",
        "hiện tại hoàn thành phủ định"
      ],
      [
        "W",
        "May I check your order number, please?",
        "Cho tôi kiểm tra số đơn hàng được không?",
        "May I check...?"
      ],
      [
        "M",
        "It is on the receipt I sent by email.",
        "Nó ở trên biên lai tôi gửi qua email.",
        "on the receipt"
      ],
      [
        "W",
        "The refund was approved yesterday and should arrive within three days.",
        "Hoàn tiền đã được phê duyệt hôm qua và sẽ đến trong ba ngày.",
        "within three days"
      ],
      [
        "M",
        "Thank you for checking that for me.",
        "Cảm ơn bạn đã kiểm tra giúp tôi.",
        "thank someone for + V-ing"
      ]
    ]
  },
  {
    "title": "Giao hàng bị chậm",
    "topic": "Vận chuyển & kho bãi",
    "level": "B1",
    "accent": "Canada",
    "lines": [
      [
        "W",
        "The delivery truck is stuck in traffic near the airport.",
        "Xe giao hàng bị kẹt xe gần sân bay.",
        "be stuck in traffic"
      ],
      [
        "M",
        "How late will the shipment be?",
        "Lô hàng sẽ chậm bao lâu?",
        "How late...?"
      ],
      [
        "W",
        "It should arrive at the warehouse by four o'clock.",
        "Nó sẽ đến kho trước bốn giờ.",
        "arrive at; by"
      ],
      [
        "M",
        "Please inform the customer about the delay.",
        "Hãy thông báo cho khách hàng về sự chậm trễ.",
        "inform someone about"
      ],
      [
        "W",
        "I will send an update as soon as the truck arrives.",
        "Tôi sẽ gửi cập nhật ngay khi xe đến.",
        "as soon as"
      ]
    ]
  },
  {
    "title": "Đổi phòng khách sạn",
    "topic": "Du lịch & khách sạn",
    "level": "B2",
    "accent": "Ireland",
    "lines": [
      [
        "M",
        "Our room faces the main road, so it is quite noisy at night.",
        "Phòng của chúng tôi hướng ra đường chính, nên khá ồn ban đêm.",
        "face the road; quite noisy"
      ],
      [
        "W",
        "I can offer you a quieter room on the eighth floor.",
        "Tôi có thể đề nghị phòng yên tĩnh hơn ở tầng tám.",
        "quieter; on the eighth floor"
      ],
      [
        "M",
        "Would there be any extra charge for the change?",
        "Có phí thêm cho việc đổi phòng không?",
        "extra charge for"
      ],
      [
        "W",
        "No, the rate will remain the same for both nights.",
        "Không, giá sẽ giữ nguyên cho cả hai đêm.",
        "remain the same"
      ],
      [
        "M",
        "That would be wonderful. We will pack our bags right away.",
        "Thật tuyệt. Chúng tôi sẽ đóng gói hành lý ngay.",
        "pack bags; right away"
      ]
    ]
  }
];

export const NEW_DICTATION_3: DictationItem[] = CONVERSATIONS.flatMap((conv, ci) =>
  conv.lines.map(([speaker, text, meaning, focus], li) => ({
    id: `dz${ci * 5 + li + 1}`,
    audio: AUDIO[ci * 5 + li]!,
    text,
    meaning,
    focus,
    topic: conv.topic,
    level: conv.level,
    accent: `${conv.accent} · ${speaker === "W" ? "nữ" : "nam"}`,
    conversationId: `conv-dz-${ci + 1}`,
    conversationTitle: conv.title,
    speaker: speaker === "W" ? "Woman" : "Man",
    lineIndex: li + 1,
    totalLines: conv.lines.length,
  })),
);
