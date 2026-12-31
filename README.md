# Web học tiếng Anh TOEIC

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
