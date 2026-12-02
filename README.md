# BÀI KIỂM TRA REACT NATIVE – GHI NHỚ NHANH

## 1. Giới thiệu

GalaxyMemo là ứng dụng ghi nhớ nhanh được xây dựng bằng React Native. Giao diện sử dụng chủ đề vũ trụ với hành tinh, ngôi sao và tông màu tím xanh.

Ứng dụng cho phép nhập nội dung, lưu lại nội dung cần nhớ và xóa khi không còn cần đến.

## 2. Chức năng

- Nhập nội dung cần ghi nhớ.
- Lưu nội dung sau khi bỏ khoảng trắng đầu và cuối.
- Không thay đổi kết quả cũ khi ô nhập rỗng hoặc chỉ có khoảng trắng.
- Xóa nội dung đang nhập và nội dung đã lưu.
- Hiển thị số ký tự đang nhập.
- Hiển thị trạng thái của ghi chú.

## 3. Cách chạy ứng dụng

Ứng dụng sử dụng React Native trên Expo Snack.

Link ứng dụng: https://snack.expo.dev/@duyanhdepzai/galaxymemo

Mở đường dẫn trên, chọn chế độ Web hoặc chạy bằng Expo Go để sử dụng ứng dụng.

Mã nguồn chính nằm trong tập tin App.js. Không cần cài thêm thư viện.

## 4. Kiểm thử

Các trường hợp kiểm thử gồm:

- T1: Lưu nội dung hợp lệ.
- T2: Lưu khi ô nhập rỗng.
- T3: Lưu khi ô nhập chỉ có khoảng trắng.
- T4: Xóa nội dung và kết quả đã lưu.

Nội dung phân tích và kết quả kiểm thử được trình bày trong tập tin TRA_LOI.md.

## 5. Hình ảnh kết quả

### 5.1. Kết quả khi lưu nội dung

![Kết quả lưu](evidence/KetQua_Luu.png)

### 5.2. Kết quả khi xóa nội dung

![Kết quả xóa](evidence/KetQua_Xoa.png)

## 6. Kiến thức sử dụng

- useState để quản lý dữ liệu.
- TextInput để nhập nội dung.
- onPress để xử lý sự kiện nút bấm.
- trim() để xử lý khoảng trắng.
- StyleSheet để thiết kế giao diện.
