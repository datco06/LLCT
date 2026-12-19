# Tìm hiểu Lý luận chính trị · Cụm Đoàn số 4 mở rộng 2026

Project độc lập cho cuộc thi **Tìm hiểu Lý luận chính trị**. Mỗi thư mục dùng một project Supabase riêng, một cơ sở dữ liệu riêng và một cổng Cloudflare Pages riêng.

## Có sẵn

- `index.html`: trang chủ riêng cho cuộc thi này, dùng banner đơn vị và Times New Roman.
- `dang-ky.html`, `app.js`, `app.css`: đăng ký, đăng nhập Google, phòng thi, đồng hồ, nộp bài và giao diện quản trị.
- `tochuc.html`: trang đăng nhập Ban Tổ chức, truy cập tại `/tochuc`; không có liên kết từ trang chủ.
- `worker/src/index.js`: API Cloudflare Worker kết nối Supabase qua REST; khóa bí mật chỉ nằm phía máy chủ.
- `supabase/migrations/001_init.sql`: bảng thí sinh, cấu hình cuộc thi, ngân hàng câu hỏi, phiên thi, đáp án, kết quả, nhật ký và các hàm ghi đáp án/nộp bài có transaction.
- `supabase/seed.sql`: dữ liệu câu hỏi trích từ file Word đã gửi.

## Câu hỏi đã nhập

103 câu từ Word; đáp án đúng được lấy từ lựa chọn in đậm trong tài liệu.

## Kết nối project Supabase

1. Tạo một project Supabase riêng cho cổng thi này.
2. Mở **SQL Editor** của project, chạy toàn bộ `supabase/migrations/001_init.sql`, sau đó chạy `supabase/seed.sql`.
3. Trong Supabase Project Settings → API Keys, lấy **Project URL** và **Secret key**. Không đặt secret key trong JavaScript phía trình duyệt.
4. Tạo file `.dev.vars` cạnh `wrangler.toml` từ `.dev.vars.example`. Điền `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, OAuth Client ID của Google, `ADMIN_USERNAME=tochuc`, một mật khẩu dài và riêng, `ADMIN_SESSION_SECRET` là chuỗi ngẫu nhiên dài ít nhất 32 ký tự, `CONTEST_ID=LLCT` và origin local. File `.dev.vars` đã được Git ignore.
5. Tạo Google OAuth Client ID loại Web và thêm `http://localhost:8788` cùng domain Pages sau này vào Authorized JavaScript origins.

## Chạy local

Trong Terminal tại thư mục project:

```bash
npm install
```

Mở hai Terminal:

```bash
npm run dev:api
```

```bash
npx wrangler pages dev . --port 8788
```

Trong lúc thử local, đặt `apiBase` trong `app-config.js` thành `http://localhost:8787/api`, rồi mở `http://localhost:8788`. Đây là backend thật: thao tác đăng ký và dự thi sẽ ghi vào Supabase.

## Triển khai riêng lên Cloudflare

1. Tạo Pages project riêng cho thư mục này bằng `npx wrangler pages project create`.
2. Đặt các Worker secrets bằng từng lệnh sau và nhập giá trị khi Wrangler hỏi:

   ```bash
   npx wrangler secret put SUPABASE_URL
   npx wrangler secret put SUPABASE_SECRET_KEY
   npx wrangler secret put GOOGLE_OAUTH_CLIENT_ID
   npx wrangler secret put ADMIN_USERNAME
   npx wrangler secret put ADMIN_PASSWORD
   npx wrangler secret put ADMIN_SESSION_SECRET
   ```

   Không gửi secret key lên chat hoặc commit vào Git.
3. Cập nhật `ALLOWED_ORIGIN` trong `wrangler.toml` bằng đúng domain Pages.
4. Chạy `npm run deploy:api`, lấy Worker URL rồi thay `apiBase` trong `app-config.js` bằng `https://<worker-domain>/api`.
5. Chạy `npx wrangler pages deploy . --project-name <ten-pages-project>`.

## Lưu ý

- Hai cuộc thi dùng hai project Supabase riêng theo yêu cầu. Danh sách thí sinh, lượt thi và kết quả không tự chia sẻ giữa hai project; mỗi cổng có dữ liệu đăng ký riêng.
- Trang chủ không hiển thị bảng xếp hạng hoặc lối vào quản trị. Ban Tổ chức truy cập `/tochuc` và đăng nhập bằng tài khoản cấu hình trong Worker secrets; mật khẩu không nằm trong mã trình duyệt. Phiên quản trị hết hạn sau 6 giờ.
- Database mới đang đặt cuộc thi ở trạng thái đóng (`is_open=false`). Ban Tổ chức đăng nhập tại `/tochuc`, duyệt thí sinh rồi mở cuộc thi trong trang quản trị.
- `npm run dev:demo` chỉ mô phỏng giao diện trong bộ nhớ, không kết nối Supabase.
- Cần cấu hình OAuth, nhập migration/seed và thử với tài khoản thí sinh nội bộ trước khi dùng thật.
