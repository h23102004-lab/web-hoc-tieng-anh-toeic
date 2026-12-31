// Ngân hàng Part 1-7 đợt 3 — biên soạn mới 100% theo dạng bài TOEIC thật.
// Ảnh Part 1: ảnh người thật đa bối cảnh (Pexels), hiển thị trọn khung.
// Audio: TTS nhiều accent nam/nữ, tốc độ phòng thi, transcript khớp từng chữ.
// Đáp án đúng rải đều A/B/C/D; bẫy người/vật/hành động/vị trí, đáp gián tiếp,
// bẫy âm giống/từ lặp, suy luận, NOT/TRUE, câu chèn nối mạch.
import type { PartGroup } from "./data";
import photo_garden from "./assets/photo-garden.jpg";
import photo_gym from "./assets/photo-gym.jpg";
import photo_bakery from "./assets/photo-bakery.jpg";
import photo_pharmacy from "./assets/photo-pharmacy.jpg";
import photo_delivery from "./assets/photo-delivery.jpg";
import photo_construction from "./assets/photo-construction.jpg";
import photo_market from "./assets/photo-market.jpg";
import photo_museum from "./assets/photo-museum.jpg";
import photo_atm from "./assets/photo-atm.jpg";
import photo_salon from "./assets/photo-salon.jpg";
import photo_garage from "./assets/photo-garage.jpg";
import photo_florist from "./assets/photo-florist.jpg";
import photo_dentist from "./assets/photo-dentist.jpg";
import photo_vet from "./assets/photo-vet.jpg";
import photo_forklift from "./assets/photo-forklift.jpg";
import photo_housekeeping from "./assets/photo-housekeeping.jpg";
import photo_chef from "./assets/photo-chef.jpg";
import photo_checkin from "./assets/photo-checkin.jpg";
import photo_bookstore2 from "./assets/photo-bookstore2.jpg";
import photo_checkout from "./assets/photo-checkout.jpg";
import photo_picnic from "./assets/photo-picnic.jpg";
import photo_wheelchair from "./assets/photo-wheelchair.jpg";
import photo_streetfood from "./assets/photo-streetfood.jpg";
import photo_farm from "./assets/photo-farm.jpg";
import photo_factory from "./assets/photo-factory.jpg";
import photo_plumber from "./assets/photo-plumber.jpg";
import photo_photographer from "./assets/photo-photographer.jpg";
import photo_taxi from "./assets/photo-taxi.jpg";
import photo_pool from "./assets/photo-pool.jpg";
import photo_yoga from "./assets/photo-yoga.jpg";
import photo_laptopcafe from "./assets/photo-laptopcafe.jpg";
import photo_handshake from "./assets/photo-handshake.jpg";
import photo_receptionist from "./assets/photo-receptionist.jpg";
import photo_lab from "./assets/photo-lab.jpg";
import photo_blueprint from "./assets/photo-blueprint.jpg";
import photo_fishmarket from "./assets/photo-fishmarket.jpg";

export interface RawGroup extends Omit<PartGroup, "audio"> {
  audioName?: string;
}

// Chèn đáp án đúng vào vị trí pos, các đáp án nhiễu giữ thứ tự quanh nó.
function place(correct: string, wrongs: string[], pos: number): { options: string[]; answer: number } {
  const options = [...wrongs];
  options.splice(pos, 0, correct);
  return { options, answer: pos };
}

const LETTERS = ["A", "B", "C", "D"];

// ---------- Part 1: 36 tranh mới ----------
// [ảnh, alt, câu đúng, 3 câu bẫy, giải thích, vị trí đáp án]
type P1Tuple = [string, string, string, string[], string, number];
const P1_RAW: P1Tuple[] = [
  [photo_garden, "Ảnh thật vườn ươm: người đàn ông cầm vòi tưới cây chậu", "A man is watering potted plants with a hose.", ["A man is planting a tree in the ground.", "Some customers are buying flowers at a counter.", "The plants have been moved indoors."], "Người đàn ông cầm vòi tưới các chậu cây. Bẫy: không trồng cây xuống đất, không có quầy bán hàng.", 2],
  [photo_gym, "Ảnh thật phòng gym: người phụ nữ chạy trên máy chạy bộ", "A woman is running on a treadmill.", ["A woman is lifting weights.", "Some people are swimming in a pool.", "The gym is completely empty."], "Cô chạy trên máy chạy bộ giữa các máy tập. Bẫy: không nâng tạ, không bơi, phòng không trống.", 3],
  [photo_bakery, "Ảnh thật tiệm bánh: thợ bánh đứng sau quầy cạnh lò gạch, bánh trên quầy", "A baker is standing behind a counter near a brick oven.", ["A customer is paying for a cake.", "Bread is being delivered by truck.", "A woman is decorating a wedding cake."], "Thợ bánh đứng sau quầy, lò gạch phía sau, bánh đặt trên quầy. Bẫy thanh toán/giao hàng/trang trí bánh cưới.", 2],
  [photo_pharmacy, "Ảnh thật nhà thuốc: dược sĩ trao đổi với khách lớn tuổi trước kệ thuốc", "A pharmacist is talking with a customer in a pharmacy.", ["A doctor is examining a patient.", "Medicine bottles are being packed into boxes.", "A customer is waiting outside the store."], "Dược sĩ áo blouse trao đổi với khách trước kệ thuốc. Bẫy: không khám bệnh, không đóng hộp thuốc.", 3],
  [photo_delivery, "Ảnh thật giao hàng: nhân viên giao hộp cho khách ở cửa nhà", "A delivery man is handing a box to a customer at the door.", ["A man is repairing the front door.", "Packages are stacked on a truck.", "A customer is signing a contract at an office."], "Nhân viên giao hộp tận cửa nhà khách. Bẫy sửa cửa/xe tải/ký hợp đồng.", 0],
  [photo_construction, "Ảnh thật công trường: công nhân đội mũ bảo hộ đứng trên giàn giáo", "Workers wearing hard hats are standing on scaffolding.", ["A crane is lifting steel beams.", "Workers are paving a road.", "A building has just been completed."], "Công nhân đội mũ bảo hộ trên giàn giáo. Bẫy cần cẩu/lát đường/công trình hoàn thành.", 1],
  [photo_market, "Ảnh thật chợ: người phụ nữ cầm giỏ rau củ tại quầy chợ", "A woman is holding a basket of vegetables at a market stall.", ["A woman is weighing fruit on a scale.", "Vegetables are being loaded onto a truck.", "A vendor is closing the stall for the day."], "Cô cầm giỏ rau củ trước quầy khoai và rau xanh. Bẫy cân hàng/bốc hàng/đóng quầy.", 2],
  [photo_museum, "Ảnh thật bảo tàng: hai phụ nữ ngắm tranh đóng khung vàng trên tường", "Two women are looking at paintings in a gallery.", ["Visitors are taking photographs of statues.", "A guide is giving a tour to a large group.", "Paintings are being hung on the wall."], "Hai phụ nữ đứng ngắm tranh trong phòng trưng bày. Bẫy chụp tượng/đoàn đông/treo tranh.", 3],
  [photo_atm, "Ảnh thật ngân hàng: người đàn ông mặc vest bấm máy ATM", "A man is using an automated teller machine.", ["A man is counting cash at a counter.", "Customers are waiting in line at a bank.", "A clerk is opening a new account."], "Người đàn ông bấm phím máy ATM. Bẫy đếm tiền/xếp hàng/mở tài khoản.", 2],
  [photo_salon, "Ảnh thật salon tóc: thợ cắt tóc cho khách lớn tuổi bằng kéo", "A hairstylist is cutting a client's hair with scissors.", ["A woman is washing a client's hair.", "A client is paying at the reception desk.", "Hair products are arranged on a shelf."], "Thợ dùng kéo cắt tóc cho khách ngồi ghế. Bẫy gội đầu/thanh toán/kệ sản phẩm.", 3],
  [photo_garage, "Ảnh thật garage: thợ máy sửa dưới gầm xe được nâng lên", "A mechanic is working underneath a raised car.", ["A man is washing a car with a hose.", "Tires are stacked against the wall.", "A customer is test-driving a new car."], "Thợ máy làm việc dưới gầm xe nâng. Bẫy rửa xe/lốp xếp/lái thử.", 0],
  [photo_florist, "Ảnh thật tiệm hoa: người phụ nữ cầm bó hoa trắng giữa các chậu hoa", "A woman is holding white flowers in a flower shop.", ["A woman is watering plants in a garden.", "Flowers are being delivered to an office.", "A customer is choosing a greeting card."], "Cô cầm hoa trắng trong tiệm hoa. Bẫy tưới vườn/giao hoa/chọn thiệp.", 1],
  [photo_dentist, "Ảnh thật phòng nha: nha sĩ đeo khẩu trang điều trị cho bệnh nhân nằm ghế", "A dentist is treating a patient in a dental chair.", ["A patient is waiting in the reception area.", "A nurse is taking an X-ray of a leg.", "Dental tools are being sterilized."], "Nha sĩ điều trị cho bệnh nhân nằm trên ghế nha. Bẫy chờ khám/chụp X-quang chân/khử trùng.", 2],
  [photo_vet, "Ảnh thật phòng khám thú y: bác sĩ khám chú chó nhỏ trên bàn", "A veterinarian is examining a small dog on a table.", ["A man is walking a dog in a park.", "A dog is being washed in a tub.", "Customers are buying pet food."], "Bác sĩ thú y khám chó nhỏ trên bàn khám. Bẫy dắt chó/tắm chó/mua thức ăn.", 3],
  [photo_forklift, "Ảnh thật kho: công nhân lái xe nâng chở thùng hàng", "A worker is driving a forklift loaded with boxes.", ["Boxes are being unloaded from a ship.", "A man is sweeping the warehouse floor.", "Trucks are parked outside the warehouse."], "Công nhân lái xe nâng chở các thùng xếp chồng. Bẫy tàu thủy/quét sàn/xe tải đỗ.", 2],
  [photo_housekeeping, "Ảnh thật khách sạn: hai nhân viên dọn phòng trải giường", "Two housekeepers are making a bed in a hotel room.", ["Guests are checking in at the front desk.", "A woman is cleaning a bathroom mirror.", "Suitcases have been left by the door."], "Hai nhân viên cùng trải giường phòng khách sạn. Bẫy nhận phòng/lau gương/vali.", 3],
  [photo_chef, "Ảnh thật bếp nhà hàng: đầu bếp nấu chảo trên bếp", "A chef is cooking with a pan on a stove.", ["A waiter is serving dishes to customers.", "Vegetables are being washed in a sink.", "A chef is writing a menu on a board."], "Đầu bếp áo trắng nấu bằng chảo trên bếp. Bẫy phục vụ/rửa rau/viết thực đơn.", 0],
  [photo_checkin, "Ảnh thật sân bay: hành khách xếp hàng ở khu vực làm thủ tục", "Passengers are lining up in an airport terminal.", ["Passengers are boarding an airplane.", "Luggage is being loaded onto a plane.", "A pilot is walking through the terminal."], "Hành khách xếp hàng trong nhà ga. Bẫy lên máy bay/bốc hành lý/phi công.", 1],
  [photo_bookstore2, "Ảnh thật hiệu sách: người phụ nữ ngồi sàn đọc sách giữa kệ sách", "A woman is sitting on the floor reading a book.", ["A woman is climbing a ladder to reach a shelf.", "Books are stacked on a checkout counter.", "Customers are waiting outside the bookstore."], "Cô ngồi trên sàn đọc sách giữa các kệ. Bẫy leo thang/quầy thanh toán/chờ ngoài cửa.", 2],
  [photo_checkout, "Ảnh thật siêu thị: thu ngân quét hàng tại quầy thanh toán", "A cashier is scanning items at a checkout counter.", ["A woman is pushing a shopping cart down an aisle.", "Shelves are being restocked with vegetables.", "A customer is paying with cash at a table."], "Thu ngân quét mã hàng tại quầy. Bẫy đẩy xe/xếp kệ/trả tiền mặt tại bàn.", 3],
  [photo_picnic, "Ảnh thật công viên: nhóm bạn dã ngoại trên thảm cỏ cạnh hồ", "Some people are having a picnic on the grass by a pond.", ["Children are feeding ducks in the pond.", "A man is fishing from the shore.", "People are playing soccer in the park."], "Nhóm bạn ngồi thảm dã ngoại cạnh hồ. Bẫy cho vịt ăn/câu cá/đá bóng.", 2],
  [photo_wheelchair, "Ảnh thật bệnh viện: nhân viên y tế đẩy bệnh nhân ngồi xe lăn", "A medical worker is pushing a patient in a wheelchair.", ["A patient is walking down a corridor alone.", "A doctor is talking on the phone.", "Visitors are sitting in a waiting room."], "Nhân viên y tế đứng sau xe lăn của bệnh nhân. Bẫy đi một mình/nghe điện thoại/phòng chờ.", 3],
  [photo_streetfood, "Ảnh thật quầy ăn đường phố: người bán nướng xiên thịt trên vỉ", "A vendor is grilling skewers of meat at a food stall.", ["Customers are eating at outdoor tables.", "A man is washing dishes behind the stall.", "Vegetables are arranged in baskets."], "Người bán nướng xiên thịt trên vỉ than. Bẫy khách ăn tại bàn/rửa bát/giỏ rau.", 0],
  [photo_farm, "Ảnh thật nông trại: người thu hoạch rau xanh cho vào rổ", "A person is harvesting leafy greens in a field.", ["A tractor is plowing the field.", "Workers are loading crates onto a truck.", "Cows are grazing near a fence."], "Đôi tay hái rau xanh cho vào rổ giữa luống. Bẫy máy cày/bốc thùng/bò ăn cỏ.", 1],
  [photo_factory, "Ảnh thật nhà máy may: công nhân xử lý vải trên dây chuyền", "Workers are handling fabric on an assembly line.", ["Machines are printing newspapers.", "A man is inspecting cars in a factory.", "Boxes are moving on a conveyor belt."], "Công nhân may xử lý vải trên dây chuyền. Bẫy in báo/kiểm tra ô tô/băng chuyền thùng.", 2],
  [photo_plumber, "Ảnh thật sửa ống nước: thợ sửa dưới bồn rửa bằng cờ lê", "A plumber is repairing pipes under a sink.", ["A man is painting a bathroom wall.", "A woman is cleaning a kitchen counter.", "Tools are laid out on a table."], "Thợ quỳ sửa ống dưới bồn rửa. Bẫy sơn tường/lau quầy/dụng cụ trên bàn.", 3],
  [photo_photographer, "Ảnh thật quay phim: ê-kíp vận hành máy quay ngoài trời", "A camera crew is filming outdoors.", ["A man is taking a selfie with a phone.", "Photographs are displayed on a wall.", "A model is posing in a studio."], "Ê-kíp vận hành máy quay gắn thiết bị ổn định ngoài trời. Bẫy selfie/ảnh treo tường/studio.", 2],
  [photo_taxi, "Ảnh thật đường phố: người đàn ông đứng cạnh cửa mở của taxi vàng", "A man is standing beside an open taxi door.", ["A taxi is waiting at a traffic light.", "Passengers are getting off a bus.", "A driver is repairing a taxi engine."], "Người đàn ông đứng cạnh cửa taxi đang mở. Bẫy đèn giao thông/xuống xe buýt/sửa động cơ.", 3],
  [photo_pool, "Ảnh thật hồ bơi: huấn luyện viên hướng dẫn trẻ tập nổi ngửa", "An instructor is helping a child float in a pool.", ["Swimmers are racing in lanes.", "A man is cleaning the pool deck.", "People are sitting beside the pool."], "Huấn luyện viên đỡ trẻ tập nổi trong hồ. Bẫy đua bơi/vệ sinh sàn/ngồi cạnh hồ.", 0],
  [photo_yoga, "Ảnh thật lớp yoga: học viên ngồi trên thảm trong studio sáng", "People are sitting on yoga mats in a studio.", ["A woman is running on a treadmill.", "Students are lifting weights together.", "An instructor is writing on a board."], "Học viên ngồi trên thảm yoga xếp vòng. Bẫy máy chạy/nâng tạ/viết bảng.", 1],
  [photo_laptopcafe, "Ảnh thật quán cà phê: người phụ nữ làm việc với laptop tại bàn", "A woman is working on a laptop at a cafe table.", ["A woman is ordering coffee at the counter.", "Customers are waiting in line.", "A waiter is clearing a table."], "Cô ngồi bàn quán làm việc với laptop. Bẫy gọi món/xếp hàng/dọn bàn.", 2],
  [photo_handshake, "Ảnh thật văn phòng: đồng nghiệp bắt tay qua bàn họp", "People are shaking hands across a table.", ["A woman is giving a presentation to a group.", "Colleagues are eating lunch together.", "A man is signing a document alone."], "Hai người bắt tay qua bàn, người thứ ba ngồi cạnh. Bẫy thuyết trình/ăn trưa/ký một mình.", 3],
  [photo_receptionist, "Ảnh thật lễ tân: nhân viên nghe điện thoại tại quầy", "A receptionist is talking on the phone at a desk.", ["A guest is carrying luggage to a room.", "A woman is typing on a computer.", "Visitors are waiting in the lobby."], "Lễ tân cầm điện thoại tại quầy. Bẫy xách hành lý/gõ máy tính/chờ ở sảnh.", 2],
  [photo_lab, "Ảnh thật phòng thí nghiệm: nhà khoa học dùng pipet cạnh kính hiển vi", "A scientist is working with a microscope in a laboratory.", ["A doctor is examining a patient.", "Students are writing notes in a classroom.", "A technician is repairing a computer."], "Nhà khoa học áo blouse dùng pipet cạnh kính hiển vi. Bẫy khám bệnh/lớp học/sửa máy tính.", 3],
  [photo_blueprint, "Ảnh thật công trường: ba người đội mũ bảo hộ xem bản vẽ", "Three people in hard hats are reviewing building plans.", ["Workers are pouring concrete.", "An architect is drawing at a desk.", "A crane is moving building materials."], "Ba người đội mũ bảo hộ cùng xem bản vẽ lớn. Bẫy đổ bê tông/vẽ tại bàn/cần cẩu.", 0],
  [photo_fishmarket, "Ảnh thật chợ cá: người bán trao túi cho khách tại quầy cá tươi", "A vendor is handing a bag to a customer at a fish stall.", ["Fish are being cooked on a grill.", "A man is fishing from a boat.", "Customers are choosing vegetables."], "Người bán trao túi cho khách trước quầy cá tươi. Bẫy nướng cá/câu cá/chọn rau.", 1],
];

