// Ngân hàng Part 1-7 đợt 4 — biên soạn mới 100% theo dạng bài TOEIC thật,
// cấu trúc Chapter 1-4 của sách: Part 1 theme/ảnh người thật, Part 3-4 kèm
// bảng/lịch/biểu đồ, Part 7 đa dạng văn bản. Không sao chép sách/đề.
import type { RawGroup } from "./partBank3Data";
import photo_office from "./assets/photo-office.jpg";
import photo_cafe from "./assets/photo-cafe.jpg";
import photo_airport from "./assets/photo-airport.jpg";
import photo_warehouse from "./assets/photo-warehouse.jpg";
import photo_meeting from "./assets/photo-meeting.jpg";
import photo_hotel from "./assets/photo-hotel.jpg";
import photo_supermarket from "./assets/photo-supermarket.jpg";
import photo_station from "./assets/photo-station.jpg";
import photo_painting from "./assets/photo-painting.jpg";
import photo_library from "./assets/photo-library.jpg";
import photo_restaurant from "./assets/photo-restaurant.jpg";
import photo_street from "./assets/photo-street.jpg";
import photo_park from "./assets/photo-park.jpg";
import photo_hospital from "./assets/photo-hospital.jpg";
import photo_school from "./assets/photo-school.jpg";
import photo_shopping from "./assets/photo-shopping.jpg";
import photo_bus from "./assets/photo-bus.jpg";
import photo_kitchen from "./assets/photo-kitchen.jpg";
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

function place(correct: string, wrongs: string[], pos: number): { options: string[]; answer: number } {
  const options = [...wrongs];
  options.splice(pos, 0, correct);
  return { options, answer: pos };
}
const LETTERS = ["A", "B", "C", "D"];
type QTuple = [string, string, string[], string];
function mcq([q, correct, wrongs, explain]: QTuple, pos: number) {
  const { options, answer } = place(correct, wrongs, pos % 4);
  return { q, options, answer, explain };
}

