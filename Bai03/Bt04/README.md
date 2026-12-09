
# BÀI 3 – BÀI TẬP 04: PROFILEAPP

# AURORA PROFILE – QUẢN LÝ HỒ SƠ SINH VIÊN

## 1. Thông tin bài thực hành

- Họ và tên: Nguyễn Lê Duy Anh
- Môn học: Lập trình React Native
- Bài học: Bài 3 – Sử dụng các API
- Bài tập: BT04
- Tên ứng dụng: ProfileApp
- Chủ đề giao diện: AURORA PROFILE
- Môi trường phát triển: Expo Snack

## 2. Giới thiệu ứng dụng

Aurora Profile là ứng dụng quản lý hồ sơ sinh viên được xây dựng bằng React Native.

Ứng dụng cho phép người dùng nhập, lưu, cập nhật và xóa thông tin cá nhân. Dữ liệu được lưu trữ bằng AsyncStorage, giúp khôi phục thông tin khi mở lại ứng dụng.

Giao diện được thiết kế theo phong cách cực quang, kết hợp màu tím, hồng pastel và xanh dương, tạo cảm giác hiện đại và thân thiện với người dùng.

## 3. Link ứng dụng Expo Snack

https://snack.expo.dev/@duyanhdepzai/profileapp

## 4. Mục tiêu bài thực hành

- Vận dụng AsyncStorage trong React Native.
- Sử dụng useState để quản lý trạng thái.
- Sử dụng useEffect để tự động đọc dữ liệu.
- Kiểm tra tính hợp lệ của dữ liệu đầu vào.
- Xây dựng giao diện bằng các Component riêng biệt.
- Xử lý các thao tác lưu, cập nhật và xóa hồ sơ.
- Thiết kế hộp thoại xác nhận trước khi xóa dữ liệu.

## 5. Các chức năng của ứng dụng

- Nhập mã sinh viên.
- Nhập họ và tên.
- Nhập lớp học.
- Nhập địa chỉ email.
- Nhập sở thích cá nhân.
- Kiểm tra các trường dữ liệu bắt buộc.
- Kiểm tra định dạng email.
- Hiển thị tiến độ hoàn thiện hồ sơ.
- Lưu thông tin bằng AsyncStorage.
- Tự động khôi phục dữ liệu khi mở lại ứng dụng.
- Cập nhật thông tin sinh viên.
- Hiển thị hộp thoại xác nhận xóa.
- Cho phép hủy thao tác xóa.
- Xóa hồ sơ khỏi bộ nhớ cục bộ.
- Hiển thị thời gian cập nhật gần nhất.
- Hiển thị thông báo kết quả thao tác.

## 6. Công nghệ và thư viện sử dụng

| Công nghệ | Chức năng |
|---|---|
| React Native | Xây dựng ứng dụng |
| Expo Snack | Phát triển và chạy thử |
| AsyncStorage | Lưu trữ dữ liệu cục bộ |
| Expo Linear Gradient | Thiết kế màu chuyển sắc |
| Expo Vector Icons | Hiển thị biểu tượng |
| useState | Quản lý trạng thái |
| useEffect | Tự động đọc dữ liệu |
| Animated API | Hiệu ứng thông báo |
| Modal | Hộp thoại xác nhận |
| StyleSheet | Định dạng giao diện |

## 7. Cấu trúc thư mục

```text
Bt04/
├── App.js
├── package.json
├── README.md
├── components/
│   ├── Header.js
│   ├── InputField.js
│   ├── ProgressBar.js
│   ├── ProfileForm.js
│   ├── ProfileCard.js
│   ├── ActionButton.js
│   ├── ConfirmDialog.js
│   └── Footer.js
├── utils/
│   └── storage.js
└── images/
    ├── 01_GiaoDienBanDau.png
    ├── 02_KiemTraBatBuoc.png
    ├── 03_EmailKhongHopLe.png
    ├── 04_NhapThongTin.png
    ├── 05_LuuThanhCong.png
    ├── 06_HoSoDaLuu.png
    ├── 07_KhoiPhucDuLieu.png
    ├── 08_CapNhatHoSo.png
    ├── 09_XacNhanXoa.png
    ├── 10_HuyXoa.png
    ├── 11_XoaThanhCong.png
    ├── 12_KiemTraSauKhiXoa.png
    ├── 13_CodeHeader.png
    ├── 14_CodeInputField.png
    ├── 15_CodeProfileForm.png
    ├── 16_CodeProfileCard.png
    ├── 17_CodeProgressBar.png
    ├── 18_CodeConfirmDialog.png
    ├── 19_CodeAsyncStorage.png
    └── 20_CodeApp.png
```