export const BANK3_PART1: RawGroup[] = P1_RAW.map(([image, alt, correct, wrongs, explain, pos], i) => {
  const { options, answer } = place(correct, wrongs, pos);
  return {
    id: `p1y${i + 1}`,
    image,
    imageAlt: alt,
    audioName: `p1y${i + 1}`,
    transcript: options.map((o, j) => `${LETTERS[j]}. ${o}`).join(" "),
    questions: [{ q: "Choose the statement that best describes the picture.", options, answer, explain }],
  };
});

// ---------- Part 2: 60 câu hỏi-đáp mới ----------
// [câu hỏi, đáp đúng, 2 đáp bẫy, giải thích, vị trí đáp án]
type P2Tuple = [string, string, string[], string, number];
const P2_RAW: P2Tuple[] = [
  ["Where did you put the keys to the storage room?", "They are on the front desk.", ["The storage room is on the second floor.", "Yes, I locked it yesterday."], "Where hỏi vị trí chìa khóa → trên quầy lễ tân. Bẫy lặp storage room.", 2],
  ["How long will the renovation take?", "About six weeks.", ["The office was renovated last year.", "By the construction company."], "How long hỏi thời lượng → khoảng sáu tuần.", 0],
  ["Who is in charge of the training program?", "Ms. Park from Human Resources.", ["The training starts next Monday.", "In the conference room."], "Who hỏi người phụ trách → Ms. Park. Bẫy thời gian/nơi chốn.", 1],
  ["Could you review this contract before I sign it?", "Of course, I will look at it this afternoon.", ["The contract was signed last week.", "Yes, the office is near here."], "Lời nhờ xem hợp đồng → đồng ý xem chiều nay.", 2],
  ["Why was the flight delayed this morning?", "Because of heavy fog at the airport.", ["The flight leaves from Gate 12.", "At seven thirty this morning."], "Why hỏi lý do trễ chuyến → sương mù dày.", 0],
  ["When does the registration period end?", "Applications close on March 15.", ["You can register online or by phone.", "The registration fee is fifty dollars."], "When hỏi hạn đăng ký → 15/3. Bẫy lặp registration.", 1],
  ["Which printer should I use for color documents?", "The one next to the supply cabinet.", ["Color printing is more expensive.", "I printed the documents yesterday."], "Which printer hỏi máy nào → máy cạnh tủ vật tư.", 2],
  ["Have the invoices been sent to the clients yet?", "Not yet, accounting will send them tomorrow.", ["The clients paid by credit card.", "Yes, the invoice total is correct."], "Have... yet? → Not yet + kế hoạch gửi ngày mai.", 0],
  ["How often should we back up the server?", "Every night after midnight.", ["The server room is locked.", "It was backed up by the IT team."], "How often hỏi tần suất sao lưu → mỗi đêm.", 1],
  ["Would you like me to book a taxi for you?", "That would be great, thanks.", ["The taxi fare was quite high.", "Yes, I booked a hotel already."], "Lời đề nghị đặt taxi → nhận lời cảm ơn. Bẫy lặp taxi/booked.", 2],
  ["What time does the pharmacy close?", "At nine in the evening.", ["The pharmacy is across the street.", "I bought some medicine there."], "What time hỏi giờ đóng cửa → 9 giờ tối.", 0],
  ["Isn't the new manager starting today?", "No, she starts next Monday.", ["Yes, the manager's office is upstairs.", "The new manager is very experienced."], "Câu hỏi phủ định → No + thời điểm đúng.", 1],
  ["How can I reset my password?", "Click the link in the email we sent you.", ["Your password expired last month.", "The computer is in the IT office."], "How can I... hỏi cách làm → bấm liên kết trong email.", 2],
  ["Where will the company picnic be held?", "At Riverside Park, near the lake.", ["The picnic was a lot of fun.", "About fifty employees will attend."], "Where hỏi địa điểm dã ngoại → công viên Riverside.", 0],
  ["Did you enjoy the workshop yesterday?", "Yes, the activities were very practical.", ["The workshop is held every month.", "I registered for the workshop online."], "Did you enjoy... → Yes + nhận xét cụ thể.", 1],
  ["Whose laptop is this on the table?", "It belongs to Mr. Chen.", ["The laptop battery is almost empty.", "On the table in the meeting room."], "Whose hỏi của ai → của ông Chen. Bẫy lặp laptop/table.", 2],
  ["Why don't we order lunch from the new restaurant?", "Good idea, their menu looks great.", ["Lunch is served at noon.", "The restaurant opened last year."], "Why don't we... là lời gợi ý → đồng ý. Không trả lời lý do.", 0],
  ["How much does the membership cost per year?", "Two hundred dollars, including classes.", ["The gym has many members.", "You can pay by credit card."], "How much hỏi giá → 200 đô/năm.", 1],
  ["Can I borrow your charger for a moment?", "Sure, it is in my bag.", ["The battery lasts ten hours.", "Yes, I charged my phone already."], "Lời mượn sạc → đồng ý, chỉ vị trí. Bẫy âm giống charged.", 2],
  ["What did the client say about the design?", "She asked for brighter colors.", ["The design team is very busy.", "At the meeting this morning."], "What did... say hỏi nội dung → muốn màu sáng hơn.", 0],
  ["Should we print the brochures in color or black and white?", "Color will look more professional.", ["Yes, we should print them.", "The brochures arrived yesterday."], "Câu hỏi lựa chọn or → chọn in màu. Yes là bẫy.", 1],
  ["How far is the hotel from the airport?", "About twenty minutes by shuttle.", ["The hotel has a swimming pool.", "We stayed there last summer."], "How far hỏi khoảng cách → 20 phút xe đưa đón.", 2],
  ["Who can I contact about the broken air conditioner?", "Call the maintenance office.", ["The air conditioner is quite old.", "It broke down last night."], "Who can I contact → gọi văn phòng bảo trì.", 0],
  ["When will the new products be available?", "They go on sale next month.", ["The products are very popular.", "In stores across the country."], "When hỏi thời điểm bán → tháng tới. Bẫy nơi chốn.", 1],
  ["Is the meeting room free this afternoon?", "Let me check the booking calendar.", ["The meeting lasted two hours.", "Yes, the room is very large."], "Hỏi phòng trống → đáp gián tiếp: kiểm tra lịch đặt phòng.", 2],
  ["Why is the website loading so slowly?", "The server is being upgraded today.", ["I visited the website yesterday.", "The website has a new design."], "Why hỏi lý do chậm → máy chủ đang nâng cấp.", 0],
  ["How many people applied for the position?", "More than eighty applicants.", ["The position starts in June.", "Applications are reviewed by HR."], "How many hỏi số lượng → hơn 80 ứng viên.", 1],
  ["Could you speak a little more slowly, please?", "Certainly, is this better?", ["I speak three languages.", "The presentation was too long."], "Lời nhờ nói chậm → đồng ý và hỏi lại.", 2],
  ["Where can I find information about scholarships?", "On the university website.", ["Scholarships are very competitive.", "I received a scholarship last year."], "Where can I find → trên website trường.", 0],
  ["What should I bring to the interview?", "A copy of your resume and your ID.", ["The interview is at ten o'clock.", "The interviewer was very friendly."], "What should I bring → hồ sơ và giấy tờ tùy thân.", 1],
  ["Has the package arrived yet?", "It should be delivered this afternoon.", ["The package weighs five kilograms.", "Yes, I sent the package yesterday."], "Has... yet → đáp gián tiếp thời gian giao dự kiến.", 2],
  ["Which floor is the finance department on?", "The fourth floor, next to HR.", ["Finance reports are due Friday.", "The department hired two people."], "Which floor hỏi tầng → tầng bốn.", 0],
  ["How was your business trip to Singapore?", "Productive, we signed two contracts.", ["I travel to Singapore every year.", "The flight to Singapore was long."], "How was... hỏi cảm nhận → hiệu quả, ký hai hợp đồng.", 1],
  ["Would you prefer to meet in person or online?", "Online is more convenient for me.", ["Yes, I would prefer that.", "The meeting room is booked."], "Lựa chọn or → chọn họp online.", 2],
  ["Why did sales drop last quarter?", "A competitor lowered its prices.", ["Sales reports are sent monthly.", "In the last quarter of the year."], "Why hỏi lý do doanh số giảm → đối thủ giảm giá.", 0],
  ["When is the deadline for submitting proposals?", "Proposals are due by Friday at five.", ["The proposal was approved yesterday.", "Submit it to the main office."], "When hỏi hạn nộp → thứ Sáu 5 giờ. Bẫy nơi nộp.", 1],
  ["Who wrote this report?", "The marketing team prepared it together.", ["The report is twenty pages long.", "It was written last week."], "Who hỏi người viết → đội marketing. Bẫy thời gian.", 2],
  ["Can you recommend a good hotel near the conference center?", "The Grand Hotel is just across the street.", ["The conference center is very modern.", "I stayed at a hotel last month."], "Nhờ giới thiệu khách sạn → gợi ý cụ thể kèm vị trí.", 0],
  ["How do I get to the exhibition hall from here?", "Take the escalator to the second floor.", ["The exhibition opens tomorrow.", "It is a large hall."], "How do I get to hỏi đường → thang cuốn lên tầng hai.", 1],
  ["Is there a discount for group bookings?", "Groups of ten or more save fifteen percent.", ["The booking was confirmed by email.", "Yes, I booked for a group."], "Hỏi giảm giá nhóm → nhóm 10+ giảm 15%.", 2],
  ["What is the weather forecast for tomorrow?", "Sunny with a high of thirty degrees.", ["I prefer sunny weather.", "Tomorrow is a holiday."], "Hỏi dự báo thời tiết → nắng, 30 độ.", 0],
  ["Why was the road closed this morning?", "Workers are repairing a water pipe.", ["The road leads to the airport.", "Traffic was heavy this morning."], "Why hỏi lý do đóng đường → sửa ống nước.", 1],
  ["How often do buses run to the university?", "Every ten minutes during the day.", ["The university is outside the city.", "I took the bus yesterday."], "How often hỏi tần suất xe buýt → 10 phút/chuyến.", 2],
  ["Did anyone call while I was out?", "Yes, a client left a message for you.", ["I called the client this morning.", "Your phone was on the desk."], "Did anyone call → Yes + khách để lại lời nhắn.", 0],
  ["Where should visitors park their cars?", "In the lot in front of the main entrance.", ["Visitors must sign in at reception.", "Parking permits are free."], "Where hỏi nơi đỗ xe khách → bãi trước lối vào chính.", 1],
  ["What time should we leave for the airport?", "We should leave by six to avoid traffic.", ["The airport is very busy today.", "Our flight was delayed."], "What time should we leave → trước 6 giờ.", 2],
  ["Who is responsible for updating the website?", "The content team handles it.", ["The website was updated last week.", "Updates are posted every Monday."], "Who hỏi người phụ trách → đội nội dung.", 0],
  ["Could I change my appointment to Thursday?", "Thursday morning is available.", ["Your appointment is confirmed.", "The doctor is busy today."], "Nhờ đổi lịch hẹn → sáng thứ Năm còn trống.", 1],
  ["How long have you worked for this company?", "For almost five years.", ["The company was founded in 2010.", "I work in the sales department."], "How long have you worked → gần năm năm.", 2],
  ["Is the report ready to send to the director?", "Almost, I am checking the final figures.", ["The director is in a meeting.", "The report was sent last week."], "Đáp gián tiếp Almost + việc còn lại.", 0],
  ["Which restaurant did you choose for the team dinner?", "The Italian place near the office.", ["Dinner starts at seven.", "The team has twelve members."], "Which restaurant hỏi nhà hàng nào → quán Ý gần văn phòng.", 1],
  ["Why are you taking the train instead of driving?", "My car is being repaired this week.", ["The train station is near my house.", "Driving takes about an hour."], "Why hỏi lý do đi tàu → xe đang sửa.", 2],
  ["When will the results of the survey be published?", "The report comes out next week.", ["The survey had five hundred responses.", "Online and in the newsletter."], "When hỏi thời điểm công bố → tuần tới.", 0],
  ["How can customers pay for their orders?", "By card, bank transfer, or cash on delivery.", ["Customers ordered online.", "Payment is due in thirty days."], "How can... pay hỏi phương thức → thẻ/chuyển khoản/tiền mặt.", 1],
  ["Have you finished reading the contract?", "I still have two pages left.", ["The contract has ten pages.", "Yes, I signed the contract."], "Have you finished → đáp gián tiếp còn hai trang.", 2],
  ["Where did the manager go?", "She went to meet a client downtown.", ["The manager's office is upstairs.", "She will return at three."], "Where did... go → đi gặp khách ở trung tâm. Bẫy thời gian về.", 0],
  ["What kind of experience does the job require?", "At least two years in customer service.", ["The job starts next month.", "Experience is very important."], "What kind of experience → ít nhất hai năm chăm sóc khách hàng.", 1],
  ["Should I email the files or print them?", "Email is fine, thanks.", ["Yes, you should.", "The files are quite large."], "Lựa chọn or → chọn gửi email.", 2],
  ["How soon can you deliver the equipment?", "Within three business days.", ["The equipment is very expensive.", "Delivery trucks leave at noon."], "How soon hỏi thời gian giao → trong ba ngày làm việc.", 0],
  ["Why don't you take a break?", "I will, after I finish this email.", ["Breaks are thirty minutes long.", "The break room is downstairs."], "Gợi ý nghỉ → đáp sẽ nghỉ sau khi xong email.", 1],
];

