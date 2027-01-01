# EngNote — English Notebook

Web tự học tiếng Anh cá nhân: nền tảng phát âm/cấu trúc câu, 12 thì từng thì một,
từ vựng TOEIC 1.128 thẻ kèm voice giọng Mỹ chuẩn + SRS, Part 1-7 sát format đề thật (1.174 câu),
Dictation 1.404 câu (52 conversation × 25 câu + 104 câu đơn) với lặp voice, chấm từng từ
xanh/đỏ/ô trống, điền từ vừa/khó, transcript và đọc lại; luyện đề tính giờ,
Todo theo ngày/tuần/tháng với bảng Cần làm/Đã làm và ôn lỗi sai.
(1174 câu Part 1-7, 1128 thẻ từ vựng, Dictation 1404 câu, 52 conversation.)

## Cấu trúc

- `client/src/App.tsx` — giao diện React (mobile-first, accordion/tab gọn, nút loa flashcard)
- `client/src/data.ts` + `*Bank*.ts` — ngân hàng nội dung tự biên soạn
- `client/src/assets/` — audio nghe và ảnh Part 1/Writing (3.202 file dùng thật, 226,5 MB)
- `server/src/` — server actions + schema (tiến độ, SRS, todo, lỗi sai)
- `drizzle/` — migrations
- `scripts/qc-content.ts` — QC nội dung chạy nền
- `scripts/qc-assets.ts` — QC assets được tham chiếu

## Kiểm tra nền (GitHub Actions)

Repo: https://github.com/h23102004-lab/web-hoc-tieng-anh-toeic

Workflow `.github/workflows/qc.yml` chạy khi push/PR, bấm tay
(workflow_dispatch) và hằng đêm 01:00 giờ Việt Nam:
QC ngân hàng nội dung (đếm câu/từ, trùng lặp, trường thiếu,
đáp án/giải thích, mỗi conversation Dictation đủ 25 câu),
QC assets (mọi audio/ảnh được tham chiếu tồn tại và không rỗng),
bundle thử client + server actions để bắt lỗi cú pháp/import thiếu,
kiểm tra mức lặp voice 1/2/3/5/10 lần + vô tận,
và quét khóa bí mật/email cá nhân/file dữ liệu riêng.

Chạy QC tại máy:

```bash
bun scripts/qc-content.ts
bun scripts/qc-assets.ts
```

Assets gồm hàng nghìn file mp3/jpg nhỏ (file lớn nhất dưới 1 MB)
nên lưu thẳng trong Git theo từng đợt commit, không dùng Git LFS.

`@hatch/space-sdk` do runtime Muse cung cấp khi chạy web thật,
không có trên npm công khai; vì vậy CI bundle thử với SDK và các
thư viện giao diện để dạng external, còn build/typecheck đầy đủ
chạy trong runtime của web.

## Ghi chú dữ liệu

Mã nguồn không chứa khóa bí mật, mật khẩu hay dữ liệu tiến độ cá nhân
(`app.db`, `audits/`, build output đã loại bằng `.gitignore`).
Nội dung học tự biên soạn theo format TOEIC, không sao chép đề/sách.

## Đăng nhập Google

Nút **Đăng nhập với Google** ở trang chính và Cài đặt dùng Google Identity
Services (OAuth 2.0 / OpenID Connect): web không xin mật khẩu Google, Google
tự xử lý đăng nhập và trả hồ sơ (avatar/tên/email), có nút Đăng xuất.

Cấu hình còn cần làm một lần trên Google Cloud Console:

1. Tạo OAuth client ID loại **Web application**.
2. Authorized JavaScript origins: `https://h23102004-lab.github.io`
   (và origin của bản web đầy đủ nếu dùng ở đó). Luồng phía trình duyệt
   không cần redirect URI riêng và không dùng client secret.
3. Điền Client ID: trên GitHub đặt biến Actions `GOOGLE_CLIENT_ID`
   (Settings > Secrets and variables > Actions > Variables), hoặc khi build
   tại máy chạy `GOOGLE_CLIENT_ID=... bun scripts/build-pages.ts`
   (xem `.env.example`). Chưa điền thì nút báo rõ chưa cấu hình, không giả lập
   đăng nhập.

Tiến độ học: bản đầy đủ lưu trên máy chủ của web; bản GitHub Pages tĩnh lưu
trong localStorage của trình duyệt. Gắn tiến độ theo tài khoản Google để đồng
bộ nhiều máy cần backend xác thực ID token phía server — chưa bật ở bản tĩnh.

## Xuất web GitHub Pages (web công khai đuôi github.io)

Repo: https://github.com/h23102004-lab/web-hoc-tieng-anh-toeic
Link công khai dự kiến: https://h23102004-lab.github.io/web-hoc-tieng-anh-toeic/

- Workflow `.github/workflows/pages.yml` tự build bản tĩnh và deploy Pages
  mỗi lần push lên `main` (hoặc bấm tay workflow_dispatch). Cần bật một lần:
  Settings > Pages > Build and deployment > Source: **GitHub Actions**.
- Build tại máy: `bun scripts/build-pages.ts` → thư mục `dist-pages/`
  (asset đường dẫn tương đối `./assets/...`, chạy đúng dưới
  `/web-hoc-tieng-anh-toeic/`; có `.nojekyll`).
- Bản tĩnh không có server actions: tiến độ/todo/lỗi sai lưu localStorage
  (`client/src/staticApi.ts`), chấm dịch đối chiếu câu mẫu, chấm viết ước
  lượng theo độ dài và nói rõ trong giao diện.
- Source sạch để đẩy GitHub: `.gitignore` đã loại `app.db`, `audits/`,
  build output, `.env*` (trừ `.env.example`), dữ liệu cá nhân và tên riêng
  trong giao diện.