// ---------- Part 1 đợt 4: 60 câu mô tả mới trên ảnh người thật ----------
// Cùng bộ ảnh thật đa bối cảnh, câu đúng đổi trọng tâm (vị trí/vật/hậu cảnh)
// và bẫy mới, để luyện nhận diện chi tiết như Theme Notes trong sách.
type P1Tuple = [string, string, string, string[], string, number];
const P1_RAW: P1Tuple[] = [
  [photo_office, "Ảnh thật văn phòng: phụ nữ trao tài liệu cho đồng nghiệp ngồi bàn", "A man is seated at a desk in an office.", ["A man is standing by a window.", "The desk has been cleared of all papers.", "A woman is typing on a keyboard."], "Người đàn ông ngồi ở bàn làm việc. Bẫy đứng cạnh cửa sổ/gõ phím.", 1],
  [photo_cafe, "Ảnh thật quán cà phê: nhân viên pha chế rót cà phê sau quầy", "Coffee is being poured into a cup.", ["A customer is drinking coffee at a table.", "Cups are stacked on a shelf.", "A man is cleaning the counter."], "Cà phê đang được rót vào tách. Bẫy khách uống/xếp tách/lau quầy.", 2],
  [photo_airport, "Ảnh thật sân bay: phụ nữ kéo vali trắng trong nhà ga", "A suitcase is being pulled through a terminal.", ["Luggage is being loaded onto a cart.", "A woman is checking a departure board.", "Passengers are sitting in a waiting area."], "Vali đang được kéo trong nhà ga. Bẫy chất hành lý/xem bảng điện/ngồi chờ.", 3],
  [photo_warehouse, "Ảnh thật kho: công nhân giữa lối đi kệ hàng cao", "Tall shelves line both sides of an aisle.", ["Boxes are being carried up a staircase.", "A truck is parked inside the warehouse.", "The warehouse floor is being swept."], "Kệ cao hai bên lối đi kho. Bẫy cầu thang/xe tải/quét sàn.", 0],
  [photo_meeting, "Ảnh thật phòng họp: đồng nghiệp quanh bàn với laptop", "Laptops are open on the meeting table.", ["A presentation is being given on a screen.", "Chairs are stacked against the wall.", "A man is writing on a whiteboard."], "Laptop mở trên bàn họp. Bẫy thuyết trình màn hình/xếp ghế/viết bảng.", 1],
  [photo_hotel, "Ảnh thật khách sạn: khách nữ với vali trước quầy lễ tân", "A guest is standing in front of a reception counter.", ["A bellhop is carrying luggage upstairs.", "The lobby is decorated for a wedding.", "A woman is cleaning the lobby floor."], "Khách đứng trước quầy lễ tân. Bẫy khuân hành lý/tiệc cưới/lau sàn.", 2],
  [photo_supermarket, "Ảnh thật siêu thị: phụ nữ với tay lấy hàng kệ cao", "A woman is reaching up toward a shelf.", ["A woman is pushing a cart toward the exit.", "Products are being delivered to the store.", "A cashier is handing change to a customer."], "Cô với tay lên kệ cao. Bẫy đẩy xe/giao hàng/trả tiền thừa.", 3],
  [photo_station, "Ảnh thật nhà ga: hành khách chờ trên sân ga", "People are standing near the edge of a platform.", ["A train is arriving at the station.", "Passengers are buying tickets at a window.", "Suitcases are piled beside a bench."], "Hành khách đứng gần mép sân ga. Bẫy tàu đến/mua vé/vali chất đống.", 0],
  [photo_painting, "Ảnh thật sửa nhà: phụ nữ trên thang sơn tường bằng con lăn", "A woman is standing on a ladder.", ["Paint cans are lined up on the floor.", "A man is hanging a picture on the wall.", "The room has just been furnished."], "Cô đứng trên thang sơn tường. Bẫy lon sơn xếp hàng/treo tranh/kê nội thất.", 1],
  [photo_library, "Ảnh thật thư viện: sinh viên học quanh bàn gỗ", "Bookshelves stand behind the students.", ["A librarian is checking out a book.", "Students are walking between the shelves.", "A computer is being repaired."], "Kệ sách cao phía sau bàn học. Bẫy mượn sách/đi giữa kệ/sửa máy tính.", 2],
  [photo_restaurant, "Ảnh thật nhà hàng: phục vụ bưng đĩa qua phòng ăn", "A server is carrying dishes through a dining room.", ["Customers are reading menus at a table.", "A chef is tasting soup in the kitchen.", "Tables are being set with glasses."], "Nhân viên bưng đĩa qua phòng ăn. Bẫy đọc thực đơn/nếm súp/bày bàn.", 3],
  [photo_street, "Ảnh thật đường phố: người đi bộ qua vạch sang đường", "People are walking across a marked crosswalk.", ["Cars are stopped at a traffic light.", "A cyclist is riding on the sidewalk.", "Workers are repairing the road surface."], "Người đi bộ qua vạch kẻ đường. Bẫy xe dừng đèn/đạp xe/sửa đường.", 0],
  [photo_park, "Ảnh thật công viên: phụ nữ chạy bộ lối đi rợp cây", "Trees shade the path in the park.", ["A woman is riding a bicycle.", "Children are playing on a playground.", "Benches are arranged around a fountain."], "Cây che bóng lối chạy bộ. Bẫy đạp xe/sân chơi/ghế quanh đài phun.", 1],
  [photo_hospital, "Ảnh thật bệnh viện: bác sĩ cạnh giường bệnh nhân", "A doctor is standing beside a patient's bed.", ["A nurse is pushing an empty wheelchair.", "Medical equipment is being unloaded.", "A patient is walking down a corridor."], "Bác sĩ đứng cạnh giường bệnh. Bẫy xe lăn trống/bốc thiết bị/đi hành lang.", 2],
  [photo_school, "Ảnh thật trường học: thầy giáo hướng dẫn học sinh tại bàn", "A teacher is leaning over a student's desk.", ["Students are raising their hands.", "A teacher is writing on the board.", "Books are being distributed to the class."], "Thầy cúi xuống bàn học sinh. Bẫy giơ tay/viết bảng/phát sách.", 3],
  [photo_shopping, "Ảnh thật cửa hàng quần áo: phụ nữ xem trang phục trên giá", "Clothes are hanging on a rack.", ["A woman is trying on a jacket.", "Shoes are displayed in a window.", "A clerk is folding sweaters."], "Quần áo treo trên giá. Bẫy mặc thử/trưng giày/gấp áo len.", 0],
  [photo_bus, "Ảnh thật giao thông: hành khách lên xe buýt cửa mở", "The doors of a bus are open.", ["A bus is parked in a garage.", "Passengers are seated inside a train.", "A driver is checking the tires."], "Cửa xe buýt đang mở cho khách lên. Bẫy gara/tàu/kiểm tra lốp.", 1],
  [photo_kitchen, "Ảnh thật nhà bếp: phụ nữ nấu chảo trên bếp", "A pan is on the stove in the kitchen.", ["Dishes are being washed in the sink.", "A woman is opening the refrigerator.", "Vegetables are arranged on a cutting board."], "Chảo đặt trên bếp. Bẫy rửa bát/mở tủ lạnh/thớt rau.", 2],
  [photo_garden, "Ảnh thật vườn ươm: đàn ông tưới cây chậu bằng vòi", "Potted plants are arranged in rows.", ["A man is trimming a hedge.", "Customers are carrying plants to a car.", "Seeds are being planted in pots."], "Chậu cây xếp thành hàng. Bẫy tỉa hàng rào/khuân cây/gieo hạt.", 3],
  [photo_gym, "Ảnh thật phòng gym: phụ nữ chạy máy chạy bộ", "Exercise machines fill the room.", ["A woman is stretching on a mat.", "Weights are being returned to a rack.", "A trainer is measuring a client's height."], "Máy tập đầy phòng gym. Bẫy giãn cơ/cất tạ/đo chiều cao.", 0],
  [photo_bakery, "Ảnh thật tiệm bánh: thợ bánh sau quầy cạnh lò gạch", "Bread is displayed on the counter.", ["A baker is kneading dough.", "Customers are seated at small tables.", "A delivery van is outside the shop."], "Bánh bày trên quầy. Bẫy nhào bột/khách ngồi bàn/xe giao hàng.", 1],
  [photo_pharmacy, "Ảnh thật nhà thuốc: dược sĩ trao đổi khách trước kệ thuốc", "Shelves of medicine stand behind the counter.", ["A pharmacist is preparing an injection.", "A customer is reading a prescription label.", "Boxes are being carried into the store."], "Kệ thuốc phía sau quầy. Bẫy tiêm/đọc nhãn/khuân hộp.", 2],
  [photo_delivery, "Ảnh thật giao hàng: nhân viên giao hộp ở cửa nhà", "A package is being handed over at a doorway.", ["A man is knocking on a closed door.", "Packages are sorted inside a warehouse.", "A customer is signing a document indoors."], "Hộp đang được trao ở cửa. Bẫy gõ cửa đóng/phân loại kho/ký giấy trong nhà.", 3],
  [photo_construction, "Ảnh thật công trường: công nhân mũ bảo hộ trên giàn giáo", "Scaffolding surrounds part of the building.", ["A crane is positioned beside the site.", "Workers are pouring concrete.", "Trucks are delivering bricks."], "Giàn giáo bao quanh một phần tòa nhà. Bẫy cần cẩu/đổ bê tông/giao gạch.", 0],
  [photo_market, "Ảnh thật chợ: phụ nữ cầm giỏ rau tại quầy", "Vegetables are piled up at the stall.", ["A vendor is weighing potatoes.", "A woman is paying with a credit card.", "Crates are stacked behind a truck."], "Rau củ chất đống tại quầy. Bẫy cân khoai/trả thẻ/thùng sau xe tải.", 1],
  [photo_museum, "Ảnh thật bảo tàng: hai phụ nữ ngắm tranh khung vàng", "Framed paintings hang on the gallery wall.", ["Visitors are entering the museum.", "A painting is being restored.", "Statues stand in the middle of the room."], "Tranh đóng khung treo trên tường. Bẫy vào bảo tàng/phục chế/tượng giữa phòng.", 2],
  [photo_atm, "Ảnh thật ngân hàng: đàn ông vest bấm máy ATM", "A man in a suit is pressing buttons on a machine.", ["A man is withdrawing cash from a clerk.", "People are queuing behind the man.", "A bank employee is counting bills."], "Đàn ông mặc vest bấm phím máy. Bẫy rút tiền qua nhân viên/xếp hàng/đếm tiền.", 3],
  [photo_salon, "Ảnh thật salon: thợ cắt tóc khách bằng kéo", "A client is seated while her hair is cut.", ["A woman is drying her hair.", "Mirrors line the wall of the salon.", "A stylist is sweeping the floor."], "Khách ngồi ghế khi được cắt tóc. Bẫy sấy tóc/gương tường/quét sàn.", 0],
  [photo_garage, "Ảnh thật garage: thợ máy dưới gầm xe nâng", "A car has been raised above the ground.", ["A mechanic is changing a tire.", "Tools are spread out on a bench.", "A customer is waiting in an office."], "Xe được nâng khỏi mặt đất. Bẫy thay lốp/dụng cụ trên bàn/khách chờ.", 1],
  [photo_florist, "Ảnh thật tiệm hoa: phụ nữ cầm hoa trắng giữa chậu hoa", "Flowers in pots surround the woman.", ["A woman is arranging a bouquet.", "Roses are being wrapped in paper.", "A customer is smelling the flowers."], "Chậu hoa bao quanh cô. Bẫy cắm bó hoa/gói hoa hồng/ngửi hoa.", 2],
  [photo_dentist, "Ảnh thật phòng nha: nha sĩ điều trị bệnh nhân ghế nha", "A patient is reclining in a chair.", ["A dentist is washing his hands.", "A patient is sitting in the waiting room.", "X-ray images are displayed on a screen."], "Bệnh nhân nằm ngả trên ghế. Bẫy rửa tay/phòng chờ/phim X-quang.", 3],
  [photo_vet, "Ảnh thật thú y: bác sĩ khám chó nhỏ trên bàn", "A small dog is on an examination table.", ["A dog is being led on a leash.", "A veterinarian is feeding a cat.", "Pet supplies are arranged on shelves."], "Chó nhỏ trên bàn khám. Bẫy dắt dây/cho mèo ăn/kệ đồ thú cưng.", 0],
  [photo_forklift, "Ảnh thật kho: công nhân lái xe nâng chở thùng", "Boxes are stacked on the forks of a vehicle.", ["A worker is loading a truck by hand.", "Shelves are being assembled.", "A man is checking a delivery list."], "Thùng xếp trên càng xe nâng. Bẫy bốc tay/lắp kệ/xem danh sách.", 1],
  [photo_housekeeping, "Ảnh thật khách sạn: hai nhân viên trải giường", "Two people are smoothing sheets on a bed.", ["A guest is unpacking a suitcase.", "Towels are folded in the bathroom.", "A housekeeper is vacuuming the carpet."], "Hai người vuốt ga giường. Bẫy mở vali/gấp khăn/hút bụi.", 2],
  [photo_chef, "Ảnh thật bếp nhà hàng: đầu bếp nấu chảo trên bếp", "A chef in a white uniform is at the stove.", ["A chef is slicing vegetables.", "Plates are lined up on a counter.", "A waiter is entering the kitchen."], "Đầu bếp áo trắng đứng bếp. Bẫy thái rau/đĩa xếp hàng/phục vụ vào bếp.", 3],
  [photo_checkin, "Ảnh thật sân bay: hành khách xếp hàng làm thủ tục", "Travelers are waiting in line with luggage.", ["Passengers are walking toward the gates.", "An agent is weighing a suitcase.", "Planes are visible through the windows."], "Hành khách xếp hàng cùng hành lý. Bẫy đi cổng/cân vali/máy bay qua cửa sổ.", 0],
  [photo_bookstore2, "Ảnh thật hiệu sách: phụ nữ ngồi sàn đọc sách", "Bookshelves surround the seated woman.", ["A woman is reaching for a book on a high shelf.", "Customers are browsing near the entrance.", "Books are being packed into boxes."], "Kệ sách bao quanh cô ngồi sàn. Bẫy với kệ cao/lướt gần cửa/đóng hộp sách.", 1],
  [photo_checkout, "Ảnh thật siêu thị: thu ngân quét hàng quầy thanh toán", "Items are moving along a checkout counter.", ["A cashier is counting coins.", "A customer is loading bags into a car.", "Shopping carts are lined up outside."], "Hàng di chuyển trên quầy thanh toán. Bẫy đếm xu/chất túi lên xe/xe đẩy ngoài cửa.", 2],
  [photo_picnic, "Ảnh thật công viên: nhóm dã ngoại thảm cỏ cạnh hồ", "People are sitting on the grass near water.", ["A family is grilling food.", "Children are feeding ducks.", "Bicycles are parked by a tree."], "Mọi người ngồi cỏ gần mặt nước. Bẫy nướng đồ ăn/cho vịt ăn/để xe đạp.", 3],
  [photo_wheelchair, "Ảnh thật bệnh viện: nhân viên đẩy bệnh nhân xe lăn", "A patient is being pushed in a wheelchair.", ["A nurse is taking a patient's temperature.", "An ambulance is parked at the entrance.", "A doctor is reviewing a chart."], "Bệnh nhân được đẩy bằng xe lăn. Bẫy đo nhiệt/xe cứu thương/xem hồ sơ.", 0],
  [photo_streetfood, "Ảnh thật quầy ăn đường phố: người bán nướng xiên thịt", "Skewers are cooking on a grill.", ["A vendor is chopping vegetables.", "Customers are seated at a long table.", "Meat is being delivered in boxes."], "Xiên thịt nướng trên vỉ. Bẫy thái rau/khách ngồi bàn dài/giao thịt hộp.", 1],
  [photo_farm, "Ảnh thật nông trại: người thu hoạch rau xanh vào rổ", "Leafy vegetables are growing in rows.", ["A farmer is driving a tractor.", "Crates of produce are loaded on a truck.", "Workers are planting seeds."], "Rau xanh trồng thành hàng. Bẫy lái máy cày/chất thùng lên xe/gieo hạt.", 2],
  [photo_factory, "Ảnh thật nhà máy may: công nhân xử lý vải dây chuyền", "Fabric is spread out on a long table.", ["Workers are sewing buttons by hand.", "Finished clothes are hanging in rows.", "A manager is inspecting the factory."], "Vải trải trên bàn dài. Bẫy khâu cúc tay/quần áo treo hàng/kiểm tra nhà máy.", 3],
  [photo_plumber, "Ảnh thật sửa ống nước: thợ sửa dưới bồn rửa cờ lê", "A man is working under a sink.", ["A plumber is installing a faucet.", "Tools are laid out on the floor.", "Water is leaking from a pipe."], "Thợ làm việc dưới bồn rửa. Bẫy lắp vòi/dụng cụ sàn/nước rò.", 0],
  [photo_photographer, "Ảnh thật quay phim: ê-kíp vận hành máy quay ngoài trời", "A camera is mounted for filming outdoors.", ["Actors are rehearsing on a stage.", "A photographer is taking portraits indoors.", "Lights are being packed into cases."], "Máy quay dựng để quay ngoài trời. Bẫy tập kịch/chụp chân dung trong nhà/đóng đèn.", 1],
  [photo_taxi, "Ảnh thật đường phố: đàn ông cạnh cửa mở taxi vàng", "A yellow taxi has its door open.", ["A man is hailing a taxi.", "Taxis are waiting at a hotel entrance.", "A driver is loading luggage into a trunk."], "Taxi vàng mở cửa. Bẫy vẫy taxi/taxi chờ khách sạn/chất hành lý cốp.", 2],
  [photo_pool, "Ảnh thật hồ bơi: huấn luyện viên hướng dẫn trẻ nổi ngửa", "A child is floating on his back in the water.", ["Children are diving into the pool.", "A lifeguard is sitting on a high chair.", "Swimmers are racing in lanes."], "Trẻ nổi ngửa trên mặt nước. Bẫy nhảy cầu/cứu hộ ghế cao/đua làn.", 3],
  [photo_yoga, "Ảnh thật lớp yoga: học viên ngồi thảm studio sáng", "Mats are laid out on the studio floor.", ["People are standing in a circle.", "An instructor is adjusting a student's posture.", "Windows are being cleaned."], "Thảm trải trên sàn studio. Bẫy đứng vòng tròn/chỉnh tư thế/lau cửa sổ.", 0],
  [photo_laptopcafe, "Ảnh thật quán cà phê: phụ nữ làm laptop tại bàn", "A laptop is open in front of the woman.", ["A woman is ordering at the counter.", "Customers are chatting at nearby tables.", "A waiter is clearing a table."], "Laptop mở trước mặt cô. Bẫy gọi món quầy/khách trò chuyện/dọn bàn.", 1],
  [photo_handshake, "Ảnh thật văn phòng: đồng nghiệp bắt tay qua bàn họp", "People are reaching across a table to shake hands.", ["Documents are being signed.", "A meeting has just ended.", "A man is presenting a chart."], "Mọi người với qua bàn bắt tay. Bẫy ký tài liệu/kết thúc họp/trình bày biểu đồ.", 2],
  [photo_receptionist, "Ảnh thật lễ tân: nhân viên nghe điện thoại tại quầy", "A woman is holding a phone to her ear.", ["A receptionist is greeting a visitor.", "Files are stacked on the desk.", "A man is waiting by the elevator."], "Cô áp điện thoại vào tai. Bẫy chào khách/hồ sơ chất bàn/chờ thang máy.", 3],
  [photo_lab, "Ảnh thật phòng lab: nhà khoa học pipet cạnh kính hiển vi", "A microscope sits on the laboratory bench.", ["A scientist is writing notes.", "Samples are stored in a refrigerator.", "A technician is cleaning glassware."], "Kính hiển vi trên bàn lab. Bẫy ghi chú/mẫu trong tủ lạnh/rửa dụng cụ thủy tinh.", 0],
  [photo_blueprint, "Ảnh thật công trường: ba người mũ bảo hộ xem bản vẽ", "Three people are looking at building plans.", ["Workers are measuring a wall.", "A building is under construction behind them.", "Plans are being printed in an office."], "Ba người xem bản vẽ xây dựng. Bẫy đo tường/đang xây phía sau/in bản vẽ.", 1],
  [photo_fishmarket, "Ảnh thật chợ cá: người bán trao túi khách quầy cá tươi", "Fresh fish are displayed at the stall.", ["A vendor is cleaning fish.", "Customers are choosing vegetables.", "Crates are being washed."], "Cá tươi bày tại quầy. Bẫy làm cá/chọn rau/rửa thùng.", 2],
  [photo_office, "Ảnh thật văn phòng: phụ nữ trao tài liệu đồng nghiệp", "Papers are being exchanged between colleagues.", ["A woman is filing documents in a cabinet.", "A man is talking on the phone.", "The office chairs are empty."], "Giấy tờ đang được trao giữa đồng nghiệp. Bẫy lưu tủ/gọi điện/ghế trống.", 3],
  [photo_cafe, "Ảnh thật quán cà phê: pha chế rót nước qua phễu lọc", "Hot water is being poured over coffee grounds.", ["A barista is grinding coffee beans.", "Milk is being steamed in a pitcher.", "A customer is adding sugar to coffee."], "Nước nóng rót qua bột cà phê. Bẫy xay hạt/đánh sữa/thêm đường.", 0],
  [photo_supermarket, "Ảnh thật siêu thị: phụ nữ với hàng kệ cao lối đi", "Products fill the shelves along the aisle.", ["A woman is comparing prices.", "A worker is mopping the floor.", "Carts are parked near the entrance."], "Hàng đầy kệ dọc lối đi. Bẫy so giá/lau sàn/xe đẩy gần cửa.", 1],
  [photo_library, "Ảnh thật thư viện: sinh viên học bàn trước kệ sách", "Students are seated around a wooden table.", ["A student is borrowing a laptop.", "Shelves are being reorganized.", "A group is touring the library."], "Sinh viên ngồi quanh bàn gỗ. Bẫy mượn laptop/sắp xếp kệ/tham quan.", 2],
  [photo_airport, "Ảnh thật sân bay: phụ nữ kéo vali trắng hành lang", "A woman is walking through a bright corridor.", ["Passengers are seated at the gate.", "A woman is showing her passport.", "Baggage is moving on a belt."], "Cô đi qua hành lang sáng. Bẫy ngồi cổng/xuất trình hộ chiếu/băng chuyền hành lý.", 3],
  [photo_hotel, "Ảnh thật sảnh khách sạn: khách nữ vali quầy lễ tân", "A suitcase stands beside the guest.", ["A porter is opening the door.", "Guests are eating breakfast.", "A receptionist is handing over a key card."], "Vali đứng cạnh khách. Bẫy mở cửa/ăn sáng/trao thẻ phòng.", 0],
];
export const BANK4_PART1: RawGroup[] = P1_RAW.map(([image, alt, correct, wrongs, explain, pos], i) => {
  const { options, answer } = place(correct, wrongs, pos);
  return {
    id: `p1z${i + 1}`,
    image,
    imageAlt: alt,
    audioName: `p1z${i + 1}`,
    transcript: options.map((o, j) => `${LETTERS[j]}. ${o}`).join(" "),
    questions: [{ q: "Choose the statement that best describes the picture.", options, answer, explain }],
  };
});