export const BANK3_PART2: RawGroup[] = P2_RAW.map(([question, correct, wrongs, explain, pos], i) => {
  const { options, answer } = place(correct, wrongs, pos);
  return {
    id: `p2y${i + 1}`,
    audioName: `p2y${i + 1}`,
    transcript: `${question} ${options.map((o, j) => `${LETTERS[j]}. ${o}`).join(" ")}`,
    questions: [{ q: question, options, answer, explain }],
  };
});

// ---------- Part 3: 18 hội thoại mới (54 câu) ----------
type QTuple = [string, string, string[], string];
type ConvTuple = [string, QTuple[], string?];
const P3_RAW: ConvTuple[] = [
  ["Woman: Excuse me, I booked a room for two nights, but the air conditioner in room 412 is not working. Man: I am very sorry about that. We can move you to room 518, which has a sea view, or send a technician up in twenty minutes. Woman: I would rather move, since I have a meeting in an hour. Man: Of course. I will have your luggage brought up right away.", [
    ["What is the woman's problem?", "The air conditioner in her room is broken", ["She lost her room key", "Her meeting was canceled", "The hotel is fully booked"], "Điều hòa phòng 412 không hoạt động."],
    ["What does the man offer?", "A different room or a technician", ["A free breakfast", "A refund for two nights", "A late check-out"], "Anh đề nghị đổi phòng 518 hoặc cử kỹ thuật viên."],
    ["Why does the woman choose to move?", "She has a meeting soon", ["She prefers a sea view", "The technician is unavailable", "Her luggage is heavy"], "Cô có cuộc họp sau một giờ nên chọn đổi phòng ngay."],
  ]],
  ["Man: Hi, I would like to return this jacket. I bought it last week, but the zipper is already broken. Woman: Do you have the receipt with you? Man: Yes, here it is. Woman: Thank you. We can exchange it for a new one, or refund the money to your card. Man: An exchange would be fine, in the same size, please.", [
    ["Why does the man want to return the jacket?", "The zipper is broken", ["It is the wrong size", "He changed his mind about the color", "It was too expensive"], "Khóa kéo áo đã hỏng sau một tuần."],
    ["What does the woman ask for?", "The receipt", ["His credit card", "His phone number", "The original packaging"], "Cô hỏi biên lai mua hàng."],
    ["What does the man decide to do?", "Exchange the jacket for a new one", ["Get a refund in cash", "Have the jacket repaired", "Buy a different jacket"], "Anh chọn đổi áo mới cùng size."],
  ]],
  ["Woman: Our flight lands at midnight, so we need a hotel near the airport. Man: There is one with a free shuttle every thirty minutes. It costs ninety dollars a night, including breakfast. Woman: That sounds good. Can we check in after midnight? Man: Yes, the front desk is open twenty-four hours. I will make the reservation now.", [
    ["Why do the speakers need a hotel near the airport?", "Their flight arrives at midnight", ["Their flight was canceled", "They work at the airport", "The city hotels are full"], "Chuyến bay hạ cánh nửa đêm."],
    ["What is included in the room price?", "Breakfast and a shuttle service", ["A rental car", "Dinner at the hotel", "Airport parking"], "Giá gồm bữa sáng và xe đưa đón miễn phí."],
    ["What will the man do next?", "Make a reservation", ["Call a taxi", "Check the flight schedule", "Pay for breakfast"], "Anh sẽ đặt phòng ngay."],
  ]],
  ["Man: The printer on the third floor keeps jamming. Woman: I reported it yesterday. The technician said a part needs to be replaced and it will arrive on Thursday. Man: In the meantime, can we use the printer in the marketing office? Woman: Yes, they said it is fine, but please bring your own paper.", [
    ["What is wrong with the printer?", "It keeps jamming", ["It is out of ink", "It is too slow", "It was moved to another floor"], "Máy in tầng ba liên tục kẹt giấy."],
    ["When will the replacement part arrive?", "On Thursday", ["Tomorrow morning", "Next week", "This afternoon"], "Linh kiện thay thế đến thứ Năm."],
    ["What should the man bring to the marketing office?", "His own paper", ["A new ink cartridge", "The broken printer", "A technician"], "Dùng máy in phòng marketing nhưng tự mang giấy."],
  ]],
  ["Woman: I am calling about the apartment advertised online. Is it still available? Man: Yes, it is. It has two bedrooms and is five minutes from the subway station. Woman: Can I see it this weekend? Man: Saturday morning at ten would work. The rent is eight hundred dollars a month, not including utilities.", [
    ["Why is the woman calling?", "To ask about an apartment for rent", ["To report a broken heater", "To pay her rent", "To advertise her apartment"], "Cô hỏi về căn hộ cho thuê trên mạng."],
    ["Where is the apartment located?", "Near a subway station", ["Next to a university", "In the city center", "Beside a park"], "Căn hộ cách ga tàu điện ngầm năm phút."],
    ["What is not included in the rent?", "Utilities", ["Parking", "Furniture", "Internet service"], "Tiền thuê chưa gồm điện nước."],
  ]],
  ["Man: We need to order more coffee cups for the break room. Woman: I ordered five hundred last month. Did we really use them all? Man: The training sessions brought in a lot of visitors. Woman: All right, I will order another five hundred, and some tea as well. They should arrive by Friday.", [
    ["What does the man want to order?", "Coffee cups", ["Coffee beans", "A new coffee machine", "Office chairs"], "Anh muốn đặt thêm cốc cà phê cho phòng nghỉ."],
    ["Why were the cups used up quickly?", "Many visitors attended training sessions", ["The cups were broken", "A party was held in the office", "The order was too small"], "Nhiều khách dự đào tạo nên cốc hết nhanh."],
    ["When will the new supplies arrive?", "By Friday", ["Tomorrow", "Next Monday", "In two weeks"], "Hàng giao trước thứ Sáu."],
  ]],
  ["Woman: Excuse me, does this train stop at Central Station? Man: No, this is an express train. It only stops at the airport. Woman: Oh no, I need to get off at Central. Man: You can change at the next station and take a local train back. It runs every eight minutes.", [
    ["Where does the woman want to go?", "Central Station", ["The airport", "The next station", "Downtown"], "Cô cần xuống ga Trung tâm."],
    ["Why is she on the wrong train?", "It is an express train to the airport", ["It is going in the wrong direction", "It has been delayed", "It stops at every station"], "Đây là tàu nhanh chỉ dừng sân bay."],
    ["How often do local trains run?", "Every eight minutes", ["Every eighteen minutes", "Every half hour", "Every hour"], "Tàu địa phương chạy mỗi tám phút. Bẫy số 18."],
  ]],
  ["Man: I would like to sign up for the weekend photography course. Woman: The beginner class is full, but there are seats in the intermediate class on Sunday afternoons. Man: I have used a camera for years, so intermediate should be fine. Woman: Great. The course runs for six weeks and costs one hundred and twenty dollars. Please bring your own camera.", [
    ["What course does the man want to take?", "A photography course", ["A cooking course", "A language course", "A computer course"], "Anh đăng ký khóa nhiếp ảnh cuối tuần."],
    ["Why does he choose the intermediate class?", "The beginner class is full and he has experience", ["It is cheaper", "It is held in the morning", "His friend recommended it"], "Lớp cơ bản đã đầy và anh có kinh nghiệm nhiều năm."],
    ["What should he bring to class?", "His own camera", ["A notebook", "Printed photographs", "A tripod"], "Học viên tự mang máy ảnh."],
  ]],
  ["Woman: The client moved our presentation to Tuesday morning instead of Thursday. Man: That gives us two fewer days to prepare the slides. Woman: I know. Can you finish the charts by Monday afternoon? Man: Yes, if you send me the sales data today. Woman: I will email it within the hour.", [
    ["What change did the client make?", "The presentation was moved earlier", ["The presentation was canceled", "More people will attend", "The location was changed"], "Buổi thuyết trình dời từ thứ Năm lên sáng thứ Ba."],
    ["What does the woman ask the man to finish?", "The charts", ["The sales data", "The meeting agenda", "The printed handouts"], "Cô nhờ anh hoàn thành biểu đồ trước chiều thứ Hai."],
    ["What will the woman do within the hour?", "Email the sales data", ["Call the client", "Book a meeting room", "Print the slides"], "Cô gửi dữ liệu bán hàng qua email trong một giờ."],
  ]],
  ["Man: Hello, I have a reservation under the name Lee for seven o'clock. Woman: I am sorry, Mr. Lee, but your table will not be ready for another twenty minutes. Man: That is all right. We can wait at the bar. Woman: Thank you. As an apology, your first drinks will be free.", [
    ["Where are the speakers?", "At a restaurant", ["At a hotel", "At a theater", "At an airport"], "Đặt bàn 7 giờ, chờ ở quầy bar nhà hàng."],
    ["Why must the man wait?", "His table is not ready yet", ["His guests are late", "The kitchen is closed", "He arrived too early"], "Bàn chưa sẵn sàng, cần chờ 20 phút."],
    ["What does the woman offer?", "Free first drinks", ["A larger table", "A free dessert", "A discount on the meal"], "Đồ uống đầu tiên miễn phí để xin lỗi."],
  ]],
  ["Woman: Our team is hiring two more designers next month. Man: Will they work in this office or remotely? Woman: Remotely, but they will come in for meetings every Friday. Man: Then we should order laptops for them this week. Woman: Already done. IT will set them up before their first day.", [
    ["Who will the team hire?", "Two designers", ["Two programmers", "A manager", "An intern"], "Đội tuyển thêm hai nhà thiết kế."],
    ["How will the new employees work?", "Remotely, with Friday meetings in the office", ["In the office every day", "Only on weekends", "From another country"], "Làm từ xa, thứ Sáu vào họp tại văn phòng."],
    ["What has already been done?", "Laptops have been ordered", ["Desks have been moved", "Contracts have been signed", "Training has been scheduled"], "Laptop đã đặt, IT sẽ cài đặt."],
  ]],
  ["Man: I missed the deadline to register for the conference. Woman: You can still register on site, but the fee is higher. Man: How much higher? Woman: Two hundred dollars instead of one hundred and fifty. But lunch is included either way. Man: All right, I will register when I arrive on Monday.", [
    ["What problem does the man have?", "He missed the registration deadline", ["He lost his conference badge", "His flight was delayed", "He cannot find the venue"], "Anh lỡ hạn đăng ký hội nghị."],
    ["How much is on-site registration?", "Two hundred dollars", ["One hundred and fifty dollars", "Fifty dollars", "Two hundred and fifty dollars"], "Đăng ký tại chỗ 200 đô thay vì 150."],
    ["What is included in the fee?", "Lunch", ["A hotel room", "Conference recordings", "Transportation"], "Phí đã gồm bữa trưa."],
  ]],
  ["Woman: The museum tour starts in fifteen minutes, but we have not bought tickets yet. Man: Members get in free, and I renewed my membership last week. Woman: Then I only need one ticket. Man: Actually, members can bring one guest free on weekdays. Woman: Perfect, let us go straight to the entrance.", [
    ["Where are the speakers going?", "On a museum tour", ["To a concert", "To a movie", "To an art class"], "Chuyến tham quan bảo tàng bắt đầu sau 15 phút."],
    ["Why does the man not need a ticket?", "He is a member", ["He works at the museum", "He bought tickets online", "The tour is free for everyone"], "Anh là thành viên, vừa gia hạn tuần trước."],
    ["What benefit do members have on weekdays?", "They can bring one guest free", ["They get a discount at the gift shop", "They can enter early", "They receive a free guidebook"], "Thành viên đưa một khách miễn phí ngày thường."],
  ]],
  ["Man: My car makes a strange noise when I brake. Woman: How long has that been happening? Man: Since last week, and it is getting louder. Woman: You should bring it in tomorrow morning. We will check the brake pads first. If they need replacing, it will take about two hours.", [
    ["What is wrong with the man's car?", "It makes a noise when braking", ["The engine will not start", "A tire is flat", "The lights are broken"], "Xe phát tiếng lạ khi phanh, ngày càng to."],
    ["When should he bring the car in?", "Tomorrow morning", ["This afternoon", "Next week", "On Saturday"], "Mang xe đến sáng mai."],
    ["How long might the repair take?", "About two hours", ["Thirty minutes", "All day", "Two days"], "Thay má phanh khoảng hai giờ."],
  ]],
  ["Woman: We sold out of the blue shirts in medium. Man: When will more arrive? Woman: The warehouse is shipping a new box on Wednesday. Man: A customer asked me to call her when they come in. Woman: Take her number and I will add it to the waiting list.", [
    ["What item is out of stock?", "Blue shirts in medium", ["Black pants", "Running shoes", "Winter jackets"], "Áo sơ mi xanh size M đã hết."],
    ["When will more arrive?", "On Wednesday", ["Tomorrow", "Next Monday", "In two weeks"], "Kho gửi thùng mới vào thứ Tư."],
    ["What will the woman do with the customer's number?", "Add it to the waiting list", ["Call her immediately", "Send her a coupon", "Give it to the manager"], "Thêm số vào danh sách chờ hàng."],
  ]],
  ["Man: The office party is on December 20. Should we book the restaurant on King Street again? Woman: It was too noisy last year. How about the hotel ballroom? It holds one hundred people and includes catering. Man: That sounds better. I will call them today to check availability.", [
    ["When is the office party?", "On December 20", ["On December 12", "Next Friday", "At the end of November"], "Tiệc văn phòng ngày 20/12. Bẫy số 12."],
    ["Why does the woman not want the restaurant?", "It was too noisy last year", ["It is too expensive", "It is too small", "It is closed in December"], "Nhà hàng năm ngoái quá ồn."],
    ["What does the hotel ballroom include?", "Catering for one hundred people", ["A live band", "Free parking", "Decorations"], "Phòng tiệc chứa 100 người, gồm dịch vụ ăn uống."],
  ]],
  ["Woman: Look at the schedule. The train to the airport leaves at 6:10, 6:40, and 7:10. Man: Our flight is at nine, and we need to be there two hours early. Woman: Then the 6:10 train is safest. It takes forty minutes. Man: Agreed. Let us meet at the station at six.", [
    ["What time is the speakers' flight?", "At nine o'clock", ["At seven ten", "At six forty", "At eight o'clock"], "Chuyến bay lúc 9 giờ, cần đến trước hai giờ."],
    ["Which train will they take?", "The 6:10 train", ["The 6:40 train", "The 7:10 train", "A bus instead"], "Chọn tàu 6:10 cho an toàn."],
    ["How long does the train ride take?", "Forty minutes", ["Twenty minutes", "One hour", "Two hours"], "Tàu đi mất 40 phút."],
  ], "Train schedule to the airport:\n6:10 — Platform 2\n6:40 — Platform 2\n7:10 — Platform 5\nRide time: 40 minutes"],
  ["Man: I would like to open a savings account. Woman: Certainly. You will need two forms of identification and a minimum deposit of one hundred dollars. Man: I have my passport and driver's license with me. Woman: Perfect. The account earns two percent interest, and there is no monthly fee if you keep at least five hundred dollars in it.", [
    ["What does the man want to do?", "Open a savings account", ["Apply for a loan", "Exchange currency", "Report a lost card"], "Anh muốn mở tài khoản tiết kiệm."],
    ["What must he provide?", "Two forms of identification", ["A letter from his employer", "His tax records", "A utility bill"], "Cần hai giấy tờ tùy thân và gửi tối thiểu 100 đô."],
    ["How can he avoid the monthly fee?", "Keep at least five hundred dollars in the account", ["Use online banking only", "Deposit money every month", "Open a second account"], "Giữ ít nhất 500 đô trong tài khoản."],
  ]],
];

