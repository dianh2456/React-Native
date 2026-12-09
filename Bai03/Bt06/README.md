
# BÀI 3 – BÀI TẬP 06: OFFLINENOTEAPP

# GRAFFITI NOTES – QUẢN LÝ GHI CHÚ OFFLINE

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Bài tập: Bt06
- Môn học: Lập trình React Native
- Chủ đề: Sử dụng các API
- Môi trường: Expo Snack
- Tên ứng dụng: OfflineNoteApp

## 2. Link ứng dụng Expo

https://snack.expo.dev/@duyanhdepzai/offlinenoteapp

## 3. Giới thiệu ứng dụng

GRAFFITI NOTES là ứng dụng quản lý ghi chú cá nhân 
có khả năng hoạt động và lưu trữ dữ liệu offline.

Ứng dụng được thiết kế theo phong cách Dark Graffiti, 
kết hợp nghệ thuật đường phố với nền đen than, 
tím khói, xanh rêu và xám bạc, tạo giao diện 
cá tính và khác biệt.

## 4. Các chức năng chính

- Thêm ghi chú mới.
- Chỉnh sửa nội dung ghi chú.
- Xóa ghi chú.
- Tìm kiếm theo tiêu đề hoặc nội dung.
- Phân loại ghi chú theo danh mục.
- Đánh dấu ghi chú quan trọng.
- Vuốt trái để xóa ghi chú.
- Vuốt phải để đánh dấu quan trọng.
- Sao chép và dán nội dung từ Clipboard.
- Hiển thị hộp thoại xác nhận trước khi xóa.
- Tự động lưu nội dung đang soạn.
- Khôi phục bản nháp khi mở lại ứng dụng.
- Lưu trữ dữ liệu bằng AsyncStorage.

## 5. Công nghệ và API sử dụng

| Công nghệ/API | Chức năng |
|---|---|
| React Native | Xây dựng ứng dụng |
| Expo Snack | Phát triển và chạy ứng dụng |
| AsyncStorage | Lưu ghi chú và bản nháp |
| AppState | Theo dõi trạng thái ứng dụng |
| Clipboard | Sao chép và dán nội dung |
| Keyboard | Điều khiển bàn phím |
| PanResponder | Xử lý thao tác vuốt |
| Alert | Hiển thị hộp thoại xác nhận |
| Animated | Tạo hiệu ứng chuyển động |
| React Native SVG | Vẽ họa tiết Graffiti |

## 6. Cấu trúc thư mục

```text
Bt06/
├── App.js
├── package.json
├── components/
│   ├── Header.js
│   ├── NoteCard.js
│   ├── NoteEditor.js
│   └── CategoryFilter.js
├── utils/
│   └── storage.js
├── images/
│   ├── 01_GiaoDien.png
│   ├── 02_ThemGhiChu.png
│   ├── 03_SuaGhiChu.png
│   ├── 04_TimKiemPhanLoai.png
│   ├── 05_VuotPhai.png
│   ├── 06_Clipboard.png
│   ├── 07_VuotTraiXoa.png
│   └── 08_KhoiPhucBanNhap.png
└── Readme.md
```

## 7. Các component trong ứng dụng

| Component | Chức năng |
|---|---|
| App | Quản lý trạng thái và dữ liệu |
| Header | Hiển thị logo, tên và thống kê |
| NoteCard | Hiển thị ghi chú và xử lý thao tác vuốt |
| NoteEditor | Thêm, sửa và soạn thảo ghi chú |
| CategoryFilter | Lọc ghi chú theo danh mục |
| storage.js | Lưu và đọc dữ liệu từ AsyncStorage |

## 8. Các đoạn mã nguồn quan trọng

### 8.1. Quản lý trạng thái ứng dụng

```javascript
const [data, setData] = useState({
  notes: initialNotes,
  draft: null
});

const [query, setQuery] = useState('');
const [category, setCategory] = useState('Tất cả');
```

State thay đổi giúp giao diện tự động cập nhật 
khi người dùng thêm, sửa, xóa hoặc tìm kiếm ghi chú.

### 8.2. Lưu dữ liệu bằng AsyncStorage

```javascript
export function saveData(data) {
  const value = JSON.stringify(data);

  queue = queue.catch(() => {}).then(() =>
    AsyncStorage.setItem(KEY, value)
  );

  return queue;
}
```

Dữ liệu ghi chú và bản nháp được lưu trong 
bộ nhớ cục bộ của thiết bị.

### 8.3. Khôi phục dữ liệu

```javascript
export async function loadData() {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : null;
}
```

Đọc lại dữ liệu đã lưu khi ứng dụng được mở.

### 8.4. Tự động lưu khi xuống background

```javascript
if (
  nextState === 'background' ||
  nextState === 'inactive'
) {
  Keyboard.dismiss();

  if (readyRef.current) {
    saveData(dataRef.current).catch(() => {
      setNotice('Lỗi lưu bản nháp.');
    });
  }
}
```

AppState giúp phát hiện khi ứng dụng chuyển 
sang background hoặc inactive để lưu dữ liệu.

### 8.5. Tìm kiếm và phân loại

```javascript
const filteredNotes = notes.filter(note => {
  const text = query.trim().toLowerCase();

  const matchSearch =
    note.title.toLowerCase().includes(text) ||
    note.content.toLowerCase().includes(text);

  const matchCategory =
    category === 'Tất cả' ||
    (
      category === 'Quan trọng'
        ? note.important
        : note.category === category
    );

  return matchSearch && matchCategory;
});
```