## 8. Mô tả các Component

| Component | Chức năng |
|---|---|
| Header | Hiển thị tiêu đề, avatar, tên và trạng thái hồ sơ |
| InputField | Hiển thị ô nhập liệu và thông báo lỗi |
| ProgressBar | Hiển thị phần trăm hoàn thiện hồ sơ |
| ProfileForm | Hiển thị biểu mẫu nhập thông tin |
| ProfileCard | Hiển thị thông tin sinh viên đã lưu |
| ActionButton | Hiển thị các nút chức năng |
| ConfirmDialog | Hiển thị hộp thoại xác nhận xóa |
| Footer | Hiển thị thông tin tác giả |
| storage.js | Xử lý lưu, đọc và xóa dữ liệu |
| App.js | Quản lý trạng thái và xử lý nghiệp vụ |

## 9. Các đoạn code quan trọng

### 9.1. Khai báo trạng thái ứng dụng

```javascript
const [form, setForm] = useState({ ...EMPTY_FORM });
const [profile, setProfile] = useState(null);
const [errors, setErrors] = useState({});
const [loading, setLoading] = useState(true);
const [busy, setBusy] = useState(false);
const [confirmVisible, setConfirmVisible] = useState(false);
```

Sử dụng useState để quản lý dữ liệu nhập, hồ sơ đã lưu, thông báo lỗi và trạng thái hộp thoại.

### 9.2. Kiểm tra dữ liệu bắt buộc

```javascript
if (!form.studentId.trim()) {
  newErrors.studentId = 'Vui lòng nhập mã sinh viên.';
}

if (!form.fullname.trim()) {
  newErrors.fullname = 'Vui lòng nhập họ và tên.';
}

if (!form.className.trim()) {
  newErrors.className = 'Vui lòng nhập tên lớp.';
}
```

Kiểm tra các trường bắt buộc và loại bỏ khoảng trắng ở đầu, cuối nội dung.

### 9.3. Kiểm tra định dạng email

```javascript
if (!form.email.trim()) {
  newErrors.email = 'Vui lòng nhập email.';
} else if (
  !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
) {
  newErrors.email = 'Email không đúng định dạng.';
}
```

Ứng dụng không cho phép lưu hồ sơ khi email không hợp lệ.

### 9.4. Lưu hồ sơ bằng AsyncStorage

```javascript
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@aurora_student_profile';

export async function saveProfile(profile) {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(profile)
  );
}
```

Dữ liệu đối tượng được chuyển thành chuỗi JSON trước khi lưu vào bộ nhớ cục bộ.

### 9.5. Đọc dữ liệu đã lưu

```javascript
export async function loadProfile() {
  const data = await AsyncStorage.getItem(STORAGE_KEY);

  return data ? JSON.parse(data) : null;
}
```

Đọc dữ liệu từ AsyncStorage và chuyển đổi chuỗi JSON thành đối tượng JavaScript.

### 9.6. Tự động khôi phục dữ liệu

```javascript
useEffect(() => {
  restoreProfile();
}, []);
```

Hàm restoreProfile được gọi khi Component App được khởi tạo, giúp tự động đọc và hiển thị hồ sơ đã lưu.

### 9.7. Cập nhật hồ sơ

```javascript
await saveProfile(newProfile);

const isUpdate = Boolean(profile);

setProfile(newProfile);

showMessage(
  isUpdate
    ? 'Cập nhật hồ sơ thành công!'
    : 'Lưu hồ sơ thành công!'
);
```

Thông tin mới được lưu vào AsyncStorage và thay thế thông tin cũ.

### 9.8. Hiển thị hộp thoại xác nhận xóa

```jsx
<ConfirmDialog
  visible={confirmVisible}
  title="Xóa hồ sơ?"
  message="Bạn có chắc chắn muốn xóa toàn bộ thông tin sinh viên đã lưu không?"
  onCancel={handleCancelDelete}
  onConfirm={handleConfirmDelete}
/>
```

Người dùng có thể chọn Hủy bỏ hoặc Đồng ý xóa.

### 9.9. Xóa hồ sơ

```javascript
export async function removeProfile() {
  await AsyncStorage.removeItem(STORAGE_KEY);
}
```

Sau khi xác nhận, ứng dụng xóa dữ liệu trong AsyncStorage và đưa biểu mẫu về trạng thái ban đầu.