export const BANK3_PART3: RawGroup[] = P3_RAW.map(([transcript, qs, passage], i) => ({
  id: `p3y${i + 1}`,
  audioName: `p3y${i + 1}`,
  transcript,
  passage,
  questions: qs.map(([q, correct, wrongs, explain], j) => {
    const { options, answer } = place(correct, wrongs, (i + j) % 4);
    return { q, options, answer, explain };
  }),
}));

// ---------- Part 4: 16 bài nói mới (48 câu) ----------
const P4_RAW: ConvTuple[] = [
  ["Attention passengers on flight 214 to Chicago. Due to a mechanical inspection, boarding will be delayed by approximately forty-five minutes. We now expect to depart at three fifteen. Passengers with connecting flights should visit the service desk near Gate 8 for rebooking assistance. We apologize for the delay and will provide meal vouchers at the gate.", [
    ["Why is the flight delayed?", "A mechanical inspection is needed", ["The weather is bad in Chicago", "The crew arrived late", "The gate was changed"], "Chuyến bay chậm do kiểm tra kỹ thuật."],
    ["When is the flight now expected to depart?", "At three fifteen", ["At two thirty", "At four o'clock", "At three forty-five"], "Dự kiến khởi hành 3:15, chậm khoảng 45 phút."],
    ["What should passengers with connecting flights do?", "Go to the service desk near Gate 8", ["Wait at the gate", "Call the airline", "Collect meal vouchers first"], "Hành khách nối chuyến đến quầy dịch vụ gần cổng 8."],
  ]],
  ["Welcome to the Green Valley Farmers Market. We are open every Saturday from eight in the morning until two in the afternoon. This week, local farmers are offering fresh strawberries, homemade cheese, and baked goods. Please remember that dogs must be kept on a leash, and parking is available behind the community center.", [
    ["When is the market open?", "On Saturdays from eight to two", ["Every day from eight to two", "On Sundays only", "On weekday mornings"], "Chợ mở thứ Bảy 8 giờ đến 2 giờ chiều."],
    ["What is being offered this week?", "Strawberries, cheese, and baked goods", ["Flowers and plants", "Fresh fish", "Handmade clothing"], "Tuần này có dâu tây, phô mai nhà làm và bánh."],
    ["Where can visitors park?", "Behind the community center", ["In front of the market", "On the street", "At the train station"], "Bãi đỗ sau trung tâm cộng đồng."],
  ]],
  ["Hello, this is Dr. Nguyen's office calling to remind you about your appointment on Tuesday at ten thirty. Please arrive fifteen minutes early to complete the registration forms, and bring your insurance card. If you need to reschedule, please call us at least twenty-four hours in advance.", [
    ["Why is the office calling?", "To remind the listener about an appointment", ["To cancel an appointment", "To report test results", "To change the office hours"], "Nhắc lịch hẹn thứ Ba 10:30."],
    ["What should the listener bring?", "An insurance card", ["A payment in cash", "Previous test results", "A referral letter"], "Mang thẻ bảo hiểm và đến sớm 15 phút."],
    ["How much notice is needed to reschedule?", "At least twenty-four hours", ["At least two hours", "One week", "No notice is needed"], "Đổi lịch cần báo trước ít nhất 24 giờ."],
  ]],
  ["Good evening, and welcome to the City Theater. Tonight's performance will begin in ten minutes. Please turn off your mobile phones and note that photography is not permitted during the show. There will be one intermission of fifteen minutes. Refreshments are available in the lobby during the break.", [
    ["Where is this announcement made?", "At a theater", ["At a cinema", "At a concert hall", "At a museum"], "Thông báo trước buổi biểu diễn tại nhà hát."],
    ["What are audience members asked to do?", "Turn off their mobile phones", ["Take photographs quietly", "Remain seated during intermission", "Buy refreshments before the show"], "Tắt điện thoại, không chụp ảnh trong buổi diễn."],
    ["How long is the intermission?", "Fifteen minutes", ["Ten minutes", "Twenty minutes", "There is no intermission"], "Giải lao một lần, 15 phút."],
  ]],
  ["Are you looking for a reliable cleaning service for your office? Bright Clean offers daily, weekly, and monthly plans at competitive prices. Our trained staff uses eco-friendly products and works after business hours so your team is never disturbed. Call today for a free estimate and receive twenty percent off your first month.", [
    ["What service is being advertised?", "Office cleaning", ["Window repair", "Office furniture rental", "Security services"], "Quảng cáo dịch vụ vệ sinh văn phòng."],
    ["When does the staff work?", "After business hours", ["Early in the morning", "During lunch breaks", "On weekends only"], "Nhân viên làm sau giờ hành chính."],
    ["What discount is offered?", "Twenty percent off the first month", ["A free first cleaning", "Ten percent off weekly plans", "Half price for a year"], "Giảm 20% tháng đầu, báo giá miễn phí."],
  ]],
  ["This is a message for all employees. The company cafeteria will be closed for renovation from Monday to Friday next week. During this time, food trucks will be available in the parking lot between eleven thirty and two. The cafeteria will reopen the following Monday with a new salad bar.", [
    ["Why will the cafeteria close?", "For renovation", ["For a staff party", "Because of a holiday", "For cleaning only"], "Nhà ăn đóng cửa cải tạo từ thứ Hai đến thứ Sáu."],
    ["Where can employees buy food next week?", "From food trucks in the parking lot", ["At a nearby restaurant", "In the break room", "From vending machines"], "Xe bán đồ ăn ở bãi đỗ 11:30–14:00."],
    ["What will the reopened cafeteria have?", "A new salad bar", ["Longer hours", "A coffee shop", "Outdoor seating"], "Mở lại thứ Hai tuần sau với quầy salad mới."],
  ]],
  ["Welcome aboard the Harbor Tour boat. Our ninety-minute tour will take you past the lighthouse, the old fort, and the fishing village. Life jackets are located under your seats. Please remain seated while the boat is moving, and feel free to ask our crew questions at any time.", [
    ["How long does the tour last?", "Ninety minutes", ["Sixty minutes", "Two hours", "Forty-five minutes"], "Tour thuyền kéo dài 90 phút."],
    ["What will passengers see?", "A lighthouse, a fort, and a fishing village", ["A castle and a waterfall", "Whales and dolphins", "The city skyline at night"], "Đi qua hải đăng, pháo đài cũ và làng chài."],
    ["Where are the life jackets?", "Under the seats", ["At the front of the boat", "In the cabin", "Near the exit"], "Áo phao ở dưới ghế ngồi."],
  ]],
  ["Good morning. Here is today's weather forecast. The morning will be cloudy with a chance of light rain before noon. Skies will clear in the afternoon, with temperatures reaching twenty-four degrees. Tomorrow will be sunny and warmer, making it a perfect day for outdoor activities.", [
    ["What is expected this morning?", "Clouds and possible light rain", ["Heavy snow", "Strong winds", "Clear skies all day"], "Sáng nhiều mây, có thể mưa nhẹ trước trưa."],
    ["What will the afternoon temperature reach?", "Twenty-four degrees", ["Twenty degrees", "Thirty degrees", "Eighteen degrees"], "Chiều trời quang, nhiệt độ tới 24 độ."],
    ["What will tomorrow's weather be like?", "Sunny and warmer", ["Rainy and cool", "Cloudy with storms", "The same as today"], "Ngày mai nắng và ấm hơn."],
  ]],
  ["Thank you for calling Tech Support. All of our agents are currently assisting other customers. Your estimated wait time is eight minutes. To save time, you can visit our website, where you will find answers to common questions and can chat with a support agent online. Please stay on the line if you prefer to wait.", [
    ["Why is this message played?", "All agents are busy", ["The office is closed", "The number has changed", "The system is being repaired"], "Tất cả nhân viên hỗ trợ đang bận."],
    ["How long is the estimated wait?", "Eight minutes", ["Eighteen minutes", "Three minutes", "Half an hour"], "Thời gian chờ dự kiến tám phút."],
    ["What alternative does the message suggest?", "Using the website or online chat", ["Calling back tomorrow", "Sending a letter", "Visiting a store"], "Vào website hoặc chat trực tuyến để tiết kiệm thời gian."],
  ]],
  ["Ladies and gentlemen, we will soon be landing at International Airport. Please return to your seats, fasten your seat belts, and turn off all electronic devices. The local time is four twenty in the afternoon, and the temperature is eighteen degrees. Thank you for flying with us, and we hope to see you again soon.", [
    ["What are passengers asked to do?", "Fasten seat belts and turn off devices", ["Collect their luggage", "Move to the front of the plane", "Fill out a survey"], "Về ghế, thắt dây an toàn, tắt thiết bị điện tử."],
    ["What is the local time?", "Four twenty in the afternoon", ["Four twenty in the morning", "Two forty in the afternoon", "Six o'clock"], "Giờ địa phương 4:20 chiều."],
    ["What is the temperature at the destination?", "Eighteen degrees", ["Twenty-eight degrees", "Eight degrees", "Twenty degrees"], "Nhiệt độ nơi đến 18 độ."],
  ]],
  ["Attention shoppers. For the next hour only, all winter coats in the clothing department are thirty percent off. This offer applies to items already on sale as well. Please note that the store will close at nine tonight instead of ten due to a staff training session.", [
    ["What is on sale for the next hour?", "Winter coats", ["All clothing", "Shoes and bags", "Furniture"], "Áo khoác mùa đông giảm 30% trong một giờ."],
    ["What is special about the offer?", "It also applies to items already on sale", ["It is only for members", "It requires a coupon", "It is online only"], "Áp dụng cả hàng đã giảm giá."],
    ["Why will the store close early tonight?", "For a staff training session", ["For inventory", "Because of bad weather", "For a holiday"], "Đóng cửa 9 giờ thay vì 10 giờ vì đào tạo nhân viên."],
  ]],
  ["Hello, everyone. I would like to introduce our new marketing director, Sarah Kim. Sarah has ten years of experience in digital advertising and previously led campaigns for several international brands. She will start by reviewing our social media strategy and meeting each team member this week. Please join me in welcoming her.", [
    ["Who is being introduced?", "The new marketing director", ["A new client", "The company president", "A training instructor"], "Giới thiệu giám đốc marketing mới Sarah Kim."],
    ["What is Sarah's background?", "Ten years in digital advertising", ["Experience in finance", "A degree in engineering", "Work in retail sales"], "Mười năm kinh nghiệm quảng cáo số."],
    ["What will she do this week?", "Review the social media strategy and meet the team", ["Launch a new product", "Hire new staff", "Travel to meet clients"], "Rà soát chiến lược mạng xã hội và gặp từng thành viên."],
  ]],
  ["This is the library calling about the book you reserved, 'Modern Architecture.' It is now available for pickup at the front desk. Please bring your library card. Reserved books are held for three days, after which they are returned to the shelves. The library is open until eight this evening.", [
    ["Why is the library calling?", "A reserved book is ready for pickup", ["A book is overdue", "The library hours have changed", "A fine must be paid"], "Sách đặt trước đã sẵn sàng nhận tại quầy."],
    ["How long will the book be held?", "Three days", ["One week", "Twenty-four hours", "Until the end of the month"], "Sách giữ ba ngày rồi trả về kệ."],
    ["What should the listener bring?", "A library card", ["A photo ID", "The reservation email", "A deposit"], "Mang thẻ thư viện khi nhận sách."],
  ]],
  ["Welcome to the annual Technology Expo. This year's event features more than two hundred exhibitors from thirty countries. Keynote speeches will be held in Hall A at ten and two. Please pick up a floor map at the information desk, and remember that your badge must be visible at all times.", [
    ["How many exhibitors are at the expo?", "More than two hundred", ["Thirty", "One hundred", "Two thousand"], "Hơn 200 đơn vị trưng bày từ 30 quốc gia."],
    ["Where are the keynote speeches held?", "In Hall A", ["In Hall B", "At the information desk", "On the second floor"], "Bài phát biểu chính ở Hall A lúc 10 giờ và 2 giờ."],
    ["What must attendees keep visible?", "Their badges", ["Their tickets", "Their floor maps", "Their business cards"], "Thẻ đeo phải luôn nhìn thấy."],
  ]],
  ["Good afternoon, students. The university swimming pool will be closed this weekend for maintenance. All swimming classes scheduled for Saturday and Sunday are canceled and will be rescheduled for the following weekend. The gym and fitness rooms will remain open as usual.", [
    ["Why will the pool close this weekend?", "For maintenance", ["For a swimming competition", "Because of a holiday", "For cleaning after a party"], "Hồ bơi đóng cuối tuần để bảo trì."],
    ["What happens to weekend swimming classes?", "They are moved to the following weekend", ["They are held in the gym", "They are canceled permanently", "They start earlier"], "Lớp bơi dời sang cuối tuần sau."],
    ["What will remain open?", "The gym and fitness rooms", ["The pool deck", "The cafeteria", "The library"], "Phòng gym và thể hình vẫn mở bình thường."],
  ]],
  ["Before we begin the factory tour, please listen to these safety instructions. Everyone must wear the protective glasses and helmets provided at the entrance. Please stay with your guide at all times and do not touch any machinery. Photography is allowed only in the visitor center, not on the factory floor.", [
    ["What must visitors wear?", "Protective glasses and helmets", ["Uniforms and gloves", "Ear protection only", "Name badges"], "Đeo kính bảo hộ và mũ bảo hiểm phát ở lối vào."],
    ["What are visitors told not to do?", "Touch the machinery", ["Ask questions", "Take notes", "Walk in groups"], "Không chạm vào máy móc, luôn đi cùng hướng dẫn viên."],
    ["Where is photography allowed?", "In the visitor center", ["On the factory floor", "Everywhere on the tour", "Nowhere at all"], "Chỉ chụp ảnh ở trung tâm khách tham quan."],
  ]],
];