Danh sách ghi chú tự động cập nhật theo 
từ khóa và danh mục được chọn.

### 8.6. Sao chép nội dung

```javascript
await Clipboard.setStringAsync(note.content);
Keyboard.dismiss();

notify('Đã sao chép nội dung ghi chú.');
```

### 8.7. Dán nội dung

```javascript
const value = await Clipboard.getStringAsync();

update(
  'content',
  draft.content
    ? draft.content + '\n' + value
    : value
);
```

### 8.8. Xử lý thao tác vuốt

```javascript
onPanResponderRelease: (_, gesture) => {
  resetPosition();

  if (gesture.dx < -85) {
    onDelete(note.id);
  }

  if (gesture.dx > 85) {
    onImportant(note.id, true);
  }
}
```

- Vuốt trái: Hiển thị xác nhận xóa.
- Vuốt phải: Đánh dấu ghi chú quan trọng.

### 8.9. Hộp thoại xác nhận xóa

```javascript
Alert.alert(
  'Xác nhận xóa',
  'Bạn có chắc muốn xóa ghi chú này?',
  [
    {
      text: 'Hủy bỏ',
      style: 'cancel'
    },
    {
      text: 'Đồng ý',
      style: 'destructive',
      onPress: performDelete
    }
  ]
);
```

### 8.10. Hủy listener khi component unmount

```javascript
return () => {
  subscription.remove();
};
```

Giúp tránh tồn tại listener không cần thiết 
sau khi component bị unmount.

## 9. Hình ảnh minh chứng

### Ảnh 01 – Giao diện chính

Hiển thị giao diện Graffiti Notes, thông tin sinh viên,
thống kê và danh sách ghi chú.

![Giao diện chính](images/01_GiaoDien.png)

### Ảnh 02 – Thêm ghi chú

Minh chứng chức năng tạo và lưu ghi chú mới.

![Thêm ghi chú](images/02_ThemGhiChu.png)

### Ảnh 03 – Chỉnh sửa ghi chú

Hiển thị nội dung ghi chú sau khi được cập nhật.

![Chỉnh sửa](images/03_SuaGhiChu.png)

### Ảnh 04 – Tìm kiếm và phân loại

Danh sách ghi chú được lọc theo từ khóa React Native
và danh mục Học tập.

![Tìm kiếm và phân loại](images/04_TimKiemPhanLoai.png)

### Ảnh 05 – Vuốt phải đánh dấu quan trọng

Ghi chú được đánh dấu bằng ngôi sao và viền xanh rêu.

![Vuốt phải](images/05_VuotPhai.png)

### Ảnh 06 – Sao chép và dán Clipboard

Nội dung ghi chú được sao chép và dán vào bản nháp.

![Clipboard](images/06_Clipboard.png)

### Ảnh 07 – Vuốt trái và xác nhận xóa

Hiển thị hộp thoại xác nhận trước khi xóa ghi chú.

![Xác nhận xóa](images/07_VuotTraiXoa.png)

### Ảnh 08 – Khôi phục bản nháp

Hiển thị nội dung đang soạn được khôi phục 
sau khi mở lại ứng dụng.

![Khôi phục bản nháp](images/08_KhoiPhucBanNhap.png)

## 10. Hướng dẫn chạy ứng dụng

### Chạy trên Expo Snack

1. Truy cập https://snack.expo.dev/
2. Mở link ứng dụng OfflineNoteApp.
3. Chọn Web, Android hoặc iOS.
4. Trải nghiệm các chức năng của ứng dụng.

### Thư viện cần thiết

- @react-native-async-storage/async-storage
- expo-clipboard
- react-native-svg

Khuyến khích sử dụng Expo Go trên điện thoại 
để kiểm thử AppState, Clipboard và thao tác vuốt.

## 11. Đối chiếu yêu cầu bài tập

| STT | Yêu cầu | Triển khai |
|---|---|---|
| 1 | Thêm, sửa, xóa ghi chú | Có |
| 2 | Tìm kiếm và phân loại | Có |
| 3 | Tự động lưu khi xuống background | Có |
| 4 | Khôi phục nội dung đang soạn | Có |
| 5 | Sao chép và dán Clipboard | Có |
| 6 | Vuốt trái để xóa | Có |
| 7 | Vuốt phải đánh dấu quan trọng | Có |
| 8 | Hộp thoại xác nhận xóa | Có |
| 9 | Lưu trữ dữ liệu offline | Có |
| 10 | Sử dụng đầy đủ API yêu cầu | Có |

## 12. Kết luận

Thông qua bài thực hành, em hiểu được cách sử dụng
các API trong React Native để quản lý ghi chú,
lưu trữ dữ liệu cục bộ, theo dõi trạng thái ứng dụng
và xử lý thao tác tương tác của người dùng.

Ứng dụng GRAFFITI NOTES kết hợp các chức năng
quản lý ghi chú offline với giao diện mang phong cách
nghệ thuật đường phố, thể hiện sự sáng tạo cá nhân.

---

**GRAFFITI NOTES – STREET CULTURE / EXPRESS YOURSELF**

**Thực hiện: Nguyễn Lê Duy Anh**
