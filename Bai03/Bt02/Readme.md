# BÀI 02 – CLIPBOARDAPP (SUNSET CLIPBOARD)

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Môn học: Lập trình React Native
- Bài 03: Sử dụng các API
- Bài tập 02: ClipboardApp
- Môi trường: Expo Snack
- Expo SDK: 56

## 2. Giới thiệu ứng dụng

ClipboardApp là ứng dụng hỗ trợ nhập,
sao chép, dán và xóa nội dung văn bản.

Ứng dụng sử dụng Expo Clipboard API để
đọc và ghi dữ liệu vào bộ nhớ tạm của thiết bị.

Giao diện được thiết kế theo phong cách
SUNSET CLIPBOARD với tông màu cam, vàng
và kem, tạo sự khác biệt cho bài cá nhân.

## 3. Link ứng dụng Expo Snack

[Trải nghiệm ClipboardApp] https://snack.expo.dev/@duyanhdepzai/clipboardapp

## 4. Các chức năng chính

- Nhập nội dung văn bản.
- Sao chép nội dung vào Clipboard.
- Dán nội dung từ Clipboard.
- Hiển thị nội dung đã dán.
- Xóa nội dung trên giao diện.
- Đếm số ký tự đang nhập.
- Tự động ẩn bàn phím sau khi sao chép.
- Kiểm tra nội dung rỗng.
- Hiển thị thông báo trạng thái thao tác.

## 5. Công nghệ sử dụng

- React Native
- JavaScript
- Expo Snack
- Expo Clipboard API
- React Hook useState
- Keyboard API
- StyleSheet

## 6. Cấu trúc mã nguồn

```text
Bt02/
├── App.js
├── package.json
├── Readme.md
├── components/
│   ├── Header.js
│   ├── InputCard.js
│   ├── ActionButton.js
│   └── ClipboardResult.js
└── images/
    ├── 01_GiaoDienChinh.png
    ├── 02_NhapVanBan.png
    ├── 03_DemKyTu.png
    ├── 04_BanPhimTruocSaoChep.png
    ├── 05_SaoChepThanhCong.png
    ├── 06_AnBanPhim.png
    ├── 07_DanNoiDung.png
    ├── 08_XoaNoiDung.png
    ├── 09_KiemTraNhapRong.png
    └── 10_CauTrucMaNguon.png
```

## 7. Các component trong ứng dụng

| Component | Chức năng |
|---|---|
| Header | Hiển thị tiêu đề và tên sinh viên |
| InputCard | Nhập văn bản và đếm số ký tự |
| ActionButton | Hiển thị các nút thao tác |
| ClipboardResult | Hiển thị nội dung đã dán |
| App | Quản lý state và xử lý chức năng |

## 8. Các đoạn code quan trọng

### 8.1. Khai báo thư viện Clipboard

```jsx
import * as Clipboard from 'expo-clipboard';
```

### 8.2. Quản lý trạng thái

```jsx
const [input, setInput] = useState('');
const [pastedText, setPastedText] = useState('');

const [message, setMessage] = useState(
  'Sẵn sàng thực hiện thao tác.'
);

const [status, setStatus] = useState('normal');
```

Sử dụng useState để quản lý nội dung nhập,
nội dung đã dán và trạng thái hoạt động.

### 8.3. Component Header

```jsx
<Text style={styles.title}>ClipboardApp</Text>

<Text style={styles.author}>
  Nguyễn Lê Duy Anh
</Text>
```

Hiển thị tên ứng dụng và thông tin cá nhân.

### 8.4. Component InputCard

```jsx
<TextInput
  style={styles.input}
  placeholder="Nhập nội dung tại đây..."
  value={value}
  onChangeText={onChange}
  multiline
  textAlignVertical="top"
/>
```

Cho phép người dùng nhập nội dung văn bản
và cập nhật giao diện theo dữ liệu nhập.

### 8.5. Đếm số ký tự

```jsx
<Text style={styles.counter}>
  {Array.from(value).length} ký tự
</Text>
```

Số ký tự thay đổi tự động khi người dùng
thêm hoặc xóa nội dung văn bản.

### 8.6. Kiểm tra nội dung rỗng

```jsx
if (!input.trim()) {
  notify(
    'Vui lòng nhập nội dung trước khi sao chép!',
    'error'
  );
  return;
}
```

Không cho phép sao chép nội dung rỗng
hoặc nội dung chỉ chứa khoảng trắng.

### 8.7. Chức năng sao chép

```jsx
const handleCopy = async () => {
  if (!input.trim()) {
    notify(
      'Vui lòng nhập nội dung trước khi sao chép!',
      'error'
    );
    return;
  }

  try {
    const success =
      await Clipboard.setStringAsync(input);

    if (success === false) {
      notify('Không thể sao chép nội dung.', 'error');
      return;
    }

    Keyboard.dismiss();

    notify('Sao chép nội dung thành công!');
  } catch (error) {
    notify('Không thể truy cập Clipboard.', 'error');
  }
};
```

Sao chép văn bản vào bộ nhớ tạm
và hiển thị thông báo thành công.

### 8.8. Tự động ẩn bàn phím

```jsx
Keyboard.dismiss();
```

Bàn phím được tự động ẩn sau khi
thực hiện sao chép thành công.

### 8.9. Chức năng dán nội dung

```jsx
const handlePaste = async () => {
  try {
    const text = await Clipboard.getStringAsync();

    if (!text) {
      notify('Clipboard chưa có nội dung.', 'error');
      return;
    }

    setPastedText(text);

    Keyboard.dismiss();

    notify('Dán nội dung thành công!');
  } catch (error) {
    notify('Không thể đọc Clipboard.', 'error');
  }
};
```