export const BANK3_PART4: RawGroup[] = P4_RAW.map(([transcript, qs], i) => ({
  id: `p4y${i + 1}`,
  audioName: `p4y${i + 1}`,
  transcript,
  questions: qs.map(([q, correct, wrongs, explain], j) => {
    const { options, answer } = place(correct, wrongs, (i + j + 1) % 4);
    return { q, options, answer, explain };
  }),
}));

// ---------- Part 5: 50 câu mới ----------
const P5_RAW: [string, string[], string][] = [
  ["The committee will ___ its decision tomorrow morning.", ["announce", "announcement", "announced", "announcing"], "will + V nguyên mẫu: announce a decision."],
  ["Employees must wear identification badges ___ all times.", ["at", "in", "on", "by"], "at all times = mọi lúc, cụm cố định."],
  ["The new software is ___ compatible with older systems.", ["fully", "full", "fullness", "fill"], "Trạng từ fully bổ nghĩa tính từ compatible."],
  ["___ the manager was absent, the meeting was postponed.", ["Because", "Due to", "Despite", "Unless"], "Because + mệnh đề; Due to/Despite + cụm danh từ."],
  ["Please direct all questions ___ the customer service department.", ["to", "for", "with", "at"], "direct questions to + bộ phận/người nhận."],
  ["The report contains ___ information about market trends.", ["valuable", "value", "valued", "valuably"], "Tính từ valuable bổ nghĩa information."],
  ["Sales figures have risen ___ since the product launch.", ["steadily", "steady", "steadiness", "steadier than"], "Trạng từ steadily bổ nghĩa have risen."],
  ["Applicants should submit their resumes ___ the end of the month.", ["by", "until", "since", "during"], "by + hạn chót = trước/trước lúc đó."],
  ["The factory produces ___ than it did five years ago.", ["more", "many", "much", "most"], "So sánh hơn với than: produces more."],
  ["Ms. Alvarez was promoted ___ regional manager last week.", ["to", "for", "as to", "into"], "be promoted to + chức vụ."],
  ["The instructions are written ___ simple language.", ["in", "with", "by", "on"], "written in + ngôn ngữ."],
  ["All visitors are required to sign in ___ the front desk.", ["at", "in", "to", "from"], "sign in at the front desk."],
  ["The company plans to expand ___ overseas markets.", ["into", "onto", "within to", "between"], "expand into + thị trường mới."],
  ["___ you finish the form, please return it to reception.", ["Once", "Despite", "Unless", "Whereas"], "Once + mệnh đề = ngay khi hoàn thành."],
  ["The hotel offers a ___ breakfast for all guests.", ["complimentary", "complement", "compliment", "complimentaryly"], "complimentary = miễn phí; complement = bổ sung. Bẫy âm giống."],
  ["Our prices are competitive ___ those of other suppliers.", ["with", "to", "than", "from"], "competitive with = cạnh tranh được với."],
  ["The manager insisted ___ reviewing the contract herself.", ["on", "to", "for", "about"], "insist on + V-ing."],
  ["Please keep the receipt ___ proof of purchase.", ["as", "for as", "like as", "to"], "keep something as proof = giữ làm bằng chứng."],
  ["The project was completed ___ of schedule.", ["ahead", "before of", "early of", "forward"], "ahead of schedule = sớm hơn kế hoạch."],
  ["Employees are encouraged ___ suggestions for improvement.", ["to make", "make", "making yesterday", "made"], "be encouraged to do something."],
  ["The new policy applies ___ all departments.", ["to", "for", "with", "on"], "apply to = áp dụng cho."],
  ["___ the high cost, the company decided to proceed.", ["Despite", "Although", "Because", "Unless"], "Despite + cụm danh từ the high cost."],
  ["She has worked here ___ she graduated from university.", ["since", "for", "from", "until"], "since + mệnh đề quá khứ / mốc thời gian."],
  ["The documents need to be signed ___ two witnesses.", ["by", "with", "from", "to"], "Câu bị động: signed by + người ký chứng kiến."],
  ["We apologize ___ any inconvenience this may cause.", ["for", "to", "about to", "with"], "apologize for something."],
  ["The train arrived ___ at the station.", ["on time", "in time of", "at time", "by time"], "on time = đúng giờ; in time = kịp lúc."],
  ["Customers can track their orders ___ our website.", ["through", "across of", "between", "among"], "track orders through the website."],
  ["The seminar will focus ___ effective communication skills.", ["on", "in", "at", "for"], "focus on something."],
  ["___ is responsible for ordering office supplies?", ["Who", "Whom", "Whose", "Which of"], "Who làm chủ ngữ hỏi người phụ trách."],
  ["The building was constructed ___ 1998.", ["in", "on", "at", "by"], "in + năm."],
  ["Please submit the application ___ person at our office.", ["in", "by person", "on", "with"], "in person = trực tiếp, cụm cố định."],
  ["The manager asked ___ the report was ready.", ["whether", "despite", "unless", "whereas"], "asked whether = hỏi liệu có... không."],
  ["Our team consists ___ five designers and two developers.", ["of", "with", "from", "by"], "consist of = bao gồm."],
  ["The discount is available ___ a limited time only.", ["for", "during of", "since", "until of"], "for a limited time = trong thời gian giới hạn."],
  ["She speaks French ___ fluently than her brother.", ["more", "most", "much fluently", "very"], "So sánh hơn của trạng từ dài: more fluently."],
  ["The equipment must be inspected ___ a regular basis.", ["on", "in", "at", "by"], "on a regular basis = thường xuyên, cụm cố định."],
  ["___ the report, sales increased in every region.", ["According to", "Due", "Despite of", "Because"], "According to + nguồn thông tin."],
  ["Employees who work overtime will receive ___ pay.", ["additional", "addition", "additionally", "add"], "Tính từ additional bổ nghĩa pay."],
  ["The conference will be held ___ the Grand Hotel.", ["at", "in to", "on", "by"], "held at + địa điểm cụ thể."],
  ["Please let us know ___ you need any assistance.", ["if", "despite", "unless of", "whereas"], "let us know if = cho biết nếu cần."],
  ["The new employee adapted ___ to the work environment.", ["quickly", "quick", "quickness", "quicker than"], "Trạng từ quickly bổ nghĩa adapted."],
  ["All applications will be reviewed ___ the order received.", ["in", "on", "at", "by of"], "in the order received = theo thứ tự nhận."],
  ["The company is committed ___ reducing its carbon emissions.", ["to", "for", "with", "about"], "be committed to + V-ing (to là giới từ)."],
  ["___ the weather improves, the outdoor event will proceed.", ["If", "Despite", "Unless of", "Whereas"], "Câu điều kiện If + hiện tại đơn."],
  ["The package was delivered ___ the wrong address.", ["to", "at to", "in", "for"], "deliver something to + địa chỉ."],
  ["She is known ___ her attention to detail.", ["for", "with", "by of", "about"], "be known for = được biết đến vì."],
  ["The budget proposal was approved ___ minor changes.", ["with", "by of", "from", "to"], "approved with minor changes = duyệt kèm sửa đổi nhỏ."],
  ["Visitors must be accompanied ___ a staff member.", ["by", "with of", "from", "to"], "be accompanied by + người đi kèm."],
  ["The store will remain open ___ midnight during the sale.", ["until", "by of", "since", "from of"], "remain open until + giờ đóng cửa."],
  ["___ the instructions carefully before assembling the furniture.", ["Read", "Reading", "Reads", "To reading"], "Câu mệnh lệnh bắt đầu bằng động từ nguyên mẫu Read."],
];

