CẤU TRÚC THƯ MỤC (đưa cả thư mục lên Vercel):
  index.html
  package.json
  api/state.js
  api/upload.js

CÀI ĐẶT TRÊN VERCEL:
1. Deploy project (GitHub hoặc lệnh `vercel --prod`).
2. Vào project > Storage > Create > Blob, rồi Connect vào project
   (Vercel tự thêm biến BLOB_READ_WRITE_TOKEN).
3. Settings > Environment Variables > thêm ADMIN_PASSWORD = mật khẩu dài của bạn.
4. Redeploy (Deployments > ... > Redeploy).

CÁCH DÙNG:
- Mở trang, bấm biểu tượng ổ khóa mờ ở góc phải dưới, nhập mật khẩu.
- Nút chỉnh sửa hiện ra; sửa xong bấm Lưu. Video/ảnh tải thẳng lên Blob (tối đa 500MB).
- Người khác không có mật khẩu thì chỉ xem được.
