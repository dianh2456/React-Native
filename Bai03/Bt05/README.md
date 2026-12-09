# BÀI 3 – BÀI TẬP 05: DEVICESTATEAPP

## 1. Giới thiệu ứng dụng

- **Sinh viên:** Nguyễn Lê Duy Anh
- **Tên ứng dụng:** DeviceStateApp
- **Chủ đề giao diện:** AURORA DEVICE – SMART SYSTEM MONITOR
- **Công nghệ:** React Native, Expo Snack
- **Nội dung:** Sử dụng các API theo dõi trạng thái ứng dụng và kết nối mạng.

AURORA DEVICE là ứng dụng giám sát trạng thái hoạt động của thiết bị theo thời gian thực, được thiết kế với giao diện xanh đen kết hợp tím Aurora hiện đại, trực quan và dễ sử dụng.

## 2. Link ứng dụng Expo

https://snack.expo.dev/@duyanhdepzai/devicestateapp


## 3. Chức năng chính

- Hiển thị trạng thái hoạt động hiện tại của ứng dụng.
- Hiển thị trạng thái và loại kết nối mạng.
- Hiển thị màu xanh khi có kết nối mạng.
- Hiển thị màu đỏ khi mất kết nối mạng.
- Ghi nhận thời điểm chuyển sang Background.
- Ghi nhận thời điểm quay lại Foreground.
- Hiển thị lịch sử 5 sự kiện gần nhất.
- Tự động cập nhật thông tin khi trạng thái thay đổi.
- Hủy các listener khi Component bị unmount.

## 4. Công nghệ và thư viện sử dụng

| Công nghệ | Công dụng |
|---|---|
| React Native | Xây dựng ứng dụng |
| Expo Snack | Môi trường phát triển và chạy thử |
| AppState | Theo dõi trạng thái ứng dụng |
| NetInfo | Theo dõi kết nối mạng |
| useState | Quản lý trạng thái |
| useEffect | Đăng ký và hủy listener |
| useRef | Lưu trạng thái trước đó |
| Expo Vector Icons | Hiển thị biểu tượng |

## 5. Cấu trúc thư mục

```text
Bt05/
├── components/
│   ├── Header.js
│   ├── AppStatusCard.js
│   ├── NetworkCard.js
│   ├── TimeCard.js
│   ├── EventHistory.js
│   └── Footer.js
├── hooks/
│   └── useDeviceState.js
├── images/
│   ├── 01_GiaoDienChinh.png
│   ├── 02_MatKetNoiMang.png
│   ├── 03_KhoiPhucKetNoi.png
│   ├── 04_Background_Foreground.png
│   ├── 05_LichSu5SuKien.png
│   ├── 06_CodeComponent.png
│   └── 07_CodeCleanup.png
├── App.js
├── theme.js
├── package.json
└── Readme.md
```

## 6. Các Component trong ứng dụng

| Component | Chức năng |
|---|---|
| Header | Hiển thị tiêu đề và thông tin cá nhân |
| AppStatusCard | Hiển thị trạng thái hoạt động |
| NetworkCard | Hiển thị kết nối mạng và thay đổi màu sắc |
| TimeCard | Hiển thị thời gian Background và Foreground |
| EventHistory | Hiển thị 5 sự kiện gần nhất |
| Footer | Hiển thị thông tin tác giả |
| useDeviceState | Xử lý logic theo dõi trạng thái |
| App.js | Kết hợp các Component |

## 7. Mã nguồn và hình ảnh minh chứng

### 7.1. Giao diện chính

Ứng dụng hiển thị thông tin trạng thái hoạt động, kết nối mạng và giao diện cá nhân hóa AURORA DEVICE.

```javascript
<Header />

<AppStatusCard appState={appState} />

<NetworkCard network={network} />

<TimeCard
  background={background}
  foreground={foreground}
/>

<EventHistory events={events} />

<Footer />
```

![Giao diện chính](images/01_GiaoDienChinh.png)

### 7.2. Trạng thái mất kết nối mạng

Khi thiết bị mất kết nối mạng, Component NetworkCard tự động thay đổi màu sắc sang đỏ và hiển thị trạng thái OFFLINE.

```javascript
const color =
  connected === null
    ? COLORS.muted
    : connected
    ? COLORS.green
    : COLORS.red;
```

![Mất kết nối mạng](images/02_MatKetNoiMang.png)

### 7.3. Khôi phục kết nối mạng

Sử dụng NetInfo để theo dõi sự thay đổi kết nối. Khi kết nối được khôi phục, giao diện tự động chuyển sang màu xanh.

