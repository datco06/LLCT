# Tìm hiểu chủ nghĩa Mác Lê-nin và Tư tưởng Hồ Chí Minh · Cụm Đoàn số 4 2026

Project độc lập cho cuộc thi **Tìm hiểu chủ nghĩa Mác Lê-nin và Tư tưởng Hồ Chí Minh**. Mỗi thư mục dùng một project Supabase riêng, một cơ sở dữ liệu riêng và một cổng Cloudflare Pages riêng.

## Nộp bài theo lô

Cập nhật theo thứ tự sau trên đúng project của cuộc thi.

1. Chạy các migration còn thiếu theo số thứ tự, gồm `supabase/migrations/004_submit_exam_batch.sql`. Không chạy lại seed trên hệ thống đang có dữ liệu.
2. Triển khai Worker trước. Các tab cũ vẫn dùng được API lưu từng câu. Giao diện mới tạo phiên qua `/api/sessions-batch`.
3. Triển khai Pages với lệnh build `npm run build` và thư mục đầu ra `dist`. Chỉ phát hành các tệp giao diện và tài nguyên công khai. Thư mục `supabase` chứa cả đáp án đúng.

Trình duyệt lưu lựa chọn trong localStorage. Tải lại trên cùng trình duyệt sẽ lấy lại đề từ máy chủ và ghép bản nháp. Xóa dữ liệu trang web, đổi thiết bị hoặc chặn lưu trữ có thể làm mất lựa chọn chưa nộp. Khi nộp, trình duyệt gửi danh sách `{questionId, answerId}` một lần, dùng `null` cho câu bỏ trống. Khi mất phản hồi, gửi lại cùng gói để lấy kết quả đã ghi. Sự kiện rời tab cũng kết thúc bài bằng đường nộp này.

Worker lưu ngân hàng theo ID trong bộ nhớ từng tiến trình tối đa 15 giây. Hàm `submit_exam_batch` khóa phiên, kiểm tra mã câu và chấm theo bản đề riêng của phiên. Thời gian xếp hạng tính đến lúc Worker nhận đủ bài, tối đa bằng hạn thi. Hệ thống nhận thêm tối đa 5 giây để truyền gói cuối. Nếu bài chưa đến máy chủ sau mốc đó, cần đối soát thủ công.

## Có sẵn

- `index.html`: trang chủ riêng cho cuộc thi này, dùng banner đơn vị và Times New Roman.
- `dang-ky.html`, `app.js`, `app.css`: đăng ký bằng thông tin thí sinh, phòng thi, đồng hồ, nộp bài và giao diện quản trị.
- `tochuc.html`: trang đăng nhập Ban Tổ chức, truy cập tại `/tochuc`; không có liên kết từ trang chủ.
- `worker/src/index.js`: API Cloudflare Worker kết nối Supabase qua REST; khóa bí mật chỉ nằm phía máy chủ.
- `supabase/migrations/001_init.sql`: bảng thí sinh, cấu hình cuộc thi, ngân hàng câu hỏi, phiên thi, đáp án, kết quả, nhật ký và các hàm ghi đáp án/nộp bài có transaction.
- `supabase/seed.sql`: dữ liệu câu hỏi trích từ file Word đã gửi.

## Câu hỏi đã nhập

103 câu từ Word; đáp án đúng được lấy từ lựa chọn in đậm trong tài liệu.

## Kết nối project Supabase

1. Tạo một project Supabase riêng cho cổng thi này.
2. Với cơ sở dữ liệu mới, chạy tất cả các migration theo thứ tự rồi chạy `supabase/seed.sql` trong SQL Editor.
3. Trong Supabase Project Settings → API Keys, lấy **Project URL** và **Secret key**. Không đặt secret key trong JavaScript phía trình duyệt.
4. Tạo file `.dev.vars` cạnh `wrangler.toml` từ `.dev.vars.example`. Điền `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `ADMIN_USERNAME=tochuc`, một mật khẩu dài và riêng, `ADMIN_SESSION_SECRET` là chuỗi ngẫu nhiên dài ít nhất 32 ký tự, `CONTEST_ID=LLCT` và origin local. File `.dev.vars` đã được Git ignore.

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
   npx wrangler secret put ADMIN_USERNAME
   npx wrangler secret put ADMIN_PASSWORD
   npx wrangler secret put ADMIN_SESSION_SECRET
   ```

   Không gửi secret key lên chat hoặc commit vào Git.
3. Cập nhật `ALLOWED_ORIGIN` trong `wrangler.toml` bằng đúng domain Pages.
4. Chạy `npm run deploy:api`, lấy Worker URL rồi thay `apiBase` trong `app-config.js` bằng `https://<worker-domain>/api`.
5. Chạy `npx wrangler pages deploy dist --project-name <ten-pages-project>`.

## Lưu ý

- Hai cuộc thi dùng hai project Supabase riêng theo yêu cầu. Danh sách thí sinh, lượt thi và kết quả không tự chia sẻ giữa hai project; mỗi cổng có dữ liệu đăng ký riêng.
- Trang chủ không hiển thị bảng xếp hạng hoặc lối vào quản trị. Ban Tổ chức truy cập `/tochuc` và đăng nhập bằng tài khoản cấu hình trong Worker secrets; mật khẩu không nằm trong mã trình duyệt. Phiên quản trị hết hạn sau 6 giờ.
- Database mới đang đặt cuộc thi ở trạng thái đóng (`is_open=false`). Ban Tổ chức đăng nhập tại `/tochuc`, duyệt thí sinh rồi mở cuộc thi trong trang quản trị.
- `npm run dev:demo` chỉ mô phỏng giao diện trong bộ nhớ, không kết nối Supabase.
- Thí sinh điền họ tên, lớp, mã sinh viên, khoa/viện, trường, số điện thoại và email. Không cần đăng nhập Google. Mỗi mã sinh viên chỉ có một lượt thi; sau khi bắt đầu, chỉ có thể tiếp tục trên cùng trình duyệt còn lưu mã phiên.
- Cần chạy migration bổ sung số điện thoại và thử luồng đăng ký, nộp bài với thông tin nội bộ trước khi dùng thật.
