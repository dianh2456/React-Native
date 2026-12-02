# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CDCNTT18A03
- Mã lớp: CDCNTT18A
- Ngày thực hiện: 2026-12-02
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Chưa xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Dữ liệu đầu vào là chuỗi văn bản do người dùng nhập vào TextInput. Ban đầu ứng dụng hiển thị “Chưa lưu nội dung”. Khi nhấn Lưu, ứng dụng hiển thị nội dung đã nhập sau khi loại bỏ khoảng trắng ở đầu và cuối. Khi nhấn Xóa, ô nhập và kết quả trở về trạng thái ban đầu.

### 1.2. Các state và vai trò

noidung: Dùng để quản lý nội dung người dùng đang nhập vào TextInput.
ketqua: Dùng để lưu và hiển thị nội dung sau khi nhấn nút Lưu.

### 1.3. Luồng nhập / Lưu / Xóa

Khi nhập: Sử dụng onChangeText để cập nhật state noidung.
Khi nhấn Lưu: Dùng trim() để loại bỏ khoảng trắng đầu và cuối. Nếu nội dung không rỗng thì cập nhật state ketqua, ngược lại giữ nguyên kết quả cũ.
Khi nhấn Xóa: Đưa cả hai state về chuỗi rỗng và hiển thị “Chưa lưu nội dung”.

### 1.4. Đầu vào không hợp lệ và cách xử lý

Trường hợp người dùng chỉ nhập khoảng trắng rồi nhấn Lưu. Sau khi sử dụng trim(), nội dung sẽ trở thành chuỗi rỗng. Chương trình không cập nhật state ketqua và vẫn giữ nguyên nội dung đã lưu trước đó.

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@duyanhdepzai/galaxymemo

### Ghi chú triển khai

Ứng dụng được triển khai trên Expo Snack bằng React Native. Giao diện GalaxyMemo lấy ý tưởng từ vũ trụ, hành tinh và các ngôi sao. Sử dụng hai state để quản lý nội dung nhập và kết quả đã lưu. Sử dụng trim() để xử lý khoảng trắng trước khi lưu. Toàn bộ mã nguồn nằm trong App.js và không cần cài thêm thư viện.

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

Dòng bị lỗi là:
<Button title="Tăng" onPress={increase()} />
Lỗi nằm ở onPress={increase()}.

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Hàm increase() bị gọi ngay khi component render mà không cần người dùng nhấn nút. Hàm này cập nhật state count, khiến component render lại liên tục và có thể gây lỗi “Too many re-renders”.

### 3.3. Cách sửa

Chỉ cần sửa dòng Button thành:
<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập chứa nội dung “Hoc React Native” có thêm khoảng trắng ở đầu và cuối. Kết quả ban đầu là “Chưa lưu nội dung”.

**Hành động:**

Nhấn nút Lưu.

**Kết quả mong đợi:**

Hiển thị “Nội dung đã lưu: Hoc React Native” sau khi loại bỏ khoảng trắng ở đầu và cuối.

**Kết quả quan sát:**

Ứng dụng hiển thị nội dung đã lưu là Hoc React Native, không còn khoảng trắng ở đầu và cuối.

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập không có nội dung. Kết quả đã lưu trước đó là Hoc React Native.

**Hành động:**

Nhấn nút Lưu khi ô nhập đang rỗng.

**Kết quả mong đợi:**

Không cập nhật kết quả mới và giữ nguyên nội dung đã lưu trước đó.

**Kết quả quan sát:**

Kết quả vẫn hiển thị “Nội dung đã lưu: Hoc React Native”, không bị ghi đè bởi chuỗi rỗng.

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập chứa 6 dấu cách, nội dung đã lưu trước đó là Hoc React Native

**Hành động:**

Nhấn nút Lưu

**Kết quả mong đợi:**

Không lưu chuỗi khoảng trắng và giữ nguyên kết quả cũ

**Kết quả quan sát:**

Kết quả vẫn hiển thị “Nội dung đã lưu: Hoc React Native”. Kho ký ức vẫn là 01.

**Kết luận:** Đạt — đã kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập chứa 6 dấu cách và kết quả đã lưu là Hoc React Native.

**Hành động:**

Nhấn nút Xóa

**Kết quả mong đợi:**

Xóa nội dung trong ô nhập và kết quả đã lưu, đưa ứng dụng về trạng thái ban đầu

**Kết quả quan sát:**

Ô nhập đã rỗng, bộ đếm về 0 ký tự, kho ký ức về 00 và hiển thị “Chưa lưu nội dung”

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/dianh2456/React-Native/tree/main/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
