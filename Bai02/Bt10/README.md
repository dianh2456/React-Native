# BÀI TẬP 10 – ỨNG DỤNG GIỎ HÀNG MINI VỚI REDUX

## 1. Giới thiệu ứng dụng

- Tên ứng dụng: ShoppingApp
- Chủ đề: SWEET STUDIO – Cửa hàng bánh ngọt
- Công nghệ: React Native, Expo, Redux Toolkit
- Môi trường phát triển: Expo Snack
- SDK: 56

ShoppingApp là ứng dụng mua sắm bánh ngọt gồm nhiều màn hình,
cho phép người dùng xem sản phẩm, thêm sản phẩm vào giỏ hàng,
thay đổi số lượng, xóa sản phẩm và thực hiện thanh toán giả lập.

Ứng dụng sử dụng Redux để quản lý trạng thái giỏ hàng chung
giữa các màn hình.

## 2. Link ứng dụng Expo

[Chạy ứng dụng ShoppingApp trên Expo Snack] https://snack.expo.dev/@duyanhdepzai/shoppingapp

## 3. Các chức năng chính

- Hiển thị danh sách 8 sản phẩm.
- Tìm kiếm sản phẩm theo tên.
- Xem thông tin chi tiết sản phẩm.
- Thêm sản phẩm vào giỏ hàng.
- Tăng và giảm số lượng sản phẩm.
- Xóa sản phẩm khỏi giỏ hàng.
- Tự động tính tổng số lượng.
- Tự động tính tổng tiền.
- Hiển thị số lượng trên biểu tượng giỏ hàng.
- Quản lý trạng thái giỏ hàng bằng Redux.
- Kiểm tra thông tin khách hàng khi thanh toán.
- Thanh toán giả lập.
- Hiển thị thông báo đặt hàng thành công.
- Làm trống giỏ hàng sau khi đặt hàng.

## 4. Công nghệ và thư viện sử dụng

| Công nghệ | Chức năng |
|---|---|
| React Native | Xây dựng giao diện ứng dụng |
| Expo Snack | Phát triển và chạy ứng dụng |
| Redux Toolkit | Quản lý trạng thái giỏ hàng |
| React Redux | Kết nối component với Redux Store |
| Redux | Quản lý dữ liệu dùng chung |
| StyleSheet | Thiết kế giao diện |

## 5. Cấu trúc thư mục

```text
Bt10/
├── App.js
├── theme.js
├── package.json
├── Readme.md
├── components/
│   ├── ProductCard.js
│   ├── ProductDetail.js
│   ├── CartItem.js
│   ├── CartBadge.js
│   └── CartSummary.js
├── data/
│   └── products.js
├── store/
│   └── cart.js
└── images/
    ├── 01_TrangChu.png
    ├── 02_DanhSach.png
    ├── 03_ChiTiet.png
    ├── 04_ThemGio.png
    ├── 05_TangSoLuong.png
    ├── 06_GiamSoLuong.png
    ├── 07_XoaSanPham.png
    ├── 08_ThanhToan.png
    ├── 09_ThanhCong.png
    └── 10_GioTrong.png
```

## 6. Danh sách sản phẩm

| STT | Tên sản phẩm | Giá bán |
|---|---|---:|
| 1 | Bánh kem dâu | 189.000 đ |
| 2 | Cupcake vani | 35.000 đ |
| 3 | Donut socola | 29.000 đ |
| 4 | Croissant bơ | 45.000 đ |
| 5 | Cookies socola | 39.000 đ |
| 6 | Pancake mật ong | 59.000 đ |
| 7 | Waffle kem sữa | 49.000 đ |
| 8 | Kem dâu tây | 42.000 đ |

Dữ liệu sản phẩm được lưu tại:

[data/products.js](./data/products.js)

## 7. Các component bắt buộc

### 7.1. ProductCard

Hiển thị hình minh họa, tên, loại sản phẩm, giá bán
và nút thêm sản phẩm vào giỏ hàng.

Sử dụng dispatch để gửi action addToCart đến Redux Store.