```javascript
setProfile(null);
setForm({ ...EMPTY_FORM });
setErrors({});
```

### 9.10. Tính tiến độ hoàn thiện hồ sơ

```javascript
const completed = fields.filter(
  item => item.trim() !== ''
).length;

const percent = Math.round(
  (completed / fields.length) * 100
);
```

Thanh tiến độ tự động thay đổi dựa trên số lượng trường thông tin đã nhập.

## 10. Hình ảnh kiểm thử chức năng

### Ảnh 01 – Giao diện ban đầu

Ứng dụng hiển thị biểu mẫu trống, trạng thái chưa lưu hồ sơ và tiến độ 0%.

![Giao diện ban đầu](images/01_GiaoDienBanDau.png)

### Ảnh 02 – Kiểm tra dữ liệu bắt buộc

Khi người dùng nhấn Lưu mà chưa nhập thông tin, ứng dụng hiển thị lỗi tại các trường bắt buộc.

![Kiểm tra dữ liệu bắt buộc](images/02_KiemTraBatBuoc.png)

### Ảnh 03 – Kiểm tra email không hợp lệ

Ứng dụng hiển thị thông báo khi địa chỉ email không đúng định dạng.

![Email không hợp lệ](images/03_EmailKhongHopLe.png)

### Ảnh 04 – Nhập đầy đủ thông tin

Người dùng nhập đầy đủ năm trường thông tin và thanh tiến độ đạt 100%.

![Nhập thông tin](images/04_NhapThongTin.png)

### Ảnh 05 – Lưu hồ sơ thành công

Thông tin được lưu bằng AsyncStorage và giao diện hiển thị thông báo thành công.

![Lưu hồ sơ thành công](images/05_LuuThanhCong.png)

### Ảnh 06 – Hiển thị hồ sơ đã lưu

Component ProfileCard hiển thị đầy đủ thông tin sinh viên và thời gian cập nhật.

![Hồ sơ đã lưu](images/06_HoSoDaLuu.png)

### Ảnh 07 – Khôi phục dữ liệu

Sau khi tải lại ứng dụng, thông tin được tự động đọc từ AsyncStorage và hiển thị lại.

![Khôi phục dữ liệu](images/07_KhoiPhucDuLieu.png)

### Ảnh 08 – Cập nhật hồ sơ

Người dùng thay đổi thông tin cá nhân và lưu lại hồ sơ mới.

![Cập nhật hồ sơ](images/08_CapNhatHoSo.png)

### Ảnh 09 – Hộp thoại xác nhận xóa

Ứng dụng hiển thị hộp thoại xác nhận trước khi thực hiện xóa hồ sơ.

![Xác nhận xóa](images/09_XacNhanXoa.png)

### Ảnh 10 – Hủy thao tác xóa

Khi người dùng chọn Hủy bỏ, thông tin sinh viên vẫn được giữ nguyên.

![Hủy thao tác xóa](images/10_HuyXoa.png)

### Ảnh 11 – Xóa hồ sơ thành công

Dữ liệu được xóa khỏi AsyncStorage, biểu mẫu trở về trạng thái ban đầu.

![Xóa hồ sơ thành công](images/11_XoaThanhCong.png)

### Ảnh 12 – Kiểm tra sau khi xóa

Sau khi tải lại ứng dụng, hồ sơ đã xóa không xuất hiện trở lại.

![Kiểm tra sau khi xóa](images/12_KiemTraSauKhiXoa.png)

## 11. Hình ảnh mã nguồn và Component

### Ảnh 13 – Component Header

Thiết kế tiêu đề, avatar và trạng thái hồ sơ bằng LinearGradient.

![Code Header](images/13_CodeHeader.png)

### Ảnh 14 – Component InputField

Xây dựng ô nhập liệu, hiệu ứng focus và thông báo lỗi.

![Code InputField](images/14_CodeInputField.png)

### Ảnh 15 – Component ProfileForm

Tổ chức các ô nhập liệu và nút chức năng của biểu mẫu.

![Code ProfileForm](images/15_CodeProfileForm.png)

### Ảnh 16 – Component ProfileCard

Hiển thị thông tin đã lưu hoặc trạng thái chưa có hồ sơ.

![Code ProfileCard](images/16_CodeProfileCard.png)

### Ảnh 17 – Component ProgressBar

Tính toán và cập nhật tiến độ hoàn thiện hồ sơ.

![Code ProgressBar](images/17_CodeProgressBar.png)

### Ảnh 18 – Component ConfirmDialog

Xây dựng hộp thoại xác nhận bằng Modal.

