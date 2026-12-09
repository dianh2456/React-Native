
# BÀI 07 – GPSApp (PULSE TRACK)

## 1. Giới thiệu ứng dụng

PULSE TRACK là ứng dụng nhật ký hành trình GPS cá nhân
được xây dựng bằng React Native và Expo.

Ứng dụng cho phép theo dõi vị trí, ghi nhận hành trình,
tính tổng quãng đường di chuyển, lưu lịch sử và sao chép
thông tin hành trình để chia sẻ.

Giao diện được thiết kế theo phong cách thể thao hiện đại,
sử dụng nền đen phối xanh lime neon, lấy cảm hứng từ Pump App.

## 2. Link ứng dụng Expo Snack

- Tên ứng dụng: GPSApp
https://snack.expo.dev/@duyanhdepzai/gpsapp

## 3. Các chức năng chính

- Yêu cầu quyền truy cập vị trí thiết bị.
- Hiển thị vĩ độ và kinh độ hiện tại.
- Hiển thị độ chính xác và thời gian ghi nhận GPS.
- Bắt đầu và kết thúc hành trình.
- Theo dõi vị trí khi ứng dụng đang hoạt động.
- Tính tổng quãng đường di chuyển.
- Hiển thị thời gian và số điểm GPS thu được.
- Lưu lịch sử hành trình trên thiết bị.
- Khôi phục lịch sử khi mở lại ứng dụng.
- Sao chép thông tin hành trình vào Clipboard.
- Xử lý trường hợp từ chối quyền vị trí.
- Hiển thị thống kê hành trình cá nhân.

## 4. Công nghệ và API sử dụng

| Công nghệ / API | Công dụng |
|---|---|
| React Native | Xây dựng giao diện ứng dụng |
| Expo | Phát triển và chạy ứng dụng |
| expo-location | Truy cập và theo dõi vị trí GPS |
| AsyncStorage | Lưu và khôi phục lịch sử |
| AppState | Theo dõi trạng thái ứng dụng |
| Clipboard | Sao chép thông tin hành trình |
| Alert | Hiển thị thông báo |
| React Native SVG | Vẽ đồng hồ quãng đường |
| Ionicons | Hiển thị biểu tượng |

## 5. Cấu trúc thư mục

```text
Bt07/
├── App.js
├── package.json
├── Readme.md
├── components/
│   ├── Header.js
│   ├── DistanceCard.js
│   ├── LocationCard.js
│   ├── HistoryCard.js
│   └── BottomMenu.js
├── utils/
│   └── gps.js
└── images/
    ├── 01_QuyenViTri.png
    ├── 02_GiaoDienGPS.png
    ├── 03_BatDauHanhTrinh.png
    ├── 04_KetThucHanhTrinh.png
    ├── 05_LichSuHanhTrinh.png
    ├── 06_SaoChepHanhTrinh.png
    └── 07_TuChoiQuyen.png
```

## 6. Các Component trong ứng dụng

| Component | Chức năng |
|---|---|
| Header | Hiển thị thương hiệu PULSE và trạng thái quyền GPS |
| DistanceCard | Hiển thị quãng đường, thời gian và số điểm GPS |
| LocationCard | Hiển thị thông tin tọa độ hiện tại |
| HistoryCard | Hiển thị lịch sử và nút sao chép |
| BottomMenu | Điều hướng giữa GPS, Lịch sử và Cá nhân |
| App | Quản lý trạng thái và xử lý các chức năng chính |

## 7. Mã nguồn và hình ảnh minh chứng

### 7.1. Yêu cầu quyền truy cập vị trí

Sử dụng expo-location để yêu cầu quyền truy cập
vị trí khi ứng dụng được mở.

```javascript
const result =
  await Location.requestForegroundPermissionsAsync();

setPermission(result.granted);
```

![Yêu cầu quyền vị trí](images/01_QuyenViTri.png)