// ---------- Part 2 đợt 4: 75 câu hỏi-đáp mới ----------
type P2Tuple = [string, string, string[], string, number];
const P2_RAW: P2Tuple[] = [
  ["Where can I find the employee handbook?", "It is posted on the company website.", ["The handbook was updated in January.", "Yes, I read it last week."], "Where hỏi nơi tìm sổ tay → trên website công ty.", 0],
  ["How much does the membership cost per year?", "Two hundred dollars.", ["The membership includes free parking.", "It costs more than last year."], "How much hỏi giá cụ thể → 200 đô. Bẫy không nêu số.", 1],
  ["Who will present the sales figures tomorrow?", "Mr. Alvarez, our sales director.", ["The figures look very promising.", "In the main conference room."], "Who hỏi người trình bày → ông Alvarez.", 2],
  ["Could you send me the updated price list?", "Sure, I will email it right away.", ["The prices increased in April.", "Yes, the list is quite long."], "Lời nhờ gửi bảng giá → đồng ý gửi email ngay.", 0],
  ["Why did the meeting start late?", "The director was stuck in traffic.", ["The meeting lasted two hours.", "At nine thirty in the morning."], "Why hỏi lý do họp muộn → kẹt xe.", 1],
  ["When will the new software be installed?", "Over the weekend, while the office is closed.", ["The software is easy to use.", "By the IT department."], "When hỏi thời điểm cài → cuối tuần.", 2],
  ["Which floor is the human resources office on?", "The third floor, next to the elevators.", ["Human resources hired five people.", "I went there yesterday."], "Which floor hỏi tầng → tầng ba.", 0],
  ["Have you finished the quarterly report?", "Almost, I just need the final figures.", ["The report is twenty pages long.", "Yes, the quarter ended in June."], "Have you finished → Almost + còn thiếu số cuối.", 1],
  ["How often do the buses run to the airport?", "Every thirty minutes.", ["The bus stop is across the street.", "It takes forty minutes by bus."], "How often hỏi tần suất → 30 phút một chuyến. Bẫy thời lượng.", 2],
  ["Would you mind if I opened the window?", "Not at all, go ahead.", ["The window was repaired last week.", "Yes, it is very warm today."], "Would you mind → Not at all là đồng ý.", 0],
  ["What does the sign on the door say?", "It says the office is closed for lunch.", ["The door was painted recently.", "I read the sign yesterday."], "What does the sign say → nội dung biển báo.", 1],
  ["Isn't there a meeting scheduled for this afternoon?", "It was moved to tomorrow morning.", ["Yes, the afternoon is free.", "The meeting room is booked."], "Câu hỏi phủ định → họp đã dời sang mai.", 2],
  ["How do I get to the convention center from here?", "Take the subway to Central Station.", ["The convention starts on Friday.", "It is a very large building."], "How do I get to hỏi đường → đi tàu điện ngầm.", 0],
  ["Where were the chairs delivered?", "To the storage room in the basement.", ["The chairs are very comfortable.", "They were delivered on Tuesday."], "Where hỏi nơi giao ghế → phòng kho tầng hầm.", 1],
  ["Did the client approve the design?", "Yes, with only a few small changes.", ["The design team worked hard.", "The client visited our office."], "Did... approve → Yes + thay đổi nhỏ.", 2],
  ["Whose signature is needed on this form?", "The department manager's.", ["The form must be submitted by Friday.", "I signed it this morning."], "Whose hỏi chữ ký của ai → quản lý phòng ban.", 0],
  ["What time should we leave for the airport?", "By six, to avoid the traffic.", ["The airport is quite far.", "Our flight was delayed."], "What time hỏi giờ đi → trước sáu giờ.", 1],
  ["Can you recommend a good hotel near the office?", "The Riverside Hotel is excellent.", ["The office is near the station.", "I stayed there last year."], "Can you recommend → tên khách sạn cụ thể.", 2],
  ["Why is the parking lot closed today?", "They are repainting the lines.", ["Parking is free for employees.", "The lot holds two hundred cars."], "Why hỏi lý do đóng bãi xe → sơn lại vạch.", 0],
  ["When does your contract expire?", "At the end of December.", ["The contract has ten pages.", "I signed the contract in March."], "When hỏi hạn hợp đồng → cuối tháng 12.", 1],
  ["How many people attended the seminar?", "About eighty, I believe.", ["The seminar was very informative.", "It was held at the city hall."], "How many hỏi số người → khoảng 80.", 2],
  ["Shall I reserve a table for lunch?", "Yes, for four people at noon.", ["The restaurant serves Italian food.", "Lunch is at twelve thirty."], "Shall I reserve → Yes + số người/giờ.", 0],
  ["Where did you learn to speak Japanese?", "I studied in Tokyo for two years.", ["Japanese is a difficult language.", "I speak it every day at work."], "Where did you learn → học ở Tokyo.", 1],
  ["Is the report ready to be printed?", "Not yet, I am still checking the numbers.", ["The printer is out of paper.", "Yes, I printed it yesterday."], "Is... ready → Not yet + đang kiểm tra số.", 2],
  ["What kind of work do you do?", "I manage a small marketing team.", ["I work from nine to five.", "My office is downtown."], "What kind of work hỏi nghề → quản lý đội marketing.", 0],
  ["How long have you worked for this company?", "For almost seven years.", ["The company was founded in 1990.", "I work in the sales department."], "How long have you worked → gần bảy năm.", 1],
  ["Could I speak to Ms. Turner, please?", "I am sorry, she is in a meeting.", ["Ms. Turner works on the second floor.", "Yes, she called this morning."], "Xin gặp Ms. Turner → đang họp. Đáp gián tiếp lịch sự.", 2],
  ["Why don't we take a break now?", "Good idea, we have been working for hours.", ["The break room is downstairs.", "We took a break at ten."], "Why don't we đề nghị → đồng ý.", 0],
  ["Which train goes to the suburbs?", "The one leaving from platform five.", ["The suburbs are quieter than the city.", "Trains run every hour."], "Which train hỏi tàu nào → tàu sân ga 5.", 1],
  ["Have the tickets been booked for the conference?", "Yes, the confirmation came this morning.", ["The conference is in Chicago.", "Tickets are quite expensive."], "Have... been booked → Yes + xác nhận sáng nay.", 2],
  ["What should I bring to the interview?", "A copy of your resume and references.", ["The interview is at ten o'clock.", "You should arrive early."], "What should I bring → hồ sơ và thư giới thiệu.", 0],
  ["Where is the nearest post office?", "Two blocks from here, on Main Street.", ["The post office closes at five.", "I mailed the package yesterday."], "Where hỏi bưu điện gần nhất → cách hai dãy nhà.", 1],
  ["Didn't you receive my email?", "No, it might have gone to my spam folder.", ["Yes, I sent it yesterday.", "The email address is correct."], "Didn't you receive → No + có thể vào spam.", 2],
  ["How was your business trip to Seoul?", "Productive, we signed two new contracts.", ["Seoul is a busy city.", "I traveled by plane."], "How was hỏi nhận xét chuyến đi → hiệu quả, ký hai hợp đồng.", 0],
  ["When will the results be announced?", "Sometime next week.", ["The results were very good.", "By the committee chairperson."], "When hỏi thời điểm công bố → tuần tới.", 1],
  ["Who designed the new company logo?", "An agency in New York did.", ["The logo is blue and green.", "It was designed last spring."], "Who hỏi người thiết kế → một agency ở New York.", 2],
  ["Can I pay by credit card?", "Certainly, we accept all major cards.", ["The total comes to eighty dollars.", "I paid in cash last time."], "Can I pay by card → Certainly.", 0],
  ["Why was the order canceled?", "The supplier ran out of stock.", ["The order was placed on Monday.", "By the purchasing manager."], "Why hỏi lý do hủy đơn → nhà cung cấp hết hàng.", 1],
  ["How far is the hotel from the beach?", "Only a five-minute walk.", ["The hotel has a swimming pool.", "The beach is very crowded."], "How far hỏi khoảng cách → đi bộ năm phút.", 2],
  ["Would you like coffee or tea?", "Coffee, please, without sugar.", ["The coffee machine is broken.", "Yes, I would love some."], "Chọn coffee or tea → Coffee. Bẫy Yes chung chung.", 0],
  ["What happened to the old office building?", "It was converted into apartments.", ["The building is ten stories high.", "Our office moved last year."], "What happened hỏi chuyện gì xảy ra → cải tạo thành căn hộ.", 1],
  ["Is there a pharmacy near here?", "Yes, right across from the station.", ["I need to buy some medicine.", "The pharmacy opens at eight."], "Is there a pharmacy → Yes + vị trí.", 2],
  ["How much time is left before the presentation starts?", "About twenty minutes.", ["The presentation has thirty slides.", "It starts at two o'clock."], "How much time hỏi còn bao lâu → 20 phút.", 0],
  ["Where should I submit my application?", "Through the careers page on our website.", ["The application deadline is Friday.", "I submitted mine last week."], "Where submit hỏi nơi nộp → trang tuyển dụng website.", 1],
  ["Did you lock the office door?", "Yes, and I set the alarm as well.", ["The door was repaired yesterday.", "The office closes at six."], "Did you lock → Yes + bật báo động.", 2],
  ["Whose car is parked in my space?", "I think it belongs to a visitor.", ["The parking space is near the entrance.", "I parked on the street."], "Whose car hỏi xe của ai → của khách.", 0],
  ["What time does the museum open on Sundays?", "At ten in the morning.", ["The museum has a new exhibition.", "Admission is free on Sundays."], "What time hỏi giờ mở cửa → 10 giờ sáng.", 1],
  ["Could you explain this chart to me?", "Of course, it shows sales by region.", ["The chart was made by Ms. Lee.", "Yes, the sales increased."], "Nhờ giải thích biểu đồ → Of course + nội dung.", 2],
  ["Why are you working late tonight?", "I have to finish this proposal by tomorrow.", ["The office is quiet at night.", "I usually leave at six."], "Why hỏi lý do làm muộn → hạn đề xuất ngày mai.", 0],
  ["When was this building constructed?", "In the early nineteen eighties.", ["The building has twenty floors.", "By a famous architect."], "When hỏi năm xây → đầu thập niên 1980.", 1],
  ["How do you usually get to work?", "I take the bus from my neighborhood.", ["Work starts at nine.", "My office is on the fifth floor."], "How do you get to work hỏi phương tiện → xe buýt.", 2],
  ["Shall we order lunch for the whole team?", "That sounds great, let us get sandwiches.", ["The team has twelve members.", "Lunch break is one hour."], "Shall we order đề nghị → đồng ý gọi sandwich.", 0],
  ["Where can visitors park their cars?", "In the lot behind the building.", ["Visitors must sign in at reception.", "Parking permits are required."], "Where park hỏi chỗ đậu xe khách → bãi sau tòa nhà.", 1],
  ["Isn't the deadline next Friday?", "Actually, it was extended to Monday.", ["Yes, Friday is a holiday.", "The deadline is very tight."], "Câu phủ định → hạn đã gia hạn sang thứ Hai.", 2],
  ["What did the manager say about the budget?", "She asked us to reduce travel costs.", ["The budget was approved.", "He spoke for twenty minutes."], "What did... say hỏi nội dung → giảm chi phí đi lại.", 0],
  ["How many copies should I print?", "Fifteen should be enough.", ["The printer is on the second floor.", "I printed them yesterday."], "How many copies hỏi số bản → 15 bản.", 1],
  ["Could you turn down the music, please?", "Sorry about that, I will lower it now.", ["The music is very popular.", "Yes, I like this song."], "Nhờ vặn nhỏ nhạc → xin lỗi và giảm ngay.", 2],
  ["Why did you choose this university?", "It has an excellent engineering program.", ["The university is in the city center.", "I graduated four years ago."], "Why choose hỏi lý do chọn trường → chương trình kỹ thuật tốt.", 0],
  ["When does the sale end?", "This Sunday at closing time.", ["The sale started last week.", "Everything is thirty percent off."], "When hỏi hạn khuyến mãi → Chủ nhật này.", 1],
  ["Who is responsible for booking the flights?", "The travel coordinator, Mr. Diaz.", ["The flights were quite expensive.", "We fly out on Thursday."], "Who responsible hỏi người phụ trách → ông Diaz.", 2],
  ["Have you met the new intern yet?", "Yes, she started this morning.", ["The intern program lasts three months.", "She studies at the local university."], "Have you met yet → Yes, bắt đầu sáng nay.", 0],
  ["What is the dress code for the event?", "Business formal, so suits and dresses.", ["The event starts at seven.", "It will be held at a hotel."], "What is the dress code hỏi trang phục → trang trọng công sở.", 1],
  ["Where did I leave my umbrella?", "You left it by the front door.", ["It is raining outside.", "The umbrella is black."], "Where leave hỏi để ô ở đâu → cạnh cửa trước.", 2],
  ["Did the package arrive on time?", "Yes, it was delivered this morning.", ["The package was quite heavy.", "It was sent by express mail."], "Did... arrive on time → Yes, giao sáng nay.", 0],
  ["How can we improve customer satisfaction?", "By responding to inquiries faster.", ["Customers are generally satisfied.", "The survey results came out."], "How improve hỏi cách cải thiện → phản hồi nhanh hơn.", 1],
  ["Would you like to join us for dinner?", "I would love to, thank you.", ["Dinner is at seven thirty.", "The restaurant is nearby."], "Lời mời ăn tối → nhận lời cảm ơn.", 2],
  ["What floor is the cafeteria on?", "The ground floor, near the lobby.", ["The cafeteria serves lunch until two.", "I ate there yesterday."], "What floor hỏi tầng căng tin → tầng trệt.", 0],
  ["Why is everyone wearing blue today?", "It is the company color for the photo day.", ["Blue is my favorite color.", "Everyone arrived early today."], "Why hỏi lý do mặc xanh → màu công ty ngày chụp ảnh.", 1],
  ["When should I renew my license?", "Before it expires next month.", ["The license office is downtown.", "Renewal costs fifty dollars."], "When renew hỏi thời điểm gia hạn → trước khi hết hạn tháng tới.", 2],
  ["Who can I contact about the broken printer?", "Call the IT help desk at extension 204.", ["The printer broke yesterday.", "It is on the third floor."], "Who contact hỏi liên hệ ai → IT help desk số máy lẻ 204.", 0],
  ["Is the conference room available at three?", "Let me check the booking calendar.", ["The conference room seats twenty.", "Yes, the meeting is at three."], "Hỏi phòng trống → để kiểm tra lịch đặt. Đáp gián tiếp.", 1],
  ["How was the traffic on your way here?", "Surprisingly light for a Monday.", ["I drove here this morning.", "The road was repaired recently."], "How was the traffic → nhẹ bất ngờ.", 2],
  ["What time is the last train to the city?", "It leaves at eleven forty-five.", ["The train station is nearby.", "Tickets can be bought online."], "What time hỏi chuyến tàu cuối → 23:45.", 0],
  ["Could we move the meeting to Thursday?", "Thursday works for me.", ["The meeting was productive.", "Thursday is a busy day."], "Đề nghị dời họp → Thursday works for me.", 1],
  ["Where are the restrooms in this building?", "Down the hall, on your left.", ["The building has five floors.", "They were cleaned this morning."], "Where hỏi nhà vệ sinh → cuối hành lang bên trái.", 2],
];
export const BANK4_PART2: RawGroup[] = P2_RAW.map(([question, correct, wrongs, explain, pos], i) => {
  const { options, answer } = place(correct, wrongs, pos);
  return {
    id: `p2z${i + 1}`,
    audioName: `p2z${i + 1}`,
    transcript: `${question} ${options.map((o, j) => `${LETTERS[j]}. ${o}`).join(" ")}`,
    questions: [{ q: question, options, answer, explain }],
  };
});

