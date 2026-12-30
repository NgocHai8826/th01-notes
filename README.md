# TH01 — Ứng dụng ghi chú đa màn hình

Ứng dụng ghi chú React Native (Expo JavaScript) gồm 3 màn hình (Danh sách, Chi tiết, Thêm/Sửa) sử dụng component tái sử dụng `NoteCard` và quản lý trạng thái bằng `useState`.

## 1. Tính năng đã thực hiện
- **Màn hình danh sách (`NotesListScreen.js`):** Hiển thị danh sách ghi chú bằng `FlatList`, hiển thị thông báo khi danh sách rỗng và nút `+ Thêm`.
- **Màn hình chi tiết (`NoteDetailScreen.js`):** Xem đầy đủ tiêu đề và nội dung của ghi chú đã chọn (`selectedNoteId`), hỗ trợ `Quay lại`, `Sửa` và `Xóa` (có hộp thoại xác nhận).
- **Màn hình biểu mẫu (`NoteFormScreen.js`):** Nhập tiêu đề và nội dung qua `TextInput`, chặn lưu khi để trống hoặc nhập toàn khoảng trắng (`.trim()`).
- **Component tái sử dụng (`NoteCard.js`):** Hiển thị từng thẻ ghi chú gọn trên màn hình điện thoại nhỏ.

## 2. Công nghệ sử dụng
- React Native + Expo (JavaScript `.js`)
- `useState`, `FlatList`, `TextInput`, `Pressable`, `SafeAreaView`

## 3. Hướng dẫn chạy dự án
```bash
npm install
npx expo start
```
Quét mã QR bằng **Expo Go** trên Android/iOS (hoặc chạy trên máy ảo). Nếu phiên bản Expo Go lệch SDK, chạy thêm `npx expo install --fix`.

## 4. Kết quả tự kiểm thử
Môi trường kiểm thử: **Expo Web (`npx expo start --web`)** trên Windows (không có lỗi console).

| STT | Kịch bản kiểm thử | Kết quả mong đợi | Trạng thái |
|---|---|---|---|
| 1 | Mở ứng dụng | Hiển thị danh sách 2 ghi chú khởi tạo | PASS |
| 2 | Tạo 2 ghi chú mới khác nhau | Cả 2 ghi chú xuất hiện ngay trên danh sách (4 ghi chú) | PASS |
| 3 | Nhấn mở từng ghi chú rồi quay lại | Mở đúng tiêu đề và nội dung tương ứng | PASS |
| 4 | Thử lưu tiêu đề hoặc nội dung rỗng / toàn dấu cách (`"   "`) | Hiện thông báo lỗi, không lưu | PASS |
| 5 | Sửa và xóa hết ghi chú, kiểm tra danh sách rỗng | Cập nhật đúng, hộp thoại xác nhận xóa hoạt động và hiện `"Chưa có ghi chú nào"` | PASS |

## 5. Ghi chú học tập với PLAI
- Đã sử dụng khung `PC1–PC5` trên PLAI để thiết kế state `notes`, `currentScreen`, `selectedNoteId` ở `App.js`, rà soát luồng truyền `note.id` (kiểu `string` đồng nhất) từ `NoteCard` sang `NoteDetailScreen`, kiểm tra đầu vào bằng `.trim()`, và bổ sung fallback `window.confirm` khi chạy trên web để nút Xóa hoạt động cả trên di động lẫn web.
