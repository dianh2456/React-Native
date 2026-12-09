# BÀI 3 – BÀI TẬP 03: SCREENAPP

## 1. Giới thiệu ứng dụng

- **Tên ứng dụng:** ScreenApp
- **Chủ đề:** TECH ZONE – ICE TECHNOLOGY EDITION
- **Sinh viên thực hiện:** Nguyễn Lê Duy Anh
- **Công nghệ:** React Native, Expo Snack
- **Giao diện:** Xanh băng kết hợp trắng bạc.

ScreenApp là ứng dụng giới thiệu sáu sản phẩm công nghệ, có khả năng tự động thay đổi bố cục theo kích thước vùng hiển thị. Ứng dụng sử dụng Responsive Design để phù hợp với điện thoại, máy tính bảng và máy tính.

## 2. Link ứng dụng Expo Snack

https://snack.expo.dev/@duyanhdepzai/screenapp

## 3. Các chức năng của ứng dụng

- Hiển thị chiều rộng và chiều cao vùng hiển thị.
- Xác định màn hình đang ở chế độ ngang hoặc dọc.
- Hiển thị danh sách sáu sản phẩm công nghệ.
- Hiển thị một cột khi màn hình hẹp.
- Hiển thị hai hoặc ba cột khi màn hình rộng.
- Tự động cập nhật giao diện khi kích thước cửa sổ thay đổi.
- Tách thẻ sản phẩm thành Component riêng.
- Thiết kế giao diện cá nhân hóa theo chủ đề Ice Technology.

## 4. Cấu trúc mã nguồn

```text
Bt03/
├── App.js
├── components/
│   ├── Header.js
│   ├── ScreenInfo.js
│   ├── ProductCard.js
│   └── Footer.js
├── data/
│   └── products.js
├── images/
│   ├── 01_GiaoDienChinh.png
│   ├── 02_ThongSoManHinh.png
│   ├── 03_CheDoDoc.png
│   ├── 04_CheDoNgang.png
│   ├── 05_BoCuc1Cot.png
│   ├── 06_BoCuc2Cot.png
│   ├── 07_BoCuc3Cot.png
│   ├── 08_TuDongCapNhat.png
│   ├── 09_ProductCard.png
│   └── 10_CauTrucMaNguon.png
└── Readme.md
```

## 5. Các Component sử dụng

| Component | Chức năng |
|---|---|
| Header | Hiển thị tên ứng dụng, biểu tượng và tên sinh viên |
| ScreenInfo | Hiển thị kích thước, hướng màn hình và số cột |
| ProductCard | Hiển thị thông tin từng sản phẩm |
| Footer | Hiển thị thông tin sinh viên và bài tập |
| App | Quản lý bố cục và kết nối các Component |
| products.js | Lưu dữ liệu của sáu sản phẩm |

## 6. Các đoạn mã nguồn quan trọng

### 6.1. Lấy kích thước vùng hiển thị

```javascript
const { width, height } = useWindowDimensions();
```

Hook `useWindowDimensions()` giúp lấy chiều rộng và chiều cao hiện tại của vùng hiển thị, đồng thời tự động cập nhật khi kích thước thay đổi.

### 6.2. Xác định hướng màn hình

```javascript
const orientation =
  width > height ? 'Ngang' : 'Dọc';
```

Nếu chiều rộng lớn hơn chiều cao, ứng dụng hiển thị chế độ Ngang. Ngược lại, ứng dụng hiển thị chế độ Dọc.

### 6.3. Xác định số cột sản phẩm

```javascript
const columns =
  width < 500 ? 1 : width < 900 ? 2 : 3;
```

Quy tắc thay đổi bố cục:

| Chiều rộng vùng hiển thị | Số cột |
|---|---|
| Dưới 500 | 1 cột |
| Từ 500 đến dưới 900 | 2 cột |
| Từ 900 trở lên | 3 cột |

### 6.4. Tính chiều rộng của mỗi thẻ sản phẩm

```javascript
const spacing = 12;
const padding = 16;

const cardWidth =
  (width -
    padding * 2 -
    spacing * (columns - 1)) /
  columns;
```

Chiều rộng mỗi thẻ được tính toán dựa trên kích thước vùng hiển thị, số cột, khoảng cách giữa các thẻ và khoảng cách lề.

### 6.5. Xây dựng Component ProductCard

```javascript
export default function ProductCard({
  product,
  cardWidth,
}) {
  return (
    <View
      style={[
        styles.card,
        { width: cardWidth },
      ]}
    >
      <View style={styles.imageBox}>
        <Text style={styles.productIcon}>
          {product.icon}
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.name}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          {product.price}
        </Text>
      </View>
    </View>
  );
}
```

Component ProductCard nhận dữ liệu thông qua props, giúp tái sử dụng mã nguồn cho nhiều sản phẩm khác nhau.

### 6.6. Hiển thị danh sách sản phẩm