// ---------- Part 3 đợt 4: 12 hội thoại mới (36 câu), kèm bảng/lịch/biểu đồ ----------
type ConvTuple = [string, QTuple[], string?];
const P3_RAW: ConvTuple[] = [
  ["Woman: The workshop schedule shows three sessions on Friday. Man: I want to attend the marketing session, but it overlaps with the budgeting one. Woman: The marketing session is repeated on Saturday morning at ten. Man: Perfect, then I will do budgeting on Friday and marketing on Saturday.", [
    ["What problem does the man mention?", "Two sessions overlap", ["The workshop is full", "He lost the schedule", "The venue changed"], "Phiên marketing trùng giờ với phiên ngân sách."],
    ["When is the marketing session repeated?", "Saturday morning at ten", ["Friday afternoon", "Sunday at noon", "Monday evening"], "Marketing lặp lại sáng thứ Bảy lúc 10 giờ."],
    ["What will the man do on Friday?", "Attend the budgeting session", ["Skip the workshop", "Present a session", "Register again"], "Thứ Sáu anh dự phiên ngân sách."],
  ], "Workshop schedule:\nFriday 9:00 — Budgeting Basics\nFriday 9:00 — Marketing Trends\nFriday 11:00 — Team Leadership\nSaturday 10:00 — Marketing Trends (repeat)"],
  ["Man: Excuse me, I am looking for the conference room for the sales meeting. Woman: It is on the second floor, but the elevator is being repaired today. Man: Is there a staircase nearby? Woman: Yes, at the end of this hallway, next to the restrooms. The meeting starts in five minutes, so you should hurry.", [
    ["Where is the sales meeting?", "On the second floor", ["In the basement", "Next to the restrooms", "In the lobby"], "Phòng họp tầng hai."],
    ["What is being repaired?", "The elevator", ["The staircase", "The conference room", "The hallway lights"], "Thang máy đang sửa hôm nay."],
    ["What does the woman suggest?", "Use the staircase and hurry", ["Wait for the elevator", "Call the organizer", "Take a taxi"], "Dùng cầu thang cuối hành lang và đi nhanh."],
  ]],
  ["Woman: Our flight lands at six, but the hotel check-in closes at eight. Man: The airport shuttle takes about an hour in traffic. Woman: Then we should take a taxi instead. It is faster, even if it costs more. Man: Agreed. I will book one now so the driver waits for us.", [
    ["When does the flight land?", "At six", ["At eight", "At seven", "At five"], "Máy bay hạ cánh lúc sáu giờ."],
    ["Why does the woman prefer a taxi?", "It is faster than the shuttle", ["It is cheaper", "It has more seats", "It stops at the hotel"], "Taxi nhanh hơn xe đưa đón dù đắt hơn."],
    ["What will the man do?", "Book a taxi in advance", ["Call the hotel", "Change the flight", "Rent a car"], "Anh đặt taxi trước để tài xế chờ."],
  ]],
  ["Man: Look at the price chart. The basic plan is twenty dollars a month, and the premium plan is thirty-five. Woman: The premium plan includes unlimited storage, which we need. Man: There is also a discount if we pay for a year in advance. Woman: That saves ten percent. Let us choose the premium annual plan.", [
    ["How much is the premium plan per month?", "Thirty-five dollars", ["Twenty dollars", "Ten dollars", "Fifty dollars"], "Gói premium 35 đô/tháng theo biểu đồ giá."],
    ["Why do they need the premium plan?", "It includes unlimited storage", ["It has more users", "It is faster", "It includes training"], "Premium có lưu trữ không giới hạn."],
    ["How much do they save by paying annually?", "Ten percent", ["Twenty percent", "Five percent", "Nothing"], "Trả năm giảm mười phần trăm."],
  ], "Plan prices:\nBasic — $20/month, 100 GB storage\nPremium — $35/month, unlimited storage\nAnnual payment: 10% discount"],
  ["Woman: The printer on the third floor is out of toner again. Man: I ordered more last week, but the delivery is delayed. Woman: Can we use the printer in the library meanwhile? Man: Yes, but it only prints in black and white. Woman: That is fine for these reports.", [
    ["What is wrong with the printer?", "It is out of toner", ["It is jammed", "It has no paper", "It is too slow"], "Máy in hết mực."],
    ["Why has the toner not arrived?", "The delivery is delayed", ["It was never ordered", "It was sent to the wrong office", "The supplier closed"], "Đơn giao mực bị chậm."],
    ["What limitation does the library printer have?", "It prints only in black and white", ["It is very slow", "It needs a password", "It prints only small pages"], "Máy in thư viện chỉ in đen trắng."],
  ]],
  ["Man: I would like to return this jacket. It is too small. Woman: Do you have the receipt? Man: Yes, I bought it here last Saturday. Woman: Then I can exchange it for a larger size, or refund you. Man: A larger size would be great, if you have it in blue.", [
    ["Why does the man want to return the jacket?", "It is too small", ["It is damaged", "He dislikes the color", "It was a gift"], "Áo quá nhỏ."],
    ["What does the saleswoman ask the man to show?", "The receipt", ["His identification", "The price tag", "A credit card"], "Cô hỏi hóa đơn."],
    ["What does the man choose?", "An exchange for a larger size", ["A full refund", "Store credit", "A different style"], "Anh đổi size lớn hơn màu xanh."],
  ]],
  ["Woman: According to the map, the museum is two blocks east of the station. Man: And the art gallery is just north of the museum. Woman: We can visit both before lunch if we start now. Man: The museum opens at nine, so let us go there first.", [
    ["Where is the museum?", "Two blocks east of the station", ["North of the gallery", "Across from the station", "Next to the park"], "Bảo tàng cách ga hai dãy nhà về phía đông theo bản đồ."],
    ["What is north of the museum?", "The art gallery", ["The station", "A restaurant", "The hotel"], "Phòng tranh ở phía bắc bảo tàng."],
    ["When does the museum open?", "At nine", ["At eight", "At ten", "At noon"], "Bảo tàng mở lúc chín giờ."],
  ], "Area map (simplified):\nStation — two blocks west of the Museum\nMuseum — south of the Art Gallery\nArt Gallery — north of the Museum"],
  ["Man: The client wants the report by Thursday, but the data arrives on Wednesday. Woman: That gives us only one day to analyze it. Man: I can prepare the charts in advance using last month's format. Woman: Good idea. Then Wednesday we just insert the new numbers.", [
    ["When does the client want the report?", "By Thursday", ["By Wednesday", "By Friday", "Next week"], "Khách cần báo cáo trước thứ Năm."],
    ["When does the data arrive?", "On Wednesday", ["On Monday", "On Thursday", "Tomorrow"], "Dữ liệu đến thứ Tư."],
    ["How will they save time?", "Prepare the charts in advance", ["Hire more staff", "Ask for an extension", "Skip the analysis"], "Chuẩn bị biểu đồ trước theo mẫu tháng trước."],
  ]],
  ["Woman: I am calling about the apartment advertised online. Man: It is still available. The rent is eight hundred a month, including water. Woman: Is parking included? Man: Parking is an extra fifty dollars. Would you like to see it this weekend?", [
    ["How much is the rent?", "Eight hundred dollars a month", ["Fifty dollars a month", "Nine hundred dollars", "Six hundred dollars"], "Tiền thuê 800 đô/tháng gồm nước."],
    ["What costs extra?", "Parking", ["Water", "Heating", "Internet"], "Đỗ xe thêm 50 đô."],
    ["What does the man offer?", "A viewing this weekend", ["A discount", "A one-year lease", "Free parking"], "Anh mời xem nhà cuối tuần."],
  ]],
  ["Man: The sales chart shows growth in every region except the south. Woman: Southern sales fell because our main distributor closed. Man: We are negotiating with two new distributors there. Woman: If we sign one by June, sales should recover in the second half.", [
    ["Which region did not grow?", "The south", ["The north", "The east", "The west"], "Doanh số miền nam giảm theo biểu đồ."],
    ["Why did southern sales fall?", "The main distributor closed", ["Prices increased", "A competitor opened", "The product changed"], "Nhà phân phối chính đóng cửa."],
    ["What are they doing about it?", "Negotiating with new distributors", ["Lowering prices", "Closing southern offices", "Hiring sales staff"], "Đang đàm phán hai nhà phân phối mới."],
  ], "Regional sales growth:\nNorth +12%\nEast +8%\nWest +15%\nSouth -6%"],
  ["Woman: Excuse me, does this bus stop near the university hospital? Man: No, you need the number nine bus from across the street. Woman: How often does it run? Man: Every twenty minutes. The next one leaves in about five minutes.", [
    ["Where does the woman want to go?", "The university hospital", ["The university library", "The bus station", "Across the street"], "Cô muốn đến bệnh viện đại học."],
    ["Which bus should she take?", "The number nine bus", ["This bus", "The number five bus", "A shuttle bus"], "Cần xe buýt số chín bên kia đường."],
    ["How often does that bus run?", "Every twenty minutes", ["Every five minutes", "Every hour", "Twice a day"], "20 phút một chuyến."],
  ]],
  ["Man: We need to order more chairs for the training room. Woman: The catalog shows a discount for orders over twenty. Man: We need twenty-four, so we qualify. Woman: Delivery takes two weeks, so order today to have them before the course starts.", [
    ["Why do they need chairs?", "For the training room", ["For a new office", "For the cafeteria", "For a conference"], "Cần ghế cho phòng đào tạo."],
    ["How many chairs will they order?", "Twenty-four", ["Twenty", "Twelve", "Thirty"], "Đặt 24 ghế, đủ điều kiện giảm giá trên 20."],
    ["How long does delivery take?", "Two weeks", ["Two days", "One month", "One week"], "Giao hàng mất hai tuần."],
  ]],
];
export const BANK4_PART3: RawGroup[] = P3_RAW.map(([transcript, qs, passage], i) => ({
  id: `p3z${i + 1}`,
  audioName: `p3z${i + 1}`,
  transcript,
  passage,
  questions: qs.map((tuple, j) => mcq(tuple, i + j)),
}));