```javascript
const dispatch = useDispatch();

<TouchableOpacity
  onPress={() => dispatch(addToCart(product))}
>
  <Text>＋ Thêm giỏ hàng</Text>
</TouchableOpacity>
```

Mã nguồn:

[ProductCard.js](./components/ProductCard.js)

Hình ảnh:

![ProductCard](./images/02_DanhSach.png)

### 7.2. ProductDetail

Hiển thị thông tin chi tiết của sản phẩm gồm tên,
giá bán, hình minh họa và mô tả sản phẩm.

Người dùng có thể thêm sản phẩm vào giỏ hàng
ngay tại màn hình chi tiết.

```javascript
<Text>{product.name}</Text>

<Text>{money(product.price)}</Text>

<Text>{product.description}</Text>
```

Mã nguồn:

[ProductDetail.js](./components/ProductDetail.js)

Hình ảnh:

![ProductDetail](./images/03_ChiTiet.png)

### 7.3. CartItem

Hiển thị sản phẩm trong giỏ hàng, số lượng,
đơn giá và thành tiền.

Cho phép tăng, giảm và xóa sản phẩm bằng Redux.

```javascript
dispatch(increaseQuantity(item.id));

dispatch(decreaseQuantity(item.id));

dispatch(removeFromCart(item.id));
```

Tính thành tiền của từng sản phẩm:

```javascript
money(item.price * item.quantity)
```

Mã nguồn:

[CartItem.js](./components/CartItem.js)

Hình ảnh tăng số lượng:

![Tang so luong](./images/05_TangSoLuong.png)

Hình ảnh giảm số lượng:

![Giam so luong](./images/06_GiamSoLuong.png)

### 7.4. CartBadge

Hiển thị tổng số lượng sản phẩm trên biểu tượng
giỏ hàng.

Sử dụng useSelector để lấy dữ liệu từ Redux Store.

```javascript
const quantity = useSelector(selectTotalQuantity);
```

Hiển thị số lượng:

```javascript
<Text>
  {quantity > 99 ? '99+' : quantity}
</Text>
```

Khi dữ liệu giỏ hàng thay đổi, số lượng trên
biểu tượng giỏ hàng được cập nhật tự động.

Mã nguồn:

[CartBadge.js](./components/CartBadge.js)

Hình ảnh:

![CartBadge](./images/04_ThemGio.png)

### 7.5. CartSummary

Hiển thị tổng số lượng sản phẩm, tạm tính,
phí giao hàng và tổng tiền thanh toán.

```javascript
const quantity = useSelector(selectTotalQuantity);

const total = useSelector(selectTotalPrice);
```

Hiển thị tổng tiền:

```javascript
<Text>{money(total)}</Text>
```

Mã nguồn:

[CartSummary.js](./components/CartSummary.js)

Hình ảnh:

![CartSummary](./images/05_TangSoLuong.png)

## 8. Quản lý trạng thái bằng Redux

### 8.1. Khởi tạo Redux Store

Redux Store được sử dụng để lưu trữ dữ liệu
giỏ hàng chung giữa các màn hình.

```javascript
export const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
  },
});
```

### 8.2. Kết nối Redux với ứng dụng

Sử dụng Provider để cung cấp Redux Store
cho toàn bộ ứng dụng.

```javascript
export default function App() {
  return (
    <Provider store={store}>
      <ShoppingApp />
    </Provider>
  );
}
```

### 8.3. Thêm sản phẩm vào giỏ hàng

```javascript
addToCart: (state, action) => {
  const product = action.payload;

  const existing = state.items.find(
    (item) => item.id === product.id
  );

  if (existing) {
    existing.quantity += 1;
  } else {
    state.items.push({
      ...product,
      quantity: 1,
    });
  }
},
```

Nếu sản phẩm đã tồn tại trong giỏ hàng,
số lượng sẽ được tăng thêm 1.

Nếu sản phẩm chưa tồn tại, Redux sẽ thêm
sản phẩm mới với số lượng bằng 1.

### 8.4. Tăng số lượng sản phẩm

