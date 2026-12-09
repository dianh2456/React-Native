# BÀI 4 – BÀI TẬP 03: STUDENTAPP

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Lê Duy Anh
- Tên ứng dụng: StudentApp
- Chủ đề giao diện: NEON CAMPUS
- Công nghệ: React Native, Expo, SQLite
- Thư viện: expo-sqlite

## 2. Link ứng dụng Expo

https://snack.expo.dev/@duyanhdepzai/studentapp?platform=web

## 3. Giới thiệu ứng dụng

StudentApp là ứng dụng quản lý lớp học và sinh viên
sử dụng cơ sở dữ liệu SQLite.

Ứng dụng được thiết kế theo phong cách NEON CAMPUS
với nền xanh đen, màu xanh neon và giao diện
quản lý dữ liệu hiện đại.

Dữ liệu được lưu trữ trực tiếp trên thiết bị,
không cần kết nối máy chủ.

## 4. Chức năng

- Thêm, sửa, xóa và hiển thị danh sách lớp học.
- Thêm, sửa, xóa và hiển thị danh sách sinh viên.
- Tìm kiếm sinh viên theo mã hoặc họ tên.
- Lọc sinh viên theo lớp học.
- Sắp xếp sinh viên theo họ tên hoặc điểm.
- Thống kê số lượng sinh viên của từng lớp.
- Tính điểm trung bình của từng lớp.
- Kiểm tra dữ liệu đầu vào.
- Không cho phép trùng mã sinh viên.
- Xác nhận trước khi xóa dữ liệu.
- Sử dụng truy vấn SQL có tham số.
- Lưu trữ dữ liệu bằng SQLite.
- Khởi tạo dữ liệu mẫu gồm 3 lớp và 20 sinh viên.

## 5. Thiết kế cơ sở dữ liệu

### Bảng classes

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| id | INTEGER | Khóa chính |
| name | TEXT | Tên lớp |

### Bảng students

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| id | INTEGER | Khóa chính |
| class_id | INTEGER | Khóa ngoại |
| code | TEXT | Mã sinh viên |
| fullname | TEXT | Họ và tên |
| email | TEXT | Email |
| phone | TEXT | Số điện thoại |
| score | REAL | Điểm sinh viên |

### Quan hệ giữa hai bảng

- Một lớp học có nhiều sinh viên.
- Một sinh viên thuộc một lớp học.
- Quan hệ một – nhiều (1:N).
- Không cho phép xóa lớp đang có sinh viên.

## 6. Cấu trúc mã nguồn

    Bt03/
    ├── App.js
    ├── database.js
    ├── components.js
    ├── styles.js
    ├── package.json
    ├── Readme.md
    └── images/
        ├── 01.png
        ├── 02.png
        ├── 03.png
        ├── 04.png
        ├── 05.png
        ├── 06.png
        ├── 07.png
        ├── 08.png
        ├── 09.png
        └── 10.png

## 7. Các Component sử dụng

| Component | Chức năng |
|---|---|
| Header | Hiển thị tên ứng dụng và sinh viên |
| Dashboard | Hiển thị dữ liệu tổng quan |
| StudentCard | Hiển thị thông tin sinh viên |
| ClassCard | Hiển thị thông tin lớp học |
| StatisticsCard | Hiển thị thống kê từng lớp |
| Button | Nút thực hiện chức năng |
| Field | Ô nhập dữ liệu |
| Chip | Lọc, sắp xếp và chọn lớp |

## 8. Các đoạn code chính

### 8.1. Kết nối cơ sở dữ liệu SQLite

```javascript
import * as SQLite from 'expo-sqlite';

let dbPromise;

export function getDB() {
  if (!dbPromise) {
    dbPromise = SQLite.openDatabaseAsync(
      'neon_campus_v2.db'
    );
  }

  return dbPromise;
}
```

### 8.2. Tạo bảng classes và students

```sql
CREATE TABLE IF NOT EXISTS classes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE COLLATE NOCASE
);

CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  class_id INTEGER NOT NULL,
  code TEXT NOT NULL UNIQUE COLLATE NOCASE,
  fullname TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  score REAL NOT NULL CHECK(score BETWEEN 0 AND 10),
  FOREIGN KEY(class_id) REFERENCES classes(id)
  ON DELETE RESTRICT
);
```

### 8.3. Thêm sinh viên bằng truy vấn có tham số

```javascript
await db.runAsync(
  `INSERT INTO students
   (class_id, code, fullname, email, phone, score)
   VALUES (?, ?, ?, ?, ?, ?)`,
  student.class_id,
  student.code,
  student.fullname,
  student.email,
  student.phone,
  student.score
);
```

### 8.4. Kiểm tra trùng mã sinh viên

```javascript
const duplicate = await db.getFirstAsync(
  `SELECT id FROM students
   WHERE code = ? AND id != ?`,
  student.code,
  student.id || 0
);

if (duplicate) {
  throw new Error('Mã sinh viên đã tồn tại.');
}
```

### 8.5. Tìm kiếm và lọc sinh viên

```javascript
const search = `%${keyword.trim()}%`;

return db.getAllAsync(
  `SELECT s.*, c.name AS class_name
   FROM students s
   INNER JOIN classes c ON s.class_id = c.id
   WHERE (s.code LIKE ? OR s.fullname LIKE ?)
   AND (? = 0 OR s.class_id = ?)
   ORDER BY ${order}`,
  search,
  search,
  classId,
  classId
);
```