// ---------- Part 4 đợt 4: 16 bài nói mới (48 câu) ----------
const P4_RAW: ConvTuple[] = [
  ["Good morning, and welcome to the annual technology conference. Registration desks are located in the main lobby. The keynote speech begins at nine in Hall A. Please note that lunch will be served in the garden restaurant on the second floor. Workshop sign-up sheets are available at the information desk.", [
    ["Where are the registration desks?", "In the main lobby", ["In Hall A", "On the second floor", "At the information desk"], "Quầy đăng ký ở sảnh chính."],
    ["When does the keynote speech begin?", "At nine", ["At eight", "At noon", "At ten thirty"], "Bài phát biểu chính lúc chín giờ ở Hội trường A."],
    ["Where will lunch be served?", "In the garden restaurant", ["In the main lobby", "In Hall A", "At the information desk"], "Ăn trưa tại nhà hàng vườn tầng hai."],
  ]],
  ["Attention shoppers. Our store will close early today at six o'clock for inventory. The pharmacy counter will remain open until eight. Tomorrow we will reopen at our regular time of nine in the morning. Thank you for your understanding.", [
    ["Why will the store close early?", "For inventory", ["For renovation", "Because of a holiday", "For a staff meeting"], "Đóng sớm để kiểm kê."],
    ["What stays open until eight?", "The pharmacy counter", ["The bakery", "The checkout lanes", "The parking garage"], "Quầy thuốc mở đến tám giờ."],
    ["When does the store reopen tomorrow?", "At nine in the morning", ["At six", "At eight", "At noon"], "Mai mở lại chín giờ sáng."],
  ]],
  ["This is a message from Greenfield Dental Clinic. Your appointment is scheduled for Tuesday at two thirty. Please arrive fifteen minutes early to complete your forms. If you need to reschedule, call us at least twenty-four hours in advance. Remember to bring your insurance card.", [
    ["When is the appointment?", "Tuesday at two thirty", ["Monday at two", "Tuesday at three", "Friday morning"], "Hẹn thứ Ba 2:30."],
    ["Why should the patient arrive early?", "To complete forms", ["To see the doctor sooner", "To pay the bill", "To get an X-ray"], "Đến sớm 15 phút điền biểu mẫu."],
    ["What should the patient bring?", "An insurance card", ["A prescription", "Previous X-rays", "A referral letter"], "Mang thẻ bảo hiểm."],
  ]],
  ["Welcome aboard the city tour bus. Our first stop is the historic castle, where we will spend forty-five minutes. After that, we will visit the riverside market for lunch. Please keep your tickets, as you will need them to reboard the bus at each stop.", [
    ["What is the first stop?", "The historic castle", ["The riverside market", "The museum", "The old town"], "Điểm dừng đầu là lâu đài lịch sử."],
    ["How long will they spend there?", "Forty-five minutes", ["One hour", "Thirty minutes", "Two hours"], "Ở lâu đài 45 phút."],
    ["Why should passengers keep their tickets?", "To reboard the bus", ["For a discount at lunch", "To enter the castle", "For a prize drawing"], "Giữ vé để lên lại xe mỗi điểm dừng."],
  ]],
  ["The weather forecast for tomorrow calls for heavy rain in the morning, clearing by afternoon. Temperatures will reach a high of eighteen degrees. Drivers are advised to allow extra time for the morning commute due to wet roads.", [
    ["What weather is expected tomorrow morning?", "Heavy rain", ["Snow", "Strong winds", "Sunshine"], "Sáng mai mưa lớn, chiều tạnh."],
    ["What will the high temperature be?", "Eighteen degrees", ["Eight degrees", "Twenty-eight degrees", "Fifteen degrees"], "Nhiệt độ cao nhất 18 độ."],
    ["What are drivers advised to do?", "Allow extra travel time", ["Avoid highways", "Use public transport", "Drive slowly at night"], "Tài xế nên trừ hao thời gian đi làm buổi sáng."],
  ]],
  ["Employees are reminded that the annual safety training must be completed by the end of this month. The online course takes about ninety minutes. Certificates will be issued automatically upon completion. Managers should ensure their teams finish on time.", [
    ["What must employees complete?", "Safety training", ["A health check", "A performance review", "Tax forms"], "Đào tạo an toàn hằng năm trước cuối tháng."],
    ["How long does the course take?", "About ninety minutes", ["One hour", "Two hours", "Thirty minutes"], "Khóa online khoảng 90 phút."],
    ["What happens upon completion?", "A certificate is issued automatically", ["A bonus is paid", "Managers are notified by email", "A badge is mailed"], "Chứng chỉ cấp tự động khi hoàn thành."],
  ]],
  ["Thank you for calling City Airlines. Our offices are currently closed. We are open Monday through Friday from eight to six, and Saturday from nine to one. For urgent changes to your booking, please use our website or mobile app.", [
    ["When is the office open on Saturday?", "From nine to one", ["From eight to six", "All day", "It is closed"], "Thứ Bảy mở 9 giờ đến 1 giờ."],
    ["What should callers do for urgent changes?", "Use the website or app", ["Leave a message", "Call another number", "Visit the airport"], "Thay đổi gấp dùng website/app."],
    ["Why is this message playing?", "The offices are closed", ["The line is busy", "The system is being updated", "It is a holiday"], "Văn phòng đang đóng cửa."],
  ]],
  ["The new community library will open next month. It features a children's reading area, computer stations, and a cafe. Membership is free for residents. The opening ceremony on the first Saturday will include author talks and a book sale.", [
    ["When will the library open?", "Next month", ["Next week", "Next year", "This Saturday"], "Thư viện mở tháng tới."],
    ["What does the library feature?", "A children's reading area and a cafe", ["A swimming pool", "A theater", "A gym"], "Có khu đọc trẻ em, máy tính và cafe."],
    ["What will the opening ceremony include?", "Author talks and a book sale", ["A concert", "Free memberships for all", "A cooking class"], "Lễ khai trương có nói chuyện tác giả và bán sách."],
  ]],
  ["Passengers traveling to Denver should note a gate change. Flight 582 will now depart from Gate 14 instead of Gate 9. Boarding begins thirty minutes before departure. Please have your boarding pass and identification ready.", [
    ["What changed for flight 582?", "The departure gate", ["The departure time", "The destination", "The aircraft"], "Đổi cổng khởi hành."],
    ["From which gate will it depart?", "Gate 14", ["Gate 9", "Gate 4", "Gate 19"], "Khởi hành cổng 14 thay vì 9."],
    ["When does boarding begin?", "Thirty minutes before departure", ["One hour before", "At departure time", "Fifteen minutes before"], "Lên máy bay trước giờ bay 30 phút."],
  ]],
  ["Our cooking classes for beginners start next Tuesday evening. Each class lasts two hours and includes all ingredients. Students will learn basic knife skills, sauces, and three complete meals. Class size is limited to twelve, so early registration is recommended.", [
    ["When do the classes start?", "Next Tuesday evening", ["This weekend", "Next month", "Tomorrow morning"], "Lớp nấu ăn bắt đầu tối thứ Ba tới."],
    ["What is included in the class?", "All ingredients", ["A cookbook", "Kitchen tools to keep", "A certificate"], "Bao gồm mọi nguyên liệu."],
    ["Why is early registration recommended?", "Class size is limited to twelve", ["Prices will increase", "Ingredients are limited", "Classes fill with chefs"], "Lớp giới hạn 12 học viên."],
  ]],
  ["The city marathon will take place this Sunday. Several downtown streets will be closed from six in the morning until two in the afternoon. Bus routes 4 and 7 will be diverted. Spectators are encouraged to use the subway.", [
    ["When is the marathon?", "This Sunday", ["Next Saturday", "This Friday", "Next month"], "Marathon Chủ nhật này."],
    ["How long will streets be closed?", "From six until two", ["All day", "From nine until noon", "Until midnight"], "Đóng đường 6 giờ sáng đến 2 giờ chiều."],
    ["What are spectators encouraged to use?", "The subway", ["Buses 4 and 7", "Taxis", "Bicycles"], "Khán giả nên đi tàu điện ngầm."],
  ]],
  ["Welcome to the Riverside Hotel. Breakfast is served from six thirty to ten in the restaurant on the ground floor. The fitness center is open twenty-four hours with your room key. Checkout time is eleven, but late checkout can be arranged at the front desk.", [
    ["When is breakfast served?", "From six thirty to ten", ["From seven to nine", "All morning", "From six to eleven"], "Ăn sáng 6:30–10:00 tầng trệt."],
    ["How can guests enter the fitness center?", "With their room key", ["With a membership card", "By booking in advance", "Only with a trainer"], "Phòng gym mở 24 giờ bằng thẻ phòng."],
    ["What is the checkout time?", "Eleven o'clock", ["Ten o'clock", "Noon", "Nine thirty"], "Trả phòng lúc 11 giờ."],
  ]],
  ["The quarterly sales meeting has been moved from the boardroom to the training center because of the larger group. The meeting still begins at ten. Coffee and pastries will be available from nine thirty. Please bring your regional reports.", [
    ["Why was the meeting moved?", "The group is larger", ["The boardroom is being painted", "The projector broke", "The director requested it"], "Nhóm đông hơn nên chuyển sang trung tâm đào tạo."],
    ["When does the meeting begin?", "At ten", ["At nine thirty", "At eleven", "At nine"], "Họp vẫn bắt đầu lúc 10 giờ."],
    ["What should attendees bring?", "Their regional reports", ["Laptops", "Sales samples", "Name badges"], "Mang báo cáo khu vực."],
  ]],
  ["Thank you for visiting the National History Museum. The special exhibition on ancient trade routes is on the third floor. Audio guides are available in six languages at the entrance desk. The museum closes at five thirty, and the gift shop remains open until six.", [
    ["Where is the special exhibition?", "On the third floor", ["At the entrance", "In the gift shop", "On the ground floor"], "Triển lãm đặc biệt tầng ba."],
    ["In how many languages are audio guides available?", "Six", ["Three", "Ten", "Two"], "Hướng dẫn âm thanh sáu ngôn ngữ."],
    ["When does the gift shop close?", "At six", ["At five thirty", "At seven", "At five"], "Cửa hàng quà đóng lúc sáu giờ."],
  ]],
  ["Attention, team members. The office network will be down for maintenance this Saturday from midnight to four in the morning. Please save your work and log off before leaving on Friday. Email on mobile phones will not be affected.", [
    ["When will the network be down?", "Saturday from midnight to four", ["Friday evening", "Sunday morning", "Saturday afternoon"], "Mạng bảo trì thứ Bảy 0–4 giờ."],
    ["What should employees do before Friday?", "Save work and log off", ["Back up all files", "Take laptops home", "Change passwords"], "Lưu việc và đăng xuất trước khi về thứ Sáu."],
    ["What will not be affected?", "Email on mobile phones", ["The office phones", "Printing", "Video meetings"], "Email trên điện thoại không bị ảnh hưởng."],
  ]],
  ["The farmers market returns to Central Square this weekend. Over forty local vendors will offer fresh produce, baked goods, and flowers. The market runs from eight to one on both Saturday and Sunday. Parking is available in the garage on Elm Street.", [
    ["Where is the farmers market?", "Central Square", ["Elm Street garage", "The city park", "Riverside"], "Chợ nông sản ở quảng trường trung tâm."],
    ["How many vendors will participate?", "Over forty", ["About twenty", "Exactly forty", "Over one hundred"], "Hơn bốn mươi gian hàng địa phương."],
    ["When does the market run?", "From eight to one on the weekend", ["All day Saturday", "Friday evening", "From nine to five"], "Chợ 8–13 giờ cả thứ Bảy và Chủ nhật."],
  ]],
];
export const BANK4_PART4: RawGroup[] = P4_RAW.map(([transcript, qs, passage], i) => ({
  id: `p4z${i + 1}`,
  audioName: `p4z${i + 1}`,
  transcript,
  passage,
  questions: qs.map((tuple, j) => mcq(tuple, i + j + 1)),
}));

