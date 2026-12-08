
# BÀI TẬP 09 – FLASHCARDAPP

## 1. Giới thiệu ứng dụng

- Tên ứng dụng: FlashCardApp
- Chủ đề: ENGLISH EVERY DAY
- Công nghệ: React Native, Expo Snack
- Bài 2: Xây dựng giao diện ứng dụng với React Native
- Bài tập: Bt09

Ứng dụng hỗ trợ học từ vựng tiếng Anh thông qua các
thẻ ghi nhớ tương tác, sử dụng Animated API để tạo
hiệu ứng lật thẻ và hoàn thành bài học.

## 2. Link ứng dụng Expo

- Tên bài nộp: FlashCardApp
- Link Expo Snack: DÁN_LINK_EXPO_TẠI_ĐÂY

## 3. Mục tiêu

- Vận dụng Animated API trong React Native.
- Xây dựng trải nghiệm học tập có tương tác.
- Tổ chức mã nguồn thành các component riêng biệt.
- Quản lý trạng thái và tiến độ học tập.

## 4. Các chức năng chính

- Lựa chọn bộ từ vựng theo chủ đề.
- Hiển thị 3 chủ đề với tổng cộng 30 từ vựng.
- Hiển thị từ tiếng Anh và nghĩa tiếng Việt.
- Lật thẻ với hiệu ứng động 180 độ.
- Chuyển sang thẻ tiếp theo.
- Quay lại thẻ trước đó.
- Hiển thị thanh tiến độ học tập.
- Đánh dấu từ vựng đã nhớ.
- Đánh dấu từ vựng cần ôn tập.
- Hiển thị kết quả sau khi hoàn thành.
- Tạo hiệu ứng động khi hoàn thành bộ từ.
- Ôn tập lại những từ chưa nhớ.
- Học lại bộ từ và trở về trang chủ.

## 5. Các component sử dụng

| Component | Chức năng |
|---|---|
| DeckCard | Hiển thị và lựa chọn bộ từ vựng |
| Flashcard | Hiển thị từ vựng và hiệu ứng lật thẻ |
| ProgressBar | Hiển thị tiến độ học tập |
| StudyControls | Điều khiển và đánh dấu từ vựng |
| ResultSummary | Hiển thị kết quả và hiệu ứng hoàn thành |

## 6. Cấu trúc mã nguồn

```text
Bt09/
├── App.js
├── data.js
├── package.json
├── components/
│   ├── DeckCard.js
│   ├── Flashcard.js
│   ├── ProgressBar.js
│   ├── StudyControls.js
│   └── ResultSummary.js
├── images/
│   └── 16 ảnh minh chứng
└── Readme.md
```

## 7. Hình ảnh mã nguồn

### Ảnh 01 – App.js

Quản lý trạng thái, điều hướng màn hình và kết nối
các component trong ứng dụng.

![App.js](images/01_App.png)

### Ảnh 02 – data.js

Khai báo dữ liệu từ vựng thuộc ba chủ đề:
Animals, Fruits và Technology.

![Data](images/02_Data.png)

### Ảnh 03 – Component DeckCard

Hiển thị thông tin và lựa chọn bộ từ vựng.

![DeckCard](images/03_DeckCard.png)

### Ảnh 04 – Component Flashcard

Sử dụng Animated.timing() và interpolate()
để tạo hiệu ứng lật thẻ.

![Flashcard](images/04_Flashcard.png)

### Ảnh 05 – Component ProgressBar

Hiển thị thanh tiến độ và vị trí thẻ hiện tại.

![ProgressBar](images/05_ProgressBar.png)

### Ảnh 06 – Component StudyControls

Xử lý các nút Đã nhớ, Cần ôn tập,
Quay lại và Tiếp theo.

![StudyControls](images/06_StudyControls.png)

### Ảnh 07 – Component ResultSummary

Hiển thị kết quả học tập và sử dụng Animated.spring()
để tạo hiệu ứng hoàn thành.

![ResultSummary](images/07_ResultSummary.png)

## 8. Hình ảnh giao diện và chức năng

### Ảnh 08 – Màn hình trang chủ

Hiển thị danh sách ba bộ từ vựng để người dùng lựa chọn.

![Trang chủ](images/08_TrangChu.png)

### Ảnh 09 – Mặt tiếng Anh

Hiển thị từ tiếng Anh và hình ảnh minh họa.