![Code ConfirmDialog](images/18_CodeConfirmDialog.png)

### Ảnh 19 – Mã nguồn AsyncStorage

Các hàm lưu, đọc và xóa dữ liệu trong bộ nhớ cục bộ.

![Code AsyncStorage](images/19_CodeAsyncStorage.png)

### Ảnh 20 – Mã nguồn App.js

Quản lý trạng thái và tự động khôi phục hồ sơ bằng useEffect.

![Code App](images/20_CodeApp.png)

## 12. Bảng kiểm thử chức năng

| STT | Trường hợp kiểm thử | Kết quả mong đợi | Minh chứng |
|---|---|---|---|
| 1 | Mở ứng dụng lần đầu | Hiển thị biểu mẫu trống | Ảnh 01 |
| 2 | Lưu khi chưa nhập dữ liệu | Hiển thị lỗi bắt buộc | Ảnh 02 |
| 3 | Nhập email sai | Hiển thị lỗi email | Ảnh 03 |
| 4 | Nhập đầy đủ thông tin | Tiến độ đạt 100% | Ảnh 04 |
| 5 | Lưu hồ sơ hợp lệ | Thông báo lưu thành công | Ảnh 05 |
| 6 | Xem hồ sơ đã lưu | Hiển thị đầy đủ thông tin | Ảnh 06 |
| 7 | Tải lại ứng dụng | Khôi phục hồ sơ | Ảnh 07 |
| 8 | Cập nhật thông tin | Lưu thông tin mới | Ảnh 08 |
| 9 | Nhấn nút Xóa | Hiển thị hộp thoại xác nhận | Ảnh 09 |
| 10 | Hủy thao tác xóa | Giữ nguyên hồ sơ | Ảnh 10 |
| 11 | Đồng ý xóa | Xóa dữ liệu thành công | Ảnh 11 |
| 12 | Tải lại sau khi xóa | Không còn hồ sơ cũ | Ảnh 12 |

## 13. Đối chiếu yêu cầu bài thực hành

| Yêu cầu | Nội dung triển khai |
|---|---|
| Form nhập mã sinh viên, họ tên, lớp, email và sở thích | ProfileForm và InputField |
| Kiểm tra dữ liệu bắt buộc | validateForm |
| Lưu thông tin bằng AsyncStorage | saveProfile |
| Tự động đọc dữ liệu khi mở lại ứng dụng | useEffect và restoreProfile |
| Cập nhật hồ sơ | handleSave |
| Xóa hồ sơ | handleConfirmDelete |
| Xác nhận trước khi xóa | ConfirmDialog |
| Tách các Component | 8 Component riêng biệt |
| Hình ảnh và mã nguồn minh chứng | 20 ảnh |

## 14. Hướng dẫn chạy ứng dụng

### Cách 1: Chạy trên Expo Snack

1. Truy cập đường dẫn Expo Snack ở mục 3.
2. Chọn Web hoặc Android.
3. Nhập thông tin sinh viên.
4. Nhấn Lưu hồ sơ.
5. Tải lại ứng dụng để kiểm tra khả năng lưu trữ.
6. Thử cập nhật và xóa hồ sơ.

### Cách 2: Chạy trên máy tính

Yêu cầu máy tính đã cài Node.js và mã nguồn có đầy đủ cấu hình Expo.

Cài đặt các thư viện:

```bash
npm install
```

Cài đặt thư viện cần thiết nếu chưa có:

```bash
npx expo install @react-native-async-storage/async-storage expo-linear-gradient @expo/vector-icons
```

Khởi chạy ứng dụng:

```bash
npx expo start
```

Nhấn phím w để chạy trên trình duyệt Web hoặc quét mã QR bằng Expo Go.

## 15. Kết luận

Thông qua bài thực hành ProfileApp, em đã vận dụng kiến thức về React Native, quản lý trạng thái bằng useState, sử dụng useEffect và lưu trữ dữ liệu cục bộ bằng AsyncStorage.

Ứng dụng được thiết kế theo phong cách Aurora với các Component riêng biệt, hỗ trợ nhập, lưu, khôi phục, cập nhật và xóa hồ sơ sinh viên.

Bài thực hành giúp em hiểu rõ hơn về cách tổ chức mã nguồn, xử lý dữ liệu, kiểm tra thông tin đầu vào và xây dựng giao diện ứng dụng di động.

---

**Sinh viên thực hiện: Nguyễn Lê Duy Anh**

**AURORA PROFILE | REACT NATIVE 2026**