// ---------- Part 6 đợt 4: 9 đoạn mới (27 chỗ trống) ----------
const P6_RAW: [string, QTuple[]][] = [
  ["Dear Ms. Grant,\n\nThank you for your application for the position of office manager. We were impressed by your experience, and we would like to invite you for an interview next week. ___ (1) The interview will last about forty-five minutes. Please bring a copy of your resume and references. We look forward to meeting you.\n\nHuman Resources", [
    ["(1)", "Please let us know which day works best for you.", ["The position has already been filled.", "Our office is located downtown.", "The salary will be discussed later."], "Câu chèn mời ứng viên chọn ngày phỏng vấn, nối mạch thư mời."],
    ["What is the purpose of the letter?", "To invite Ms. Grant to an interview", ["To offer her the job", "To reject her application", "To request her resume"], "Thư mời phỏng vấn vị trí quản lý văn phòng."],
    ["How long will the interview last?", "About forty-five minutes", ["One hour", "Thirty minutes", "Two hours"], "Phỏng vấn khoảng 45 phút."],
  ]],
  ["Notice to Residents\n\nThe water supply will be turned off on Thursday from 9 a.m. to 1 p.m. while repairs are made to the main pipe. ___ (1) We recommend storing water in advance for drinking and cooking. Normal service will resume as soon as the work is finished. We apologize for any inconvenience.", [
    ["(1)", "During this time, taps in all apartments will not work.", ["The building was constructed in 1985.", "Rent is due at the end of the month.", "Parking spaces are available for visitors."], "Câu chèn giải thích hệ quả cắt nước, nối với khuyến nghị trữ nước."],
    ["When will the water be turned off?", "Thursday from 9 a.m. to 1 p.m.", ["Wednesday morning", "Thursday evening", "All day Friday"], "Cắt nước thứ Năm 9–13 giờ sửa ống chính."],
    ["What are residents advised to do?", "Store water in advance", ["Leave the building", "Call the repair company", "Boil their water"], "Khuyến nghị trữ nước trước."],
  ]],
  ["To: All Department Heads\nSubject: Budget Submissions\n\nPlease submit your department budgets for next year by November 15. ___ (1) Late submissions may result in reduced funding. A template is attached to this email. If you have questions, contact the finance office.", [
    ["(1)", "This deadline allows time for review before the board meeting.", ["The board meets every month.", "Budgets were increased last year.", "The finance office is on the second floor."], "Câu chèn giải thích lý do hạn nộp 15/11."],
    ["What must department heads submit?", "Next year's budgets", ["Staff evaluations", "Expense reports", "Project proposals"], "Nộp ngân sách năm tới trước 15/11."],
    ["What may happen to late submissions?", "Funding may be reduced", ["They will be rejected entirely", "A fine will be charged", "Nothing will happen"], "Nộp muộn có thể bị giảm kinh phí."],
  ]],
  ["Welcome to FitLife Gym!\n\nNew members receive a free fitness assessment and one personal training session. ___ (1) Our trainers will design a program based on your goals. The gym is open daily from 5 a.m. to 11 p.m. Ask at the front desk to schedule your assessment.", [
    ["(1)", "This helps us understand your current fitness level.", ["Membership fees are charged monthly.", "Lockers are located near the entrance.", "Classes fill up quickly on weekends."], "Câu chèn giải thích mục đích đánh giá thể lực miễn phí."],
    ["What do new members receive?", "A free assessment and training session", ["A free month", "A gym bag", "Discounted classes"], "Hội viên mới được đánh giá và một buổi PT miễn phí."],
    ["When is the gym open?", "Daily from 5 a.m. to 11 p.m.", ["Weekdays only", "Twenty-four hours", "From 6 a.m. to 10 p.m."], "Phòng gym mở hằng ngày 5–23 giờ."],
  ]],
  ["Dear Customer,\n\nWe are pleased to announce that our online store now offers free shipping on orders over fifty dollars. ___ (1) Delivery usually takes three to five business days. You can track your order using the link in your confirmation email. Thank you for shopping with us.", [
    ["(1)", "This offer applies to all items, including sale products.", ["Our store opened ten years ago.", "Returns are accepted within thirty days.", "Gift wrapping is available for a small fee."], "Câu chèn làm rõ phạm vi miễn phí vận chuyển."],
    ["When is shipping free?", "On orders over fifty dollars", ["On all orders", "On sale items only", "During holidays"], "Miễn phí giao đơn trên 50 đô."],
    ["How can customers track orders?", "Through a link in the confirmation email", ["By calling the store", "With a mobile app only", "At the post office"], "Theo dõi qua liên kết trong email xác nhận."],
  ]],
  ["Staff Announcement\n\nThe company picnic will be held on Saturday, June 14, at Lakeside Park. ___ (1) Games and activities for children will begin at noon. Please sign up with your team leader by June 6 so we can plan the food. Families are welcome.", [
    ["(1)", "Lunch will be served from twelve thirty.", ["The park is near the office.", "Last year's picnic was a success.", "Parking is limited at the park."], "Câu chèn thông tin bữa trưa nối với hoạt động buổi trưa."],
    ["When is the picnic?", "Saturday, June 14", ["June 6", "Sunday, June 15", "Saturday, June 7"], "Dã ngoại thứ Bảy 14/6 tại công viên Lakeside."],
    ["Why should staff sign up by June 6?", "So food can be planned", ["To reserve parking", "To join the games", "To get a T-shirt"], "Đăng ký trước để chuẩn bị đồ ăn."],
  ]],
  ["To: Marketing Team\nSubject: Campaign Launch\n\nOur new advertising campaign launches on Monday. ___ (1) Please review the final designs by Friday afternoon. Any changes after that will delay the launch. The social media team will begin posting teasers this weekend.", [
    ["(1)", "It will run on television, radio, and social media.", ["The budget was approved in March.", "Our competitors launched similar campaigns.", "The design team worked overtime."], "Câu chèn mô tả kênh chạy chiến dịch."],
    ["When does the campaign launch?", "On Monday", ["On Friday", "This weekend", "Next month"], "Chiến dịch ra mắt thứ Hai."],
    ["What must the team do by Friday?", "Review the final designs", ["Post teasers", "Approve the budget", "Contact the media"], "Rà soát thiết kế cuối trước chiều thứ Sáu."],
  ]],
  ["Dear Mr. Santos,\n\nYour subscription to Business Weekly will expire at the end of this month. ___ (1) If you renew now, you will receive a twenty percent discount. You can renew online or by returning the enclosed form. We hope you continue to enjoy our magazine.", [
    ["(1)", "We would like to thank you for being a loyal reader.", ["Our magazine was founded in 1998.", "The next issue features technology news.", "Subscriptions can be given as gifts."], "Câu chèn cảm ơn độc giả trước lời mời gia hạn."],
    ["When does the subscription expire?", "At the end of this month", ["Next year", "In two weeks", "At the end of the year"], "Đăng ký hết hạn cuối tháng này."],
    ["What discount is offered for renewing now?", "Twenty percent", ["Ten percent", "Fifty percent", "No discount"], "Gia hạn ngay giảm hai mươi phần trăm."],
  ]],
  ["Volunteer Opportunity\n\nThe city food bank needs volunteers on Saturday mornings to sort and pack donations. ___ (1) No experience is necessary, and training is provided. Volunteers should be able to lift boxes of up to ten kilograms. To sign up, visit our website.", [
    ["(1)", "Shifts run from nine until noon.", ["Donations come from local stores.", "The food bank opened last year.", "We serve five hundred families."], "Câu chèn giờ ca tình nguyện sáng thứ Bảy."],
    ["What will volunteers do?", "Sort and pack donations", ["Drive delivery trucks", "Cook meals", "Raise funds"], "Phân loại và đóng gói đồ quyên góp."],
    ["What requirement is mentioned?", "Ability to lift ten-kilogram boxes", ["Previous experience", "A driver's license", "Weekday availability"], "Cần nâng được thùng 10 kg, không cần kinh nghiệm."],
  ]],
];
export const BANK4_PART6: RawGroup[] = P6_RAW.map(([passage, qs], i) => ({
  id: `p6z${i + 1}`,
  passage,
  questions: qs.map((tuple, j) => mcq(tuple, i + j + 2)),
}));