### 7.2. Hiển thị thông tin GPS

Lấy tọa độ hiện tại của thiết bị và cập nhật
giao diện thông qua state location.

```javascript
const current = await Location.getCurrentPositionAsync({
  accuracy: Location.Accuracy.High,
});

setLocation(current);
```

Component hiển thị thông tin:

```jsx
<LocationCard location={location} />
```

Thông tin bao gồm vĩ độ, kinh độ, độ chính xác
và thời gian ghi nhận.

![Giao diện GPS](images/02_GiaoDienGPS.png)

### 7.3. Bắt đầu và theo dõi hành trình

Khởi tạo dữ liệu hành trình khi người dùng
nhấn nút Bắt đầu.

```javascript
journeyRef.current = {
  startTime: Date.now(),
  distance: 0,
  points: 0,
};

previousRef.current = null;

setDistance(0);
setSeconds(0);
setPoints(0);
setTracking(true);
```

Theo dõi vị trí bằng watchPositionAsync:

```javascript
const watcher = await Location.watchPositionAsync(
  {
    accuracy: Location.Accuracy.High,
    timeInterval: 1000,
    distanceInterval: 2,
  },
  position => {
    // Cập nhật vị trí và xử lý hành trình.
    setLocation(position);
  }
);
```

Tính quãng đường giữa hai tọa độ:

```javascript
export function calculateDistance(a, b) {
  const R = 6371;
  const rad = value => (value * Math.PI) / 180;

  const dLat = rad(b.latitude - a.latitude);
  const dLon = rad(b.longitude - a.longitude);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.latitude)) *
    Math.cos(rad(b.latitude)) *
    Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.asin(
    Math.sqrt(Math.min(1, h))
  );
}
```

Ứng dụng sử dụng công thức Haversine để tính
khoảng cách giữa các tọa độ GPS theo đơn vị km.

Component hiển thị kết quả hành trình:

```jsx
<DistanceCard
  distance={distance}
  seconds={seconds}
  tracking={tracking}
  points={points}
  active={appStatus === 'active'}
/>
```

![Bắt đầu hành trình](images/03_BatDauHanhTrinh.png)

### 7.4. Kết thúc và lưu hành trình

Khi người dùng kết thúc hành trình, ứng dụng
lưu thông tin vào AsyncStorage.

```javascript
const newHistory = [
  newJourney,
  ...historyRef.current,
];

await AsyncStorage.setItem(
  STORAGE_KEY,
  JSON.stringify(newHistory)
);

historyRef.current = newHistory;

setHistory(newHistory);
setTracking(false);
```

Thông báo kết quả bằng Alert trên điện thoại
hoặc hộp thoại tương ứng trên Web.

![Kết thúc hành trình](images/04_KetThucHanhTrinh.png)

### 7.5. Hiển thị và khôi phục lịch sử

Đọc dữ liệu từ AsyncStorage khi mở ứng dụng.

```javascript
const data = await AsyncStorage.getItem(STORAGE_KEY);
const parsed = data ? JSON.parse(data) : [];

historyRef.current = parsed;
setHistory(parsed);
```

Hiển thị danh sách thông qua HistoryCard:

```jsx
<HistoryCard
  key={item.id}
  item={item}
  onCopy={copyJourney}
/>
```

Dữ liệu hành trình đã lưu vẫn được giữ lại
khi đóng và mở lại ứng dụng.

![Lịch sử hành trình](images/05_LichSuHanhTrinh.png)

### 7.6. Sao chép thông tin hành trình

Sử dụng Clipboard để sao chép nội dung hành trình.

```javascript
await Clipboard.setStringAsync(content);

notify(
  'Sao chép thành công',
  'Thông tin hành trình đã được lưu vào Clipboard.'
);
```

Thông tin sao chép bao gồm:

- Thời gian bắt đầu.
- Thời gian kết thúc.
- Tổng quãng đường.
- Thời gian hành trình.
- Số điểm GPS.

