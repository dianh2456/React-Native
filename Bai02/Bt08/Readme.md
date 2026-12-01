
# BÀI TẬP 08 – TRAVELLINGAPP

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Mã sinh viên: CD-CNTT18A03
- Lớp: CD-CNTT18A
- Môn học: Lập trình React Native
- Bài 2: Xây dựng giao diện ứng dụng với React Native
- Tên ứng dụng: TravellingApp

## 2. Link ứng dụng Expo

[TravellingApp](https://snack.expo.dev/@duyanhdepzai/travellingapp)

## 3. Mục tiêu bài tập

Xây dựng ứng dụng du lịch có nhiều khu vực chức năng,
kết hợp Tab Navigation, Drawer Navigation và Stack Navigation
để tạo hệ thống điều hướng nhất quán.

Ứng dụng giúp người dùng khám phá các địa điểm du lịch,
xem thông tin chi tiết và lưu địa điểm yêu thích.

## 4. Các chức năng của ứng dụng

- Hiển thị trang chủ với banner du lịch.
- Hiển thị danh sách 6 địa điểm du lịch.
- Phân loại địa điểm theo danh mục.
- Xem thông tin chi tiết địa điểm.
- Thêm và xóa địa điểm yêu thích.
- Hiển thị số lượng địa điểm yêu thích.
- Hiển thị thông tin cá nhân.
- Chuyển đổi giữa các màn hình bằng Tab Navigation.
- Mở menu bằng Drawer Navigation.
- Hiển thị các trang Giới thiệu, Cài đặt và Liên hệ.
- Mở trang chi tiết bằng Stack Navigation.

## 5. Danh sách địa điểm du lịch

| STT | Địa điểm | Khu vực | Danh mục |
| --- | --- | --- | --- |
| 1 | Nha Trang | Khánh Hòa | Biển |
| 2 | Đà Lạt | Lâm Đồng | Núi |
| 3 | Hội An | Đà Nẵng | Thành phố |
| 4 | Đà Nẵng | Đà Nẵng | Thành phố |
| 5 | Phú Quốc | An Giang | Biển |
| 6 | Hạ Long | Quảng Ninh | Biển |

## 6. Các component

| Component | Chức năng |
| --- | --- |
| TravelHeader | Hiển thị tiêu đề, nút menu và banner du lịch |
| DestinationCard | Hiển thị hình ảnh và thông tin địa điểm |
| CategoryList | Phân loại và lọc địa điểm du lịch |
| FavoriteCard | Hiển thị địa điểm yêu thích |
| ProfileInfo | Hiển thị thông tin cá nhân |

## 7. Các màn hình

| Màn hình | Chức năng |
| --- | --- |
| HomeScreen | Trang chủ và danh sách địa điểm |
| FavoriteScreen | Danh sách địa điểm yêu thích |
| ProfileScreen | Thông tin cá nhân |
| DetailScreen | Thông tin chi tiết địa điểm |
| OtherScreen | Giới thiệu, Cài đặt và Liên hệ |

## 8. Kỹ thuật sử dụng

- React Native.
- Expo.
- Tab Navigation.
- Drawer Navigation.
- Stack Navigation.
- FlatList.
- Flexbox.
- StyleSheet.
- useState.
- createContext và useContext.
- TouchableOpacity.
- Image và ImageBackground.
- ScrollView.
- Ionicons.

## 9. Hướng dẫn chạy ứng dụng

### 9.1. Cài đặt thư viện

```bash
npm install
```

### 9.2. Cập nhật thư viện tương thích

```bash
npx expo install --fix
```

### 9.3. Kiểm tra cấu hình

```bash
npx expo-doctor@latest
```

### 9.4. Khởi động ứng dụng

```bash
npx expo start --tunnel --clear
```

Sử dụng Expo Go trên điện thoại để quét mã QR
và trải nghiệm ứng dụng.

## 10. Hình ảnh mã nguồn

### 10.1. Mã nguồn App.js

Kết hợp Tab Navigation, Drawer Navigation,
Stack Navigation và quản lý danh sách yêu thích.

![App](images/01_App.png)

### 10.2. Component TravelHeader

Hiển thị tiêu đề ứng dụng, nút mở menu
và banner du lịch nổi bật.

![TravelHeader](images/02_TravelHeader.png)

### 10.3. Component DestinationCard

Hiển thị hình ảnh, tên địa điểm, vị trí,
đánh giá và nút yêu thích.

![DestinationCard](images/03_DestinationCard.png)

### 10.4. Component CategoryList

Hiển thị các danh mục và hỗ trợ lọc địa điểm.

![CategoryList](images/04_CategoryList.png)

### 10.5. Component FavoriteCard

Hiển thị thông tin các địa điểm đã được
thêm vào danh sách yêu thích.

![FavoriteCard](images/05_FavoriteCard.png)

### 10.6. Component ProfileInfo

Hiển thị họ tên, mã sinh viên, lớp
và sở thích cá nhân.

![ProfileInfo](images/06_ProfileInfo.png)

## 11. Hình ảnh giao diện ứng dụng

### 11.1. Giao diện trang chủ

Hiển thị banner du lịch, danh mục,
địa điểm nổi bật và thanh Tab Navigation.

![TrangChu](images/07_TrangChu.png)

### 11.2. Danh sách địa điểm du lịch

Sử dụng FlatList để hiển thị danh sách
6 địa điểm du lịch.

![DanhSachDiaDiem](images/08_DanhSachDiaDiem.png)

### 11.3. Danh sách yêu thích

Hiển thị các địa điểm đã được người dùng lưu.
Cho phép bỏ địa điểm khỏi danh sách yêu thích.

![YeuThich](images/09_YeuThich.png)

### 11.4. Giao diện cá nhân

Hiển thị đầy đủ thông tin sinh viên.

![CaNhan](images/10_CaNhan.png)

### 11.5. Chi tiết địa điểm

Sử dụng Stack Navigation để mở màn hình chi tiết
khi người dùng nhấn vào địa điểm du lịch.

![ChiTiet](images/11_ChiTiet.png)

### 11.6. Drawer Navigation

Hiển thị menu điều hướng gồm Trang chính,
Giới thiệu, Cài đặt và Liên hệ.

![Drawer](images/12_Drawer.png)

### 11.7. Giao diện giới thiệu

Hiển thị thông tin và mục đích của ứng dụng.

![GioiThieu](images/13_GioiThieu.png)

### 11.8. Giao diện cài đặt

Hiển thị công tắc thông báo minh họa,
ngôn ngữ và phiên bản ứng dụng.

![CaiDat](images/14_CaiDat.png)

### 11.9. Giao diện liên hệ

Hiển thị thông tin sinh viên thực hiện bài tập.

![LienHe](images/15_LienHe.png)

## 12. Kết quả thực hiện

Ứng dụng TravellingApp được xây dựng với các nội dung:

- Ba màn hình chính: Trang chủ, Yêu thích và Cá nhân.
- Ba màn hình phụ: Giới thiệu, Cài đặt và Liên hệ.
- Màn hình chi tiết địa điểm du lịch.
- Danh sách 6 địa điểm du lịch.
- Đầy đủ 5 component theo yêu cầu.
- Kết hợp Tab Navigation, Drawer Navigation
  và Stack Navigation.
- Sử dụng FlatList và Flexbox để xây dựng giao diện.
- Hỗ trợ chạy ứng dụng trên điện thoại thông qua Expo Go.

## 13. Kết luận

Qua bài thực hành, sinh viên hiểu được cách tổ chức
ứng dụng React Native có nhiều màn hình, xây dựng
các component riêng biệt, quản lý trạng thái
và kết hợp nhiều kiểu điều hướng trong cùng một ứng dụng.