![Mặt tiếng Anh](images/09_MatTiengAnh.png)

### Ảnh 10 – Mặt tiếng Việt

Sau khi nhấn vào thẻ, ứng dụng tạo hiệu ứng lật
và hiển thị nghĩa tiếng Việt tương ứng.

![Mặt tiếng Việt](images/10_MatTiengViet.png)

### Ảnh 11 – Chức năng Đã nhớ

Đánh dấu từ vựng đã nhớ và cập nhật bộ đếm.

![Đã nhớ](images/11_DaNho.png)

### Ảnh 12 – Chức năng Cần ôn tập

Đánh dấu từ vựng chưa nhớ để ôn tập lại.

![Cần ôn tập](images/12_CanOnTap.png)

### Ảnh 13 – Tiến độ học tập

Thanh tiến độ thay đổi khi chuyển sang thẻ tiếp theo.

![Tiến độ](images/13_TienDo.png)

### Ảnh 14 – Chức năng Quay lại

Quay lại thẻ trước đó và giữ nguyên trạng thái
đã đánh dấu của từ vựng.

![Quay lại](images/14_QuayLai.png)

### Ảnh 15 – Hoàn thành bộ từ vựng

Hiển thị hiệu ứng chiếc cúp, tổng số thẻ,
số từ đã nhớ và số từ cần ôn tập.

![Hoàn thành](images/15_HoanThanh.png)

### Ảnh 16 – Ôn tập từ chưa nhớ

Cho phép người dùng học lại những từ vựng
chưa được đánh dấu là đã nhớ.

![Ôn tập](images/16_OnTap.png)

## 9. Các kỹ thuật sử dụng

- useState: Quản lý trạng thái ứng dụng.
- useRef: Quản lý giá trị hiệu ứng động.
- useEffect: Cập nhật và khởi chạy hiệu ứng.
- Animated.Value: Khởi tạo giá trị animation.
- Animated.timing(): Tạo hiệu ứng lật thẻ.
- Animated.spring(): Tạo hiệu ứng hoàn thành.
- interpolate(): Chuyển đổi giá trị hiệu ứng.
- TouchableOpacity: Xử lý thao tác nhấn.
- StyleSheet: Thiết kế giao diện.

## 10. Hướng dẫn chạy ứng dụng

### Chạy trên Expo Snack

1. Truy cập https://snack.expo.dev/
2. Mở link ứng dụng FlashCardApp.
3. Chọn Web hoặc Android.
4. Chọn bộ từ vựng và trải nghiệm ứng dụng.

### Chạy trên máy tính

Mở Terminal tại thư mục Bt09 và thực hiện:

```bash
npm install
npx expo start
```

Sử dụng Expo Go tương thích với SDK của dự án
hoặc chọn chế độ Web để chạy ứng dụng.

## 11. Đối chiếu yêu cầu bài thực hành

| STT | Yêu cầu | Kết quả triển khai |
|---|---|---|
| 1 | Màn hình chọn bộ từ vựng | Đầy đủ |
| 2 | Từ tiếng Anh và nghĩa tiếng Việt | Đầy đủ |
| 3 | Hiệu ứng động lật thẻ | Đầy đủ |
| 4 | Nút Tiếp theo và Quay lại | Đầy đủ |
| 5 | Hiển thị tiến độ học tập | Đầy đủ |
| 6 | Hiệu ứng hoàn thành | Đầy đủ |
| 7 | Nút Đã nhớ và Cần ôn tập | Đầy đủ |
| 8 | Component DeckCard | Đầy đủ |
| 9 | Component Flashcard | Đầy đủ |
| 10 | Component ProgressBar | Đầy đủ |
| 11 | Component StudyControls | Đầy đủ |
| 12 | Component ResultSummary | Đầy đủ |

## 12. Kết luận

FlashCardApp được xây dựng bằng React Native,
vận dụng Animated API để tạo hiệu ứng lật thẻ,
thanh tiến độ và hiệu ứng hoàn thành.

Ứng dụng có giao diện trực quan, hỗ trợ học tập,
ghi nhớ và ôn tập từ vựng tiếng Anh.

Mã nguồn được tổ chức thành các component riêng biệt,
đáp ứng các yêu cầu chức năng của bài thực hành.

---
React Native – Bài 2 – Bt09 – FlashCardApp
