# BÀI 02 – BÀI TẬP 01: MyApp_V2

## 1. Giới thiệu

MyApp_V2 – SNEAKER STUDIO là ứng dụng cửa hàng giày
thể thao được xây dựng bằng React Native.

Ứng dụng sử dụng giao diện nền tối kết hợp xanh neon,
được tổ chức thành các Component riêng biệt nhằm
dễ dàng quản lý và tái sử dụng mã nguồn.

## 2. Link ứng dụng Expo

https://snack.expo.dev/@duyanhdepzai/myapp_v2

## 3. Chức năng

- Hiển thị thông tin và hình ảnh sản phẩm.
- Cho phép lựa chọn kích thước giày.
- Tăng và giảm số lượng sản phẩm.
- Tự động cập nhật số lượng trên giỏ hàng.
- Tự động tính tổng tiền thanh toán.
- Hiển thị thông báo đặt hàng thành công.

## 4. Công nghệ sử dụng

- React Native.
- Expo Snack.
- JavaScript.
- useState.
- StyleSheet.
- Alert.
- Props.

## 5. Cấu trúc mã nguồn

```text
Bt01/
├── App.js
├── package.json
├── components/
│   ├── Header.js
│   ├── Main.js
│   └── Footer.js
├── images/
│   ├── 01.png
│   ├── 02.png
│   ├── 03.png
│   ├── 04.png
│   └── 05.png
└── Readme.md
```

## 6. Các Component

| Component | Chức năng |
|---|---|
| App | Quản lý trạng thái và kết hợp các Component |
| Header | Hiển thị thương hiệu và số lượng giỏ hàng |
| Main | Hiển thị sản phẩm, kích thước và số lượng |
| Footer | Hiển thị tổng tiền và nút đặt hàng |

## 7. Các đoạn code chính

### Quản lý trạng thái số lượng

```jsx
const [quantity, setQuantity] = useState(1);
```

### Tăng số lượng

```jsx
const increase = () => {
  setQuantity(prev => prev + 1);
};
```

### Giảm số lượng

```jsx
const decrease = () => {
  setQuantity(prev => Math.max(1, prev - 1));
};
```

### Truyền dữ liệu giữa các Component

```jsx
<Header quantity={quantity} />

<Main
  quantity={quantity}
  price={price}
  onIncrease={increase}
  onDecrease={decrease}
/>

<Footer
  total={quantity * price}
  onOrder={handleOrder}
/>
```

### Lựa chọn kích thước

```jsx
const [selectedSize, setSelectedSize] = useState(41);
```

### Tính tổng tiền

```jsx
quantity * price
```

## 8. Hình ảnh minh chứng

### Ảnh 01 – Giao diện tổng thể

![Giao diện tổng thể](images/01.png)

### Ảnh 02 – Mã nguồn Component Header

<img width="837" height="671" alt="02" src="https://github.com/user-attachments/assets/1a46c2c2-e27a-42c2-b87e-d35a3e344eaa" />


### Ảnh 03 – Mã nguồn Component Main

<img width="907" height="672" alt="03" src="https://github.com/user-attachments/assets/c2d638bd-0300-433c-98ad-0d5321262490" />


### Ảnh 04 – Mã nguồn Component Footer

<img width="939" height="678" alt="04" src="https://github.com/user-attachments/assets/c034eadc-329f-4dae-9230-b45d40d8f2e9" />


### Ảnh 05 – Giao diện sau khi thay đổi số lượng

<img width="1581" height="798" alt="05" src="https://github.com/user-attachments/assets/4da012e9-7f67-46cb-86f5-4b880eb8b6f6" />


## 9. Kết luận

Ứng dụng vận dụng các kiến thức về Component,
Props, State và xử lý sự kiện trong React Native.

Giao diện được chia thành các thành phần riêng biệt,
có khả năng tương tác và tự động cập nhật dữ liệu
khi người dùng thay đổi số lượng sản phẩm.