```javascript
increaseQuantity: (state, action) => {
  const item = state.items.find(
    (item) => item.id === action.payload
  );

  if (item) {
    item.quantity += 1;
  }
},
```

### 8.5. Giảm số lượng sản phẩm

```javascript
decreaseQuantity: (state, action) => {
  const item = state.items.find(
    (item) => item.id === action.payload
  );

  if (item && item.quantity > 1) {
    item.quantity -= 1;
  } else if (item) {
    state.items = state.items.filter(
      (item) => item.id !== action.payload
    );
  }
},
```

### 8.6. Xóa sản phẩm

```javascript
removeFromCart: (state, action) => {
  state.items = state.items.filter(
    (item) => item.id !== action.payload
  );
},
```

### 8.7. Tính tổng số lượng

```javascript
export const selectTotalQuantity = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.quantity,
    0
  );
```

### 8.8. Tính tổng tiền

```javascript
export const selectTotalPrice = (state) =>
  state.cart.items.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );
```

### 8.9. Làm trống giỏ hàng

```javascript
clearCart: (state) => {
  state.items = [];
},
```

Mã nguồn Redux đầy đủ:

[store/cart.js](./store/cart.js)

## 9. Chuyển đổi giữa các màn hình

Ứng dụng sử dụng useState để quản lý màn hình
đang hiển thị.

```javascript
const [screen, setScreen] = useState('home');
```

Ứng dụng gồm 5 màn hình:

- Home: Danh sách sản phẩm.
- Detail: Chi tiết sản phẩm.
- Cart: Giỏ hàng.
- Checkout: Thanh toán.
- Success: Đặt hàng thành công.

Ví dụ chuyển sang màn hình giỏ hàng:

```javascript
setScreen('cart');
```

Dữ liệu giỏ hàng được quản lý bằng Redux nên
không bị mất khi chuyển đổi giữa các màn hình.

## 10. Chức năng thanh toán giả lập

Người dùng nhập các thông tin:

- Họ và tên.
- Số điện thoại.
- Địa chỉ giao hàng.

Ứng dụng kiểm tra các trường không được bỏ trống
và số điện thoại phải gồm 10 chữ số.

```javascript
if (
  !customerName.trim() ||
  !phone.trim() ||
  !address.trim()
) {
  setError('Vui lòng nhập đầy đủ thông tin.');
  return;
}

if (!/^\d{10}$/.test(phone.trim())) {
  setError('Số điện thoại phải gồm 10 chữ số.');
  return;
}
```

Sau khi xác nhận đặt hàng thành công:

```javascript
setOrder(newOrder);

dispatch(clearCart());

setScreen('success');
```

Ứng dụng chỉ thực hiện thanh toán giả lập,
không phát sinh giao dịch thực tế.

## 11. Hình ảnh kết quả thực hiện

### Ảnh 01 – Giao diện trang chủ

Giao diện cửa hàng SWEET STUDIO với thanh tìm kiếm,
danh sách sản phẩm và biểu tượng giỏ hàng.

![Trang chu](./images/01_TrangChu.png)

### Ảnh 02 – Danh sách sản phẩm

Hiển thị danh sách 8 sản phẩm bánh ngọt
với tên, giá bán và nút thêm vào giỏ hàng.

![Danh sach san pham](./images/02_DanhSach.png)

### Ảnh 03 – Chi tiết sản phẩm

Hiển thị thông tin chi tiết bánh kem dâu,
giá bán và mô tả sản phẩm.

![Chi tiet san pham](./images/03_ChiTiet.png)

### Ảnh 04 – Thêm sản phẩm vào giỏ hàng

Sản phẩm được thêm vào Redux Store.
Biểu tượng giỏ hàng cập nhật số lượng.

![Them gio hang](./images/04_ThemGio.png)

### Ảnh 05 – Tăng số lượng sản phẩm

Khi nhấn nút cộng, số lượng và tổng tiền
được cập nhật tự động.

![Tang so luong](./images/05_TangSoLuong.png)

### Ảnh 06 – Giảm số lượng sản phẩm

Khi nhấn nút trừ, số lượng và tổng tiền
được tính toán lại.

![Giam so luong](./images/06_GiamSoLuong.png)

