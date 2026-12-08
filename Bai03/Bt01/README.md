
# BÀI 3 – BÀI TẬP 01: ALLERTAPP

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Môn học: Lập trình React Native
- Bài 3: Sử dụng các API
- Tên ứng dụng: AllertApp
- Giao diện: Duy Anh Personal Control

## 2. Link ứng dụng Expo Snack

[Trải nghiệm ứng dụng AllertApp] https://snack.expo.dev/@duyanhdepzai/allertapp

## 3. Giới thiệu ứng dụng

AllertApp là ứng dụng thực hành sử dụng Alert API trong React Native để hiển thị thông báo, xác nhận thao tác và xử lý lựa chọn của người dùng.

Ứng dụng được thiết kế theo phong cách cá nhân của Nguyễn Lê Duy Anh, sử dụng tông màu tím galaxy kết hợp hồng và xanh dương.

## 4. Các chức năng chính

- Hiển thị tiêu đề và thông tin cá nhân.
- Hiển thị nút Lưu thông tin, Xóa dữ liệu và Thoát.
- Hiển thị thông báo lưu thành công.
- Hiển thị hộp thoại xác nhận xóa dữ liệu.
- Cho phép lựa chọn Đồng ý hoặc Hủy bỏ.
- Hiển thị hộp thoại xác nhận kết thúc phiên làm việc.
- Cập nhật kết quả lựa chọn trên giao diện.
- Thay đổi màu sắc trạng thái theo từng thao tác.
- Đếm số lần thực hiện thao tác.
- Hỗ trợ chạy trên Web và thiết bị di động.

## 5. Cấu trúc thư mục

```text
Bt01/
├── App.js
├── Readme.md
├── components/
│   ├── Header.js
│   ├── ActionButton.js
│   ├── ResultCard.js
│   └── Footer.js
└── images/
    ├── 01_GiaoDienChinh.png
    ├── 02_ThongBaoLuu.png
    ├── 03_KetQuaLuu.png
    ├── 04_XacNhanXoa.png
    ├── 05_HuyXoa.png
    ├── 06_XoaThanhCong.png
    ├── 07_XacNhanThoat.png
    ├── 08_HuyThoat.png
    └── 09_KetThucPhien.png
```

## 6. Các component sử dụng

| Component | Chức năng |
|---|---|
| Header | Hiển thị tiêu đề và tên sinh viên |
| ActionButton | Hiển thị các nút thao tác |
| ResultCard | Hiển thị kết quả, màu trạng thái và số lần thao tác |
| Footer | Hiển thị thông tin tác giả |
| App | Quản lý trạng thái và xử lý các chức năng |

## 7. Các đoạn code chính

### 7.1. Quản lý trạng thái bằng useState

```jsx
const [status, setStatus] = useState(
  'Sẵn sàng hoạt động'
);

const [message, setMessage] = useState(
  'Chào mừng Nguyễn Lê Duy Anh đến với AllertApp.'
);

const [color, setColor] = useState('#86EFAC');
const [count, setCount] = useState(0);
const [dialog, setDialog] = useState(null);
```

### 7.2. Hiển thị hộp thoại thông báo

Sử dụng Alert API trên thiết bị di động và Modal trên Web.

```jsx
const showAlert = (title, content, buttons) => {
  if (Platform.OS === 'web') {
    setDialog({
      title,
      content,
      buttons,
    });
  } else {
    Alert.alert(
      title,
      content,
      buttons,
      { cancelable: false }
    );
  }
};
```

### 7.3. Xử lý chức năng lưu thông tin

```jsx
const handleSave = () => {
  updateResult(
    'Lưu thành công',
    'Thông tin cá nhân đã được ghi nhận thành công.',
    '#86EFAC'
  );

  showAlert(
    'Lưu thành công',
    'Thông tin của Nguyễn Lê Duy Anh đã được lưu!',
    [{ text: 'OK' }]
  );
};
```

### 7.4. Xử lý chức năng xóa dữ liệu

```jsx
const handleDelete = () => {
  showAlert(
    'Xác nhận xóa',
    'Bạn có chắc chắn muốn xóa dữ liệu không?',
    [
      {
        text: 'Hủy bỏ',
        style: 'cancel',
        onPress: () => {
          updateResult(
            'Đã hủy thao tác xóa',
            'Dữ liệu hiện tại vẫn được giữ nguyên.',
            '#FBBF24'
          );
        },
      },
      {
        text: 'Đồng ý',
        style: 'destructive',
        onPress: () => {
          updateResult(
            'Xóa thành công',
            'Dữ liệu đã được xóa thành công.',
            '#FB7185'
          );
        },
      },
    ]
  );
};
```

### 7.5. Xử lý chức năng thoát

```jsx
const handleExit = () => {
  showAlert(
    'Xác nhận thoát',
    'Bạn có muốn kết thúc phiên làm việc không?',
    [
      {
        text: 'Hủy bỏ',
        style: 'cancel',
        onPress: () => {
          updateResult(
            'Tiếp tục làm việc',
            'Bạn đã hủy yêu cầu kết thúc phiên.',
            '#60A5FA'
          );
        },
      },
      {
        text: 'Đồng ý',
        onPress: () => {
          updateResult(
            'Đã kết thúc phiên',
            'Cảm ơn Nguyễn Lê Duy Anh đã sử dụng AllertApp.',
            '#C084FC'
          );
        },
      },
    ]
  );
};
```