Đọc nội dung từ Clipboard và cập nhật
kết quả trên giao diện.

### 8.10. Chức năng xóa nội dung

```jsx
const handleClear = () => {
  setInput('');
  setPastedText('');

  Keyboard.dismiss();

  notify('Đã xóa nội dung trên giao diện!');
};
```

Xóa nội dung đang nhập và nội dung đã dán.
Bộ đếm ký tự trở về 0.

Thao tác này không xóa Clipboard của hệ thống.

### 8.11. Component ActionButton

```jsx
<ActionButton
  title="Sao chép"
  icon="📄"
  color="#ea580c"
  onPress={handleCopy}
/>

<ActionButton
  title="Dán"
  icon="📋"
  color="#0d9488"
  onPress={handlePaste}
/>

<ActionButton
  title="Xóa"
  icon="🗑️"
  color="#be123c"
  onPress={handleClear}
/>
```

Tái sử dụng component ActionButton
cho ba chức năng của ứng dụng.

### 8.12. Component ClipboardResult

```jsx
<Text
  selectable
  style={[
    styles.content,
    !content && styles.empty,
  ]}
>
  {content || 'Chưa có nội dung được dán.'}
</Text>
```

Hiển thị nội dung đọc được từ Clipboard.

### 8.13. Thay đổi giao diện theo trạng thái

```jsx
const statusColor =
  status === 'error'
    ? '#be123c'
    : status === 'success'
    ? '#0f766e'
    : '#c2410c';
```

- Màu đỏ: Thông báo lỗi.
- Màu xanh: Thao tác thành công.
- Màu cam: Trạng thái mặc định.

## 9. Hình ảnh minh chứng

### Ảnh 01 – Giao diện chính

Giao diện ban đầu của ứng dụng
SUNSET CLIPBOARD.

![Giao diện chính](images/01_GiaoDienChinh.png)

### Ảnh 02 – Nhập văn bản

Người dùng nhập nội dung vào ô văn bản.

![Nhập văn bản](images/02_NhapVanBan.png)

### Ảnh 03 – Đếm số ký tự

Nhập ABCDE và kiểm tra bộ đếm 5 ký tự.

![Đếm ký tự](images/03_DemKyTu.png)

### Ảnh 04 – Bàn phím trước khi sao chép

Trạng thái bàn phím đang mở khi nhập văn bản.

![Bàn phím](images/04_BanPhimTruocSaoChep.png)

### Ảnh 05 – Sao chép thành công

Hiển thị thông báo sao chép nội dung thành công.

![Sao chép](images/05_SaoChepThanhCong.png)

### Ảnh 06 – Tự động ẩn bàn phím

Bàn phím tự động ẩn sau khi sao chép.

![Ẩn bàn phím](images/06_AnBanPhim.png)

### Ảnh 07 – Dán nội dung Clipboard

Hiển thị nội dung đã dán và số ký tự.

![Dán nội dung](images/07_DanNoiDung.png)

### Ảnh 08 – Xóa nội dung

Xóa nội dung trên giao diện,
đưa bộ đếm ký tự trở về 0.

![Xóa nội dung](images/08_XoaNoiDung.png)

### Ảnh 09 – Kiểm tra nội dung rỗng

Hiển thị cảnh báo khi người dùng
sao chép mà chưa nhập nội dung.

![Kiểm tra nội dung rỗng](images/09_KiemTraNhapRong.png)

### Ảnh 10 – Cấu trúc mã nguồn

Hiển thị App.js và các component
trên môi trường Expo Snack.

![Cấu trúc mã nguồn](images/10_CauTrucMaNguon.png)

## 10. Các trường hợp kiểm thử

| STT | Thao tác | Kết quả mong đợi |
|---|---|---|
| 1 | Nhập văn bản | Hiển thị nội dung |
| 2 | Nhập ABCDE | Hiển thị 5 ký tự |
| 3 | Nhấn Sao chép | Thông báo thành công |
| 4 | Sao chép khi mở bàn phím | Bàn phím tự động ẩn |
| 5 | Nhấn Dán | Hiển thị nội dung Clipboard |
| 6 | Nhấn Xóa | Nội dung trống, bộ đếm về 0 |
| 7 | Sao chép nội dung rỗng | Hiển thị cảnh báo |
| 8 | Sao chép khoảng trắng | Không cho phép sao chép |

## 11. Hướng dẫn chạy ứng dụng

### Chạy trên Expo Snack

1. Truy cập đường link Expo Snack.
2. Chọn Android, iOS hoặc Web.
3. Nhập nội dung văn bản.
4. Thử các chức năng Sao chép, Dán và Xóa.

### Chạy trên máy tính

Nếu đã tải đầy đủ project Expo, sử dụng:

```bash
npm install
npx expo install expo-clipboard
npx expo start
```

Nên kiểm thử trên điện thoại để quan sát
chức năng tự động ẩn bàn phím.

## 12. Kết luận

Thông qua bài thực hành, em tìm hiểu cách
sử dụng Clipboard API trong React Native,
quản lý trạng thái bằng useState, tách
component và xử lý tương tác người dùng.

Ứng dụng được thiết kế theo phong cách
SUNSET CLIPBOARD, có đầy đủ chức năng
theo yêu cầu của bài thực hành.

---

**Sinh viên thực hiện: Nguyễn Lê Duy Anh**

**ClipboardApp – SUNSET COLLECTION**