```javascript
const unsubscribeNetwork = NetInfo.addEventListener(
  (state) => {
    if (!mounted) return;

    const nextNetwork = {
      isConnected: state.isConnected,
      type: state.type,
      isInternetReachable: state.isInternetReachable,
    };

    setNetwork(nextNetwork);
  }
);
```

![Khôi phục kết nối](images/03_KhoiPhucKetNoi.png)

### 7.4. Ghi nhận Background và Foreground

Sử dụng AppState để theo dõi vòng đời ứng dụng và ghi nhận thời điểm chuyển đổi trạng thái.

```javascript
if (nextState === 'background') {
  wasBackground.current = true;
  setBackground(getTime(now));

  addEvent(
    'Chuyển sang Background',
    COLORS.yellow,
    'arrow-down-circle-outline',
    now
  );
}

if (nextState === 'active') {
  if (wasBackground.current) {
    setForeground(getTime(now));

    addEvent(
      'Quay lại Foreground',
      COLORS.secondary,
      'arrow-up-circle-outline',
      now
    );

    wasBackground.current = false;
  }

  NetInfo.refresh().catch(() => {});
}
```

![Background và Foreground](images/04_Background_Foreground.png)

### 7.5. Lịch sử 5 sự kiện gần nhất

Các sự kiện mới được thêm vào đầu danh sách. Phương thức slice() giới hạn lịch sử tối đa 5 sự kiện.

```javascript
setEvents((oldEvents) =>
  [event, ...oldEvents].slice(0, 5)
);
```

![Lịch sử 5 sự kiện](images/05_LichSu5SuKien.png)

### 7.6. Tổ chức mã nguồn Component

Ứng dụng được chia thành các Component riêng biệt giúp mã nguồn dễ quản lý, bảo trì và tái sử dụng.

```javascript
import Header from './components/Header';
import AppStatusCard from './components/AppStatusCard';
import NetworkCard from './components/NetworkCard';
import TimeCard from './components/TimeCard';
import EventHistory from './components/EventHistory';
import Footer from './components/Footer';

import useDeviceState from './hooks/useDeviceState';
```

![Cấu trúc Component](images/06_CodeComponent.png)

### 7.7. Hủy listener khi Component unmount

Sử dụng hàm cleanup trong useEffect để hủy các listener, tránh cập nhật trạng thái không cần thiết và hạn chế rò rỉ bộ nhớ.

```javascript
return () => {
  mounted = false;
  appSubscription.remove();
  unsubscribeNetwork();
};
```

![Hủy listener](images/07_CodeCleanup.png)

## 8. Hướng dẫn chạy ứng dụng

### Chạy trên Expo Snack

1. Truy cập link Expo Snack của ứng dụng.
2. Mở file App.js.
3. Chọn Web hoặc sử dụng Expo Go trên điện thoại.
4. Kiểm tra các chức năng của ứng dụng.

### Chạy trên máy tính

Cài đặt thư viện:

```bash
npm install
```

Cài đặt các thư viện cần thiết:

```bash
npx expo install @react-native-community/netinfo
npx expo install @expo/vector-icons
```

Khởi chạy ứng dụng:

```bash
npx expo start
```

Nên sử dụng Expo Go trên điện thoại để kiểm tra chính xác trạng thái mạng, Background và Foreground.

## 9. Các trường hợp kiểm thử

| STT | Thao tác kiểm thử | Kết quả mong đợi |
|---|---|---|
| 1 | Mở ứng dụng | Hiển thị trạng thái Active |
| 2 | Ngắt kết nối mạng | Giao diện chuyển đỏ |
| 3 | Khôi phục kết nối | Giao diện chuyển xanh |
| 4 | Chuyển ứng dụng xuống nền | Ghi nhận thời gian Background |
| 5 | Mở lại ứng dụng | Ghi nhận thời gian Foreground |
| 6 | Tạo nhiều sự kiện | Hiển thị tối đa 5 sự kiện |
| 7 | Component bị unmount | Hủy các listener |

## 10. Kết luận

Thông qua bài thực hành DeviceStateApp, em đã vận dụng AppState, NetInfo và React Hooks để xây dựng ứng dụng theo dõi trạng thái hoạt động và kết nối mạng.

Ứng dụng được tổ chức thành các Component riêng biệt, hỗ trợ cập nhật dữ liệu tự động, ghi nhận lịch sử sự kiện và xử lý hủy listener khi không còn sử dụng.

Giao diện AURORA DEVICE được thiết kế theo phong cách cá nhân, hiện đại, trực quan và dễ thao tác.

---

**Thực hiện bởi: Nguyễn Lê Duy Anh**

**AURORA DEVICE – SMART SYSTEM MONITOR**

© 2026 – React Native – Bai03/Bt05