export const BANK3_PART5: RawGroup[] = P5_RAW.map(([q, opts, explain], i) => {
  const { options, answer } = place(opts[0] ?? "", opts.slice(1), i % 4);
  return { id: `p5y${i + 1}`, questions: [{ q, options, answer, explain }] };
});

// ---------- Part 6: 10 đoạn mới (40 chỗ trống) ----------
type P6Tuple = [string, QTuple[]];
const P6_RAW: P6Tuple[] = [
  ["Dear Mr. Thompson,\nThank you for applying for the position of sales representative. We were impressed by your experience and would like to invite you to an interview on Friday, June 12, at 10 a.m. (1) ___ Please bring a copy of your resume and two references. (2) ___ If the time is not convenient, please call us to arrange another appointment. (3) ___ We look forward to meeting you.\nSincerely,\nHuman Resources Department", [
    ["Choose the best sentence for blank (1).", "The interview will take place at our main office on Fifth Avenue.", ["Our company was founded in 1995.", "The position offers a competitive salary.", "Parking is available behind the building."], "Câu địa điểm phỏng vấn nối mạch thư mời."],
    ["Choose the best sentence for blank (2).", "You should plan to arrive about ten minutes early.", ["The interview panel consists of three managers.", "Lunch will be provided after the interview.", "Our office is closed on weekends."], "Câu dặn đến sớm nối sau yêu cầu mang hồ sơ."],
    ["Choose the best sentence for blank (3).", "We will contact you with the result within one week.", ["Thank you for your interest in our company.", "The starting date is July 1.", "Please dress formally for the interview."], "Câu thông báo thời gian kết quả khép mạch trước lời kết."],
  ]],
  ["Notice to residents:\nWater service in Building B will be shut off on Tuesday from 9 a.m. to 1 p.m. while workers repair a pipe in the basement. (1) ___ We recommend storing water in advance for drinking and cooking. (2) ___ Hot water may be discolored for a short time after service resumes. (3) ___ We apologize for the inconvenience and thank you for your patience.", [
    ["Choose the best sentence for blank (1).", "During this time, no water will be available in any unit.", ["The building has five floors.", "Rent is due on the first of the month.", "The laundry room is on the first floor."], "Câu giải thích ảnh hưởng của việc cắt nước."],
    ["Choose the best sentence for blank (2).", "Bottled water will also be available in the lobby.", ["Please keep noise to a minimum after ten.", "Visitors must park in the guest lot.", "The elevator will be inspected next week."], "Câu nước đóng chai ở sảnh nối gợi ý trữ nước."],
    ["Choose the best sentence for blank (3).", "If problems continue after 1 p.m., please contact the management office.", ["The repair crew will arrive at eight.", "New pipes were installed last year.", "Thank you for keeping the halls clean."], "Câu hướng dẫn liên hệ nếu sự cố kéo dài."],
  ]],
  ["Welcome to Sunrise Bakery!\nWe bake all of our bread fresh every morning using organic flour from local farms. (1) ___ Our most popular items include sourdough loaves, croissants, and cinnamon rolls. (2) ___ Customers who bring their own bags receive a five percent discount. (3) ___ We hope to see you soon at our shop on Market Street.", [
    ["Choose the best sentence for blank (1).", "Our bakers start work at four o'clock each day.", ["The shop was opened by two brothers.", "We also sell coffee and tea.", "Parking is limited on Market Street."], "Câu thợ bánh bắt đầu 4 giờ sáng nối ý bánh tươi mỗi sáng."],
    ["Choose the best sentence for blank (2).", "Special orders for cakes should be placed two days in advance.", ["The bakery closes at six on Sundays.", "Our flour comes from local farms.", "Tables are available outside in summer."], "Câu đặt bánh trước hai ngày nối nhóm thông tin sản phẩm."],
    ["Choose the best sentence for blank (3).", "Follow us online for daily specials and new flavors.", ["Thank you for supporting local businesses.", "Our staff speaks three languages.", "Gift cards are available at the counter."], "Câu theo dõi ưu đãi hằng ngày trước lời mời ghé tiệm."],
  ]],
  ["To: All Staff\nFrom: IT Department\nSubject: New Password Policy\nStarting next Monday, all employees must change their computer passwords every ninety days. (1) ___ Passwords must contain at least eight characters, including a number and a symbol. (2) ___ If you forget your password, you can reset it through the employee portal. (3) ___ Thank you for helping keep our systems secure.", [
    ["Choose the best sentence for blank (1).", "You will receive an email reminder one week before your password expires.", ["The IT department is located on the second floor.", "New computers will arrive next month.", "Please do not share your password with anyone."], "Câu nhắc qua email nối chính sách đổi mật khẩu 90 ngày."],
    ["Choose the best sentence for blank (2).", "Do not reuse any of your previous three passwords.", ["The employee portal was updated last year.", "Passwords are stored securely.", "Contact IT for software requests."], "Câu cấm dùng lại mật khẩu cũ nối yêu cầu độ mạnh."],
    ["Choose the best sentence for blank (3).", "Contact the help desk if you have any questions about the new policy.", ["The policy was approved by management.", "Training sessions will be held on Friday.", "Thank you for your cooperation."], "Câu liên hệ hỗ trợ khép mạch thông báo."],
  ]],
  ["Dear valued customer,\nWe are pleased to announce that our store will move to a larger location at 250 Main Street next month. (1) ___ The new store will offer a wider selection of products and free parking for customers. (2) ___ To celebrate the move, we will offer special discounts during our first week at the new location. (3) ___ We look forward to serving you there.", [
    ["Choose the best sentence for blank (1).", "Our last day at the current location will be June 28.", ["The store was founded twenty years ago.", "Our staff will remain the same.", "Main Street is a busy shopping area."], "Câu ngày cuối ở địa điểm cũ nối thông báo chuyển cửa hàng."],
    ["Choose the best sentence for blank (2).", "Our phone number and opening hours will not change.", ["The new store has two floors.", "We hire seasonal staff in summer.", "Delivery service is available on weekends."], "Câu số điện thoại/giờ mở không đổi nối thông tin địa điểm mới."],
    ["Choose the best sentence for blank (3).", "Please join us for the grand opening on July 5.", ["Thank you for shopping with us.", "Gift wrapping is free for members.", "Our website lists all products."], "Câu mời dự khai trương nối ưu đãi tuần đầu."],
  ]],
  ["The city marathon will take place on Sunday, October 18. More than five thousand runners are expected to participate. (1) ___ Several downtown streets will be closed to traffic from 6 a.m. to noon. (2) ___ Spectators are encouraged to use public transportation to reach the course. (3) ___ Proceeds from the event will support local youth sports programs.", [
    ["Choose the best sentence for blank (1).", "The race begins and ends at Central Park.", ["Running is a popular form of exercise.", "Last year's marathon was held in September.", "Participants receive a T-shirt and medal."], "Câu điểm bắt đầu/kết thúc nối thông tin sự kiện."],
    ["Choose the best sentence for blank (2).", "Police officers will direct traffic at major intersections.", ["The weather is expected to be sunny.", "Water stations will be set up every five kilometers.", "Registration closes on October 10."], "Câu cảnh sát điều tiết giao thông nối thông tin đóng đường."],
    ["Choose the best sentence for blank (3).", "Volunteers are still needed to help at water stations.", ["The marathon is sponsored by local businesses.", "Runners should train for several months.", "The course is mostly flat."], "Câu cần tình nguyện viên nối trước mục đích gây quỹ."],
  ]],
  ["Dear Ms. Garcia,\nYour subscription to Business Weekly will expire at the end of this month. (1) ___ If you renew now, you will receive a twenty percent discount and a free digital edition. (2) ___ You can renew online, by phone, or by returning the enclosed form. (3) ___ We value you as a reader and hope you will continue with us.\nSincerely,\nThe Subscription Team", [
    ["Choose the best sentence for blank (1).", "We would like to invite you to renew for another year.", ["Business Weekly is published every Monday.", "Our magazine has won several awards.", "The price of paper has increased."], "Câu mời gia hạn nối thông báo hết hạn."],
    ["Choose the best sentence for blank (2).", "This special offer is available until the end of the month.", ["Digital editions can be read on any device.", "Our readers work in many industries.", "Back issues are available on request."], "Câu hạn ưu đãi nối giảm giá gia hạn."],
    ["Choose the best sentence for blank (3).", "If you have already renewed, please disregard this letter.", ["Thank you for reading Business Weekly.", "Our office is located in New York.", "Subscriptions make great gifts."], "Câu bỏ qua thư nếu đã gia hạn là mẫu thư chuẩn."],
  ]],
  ["To: Department Managers\nFrom: Facilities\nSubject: Office Renovation Schedule\nRenovation of the third floor will begin on Monday and continue for three weeks. (1) ___ Employees on that floor will temporarily work in the conference rooms on the second floor. (2) ___ Please remove all personal items from your desks by Friday afternoon. (3) ___ We will update you weekly on the progress of the work.", [
    ["Choose the best sentence for blank (1).", "The work includes new carpeting, lighting, and paint.", ["The third floor has twenty offices.", "Renovation costs have increased.", "The building was constructed in 1980."], "Câu hạng mục cải tạo nối lịch trình."],
    ["Choose the best sentence for blank (2).", "Computers and phones will be moved over the weekend.", ["Conference rooms can be booked online.", "The second floor was renovated last year.", "Please keep noise to a minimum."], "Câu chuyển máy tính cuối tuần nối bố trí tạm."],
    ["Choose the best sentence for blank (3).", "Contact Facilities if you need boxes for packing.", ["Thank you for your patience during the renovation.", "The cafeteria will remain open.", "New furniture will arrive in June."], "Câu liên hệ lấy thùng đóng gói nối yêu cầu dọn bàn."],
  ]],
  ["Greenfield Community Center offers classes for all ages this fall. (1) ___ Children can join art, music, and swimming classes after school. (2) ___ Adults may choose from yoga, cooking, and computer courses in the evenings. (3) ___ Registration begins on August 15, and early registration is recommended because classes fill quickly.", [
    ["Choose the best sentence for blank (1).", "The new schedule includes several weekend programs as well.", ["The center was built ten years ago.", "Membership fees increased this year.", "The parking lot was recently expanded."], "Câu chương trình cuối tuần mở đầu giới thiệu lớp học."],
    ["Choose the best sentence for blank (2).", "Senior citizens receive a discount on all classes.", ["The swimming pool is heated.", "Art supplies are included in the fee.", "Classes are taught by local instructors."], "Câu giảm giá người cao tuổi nối nhóm lớp người lớn."],
    ["Choose the best sentence for blank (3).", "A complete schedule is available at the front desk and on our website.", ["The center is closed on holidays.", "Volunteers help run the programs.", "New equipment was purchased this summer."], "Câu lịch đầy đủ tại quầy/website trước thông tin đăng ký."],
  ]],
  ["Dear passengers,\nWe are introducing a new mobile app to make your travel easier. (1) ___ With the app, you can book tickets, check schedules, and receive delay notifications in real time. (2) ___ The app is free and available for both major phone platforms. (3) ___ Download it today and enjoy a smoother journey with City Transit.", [
    ["Choose the best sentence for blank (1).", "The app launches this Friday, June 5.", ["City Transit serves two million passengers a year.", "Our buses run every ten minutes.", "Tickets can also be bought at stations."], "Câu ngày ra mắt ứng dụng nối giới thiệu."],
    ["Choose the best sentence for blank (2).", "You can also store your monthly pass in the app.", ["Delays are sometimes caused by traffic.", "Our drivers receive regular training.", "The app was developed over six months."], "Câu lưu vé tháng nối tính năng ứng dụng."],
    ["Choose the best sentence for blank (3).", "For help using the app, visit the support page on our website.", ["Thank you for riding with City Transit.", "New buses will arrive next year.", "Passengers should arrive early."], "Câu trang hỗ trợ khép mạch thông báo."],
  ]],
  ["Dear guest,\nThank you for choosing the Harbor View Hotel. We hope you enjoy your stay with us. (1) ___ Our restaurant serves breakfast from 6:30 to 10:30 and dinner from 6 to 10 in the evening. (2) ___ If you need extra towels or pillows, please call the front desk by dialing zero. (3) ___ Check-out time is 11 a.m., but late check-out can be arranged for a small fee.", [
    ["Choose the best sentence for blank (1).", "Your room includes free wireless Internet access.", ["The hotel was built in 1970.", "Our staff speaks several languages.", "The harbor is famous for its sunsets."], "Câu Wi-Fi miễn phí nối lời chào khách."],
    ["Choose the best sentence for blank (2).", "Room service is also available twenty-four hours a day.", ["The restaurant was renovated last year.", "Please reserve a table for dinner.", "Breakfast is included in your room rate."], "Câu phục vụ phòng 24 giờ nối thông tin nhà hàng."],
    ["Choose the best sentence for blank (3).", "The fitness center and pool are located on the second floor.", ["Thank you for your understanding.", "Parking is available behind the hotel.", "Please keep your key card with you."], "Câu vị trí gym/hồ bơi trước thông tin trả phòng."],
  ]],
  ["To: All Employees\nFrom: Safety Committee\nSubject: Fire Drill on Thursday\nA fire drill will be held this Thursday at 2 p.m. (1) ___ When the alarm sounds, please leave the building through the nearest exit and gather in the parking lot. (2) ___ Do not use the elevators during the drill. (3) ___ Managers will take attendance and report to the safety committee.", [
    ["Choose the best sentence for blank (1).", "The drill is expected to last about twenty minutes.", ["Fires are rare in office buildings.", "The safety committee meets monthly.", "New alarms were installed last year."], "Câu thời lượng diễn tập nối thông báo."],
    ["Choose the best sentence for blank (2).", "Please assist any visitors in your area.", ["The parking lot has space for two hundred cars.", "Exits are marked with green signs.", "The alarm will sound twice."], "Câu hỗ trợ khách nối hướng dẫn thoát hiểm."],
    ["Choose the best sentence for blank (3).", "Wait for the all-clear signal before returning to your desks.", ["Thank you for your cooperation.", "The drill was approved by management.", "Safety training is held annually."], "Câu chờ tín hiệu an toàn nối trước điểm danh."],
  ]],
  ["Welcome to the City Museum of Art.\nOur permanent collection includes paintings, sculptures, and photographs from the last two centuries. (1) ___ Guided tours in English are offered at 11 a.m. and 3 p.m. daily. (2) ___ Photography without flash is permitted in most galleries. (3) ___ The museum shop, located near the exit, offers books, prints, and gifts inspired by the collection.", [
    ["Choose the best sentence for blank (1).", "A special exhibition of modern photography opens this month.", ["The museum was founded in 1920.", "Admission is free for children.", "The building has three floors."], "Câu triển lãm đặc biệt nối giới thiệu bộ sưu tập."],
    ["Choose the best sentence for blank (2).", "Audio guides are available in five languages at the front desk.", ["Tours last about one hour.", "The museum closes at six.", "School groups should book in advance."], "Câu máy hướng dẫn âm thanh nối thông tin tour."],
    ["Choose the best sentence for blank (3).", "Please do not touch the artworks.", ["Thank you for visiting the museum.", "Lockers are available in the lobby.", "The cafe serves lunch until three."], "Câu không chạm tác phẩm nối quy định chụp ảnh."],
  ]],
];