### Ảnh 07 – Xóa sản phẩm khỏi giỏ hàng

Sản phẩm được xóa khỏi Redux Store.
Giỏ hàng hiển thị trạng thái trống khi không còn sản phẩm.

![Xoa san pham](./images/07_XoaSanPham.png)

### Ảnh 08 – Màn hình thanh toán

Hiển thị biểu mẫu nhập thông tin khách hàng,
phương thức thanh toán COD và tổng tiền đơn hàng.

![Thanh toan](./images/08_ThanhToan.png)

### Ảnh 09 – Đặt hàng thành công

Hiển thị thông báo đặt hàng thành công,
mã đơn hàng, khách hàng, số lượng và tổng tiền.

![Dat hang thanh cong](./images/09_ThanhCong.png)

### Ảnh 10 – Giỏ hàng sau khi thanh toán

Redux làm trống giỏ hàng sau khi đặt hàng thành công.

![Gio hang trong](./images/10_GioTrong.png)

## 12. Kiểm thử ứng dụng

| STT | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| 1 | Mở ứng dụng | Hiển thị 8 sản phẩm |
| 2 | Chọn sản phẩm | Hiển thị chi tiết |
| 3 | Thêm bánh kem dâu | Số lượng bằng 1 |
| 4 | Tăng số lượng | Tổng tiền 378.000 đ |
| 5 | Giảm số lượng | Tổng tiền 189.000 đ |
| 6 | Xóa sản phẩm | Giỏ hàng trống |
| 7 | Chuyển đổi màn hình | Dữ liệu giỏ hàng được giữ nguyên |
| 8 | Nhập thông tin thanh toán | Hiển thị thông tin khách hàng |
| 9 | Xác nhận đặt hàng | Thông báo thành công |
| 10 | Mở lại giỏ hàng | Số lượng bằng 0 |

## 13. Hướng dẫn chạy ứng dụng

### Chạy trên Expo Snack

1. Truy cập đường dẫn Expo Snack ở mục 2.
2. Chọn Web, Android hoặc thiết bị tương thích.
3. Chạy ứng dụng.
4. Kiểm thử các chức năng mua sắm và thanh toán.

### Các thư viện cần thiết

```json
{
  "dependencies": {
    "react-redux": "^9.2.0",
    "@reduxjs/toolkit": "^2.8.2",
    "redux": "^5.0.1",
    "@expo/vector-icons": "^15.0.2",
    "react-native-paper": "4.9.2"
  }
}
```

## 14. Đối chiếu yêu cầu bài tập

- [x] Danh sách ít nhất 8 sản phẩm.
- [x] Màn hình chi tiết sản phẩm.
- [x] Thêm sản phẩm vào giỏ hàng.
- [x] Tăng số lượng sản phẩm.
- [x] Giảm số lượng sản phẩm.
- [x] Xóa sản phẩm khỏi giỏ hàng.
- [x] Tự động tính tổng số lượng.
- [x] Tự động tính tổng tiền.
- [x] Hiển thị số lượng trên biểu tượng giỏ hàng.
- [x] Sử dụng Redux quản lý trạng thái chung.
- [x] Màn hình thanh toán giả lập.
- [x] Thông báo đặt hàng thành công.
- [x] Component ProductCard.
- [x] Component ProductDetail.
- [x] Component CartItem.
- [x] Component CartBadge.
- [x] Component CartSummary.

## 15. Kết luận

Qua bài thực hành, ứng dụng ShoppingApp giúp hiểu rõ
cách xây dựng giao diện React Native nhiều màn hình,
tổ chức mã nguồn thành các component riêng biệt và
sử dụng Redux để quản lý trạng thái chung.

Ứng dụng đáp ứng các chức năng mua sắm, quản lý
giỏ hàng, tính toán tổng tiền và thanh toán giả lập
theo yêu cầu bài tập.

---

**SWEET STUDIO – SHOPPINGAPP**

**Bài 2 – Xây dựng giao diện ứng dụng với React Native**

**Bài tập 10 – Ứng dụng giỏ hàng mini với Redux**