# BÀI 4 – BT02: NOTEBOOKAPP

## NOTEBOOK X – PERSONAL WORKSPACE

### 1. Giới thiệu ứng dụng

NotebookApp là ứng dụng quản lý ghi chú cá nhân được xây dựng bằng React Native và Expo.

Ứng dụng được thiết kế theo phong cách Midnight Studio với nền đen Obsidian, tím điện và trắng bạc, mang lại giao diện hiện đại, chuyên nghiệp và dễ sử dụng.

**Slogan:** Think. Write. Create.

### 2. Link ứng dụng Expo

https://snack.expo.dev/@duyanhdepzai/notebookapp

### 3. Công nghệ sử dụng

- React Native.
- Expo SDK 56.
- JavaScript.
- Expo FileSystem.
- FlatList.
- React Hooks: useState, useEffect, useRef.
- StyleSheet và Alert.

### 4. Các chức năng chính

- Thêm, sửa, xóa và tìm kiếm ghi chú.
- Mỗi ghi chú gồm mã, tiêu đề, nội dung, danh mục và ngày cập nhật.
- Hiển thị danh sách bằng FlatList.
- Phân loại ghi chú theo 4 danh mục: Học tập, Công việc, Cá nhân và Ý tưởng.
- Thống kê số lượng ghi chú theo từng danh mục.
- Lưu dữ liệu vào tệp notes.json.
- Tự động đọc dữ liệu khi khởi động ứng dụng.
- Sao lưu dữ liệu vào backup.json.
- Khôi phục dữ liệu từ bản sao lưu.
- Xử lý trường hợp tệp không tồn tại hoặc dữ liệu JSON không hợp lệ.
- Hiển thị hộp thoại xác nhận trước khi xóa và khôi phục dữ liệu.

### 5. Cấu trúc mã nguồn

| File | Chức năng |
|---|---|
| App.js | Quản lý trạng thái và giao diện chính |
| theme.js | Quản lý màu sắc và danh mục |
| components/Header.js | Hiển thị tiêu đề ứng dụng |
| components/NoteCard.js | Hiển thị thông tin từng ghi chú |
| components/CategoryCard.js | Thống kê ghi chú theo danh mục |
| components/BottomNav.js | Thanh điều hướng |
| screens/EditorScreen.js | Thêm và chỉnh sửa ghi chú |
| screens/BackupScreen.js | Sao lưu và khôi phục dữ liệu |
| utils/storage.js | Đọc, ghi và kiểm tra dữ liệu JSON |
| package.json | Quản lý thư viện |

### 6. Các đoạn code chính

#### 6.1. Quản lý trạng thái

```javascript
const [notes, setNotes] = useState([]);
const [search, setSearch] = useState('');
const [category, setCategory] = useState('Tất cả');
const [tab, setTab] = useState('home');
```

#### 6.2. Đọc dữ liệu khi khởi động

```javascript
useEffect(() => {
  initialize();
}, []);
```

#### 6.3. Lưu dữ liệu vào notes.json

```javascript
export async function saveNotes(notes) {
  await writeFile('notes.json', notes);
}
```

#### 6.4. Hiển thị danh sách bằng FlatList

```javascript
<FlatList
  data={filteredNotes}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <NoteCard
      note={item}
      onEdit={() => editNote(item)}
      onDelete={() => handleDelete(item)}
    />
  )}
/>
```

#### 6.5. Thống kê theo danh mục

```javascript
const categoryCount = (name) =>
  notes.filter(
    (note) => note.category === name
  ).length;
```

#### 6.6. Tìm kiếm ghi chú

```javascript
const keyword = search.trim().toLowerCase();

const matchSearch =
  note.title.toLowerCase().includes(keyword) ||
  note.content.toLowerCase().includes(keyword) ||
  note.id.toLowerCase().includes(keyword) ||
  note.category.toLowerCase().includes(keyword);
```

#### 6.7. Sao lưu dữ liệu