![Sao chép hành trình](images/06_SaoChepHanhTrinh.png)

### 7.7. Xử lý từ chối quyền vị trí

Khi người dùng từ chối cấp quyền, ứng dụng
hiển thị thông báo và hướng dẫn cấp quyền lại.

```javascript
if (!result.granted) {
  notify(
    'Chưa cấp quyền',
    'Vui lòng cho phép truy cập vị trí trong cài đặt thiết bị.'
  );

  return;
}
```

![Từ chối quyền vị trí](images/07_TuChoiQuyen.png)

### 7.8. Theo dõi trạng thái ứng dụng

Sử dụng AppState để xác định trạng thái hoạt động
của ứng dụng.

```javascript
const subscription = AppState.addEventListener(
  'change',
  nextState => {
    appStateRef.current = nextState;
    setAppStatus(nextState);
    previousRef.current = null;
  }
);

return () => {
  subscription.remove();
};
```

Ứng dụng chỉ theo dõi tọa độ khi ở trạng thái active
và hủy listener khi không còn sử dụng.

## 8. Thiết kế giao diện

- Chủ đề: PULSE TRACK.
- Phong cách: Thể thao hiện đại.
- Màu nền: #10120F.
- Màu chủ đạo: #D4FA52.
- Màu thẻ thông tin: #1D211B.
- Màu nút kết thúc: #FF8173.
- Đồng hồ quãng đường hình tròn.
- Các thẻ thông tin bo góc.
- Thanh điều hướng gồm GPS, Lịch sử và Cá nhân.

## 9. Hướng dẫn chạy ứng dụng

### Chạy trên Expo Snack

1. Truy cập https://snack.expo.dev/.
2. Mở dự án GPSApp.
3. Chọn nền tảng chạy ứng dụng.
4. Quét mã QR bằng Expo Go trên điện thoại.
5. Cho phép truy cập vị trí.
6. Bắt đầu kiểm thử các chức năng.

### Chạy trên máy tính

Sau khi tải mã nguồn và mở thư mục dự án:

```bash
npm install
npx expo start
```

Cài đặt thư viện nếu dự án chưa có đầy đủ:

```bash
npx expo install expo-location expo-clipboard
npx expo install @react-native-async-storage/async-storage
npx expo install react-native-svg @expo/vector-icons
```

Nên sử dụng điện thoại thật để kiểm thử GPS
và các chức năng liên quan đến vị trí.

## 10. Đối chiếu yêu cầu bài tập

| STT | Yêu cầu | Phần xử lý |
|---|---|---|
| 1 | Yêu cầu quyền vị trí | expo-location |
| 2 | Hiển thị tọa độ và thời gian | LocationCard |
| 3 | Bắt đầu và kết thúc hành trình | App.js |
| 4 | Theo dõi vị trí | watchPositionAsync |
| 5 | Tính tổng quãng đường | Công thức Haversine |
| 6 | Lưu lịch sử | AsyncStorage |
| 7 | Sao chép hành trình | Clipboard |
| 8 | Xử lý từ chối quyền | Alert |
| 9 | Theo dõi trạng thái ứng dụng | AppState |

## 11. Kết luận

Thông qua bài thực hành GPSApp, em đã vận dụng
các API của React Native để xây dựng ứng dụng
nhật ký hành trình GPS cá nhân.

Ứng dụng có giao diện thể thao hiện đại, dễ sử dụng,
hỗ trợ theo dõi vị trí, tính quãng đường, lưu lịch sử
và chia sẻ thông tin hành trình.

Bài thực hành giúp em hiểu rõ hơn cách quản lý state,
tổ chức component, sử dụng API thiết bị và lưu trữ
dữ liệu cục bộ trong React Native.

---

**PULSE TRACK – EVERY JOURNEY MATTERS**

**Bài 3 – Sử dụng các API | Bài tập 07 – GPSApp**
