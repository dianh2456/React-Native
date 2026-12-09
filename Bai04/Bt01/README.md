# BÀI 4 – BÀI TẬP 01: SETTINGSAPP

## 1. Giới thiệu ứng dụng

**NEXUS – Personal Settings**

- Sinh viên: Nguyễn Lê Duy Anh
- Tên ứng dụng: SettingsApp
- Công nghệ: React Native, Expo Snack, AsyncStorage.

Ứng dụng quản lý cài đặt cá nhân với giao diện hiện đại, lấy cảm hứng từ các ứng dụng di động phổ biến. Người dùng có thể thay đổi thông tin cá nhân, ngôn ngữ, cỡ chữ, giao diện sáng/tối và tùy chọn thông báo.

## 2. Link ứng dụng Expo Snack

https://snack.expo.dev/@duyanhdepzai/settingsapp

## 3. Các chức năng chính

- Cập nhật họ tên và email.
- Chuyển đổi giữa giao diện sáng và tối.
- Chuyển đổi ngôn ngữ tiếng Việt và tiếng Anh.
- Thay đổi cỡ chữ nhỏ, vừa và lớn.
- Bật/tắt tùy chọn thông báo bằng Switch.
- Tự động lưu toàn bộ cấu hình bằng AsyncStorage.
- Khôi phục dữ liệu khi mở lại ứng dụng.
- Hiển thị hộp thoại xác nhận trước khi đặt lại.
- Khôi phục toàn bộ cài đặt mặc định.

## 4. Thư viện sử dụng

| Thư viện | Chức năng |
|---|---|
| React Native | Xây dựng giao diện ứng dụng |
| Expo | Chạy và kiểm thử ứng dụng |
| AsyncStorage | Lưu trữ cấu hình trên thiết bị |
| Expo Vector Icons | Hiển thị biểu tượng |
| Switch | Bật/tắt các tùy chọn |
| Alert | Hiển thị hộp thoại xác nhận |

## 5. Các Component

| Component | Chức năng |
|---|---|
| App.js | Quản lý giao diện, trạng thái và dữ liệu |
| ProfileCard.js | Hiển thị thông tin tài khoản cá nhân |
| SettingSection.js | Phân nhóm các mục cài đặt |
| SettingRow.js | Hiển thị từng dòng cài đặt |
| OptionSelector.js | Lựa chọn ngôn ngữ và cỡ chữ |

## 6. Các đoạn code quan trọng

### 6.1. Cấu hình mặc định

```javascript
const DEFAULT_SETTINGS = {
  name: 'Nguyễn Lê Duy Anh',
  email: '',
  language: 'vi',
  fontSize: 16,
  darkMode: false,
  notifications: true,
};
```

### 6.2. Cập nhật cấu hình

```javascript
const updateSetting = (key, value) => {
  setSettings(previous => ({
    ...previous,
    [key]: value,
  }));
};
```

### 6.3. Lưu dữ liệu bằng AsyncStorage

```javascript
await AsyncStorage.setItem(
  STORAGE_KEY,
  JSON.stringify(settings)
);
```

Toàn bộ cấu hình được chuyển thành chuỗi JSON và lưu trên thiết bị mỗi khi người dùng thay đổi cài đặt.

### 6.4. Khôi phục dữ liệu

```javascript
const saved = await AsyncStorage.getItem(STORAGE_KEY);

if (saved) {
  setSettings({
    ...DEFAULT_SETTINGS,
    ...JSON.parse(saved),
  });
}
```

Ứng dụng tự động đọc và khôi phục cấu hình đã lưu khi khởi động.

### 6.5. Chuyển đổi giao diện sáng/tối

```javascript
const theme = settings.darkMode ? DARK : LIGHT;
```

```javascript
<Switch
  value={settings.darkMode}
  onValueChange={value =>
    updateSetting('darkMode', value)
  }
/>
```

### 6.6. Bật/tắt thông báo

```javascript
<Switch
  value={settings.notifications}
  onValueChange={value =>
    updateSetting('notifications', value)
  }
/>
```

### 6.7. Thay đổi cỡ chữ

```javascript
fontSize: settings.fontSize
```

Người dùng có thể lựa chọn ba kích thước chữ: 14, 16 và 20.

### 6.8. Xác nhận khôi phục mặc định

```javascript
Alert.alert(
  t.confirmTitle,
  t.confirmMessage,
  [
    {
      text: t.cancel,
      style: 'cancel',
    },
    {
      text: t.confirm,
      style: 'destructive',
      onPress: performReset,
    },
  ],
  { cancelable: true }
);
```

### 6.9. Đặt lại cấu hình

```javascript
const performReset = () => {
  setSettings({ ...DEFAULT_SETTINGS });
};
```

## 7. Hình ảnh minh chứng

### Ảnh 1 – Giao diện cá nhân

Giao diện sáng, hiển thị avatar và thông tin cá nhân.

![Giao diện cá nhân](images/01_GiaoDienCaNhan.png)

### Ảnh 2 – Chế độ tối

Giao diện tự động chuyển sang nền tối khi bật Switch.

![Chế độ tối](images/02_CheDoToi.png)

### Ảnh 3 – Thay đổi cấu hình

Chuyển sang tiếng Anh, tăng cỡ chữ và tắt thông báo.

![Thay đổi cấu hình](images/03_ThayDoiCauHinh.png)

### Ảnh 4 – Khôi phục dữ liệu

Kiểm tra cấu hình đã lưu sau khi đóng và mở lại ứng dụng.

![Khôi phục dữ liệu](images/04_KhoiPhucDuLieu.png)

### Ảnh 5 – Xác nhận đặt lại

Hiển thị hộp thoại yêu cầu xác nhận trước khi khôi phục mặc định.

![Xác nhận đặt lại](images/05_XacNhanDatLai.png)

### Ảnh 6 – Kết quả đặt lại

Ứng dụng trở về cấu hình ban đầu.

![Kết quả đặt lại](images/06_KetQuaDatLai.png)

## 8. Kiểm thử ứng dụng

| STT | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| 1 | Thay đổi họ tên và email | Thông tin được cập nhật |
| 2 | Bật chế độ tối | Giao diện chuyển sang nền tối |
| 3 | Chọn English | Nội dung chuyển sang tiếng Anh |
| 4 | Chọn cỡ chữ lớn | Kích thước chữ tăng |
| 5 | Tắt thông báo | Switch chuyển sang trạng thái tắt |
| 6 | Đóng và mở lại ứng dụng | Cấu hình được giữ nguyên |
| 7 | Nhấn khôi phục mặc định | Hiển thị hộp thoại xác nhận |
| 8 | Xác nhận đặt lại | Trở về cấu hình mặc định |

## 9. Hướng dẫn chạy ứng dụng

- Truy cập Expo Snack theo đường dẫn ở mục 2.
- Chọn Android, iOS hoặc Web.
- Chờ ứng dụng tải giao diện.
- Thực hiện các thao tác cài đặt để kiểm thử.

Nếu chạy mã nguồn trên máy tính:

```bash
npm install
npx expo start
```

## 10. Kết luận

SettingsApp vận dụng React Native, Component, State, Switch, Alert và AsyncStorage để xây dựng ứng dụng quản lý cài đặt cá nhân. Giao diện được thiết kế hiện đại, hỗ trợ cá nhân hóa và lưu trữ cấu hình trên thiết bị.

---

**NEXUS – Personal Settings**

**Version 1.0 | Developed by Nguyễn Lê Duy Anh**