Biến order được lựa chọn từ danh sách kiểu sắp xếp
định nghĩa sẵn trong chương trình.

### 8.6. Thống kê số lượng và điểm trung bình

```sql
SELECT
  c.id,
  c.name,
  COUNT(s.id) AS total,
  COALESCE(AVG(s.score), 0) AS average
FROM classes c
LEFT JOIN students s ON c.id = s.class_id
GROUP BY c.id, c.name
ORDER BY c.name;
```

### 8.7. Khởi tạo và khôi phục dữ liệu

```javascript
const initialize = useCallback(async () => {
  try {
    setReady(false);
    setLoadError('');

    if (Platform.OS === 'web') {
      throw new Error(
        'Vui lòng mở ứng dụng bằng Expo Go.'
      );
    }

    await withTimeout(
      initializeDatabase(),
      15000
    );

    await withTimeout(
      loadGeneral(),
      10000
    );

    setReady(true);
  } catch (err) {
    setLoadError(err.message);
  }
}, [loadGeneral]);

useEffect(() => {
  initialize();
}, [initialize]);
```

### 8.8. Thay đổi giao diện Component

```javascript
card: {
  backgroundColor: '#132334',
  borderRadius: 17,
  padding: 15,
  marginBottom: 12,
  borderWidth: 1,
  borderColor: '#24394F'
},

score: {
  fontSize: 23,
  color: '#4DEBD0',
  fontWeight: '900'
},

button: {
  backgroundColor: '#4DEBD0',
  paddingVertical: 13,
  borderRadius: 11,
  alignItems: 'center',
  justifyContent: 'center'
}
```

## 9. Hình ảnh minh chứng

### Ảnh 01 – Giao diện chính

Hiển thị giao diện NEON CAMPUS với 3 lớp học
và 20 sinh viên mẫu.

<img src="images/01.png" width="320">

### Ảnh 02 – Thêm sinh viên

Thêm sinh viên mới và cập nhật tổng số sinh viên.

<img src="images/02.png" width="320">

### Ảnh 03 – Sửa sinh viên

Cập nhật thông tin và điểm số sinh viên.

<img src="images/03.png" width="320">

### Ảnh 04 – Xóa sinh viên

Hiển thị hộp thoại xác nhận trước khi xóa.

<img src="images/04.png" width="320">

### Ảnh 05 – Thêm và sửa lớp học

Thêm lớp CNTT18D và cập nhật thành CNTT18E.

<img src="images/05.png" width="320">

### Ảnh 06 – Xóa lớp học

Hiển thị hộp thoại xác nhận xóa lớp.

<img src="images/06.png" width="320">

### Ảnh 07 – Tìm kiếm sinh viên

Tìm kiếm sinh viên Nguyễn Lê Duy Anh theo họ tên.

<img src="images/07.png" width="320">

### Ảnh 08 – Lọc và sắp xếp

Lọc sinh viên theo lớp CNTT18A và sắp xếp
điểm từ cao xuống thấp.

<img src="images/08.png" width="320">

### Ảnh 09 – Kiểm tra trùng mã

Hiển thị thông báo lỗi khi nhập mã sinh viên
đã tồn tại.

<img src="images/09.png" width="320">

### Ảnh 10 – Thống kê và lưu trữ dữ liệu

Hiển thị số lượng sinh viên và điểm trung bình
từng lớp sau khi mở lại ứng dụng.

<img src="images/10.png" width="320">

## 10. Kiểm thử ứng dụng

| STT | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| 1 | Khởi tạo dữ liệu | Có 3 lớp và 20 sinh viên |
| 2 | Thêm sinh viên | Lưu được sinh viên mới |
| 3 | Sửa sinh viên | Cập nhật thông tin |
| 4 | Xóa sinh viên | Xóa sau khi xác nhận |
| 5 | Thêm lớp | Tạo được lớp mới |
| 6 | Sửa lớp | Cập nhật tên lớp |
| 7 | Xóa lớp trống | Xóa thành công |
| 8 | Xóa lớp có sinh viên | Từ chối xóa |
| 9 | Tìm kiếm sinh viên | Hiển thị đúng kết quả |
| 10 | Lọc theo lớp | Hiển thị đúng lớp |
| 11 | Sắp xếp sinh viên | Đúng thứ tự lựa chọn |
| 12 | Trùng mã sinh viên | Hiển thị lỗi |
| 13 | Nhập điểm không hợp lệ | Từ chối lưu |
| 14 | Thống kê từng lớp | Tính đúng số lượng và điểm TB |
| 15 | Khởi động lại ứng dụng | Dữ liệu được giữ nguyên |

## 11. Kết luận

StudentApp được xây dựng bằng React Native
và expo-sqlite, đáp ứng các chức năng quản lý
sinh viên và lớp học theo yêu cầu bài thực hành.

Ứng dụng có giao diện cá nhân hóa, tách riêng
module cơ sở dữ liệu, sử dụng truy vấn SQL
có tham số và hỗ trợ lưu trữ dữ liệu trên thiết bị.

---

**Designed by Nguyễn Lê Duy Anh**

**NEON CAMPUS – Student Management System**