### 7.6. Cập nhật kết quả trên giao diện

```jsx
const updateResult = (title, content, newColor) => {
  setStatus(title);
  setMessage(content);
  setColor(newColor);
  setCount(previous => previous + 1);
};
```

### 7.7. Sử dụng component ActionButton

```jsx
<ActionButton
  title="Lưu thông tin"
  description="Ghi nhận thông tin cá nhân"
  icon="💾"
  color="#6D28D9"
  onPress={handleSave}
/>
```

### 7.8. Sử dụng component ResultCard

```jsx
<ResultCard
  status={status}
  message={message}
  color={color}
  count={count}
/>
```

## 8. Hình ảnh giao diện và kết quả kiểm thử

### Ảnh 01 – Giao diện chính

Hiển thị thông tin cá nhân Nguyễn Lê Duy Anh, trạng thái ban đầu và ba nút chức năng.

![Giao diện chính](images/01_GiaoDienChinh.png)

### Ảnh 02 – Thông báo lưu thông tin

Hiển thị hộp thoại thông báo lưu thành công.

![Thông báo lưu](images/02_ThongBaoLuu.png)

### Ảnh 03 – Kết quả lưu thông tin

Trạng thái chuyển sang màu xanh lá và hiển thị kết quả lưu thành công.

![Kết quả lưu](images/03_KetQuaLuu.png)

### Ảnh 04 – Hộp thoại xác nhận xóa

Hiển thị hai lựa chọn Đồng ý và Hủy bỏ.

![Xác nhận xóa](images/04_XacNhanXoa.png)

### Ảnh 05 – Hủy thao tác xóa

Trạng thái chuyển sang màu vàng khi người dùng chọn Hủy bỏ.

![Hủy xóa](images/05_HuyXoa.png)

### Ảnh 06 – Xóa dữ liệu thành công

Hiển thị kết quả xóa thành công khi người dùng chọn Đồng ý.

![Xóa thành công](images/06_XoaThanhCong.png)

### Ảnh 07 – Hộp thoại xác nhận thoát

Hiển thị hộp thoại xác nhận kết thúc phiên làm việc.

![Xác nhận thoát](images/07_XacNhanThoat.png)

### Ảnh 08 – Hủy thao tác thoát

Hiển thị trạng thái tiếp tục làm việc khi chọn Hủy bỏ.

![Hủy thoát](images/08_HuyThoat.png)

### Ảnh 09 – Kết thúc phiên làm việc

Hiển thị trạng thái đã kết thúc phiên và lời cảm ơn người dùng.

![Kết thúc phiên](images/09_KetThucPhien.png)

## 9. Các trường hợp kiểm thử

| STT | Thao tác | Kết quả mong đợi |
|---|---|---|
| 1 | Mở ứng dụng | Hiển thị giao diện chính |
| 2 | Nhấn Lưu thông tin | Hiển thị thông báo thành công |
| 3 | Nhấn OK | Hiển thị kết quả lưu |
| 4 | Nhấn Xóa dữ liệu | Hiển thị hộp thoại xác nhận |
| 5 | Chọn Hủy bỏ | Hiển thị trạng thái hủy xóa |
| 6 | Đồng ý xóa | Hiển thị kết quả xóa thành công |
| 7 | Nhấn Thoát | Hiển thị hộp thoại xác nhận thoát |
| 8 | Hủy thoát | Hiển thị trạng thái tiếp tục làm việc |
| 9 | Đồng ý thoát | Hiển thị trạng thái kết thúc phiên |

## 10. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- React Hooks (useState)
- Alert API
- Modal
- TouchableOpacity
- StyleSheet
- Platform

## 11. Hướng dẫn chạy ứng dụng

1. Truy cập https://snack.expo.dev/.
2. Mở đường dẫn ứng dụng AllertApp.
3. Chọn Web, Android hoặc iOS.
4. Thực hiện các thao tác lưu, xóa và thoát.
5. Quan sát hộp thoại và kết quả hiển thị.

Ứng dụng không yêu cầu cài đặt thêm thư viện bên ngoài.

## 12. Kết luận

Thông qua bài thực hành, em hiểu được cách sử dụng Alert API, xử lý sự kiện nút bấm, quản lý trạng thái bằng useState và cập nhật giao diện theo lựa chọn của người dùng.

Ứng dụng được thiết kế theo phong cách cá nhân, có bố cục rõ ràng và màu sắc riêng cho từng chức năng.

Các thao tác lưu, xóa và kết thúc phiên được mô phỏng bằng trạng thái ứng dụng, không sử dụng cơ sở dữ liệu hoặc đóng hoàn toàn ứng dụng.

---

**Tác giả: Nguyễn Lê Duy Anh**

**AllertApp – React Native – 2026**