```javascript
export async function backupNotes(notes) {
  await writeFile('backup.json', notes);
}
```

#### 6.8. Khôi phục dữ liệu

```javascript
export async function restoreNotes() {
  const data = await readFile('backup.json');

  if (data === null) {
    throw new Error('Chưa có bản sao lưu.');
  }

  await saveNotes(data);
  return data;
}
```

#### 6.9. Xử lý tệp không tồn tại

```javascript
export async function loadNotes() {
  const data = await readFile('notes.json');

  if (data === null) {
    await saveNotes([]);
    return [];
  }

  return data;
}
```

### 7. Hình ảnh minh chứng

#### Ảnh 01 – Giao diện chính

Hiển thị giao diện NOTEBOOK X, tổng số 10 ghi chú và thống kê theo từng danh mục.

![Giao diện chính](images/01_GiaoDien.png)

#### Ảnh 02 – Thêm ghi chú

Thêm ghi chú mới với tiêu đề, nội dung và danh mục.

![Thêm ghi chú](images/02_ThemGhiChu.png)

#### Ảnh 03 – Chỉnh sửa ghi chú

Cập nhật tiêu đề và nội dung của ghi chú đã tạo.

![Chỉnh sửa ghi chú](images/03_SuaGhiChu.png)

#### Ảnh 04 – Tìm kiếm ghi chú

Tìm kiếm ghi chú theo từ khóa Mobile Development.

![Tìm kiếm ghi chú](images/04_TimKiem.png)

#### Ảnh 05 – Xóa ghi chú

Xóa ghi chú đã chọn và cập nhật lại danh sách.

![Xóa ghi chú](images/05_XoaGhiChu.png)

#### Ảnh 06 – Sao lưu dữ liệu

Sao lưu 10 ghi chú vào tệp backup.json.

![Sao lưu dữ liệu](images/06_SaoLuu.png)

#### Ảnh 07 – Xóa toàn bộ dữ liệu

Danh sách hiện tại còn 0 ghi chú, bản sao lưu vẫn chứa 10 ghi chú.

![Xóa toàn bộ dữ liệu](images/07_XoaDuLieu.png)

#### Ảnh 08 – Khôi phục dữ liệu

Khôi phục 10 ghi chú từ tệp backup.json.

![Khôi phục dữ liệu](images/08_KhoiPhuc.png)

### 8. Kiểm thử ứng dụng

| STT | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| 1 | Tạo 10 ghi chú | Hiển thị đủ 10 ghi chú |
| 2 | Thêm ghi chú mới | Số lượng tăng lên 11 |
| 3 | Chỉnh sửa ghi chú | Nội dung được cập nhật |
| 4 | Tìm kiếm ghi chú | Hiển thị kết quả phù hợp |
| 5 | Xóa một ghi chú | Số lượng giảm còn 10 |
| 6 | Sao lưu dữ liệu | backup.json chứa 10 ghi chú |
| 7 | Xóa toàn bộ ghi chú | notes.json chứa danh sách rỗng |
| 8 | Khôi phục dữ liệu | Hiển thị lại 10 ghi chú |
| 9 | Đóng và mở lại ứng dụng | Dữ liệu đã lưu được đọc lại |
| 10 | Tệp không tồn tại | Tự động khởi tạo danh sách rỗng |
| 11 | Dữ liệu không hợp lệ | Hiển thị thông báo lỗi |

### 9. Kết luận

NotebookApp được xây dựng nhằm vận dụng kiến thức React Native, FlatList, Component và Expo FileSystem vào việc quản lý ghi chú cá nhân.

Ứng dụng hỗ trợ quản lý, tìm kiếm, phân loại, lưu trữ, sao lưu và khôi phục dữ liệu trên thiết bị. Giao diện được cá nhân hóa theo phong cách công nghệ hiện đại, đảm bảo tính trực quan và thuận tiện khi sử dụng.

---

**NOTEBOOK X — Think. Write. Create.**