// ---------- Part 7 đợt 4: 15 văn bản mới (61 câu) ----------
const P7_RAW: [string, QTuple[]][] = [
  ["From: IT Support\nTo: All Staff\nSubject: Password Policy Update\n\nStarting next Monday, all employee passwords must be at least twelve characters and include a number and a symbol. Passwords will expire every ninety days. You will receive a reminder email seven days before expiration. If you forget your password, use the reset link on the login page rather than calling the help desk.", [
    ["What is the email mainly about?", "A new password policy", ["A new login page", "Help desk hours", "Email reminders"], "Email về chính sách mật khẩu mới."],
    ["How often will passwords expire?", "Every ninety days", ["Every thirty days", "Every six months", "Never"], "Mật khẩu hết hạn mỗi 90 ngày."],
    ["What should employees do if they forget a password?", "Use the reset link on the login page", ["Call the help desk", "Email IT support", "Ask a manager"], "Dùng liên kết đặt lại, không gọi help desk."],
    ["When will reminder emails be sent?", "Seven days before expiration", ["On the expiration day", "Every Monday", "Ninety days in advance"], "Nhắc trước bảy ngày."],
  ]],
  ["Riverside Community Center — Class Schedule\n\nMonday: Yoga (7 a.m.), Painting (6 p.m.)\nTuesday: Cooking (5 p.m.), Spanish (7 p.m.)\nWednesday: Yoga (7 a.m.), Photography (6 p.m.)\nThursday: Cooking (5 p.m.), Dance (7 p.m.)\nFriday: Spanish (7 p.m.)\n\nAll classes cost fifteen dollars per session. Members receive a twenty percent discount. Register at the front desk or online.", [
    ["On which days is yoga offered?", "Monday and Wednesday", ["Tuesday and Thursday", "Every weekday", "Monday and Friday"], "Yoga thứ Hai và thứ Tư 7 giờ sáng."],
    ["What class is offered on Thursday evening at seven?", "Dance", ["Cooking", "Spanish", "Painting"], "Tối thứ Năm 7 giờ là khiêu vũ."],
    ["How much does a class cost for members?", "Twelve dollars", ["Fifteen dollars", "Twenty dollars", "Three dollars"], "15 đô giảm 20% còn 12 đô."],
    ["How can people register?", "At the front desk or online", ["By phone only", "By mail", "At the first class"], "Đăng ký tại quầy hoặc trực tuyến."],
  ]],
  ["Product Review: TrailBlazer Backpack\n\nI have used this backpack on three hiking trips, and it has performed excellently. The waterproof material kept my clothes dry during a rainstorm. The shoulder straps are comfortable even with heavy loads. My only complaint is that the side pockets are too small for large water bottles. Overall, I recommend it for serious hikers.", [
    ["What is the review mainly about?", "A backpack for hiking", ["A rain jacket", "Hiking boots", "A water bottle"], "Đánh giá ba lô leo núi."],
    ["What does the reviewer praise?", "The waterproof material and straps", ["The price", "The color choices", "The warranty"], "Khen chất liệu chống nước và quai đeo."],
    ["What is the reviewer's complaint?", "The side pockets are too small", ["It is too heavy", "The zippers break", "It is not waterproof"], "Túi bên quá nhỏ cho bình nước lớn."],
    ["Who is the backpack recommended for?", "Serious hikers", ["Students", "Business travelers", "Children"], "Khuyên dùng cho người leo núi nghiêm túc."],
  ]],
  ["From: Hotel Reservations\nTo: Ms. Jennifer Cole\nSubject: Booking Confirmation\n\nDear Ms. Cole,\nYour reservation at the Grand Plaza Hotel is confirmed. Check-in: Friday, October 3, from 3 p.m. Check-out: Sunday, October 5, by 11 a.m. Room: Deluxe King, non-smoking, with breakfast included. Total: 340 dollars, payable at check-in. Cancellation is free until September 30.", [
    ["How many nights will Ms. Cole stay?", "Two nights", ["Three nights", "One night", "Four nights"], "3/10 đến 5/10 là hai đêm."],
    ["What is included in the room rate?", "Breakfast", ["Parking", "Airport shuttle", "Dinner"], "Giá phòng gồm bữa sáng."],
    ["When must she pay?", "At check-in", ["In advance online", "At check-out", "By September 30"], "Thanh toán khi nhận phòng."],
    ["Until when is cancellation free?", "September 30", ["October 3", "October 5", "September 15"], "Hủy miễn phí đến 30/9."],
  ]],
  ["City Library News\n\nThe main branch will extend its hours starting next month. It will now open at eight in the morning and close at nine in the evening on weekdays. Weekend hours remain ten to six. The change responds to requests from students who need evening study space. A new quiet study room on the second floor will also open.", [
    ["What change is announced?", "Longer weekday hours", ["A new branch", "Weekend closure", "A new cafe"], "Kéo dài giờ mở cửa ngày thường."],
    ["What are the new weekday hours?", "Eight in the morning to nine in the evening", ["Ten to six", "Nine to five", "Eight to six"], "Ngày thường 8–21 giờ."],
    ["Why was the change made?", "Students requested evening study space", ["To save money", "Because of staff shortages", "To attract tourists"], "Đáp ứng nhu cầu học buổi tối của học sinh."],
    ["What else will open?", "A quiet study room", ["A computer lab", "A bookstore", "A children's area"], "Phòng học yên tĩnh tầng hai."],
  ]],
  ["Text Message Conversation\n\nSara: Are we still meeting for lunch tomorrow?\nTom: Yes, but can we meet at twelve thirty instead of twelve? My meeting runs until twelve fifteen.\nSara: No problem. Same place?\nTom: Actually, the cafe on King Street is closed for renovation. How about the noodle place next to the station?\nSara: Perfect. See you there at twelve thirty.", [
    ["Why does Tom want to change the time?", "His meeting runs until twelve fifteen", ["He has a dentist appointment", "The cafe opens late", "He forgot about lunch"], "Cuộc họp của Tom đến 12:15."],
    ["Where will they meet?", "A noodle place next to the station", ["The cafe on King Street", "Tom's office", "Sara's house"], "Quán mì cạnh nhà ga."],
    ["Why can they not meet at the cafe?", "It is closed for renovation", ["It is fully booked", "It moved", "It is too expensive"], "Quán cafe đóng cửa sửa chữa."],
    ["When will they meet?", "At twelve thirty", ["At twelve", "At twelve fifteen", "At one"], "Gặp lúc 12:30."],
  ]],
  ["Job Advertisement: Customer Service Representative\n\nBrightHome Appliances seeks a customer service representative for our downtown store. Duties include answering customer inquiries, processing returns, and demonstrating products. Applicants should have at least one year of retail experience and strong communication skills. Weekend availability is required. We offer competitive pay, health insurance, and employee discounts. Apply by sending your resume to careers@brighthome.example.", [
    ["What position is advertised?", "Customer service representative", ["Store manager", "Sales trainer", "Repair technician"], "Tuyển nhân viên dịch vụ khách hàng."],
    ["Which duty is mentioned?", "Processing returns", ["Repairing appliances", "Managing staff", "Ordering inventory"], "Xử lý đổi trả hàng."],
    ["What experience is required?", "At least one year of retail experience", ["Five years of management", "A college degree", "No experience"], "Ít nhất một năm kinh nghiệm bán lẻ."],
    ["What benefit is offered?", "Health insurance", ["Free parking", "A company car", "Housing"], "Có bảo hiểm y tế và giảm giá nhân viên."],
    ["How should applicants apply?", "Send a resume by email", ["Visit the store", "Call the manager", "Fill out a form online"], "Gửi hồ sơ qua email."],
  ]],
  ["From: Facilities\nTo: All Employees\nSubject: Parking Lot Resurfacing\n\nThe north parking lot will be closed from Monday to Wednesday next week for resurfacing. Employees may park in the south lot or at the public garage on Fifth Street. The company will reimburse garage fees with a receipt. The north lot will reopen Thursday morning.", [
    ["Why will the north lot close?", "For resurfacing", ["For a company event", "For snow removal", "For construction of a building"], "Đóng bãi bắc để làm lại mặt đường."],
    ["How long will it be closed?", "Three days", ["One week", "Two days", "One day"], "Thứ Hai đến thứ Tư là ba ngày."],
    ["Where else can employees park?", "The south lot or a public garage", ["On the street only", "At the airport", "In the north lot"], "Bãi nam hoặc gara công cộng phố Fifth."],
    ["What must employees provide for reimbursement?", "A receipt", ["A parking permit", "A manager's approval", "A photo"], "Giữ biên lai để hoàn phí gara."],
  ]],
  ["Restaurant Review: The Olive Branch\n\nLocated near the theater district, The Olive Branch serves Mediterranean dishes in a relaxed setting. The grilled lamb is outstanding, and the homemade bread arrives warm at the table. Service was attentive without being intrusive. Prices are moderate, with most main dishes under twenty-five dollars. Reservations are recommended on weekends.", [
    ["Where is the restaurant located?", "Near the theater district", ["By the river", "In a shopping mall", "Near the airport"], "Gần khu nhà hát."],
    ["What dish is praised?", "The grilled lamb", ["The pasta", "The salad", "The seafood soup"], "Khen thịt cừu nướng."],
    ["How are the prices described?", "Moderate", ["Very expensive", "Extremely cheap", "Not mentioned"], "Giá vừa phải, món chính dưới 25 đô."],
    ["What is recommended on weekends?", "Making reservations", ["Arriving early", "Ordering takeout", "Asking for outdoor seating"], "Nên đặt bàn cuối tuần."],
  ]],
  ["From: Conference Organizers\nTo: Registered Attendees\nSubject: Schedule Change\n\nDue to a speaker's travel delay, the opening session on Friday will begin at ten instead of nine. Registration will still open at eight. The afternoon workshops are unchanged. We apologize for any inconvenience and will provide coffee in the lobby while you wait.", [
    ["Why was the schedule changed?", "A speaker's travel was delayed", ["The venue changed", "Registration was slow", "A workshop was canceled"], "Diễn giả bị chậm chuyến đi."],
    ["When will the opening session begin?", "At ten", ["At nine", "At eight", "In the afternoon"], "Phiên khai mạc bắt đầu lúc mười giờ."],
    ["What remains unchanged?", "The afternoon workshops", ["Registration time", "The opening session", "The venue"], "Workshop buổi chiều giữ nguyên."],
    ["What will be provided in the lobby?", "Coffee", ["Breakfast", "Name badges", "Programs"], "Cà phê ở sảnh trong lúc chờ."],
  ]],
  ["Apartment Listing\n\nBright two-bedroom apartment available June 1. Located on the third floor of a quiet building near the university. Features include a renovated kitchen, balcony, and in-unit laundry. Rent is 1,100 dollars per month, including heat and water. Pets are allowed with a deposit. Contact the landlord to schedule a viewing.", [
    ["When is the apartment available?", "June 1", ["Immediately", "July 1", "Next year"], "Căn hộ trống từ 1/6."],
    ["What feature is mentioned?", "In-unit laundry", ["A swimming pool", "A garage", "A fireplace"], "Có giặt ủi trong căn hộ, bếp mới, ban công."],
    ["What does the rent include?", "Heat and water", ["Electricity and internet", "Parking", "Furniture"], "Tiền thuê gồm sưởi và nước."],
    ["What is the policy on pets?", "Allowed with a deposit", ["Not allowed", "Allowed free", "Only cats allowed"], "Nuôi thú cưng được với tiền đặt cọc."],
  ]],
  ["From: Gym Management\nTo: Members\nSubject: New Equipment\n\nWe are pleased to announce that new treadmills and rowing machines have been installed in the cardio area. The old equipment has been donated to a local school. Please wipe down machines after use. Staff can show you how to use the new equipment during staffed hours.", [
    ["What new equipment was installed?", "Treadmills and rowing machines", ["Weights and benches", "Bicycles", "Yoga mats"], "Máy chạy bộ và máy chèo thuyền mới."],
    ["What happened to the old equipment?", "It was donated to a school", ["It was sold", "It was thrown away", "It was moved upstairs"], "Thiết bị cũ tặng trường địa phương."],
    ["What are members asked to do?", "Wipe down machines after use", ["Book machines in advance", "Bring towels from home", "Pay an extra fee"], "Lau máy sau khi dùng."],
    ["Who can help with the new equipment?", "Staff during staffed hours", ["Other members", "A personal trainer only", "No one"], "Nhân viên hướng dẫn trong giờ có nhân viên."],
  ]],
  ["Travel Notice: Train Service\n\nDue to track maintenance, trains between Central Station and the airport will run every forty minutes instead of every twenty this weekend. Travel time remains thirty-five minutes. Passengers are advised to check departure boards and allow extra time. Normal service resumes Monday morning.", [
    ["Why will trains run less often?", "Track maintenance", ["A strike", "Bad weather", "A special event"], "Bảo trì đường ray cuối tuần."],
    ["How often will trains run this weekend?", "Every forty minutes", ["Every twenty minutes", "Every hour", "Twice a day"], "40 phút một chuyến thay vì 20."],
    ["How long is the travel time?", "Thirty-five minutes", ["Forty minutes", "Twenty minutes", "One hour"], "Thời gian đi vẫn 35 phút."],
    ["When does normal service resume?", "Monday morning", ["Sunday evening", "Next weekend", "Friday"], "Dịch vụ bình thường trở lại sáng thứ Hai."],
  ]],
  ["From: HR Department\nTo: New Employees\nSubject: Orientation Day\n\nWelcome to the company! Your orientation is on Monday at nine in the training room on the fourth floor. Please bring your identification and bank details for payroll. Lunch will be provided. In the afternoon, you will meet your team and receive your laptop and access badge.", [
    ["Where is the orientation?", "The training room on the fourth floor", ["The cafeteria", "The HR office", "The main lobby"], "Định hướng tại phòng đào tạo tầng bốn."],
    ["What should new employees bring?", "Identification and bank details", ["A resume", "A laptop", "Lunch"], "Mang giấy tờ tùy thân và thông tin ngân hàng."],
    ["What will happen in the afternoon?", "They will meet their team and receive equipment", ["They will take a test", "They will tour the city", "They will go home early"], "Chiều gặp đội, nhận laptop và thẻ ra vào."],
    ["What is provided at lunch?", "Lunch is provided by the company", ["Nothing", "Coffee only", "A meal allowance"], "Công ty cung cấp bữa trưa."],
  ]],
  ["Store Announcement\n\nFreshMart will open its newest location on Green Street this Friday. The first one hundred customers will receive a free reusable shopping bag. Opening week specials include half-price fresh bread and discounts on local produce. The store will be open daily from seven in the morning until ten at night.", [
    ["When does the new store open?", "This Friday", ["Next Monday", "This weekend", "Next month"], "Cửa hàng mới mở thứ Sáu này."],
    ["What will the first one hundred customers receive?", "A free reusable shopping bag", ["A gift card", "Free bread", "A discount coupon"], "100 khách đầu nhận túi mua sắm tái sử dụng."],
    ["What special offer is mentioned?", "Half-price fresh bread", ["Free delivery", "Buy one get one free on all items", "Free parking"], "Bánh mì tươi nửa giá tuần khai trương."],
    ["What are the store hours?", "Seven in the morning to ten at night", ["Eight to eight", "Twenty-four hours", "Nine to nine"], "Mở hằng ngày 7–22 giờ."],
  ]],
];
export const BANK4_PART7: RawGroup[] = P7_RAW.map(([passage, qs], i) => ({
  id: `p7z${i + 1}`,
  passage,
  questions: qs.map((tuple, j) => mcq(tuple, i + j + 3)),
}));