```javascript
<View style={styles.productGrid}>
  {products.map((product, index) => (
    <View
      key={product.id}
      style={{
        marginRight:
          (index + 1) % columns === 0
            ? 0
            : spacing,
      }}
    >
      <ProductCard
        product={product}
        cardWidth={cardWidth}
      />
    </View>
  ))}
</View>
```

Sử dụng phương thức `map()` để duyệt danh sách và hiển thị đầy đủ sáu sản phẩm.

### 6.7. Thiết lập bố cục Responsive

```javascript
productGrid: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
},
```

Thuộc tính `flexWrap` cho phép các thẻ sản phẩm tự động xuống hàng khi không đủ chiều rộng.

## 7. Hình ảnh minh chứng

### Ảnh 01 – Giao diện chính
<img width="1569" height="796" alt="01_GiaoDienChinh" src="https://github.com/user-attachments/assets/1a80fa8d-1bae-4b84-8a0f-d6804746fa56" />

Giao diện ứng dụng TECH ZONE sử dụng màu xanh băng và trắng bạc, hiển thị thông tin sinh viên và danh sách sản phẩm.



### Ảnh 02 – Thông số màn hình

Hiển thị chiều rộng, chiều cao, hướng màn hình và số cột hiện tại.

![Thông số màn hình](images/02_ThongSoManHinh.png)

### Ảnh 03 – Chế độ màn hình dọc

Ứng dụng xác định chế độ Dọc khi chiều rộng nhỏ hơn chiều cao.

![Chế độ dọc](images/03_CheDoDoc.png)

### Ảnh 04 – Chế độ màn hình ngang

Ứng dụng xác định chế độ Ngang khi chiều rộng lớn hơn chiều cao.

![Chế độ ngang](images/04_CheDoNgang.png)

### Ảnh 05 – Bố cục một cột

Các thẻ sản phẩm được xếp thành một cột khi chiều rộng dưới 500.

![Bố cục một cột](images/05_BoCuc1Cot.png)

### Ảnh 06 – Bố cục hai cột

Danh sách sản phẩm được hiển thị thành hai cột khi chiều rộng từ 500 đến dưới 900.

![Bố cục hai cột](images/06_BoCuc2Cot.png)

### Ảnh 07 – Bố cục ba cột

Danh sách sáu sản phẩm được sắp xếp thành ba cột khi chiều rộng từ 900 trở lên.

![Bố cục ba cột](images/07_BoCuc3Cot.png)

### Ảnh 08 – Tự động cập nhật giao diện

Thông số màn hình và bố cục sản phẩm tự động thay đổi khi điều chỉnh kích thước cửa sổ.

![Tự động cập nhật](images/08_TuDongCapNhat.png)

### Ảnh 09 – Component ProductCard

Mã nguồn Component ProductCard được tách riêng để hiển thị thông tin từng sản phẩm.

![Component ProductCard](images/09_ProductCard.png)

### Ảnh 10 – Cấu trúc mã nguồn

Mã nguồn ứng dụng được tổ chức thành các Component và thư mục dữ liệu riêng biệt.
<img width="216" height="735" alt="10_CauTrucMaNguon" src="https://github.com/user-attachments/assets/147a44a6-35f7-427b-a35f-06865d396059" />



## 8. Hướng dẫn chạy ứng dụng

1. Truy cập https://snack.expo.dev/.
2. Mở liên kết ứng dụng ScreenApp.
3. Chọn Web, Android hoặc iOS.
4. Điều chỉnh kích thước vùng hiển thị hoặc xoay thiết bị.
5. Quan sát sự thay đổi của thông số màn hình và bố cục sản phẩm.

Ứng dụng sử dụng các API có sẵn trong React Native, không yêu cầu cài đặt thêm thư viện bên ngoài.

## 9. Bảng đối chiếu yêu cầu

| STT | Yêu cầu | Nội dung triển khai |
|---|---|---|
| 1 | Hiển thị chiều rộng và chiều cao | useWindowDimensions |
| 2 | Xác định màn hình ngang hoặc dọc | orientation |
| 3 | Hiển thị sáu sản phẩm | products.js |
| 4 | Hiển thị một cột khi màn hình hẹp | columns = 1 |
| 5 | Hiển thị hai hoặc ba cột khi màn hình rộng | columns = 2 hoặc 3 |
| 6 | Tự động cập nhật giao diện | useWindowDimensions |
| 7 | Tách Component sản phẩm | ProductCard.js |

## 10. Kết luận

Thông qua bài thực hành ScreenApp, em hiểu được cách sử dụng API lấy kích thước màn hình trong React Native, cách xác định hướng hiển thị và xây dựng giao diện Responsive.

Ứng dụng được thiết kế theo chủ đề TECH ZONE với màu xanh băng và trắng bạc, tổ chức mã nguồn thành các Component riêng biệt để dễ quản lý, tái sử dụng và phát triển.

---

**Sinh viên thực hiện: Nguyễn Lê Duy Anh**

**Bài 3 – BT03 | React Native | ScreenApp**