export const BANK3_PART6: RawGroup[] = P6_RAW.map(([passage, qs], i) => ({
  id: `p6y${i + 1}`,
  passage,
  questions: qs.map(([q, correct, wrongs, explain], j) => {
    const { options, answer } = place(correct, wrongs, (i + j + 2) % 4);
    return { q, options, answer, explain };
  }),
}));

// ---------- Part 7: 10 đoạn mới (đơn/đôi/ba/tin nhắn/bảng biểu) ----------
const P7_RAW: P6Tuple[] = [
  ["JOB OPENING: Marketing Coordinator\nBright Media is seeking a marketing coordinator to join our growing team. Responsibilities include managing social media accounts, writing content for the company blog, and assisting with advertising campaigns. Candidates should have at least two years of experience and strong writing skills. Knowledge of video editing software is a plus. We offer a competitive salary, health insurance, and flexible working hours. To apply, send your resume and a cover letter to careers@brightmedia.example by March 20.", [
    ["What is one responsibility of the position?", "Managing social media accounts", ["Designing the company logo", "Managing the sales team", "Handling customer refunds"], "Quản lý tài khoản mạng xã hội, viết blog, hỗ trợ quảng cáo."],
    ["What experience is required?", "At least two years of experience", ["Five years in management", "A degree in computer science", "Experience in television"], "Yêu cầu ít nhất hai năm kinh nghiệm, kỹ năng viết tốt."],
    ["What is mentioned as an advantage?", "Knowledge of video editing software", ["Speaking three languages", "Having a driver's license", "Experience abroad"], "Biết phần mềm dựng video là điểm cộng."],
    ["How should candidates apply?", "Send a resume and cover letter by email", ["Visit the office in person", "Call the human resources department", "Complete an online test"], "Gửi hồ sơ và thư xin việc qua email trước 20/3."],
  ]],
  ["City Library to Extend Weekend Hours\nStarting next month, the city library will open on Sundays from 10 a.m. to 4 p.m. Previously, the library was closed on Sundays. The change follows a survey in which 78 percent of residents said they wanted weekend access to study rooms and computers. Saturday hours will remain 9 a.m. to 6 p.m. The library will hire two part-time staff members to cover the new hours.", [
    ["What change will the library make?", "It will open on Sundays", ["It will close earlier on Saturdays", "It will move to a new building", "It will charge for computer use"], "Thư viện mở Chủ nhật 10–16 giờ từ tháng tới."],
    ["Why is the change being made?", "Residents requested weekend access", ["The library received a donation", "Staff asked for more hours", "A new branch is opening"], "78% người dân muốn dùng phòng học/máy tính cuối tuần."],
    ["What are the Saturday hours?", "9 a.m. to 6 p.m.", ["10 a.m. to 4 p.m.", "9 a.m. to 4 p.m.", "10 a.m. to 6 p.m."], "Thứ Bảy giữ nguyên 9–18 giờ."],
    ["How will the library cover the new hours?", "By hiring two part-time staff", ["By asking volunteers", "By reducing weekday hours", "By using self-service machines"], "Tuyển hai nhân viên bán thời gian."],
  ]],
  ["From: orders@freshmart.example\nTo: Ms. Linh Tran\nSubject: Delivery update for order #4521\nDear Ms. Tran,\nWe are writing to inform you that your grocery order, scheduled for delivery today between 2 and 4 p.m., will arrive about one hour late due to heavy traffic. The new delivery window is 3 to 5 p.m. As an apology, we have added a free fruit basket to your order. If the new time is not convenient, please reply to this email to reschedule at no charge.", [
    ["Why will the delivery be late?", "Heavy traffic", ["Bad weather", "A shortage of drivers", "The store ran out of items"], "Giao hàng chậm khoảng một giờ do tắc đường."],
    ["What is the new delivery window?", "3 to 5 p.m.", ["2 to 4 p.m.", "4 to 6 p.m.", "5 to 7 p.m."], "Khung giao mới 15–17 giờ."],
    ["What will Ms. Tran receive as an apology?", "A free fruit basket", ["A discount coupon", "Free delivery next time", "A refund"], "Giỏ trái cây miễn phí thêm vào đơn."],
    ["What can she do if the new time is inconvenient?", "Reply to reschedule at no charge", ["Cancel the order for a fee", "Pick up the order at the store", "Call the driver directly"], "Trả lời email để đổi lịch miễn phí."],
  ]],
  ["Text messages between Anna and Ben:\nAnna (9:02): Hi Ben, the client presentation moved to Thursday. Can you update the sales charts?\nBen (9:05): Sure. I need the latest numbers from the finance team first.\nAnna (9:06): I just emailed them to you. The file is called Q3_sales.\nBen (9:10): Got it. I will finish the charts by Wednesday morning.\nAnna (9:11): Perfect. Let us review them together after lunch on Wednesday.", [
    ["What change happened to the presentation?", "It was moved to Thursday", ["It was canceled", "It will be held online", "More clients will attend"], "Buổi thuyết trình dời sang thứ Năm."],
    ["What does Ben need before updating the charts?", "The latest numbers from finance", ["A new computer", "The client's approval", "More time"], "Anh cần số liệu mới nhất từ đội tài chính."],
    ["When will Ben finish the charts?", "By Wednesday morning", ["By Thursday morning", "After lunch on Wednesday", "By Friday"], "Hoàn thành biểu đồ trước sáng thứ Tư."],
    ["What will Anna and Ben do after lunch on Wednesday?", "Review the charts together", ["Meet the client", "Email the finance team", "Print the presentation"], "Cùng rà soát biểu đồ sau bữa trưa thứ Tư."],
  ]],
  ["HOTEL INFORMATION\nCheck-in: from 2 p.m. | Check-out: by 11 a.m.\nBreakfast: 6:30–10:00 a.m. in the Garden Restaurant (included for all guests)\nPool and fitness center: 6 a.m.–10 p.m. on the third floor\nWi-Fi: free in all rooms; password available at the front desk\nParking: $15 per night in the underground garage\nLate check-out until 2 p.m. is available for $30, subject to availability.", [
    ["What time must guests check out?", "By 11 a.m.", ["By 2 p.m.", "By 10 a.m.", "By noon"], "Trả phòng trước 11 giờ; muộn tới 14 giờ tốn 30 đô."],
    ["Where is breakfast served?", "In the Garden Restaurant", ["In the lobby", "On the third floor", "In guests' rooms"], "Bữa sáng 6:30–10:00 tại nhà hàng Garden, đã gồm."],
    ["What is NOT free for guests?", "Parking", ["Wi-Fi", "Breakfast", "Use of the pool"], "Đỗ xe 15 đô/đêm; Wi-Fi, bữa sáng, hồ bơi miễn phí/gồm."],
    ["Where is the fitness center?", "On the third floor", ["In the basement", "Next to the restaurant", "On the ground floor"], "Hồ bơi và phòng gym ở tầng ba."],
  ]],
  ["Email 1 — From: David Park, Office Manager\nTo: All Staff\nSubject: New coffee machine\nWe have installed a new coffee machine in the break room. Please use the cups provided and clean up any spills. The machine will be serviced every Friday morning.\n\nEmail 2 — From: Maria Lopez\nTo: David Park\nSubject: Re: New coffee machine\nHi David, thank you for the new machine. However, it ran out of milk by 10 a.m. today. Could we keep extra milk in the break room refrigerator? Also, the cups provided are quite small. Many of us would appreciate larger ones.", [
    ["Where was the new coffee machine installed?", "In the break room", ["In the lobby", "In the manager's office", "In the cafeteria"], "Máy cà phê mới đặt ở phòng nghỉ."],
    ["When will the machine be serviced?", "Every Friday morning", ["Every Monday", "Once a month", "When it breaks down"], "Bảo trì mỗi sáng thứ Sáu."],
    ["What problem does Maria mention?", "The machine ran out of milk", ["The coffee tastes bad", "The machine is too noisy", "The break room is too small"], "Máy hết sữa lúc 10 giờ sáng."],
    ["What does Maria suggest?", "Keeping extra milk and providing larger cups", ["Buying a second machine", "Moving the machine to the lobby", "Charging staff for coffee"], "Để sữa dự trữ trong tủ lạnh và dùng cốc lớn hơn."],
  ]],
  ["Advertisement: Learn a Language This Summer!\nGlobal Language School offers intensive summer courses in Spanish, French, and Japanese. Classes meet Monday through Thursday, two hours per day, for eight weeks. Small classes of no more than ten students ensure personal attention. All materials are included in the course fee of $450. Register before May 15 and receive a ten percent early-bird discount. Evening classes are also available for working adults.", [
    ["Which languages are offered?", "Spanish, French, and Japanese", ["Spanish, German, and Chinese", "French, Italian, and Korean", "English, Spanish, and French"], "Khóa hè tiếng Tây Ban Nha, Pháp và Nhật."],
    ["How long do the courses last?", "Eight weeks", ["Four weeks", "Ten weeks", "Two months of weekends"], "Tám tuần, thứ Hai–thứ Năm, hai giờ/ngày."],
    ["What is the maximum class size?", "Ten students", ["Fifteen students", "Twenty students", "Eight students"], "Lớp tối đa mười học viên."],
    ["How can students get a discount?", "By registering before May 15", ["By paying in cash", "By bringing a friend", "By taking evening classes"], "Đăng ký trước 15/5 giảm 10%."],
  ]],
  ["Notice: Community Garden Plots Available\nThe Greenfield Community Garden has twelve plots available for the spring season. Each plot is 3 by 5 meters and costs $40 for the season, including water access. Gardeners must attend a one-hour orientation session on April 3 and agree to maintain their plots weekly. Tools can be borrowed from the garden shed with a refundable $10 deposit. Applications are accepted until March 25 at the community center office.", [
    ["How many garden plots are available?", "Twelve", ["Ten", "Twenty", "Five"], "Còn mười hai lô vườn cho mùa xuân."],
    ["What does the $40 fee include?", "Water access", ["Seeds and tools", "Fertilizer", "A gardening class"], "Phí 40 đô gồm nước tưới."],
    ["What must gardeners attend?", "A one-hour orientation session", ["A weekly meeting", "A gardening exam", "A cleanup day"], "Dự buổi hướng dẫn một giờ ngày 3/4."],
    ["How can gardeners borrow tools?", "With a refundable $10 deposit", ["By showing a library card", "For $40 per season", "Tools cannot be borrowed"], "Mượn dụng cụ đặt cọc 10 đô hoàn lại."],
  ]],
  ["Email — From: Sarah Chen, HR Manager\nTo: New Employees\nSubject: Orientation Day Schedule\nWelcome to the company! Your orientation will be held on Monday in Conference Room B. The schedule is as follows: 9:00 welcome and introductions, 10:00 company policies, 11:30 office tour, 12:30 lunch with your managers, 2:00 IT setup and security training, 4:00 questions and closing. Please bring your identification documents for the HR paperwork in the morning.", [
    ["Where will orientation be held?", "In Conference Room B", ["In the cafeteria", "At a hotel", "Online"], "Định hướng tại phòng họp B vào thứ Hai."],
    ["What happens at 11:30?", "An office tour", ["Lunch with managers", "IT setup", "Company policies"], "11:30 tham quan văn phòng; 12:30 ăn trưa."],
    ["What should new employees bring?", "Identification documents", ["Their laptops", "A notebook", "Lunch"], "Mang giấy tờ tùy thân cho thủ tục HR buổi sáng."],
    ["When does the orientation end?", "After the 4:00 closing session", ["At 2:00", "At lunch", "At 5:30"], "Kết thúc sau phần hỏi đáp và bế mạc 4 giờ."],
  ]],
  ["Document 1 — Product page: TrailBlazer Backpack, $89. Waterproof, 30-liter capacity, padded laptop sleeve fits 15-inch laptops. Available in black, blue, and gray. Free shipping on orders over $75.\nDocument 2 — Customer review: 'I bought the TrailBlazer for a hiking trip last month. It kept my clothes dry during heavy rain, and the laptop sleeve protected my computer on the flight home. My only complaint is that the side pockets are too small for large water bottles.' — James R.\nDocument 3 — Store notice: TrailBlazer backpacks in gray are currently out of stock. New stock arrives next Tuesday. Black and blue models remain available.", [
    ["What is the capacity of the backpack?", "30 liters", ["15 liters", "25 liters", "40 liters"], "Balo chống nước dung tích 30 lít."],
    ["Why does the backpack qualify for free shipping?", "It costs more than $75", ["It is on sale", "It is a new model", "The customer is a member"], "Giá 89 đô, trên ngưỡng miễn phí vận chuyển 75 đô."],
    ["What did James R. complain about?", "The side pockets are too small for large bottles", ["The backpack is not waterproof", "The laptop sleeve is too small", "The zippers broke"], "Túi bên quá nhỏ cho bình nước lớn; còn lại hài lòng."],
    ["Which color is currently unavailable?", "Gray", ["Black", "Blue", "Green"], "Màu xám hết hàng, về thứ Ba tới; đen/xanh còn."],
  ]],
];

export const BANK3_PART7: RawGroup[] = P7_RAW.map(([passage, qs], i) => ({
  id: `p7y${i + 1}`,
  passage,
  questions: qs.map(([q, correct, wrongs, explain], j) => {
    const { options, answer } = place(correct, wrongs, (i + j + 3) % 4);
    return { q, options, answer, explain };
  }),
}));
