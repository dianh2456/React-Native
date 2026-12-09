import React, {
  useState,
  useEffect,
  useCallback
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Modal,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

import {
  initDB,
  getStudents,
  getClasses,
  saveStudent,
  deleteStudent,
  saveClass,
  deleteClass,
  getStatistics,
  getOverview
} from './database';

import {
  Header,
  Dashboard,
  StudentCard,
  ClassCard,
  StatisticsCard,
  Button,
  Field,
  Chip
} from './components';

import { styles } from './styles';

const emptyStudent = {
  id: null,
  code: '',
  fullname: '',
  email: '',
  phone: '',
  score: '',
  class_id: 0
};

export default function App() {
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState('');

  const [tab, setTab] = useState('students');

  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [statistics, setStatistics] = useState([]);

  const [overview, setOverview] = useState({
    students: 0,
    classes: 0,
    average: 0
  });

  const [keyword, setKeyword] = useState('');
  const [classId, setClassId] = useState(0);
  const [sort, setSort] = useState('name');

  const [modal, setModal] = useState(null);

  const [studentForm, setStudentForm] =
    useState(emptyStudent);

  const [classForm, setClassForm] = useState({
    id: null,
    name: ''
  });

  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [revision, setRevision] = useState(0);

  // Đọc dữ liệu tổng quan
  const loadGeneral = useCallback(async () => {
    const [
      classData,
      statsData,
      overviewData
    ] = await Promise.all([
      getClasses(),
      getStatistics(),
      getOverview()
    ]);

    setClasses(classData);
    setStatistics(statsData);
    setOverview(overviewData);
  }, []);

  // Khởi tạo SQLite
  const initialize = useCallback(async () => {
    try {
      setReady(false);
      setLoadError('');

      await initDB();
      await loadGeneral();

      setReady(true);
    } catch (err) {
      setLoadError(err.message);
    }
  }, [loadGeneral]);

  // Đã sửa cảnh báo dependency của useEffect
  useEffect(() => {
    initialize();
  }, [initialize]);

  // Tự động cập nhật danh sách sinh viên
  useEffect(() => {
    if (!ready) return;

    let active = true;

    getStudents(keyword, classId, sort)
      .then(data => {
        if (active) {
          setStudents(data);
        }
      })
      .catch(err => {
        if (active) {
          Alert.alert(
            'Lỗi truy vấn',
            err.message
          );
        }
      });

    return () => {
      active = false;
    };
  }, [
    ready,
    keyword,
    classId,
    sort,
    revision
  ]);

  // Làm mới dữ liệu
  async function refresh() {
    await loadGeneral();
    setRevision(old => old + 1);
  }

  // Mở form thêm hoặc sửa sinh viên
  function openStudent(student = null) {
    if (!student && classes.length === 0) {
      Alert.alert(
        'Chưa có lớp học',
        'Hãy tạo lớp học trước khi thêm sinh viên.'
      );

      return;
    }

    setError('');

    if (student) {
      setStudentForm({
        id: student.id,
        code: student.code,
        fullname: student.fullname,
        email: student.email,
        phone: student.phone,
        score: String(student.score),
        class_id: student.class_id
      });
    } else {
      setStudentForm({
        ...emptyStudent,
        class_id: classes[0]?.id || 0
      });
    }

    setModal('student');
  }

  // Mở form thêm hoặc sửa lớp học
  function openClass(item = null) {
    setError('');

    setClassForm({
      id: item?.id || null,
      name: item?.name || ''
    });

    setModal('class');
  }

  // Đóng hộp thoại
  function closeModal() {
    if (saving) return;

    setModal(null);
    setError('');
  }

  // Cập nhật dữ liệu form sinh viên
  function changeStudent(key, value) {
    setStudentForm(old => ({
      ...old,
      [key]: value
    }));

    setError('');
  }

  // Kiểm tra và lưu sinh viên
  async function handleSaveStudent() {
    if (saving) return;

    const code = studentForm.code
      .trim()
      .toUpperCase();

    const fullname = studentForm.fullname.trim();
    const email = studentForm.email.trim();
    const phone = studentForm.phone.trim();

    const scoreText = studentForm.score
      .trim()
      .replace(',', '.');

    const score = Number(scoreText);

    if (
      !code ||
      !fullname ||
      !email ||
      !phone ||
      !scoreText
    ) {
      setError(
        'Vui lòng nhập đầy đủ thông tin.'
      );
      return;
    }

    if (!/^[A-Z0-9_-]{1,20}$/.test(code)) {
      setError(
        'Mã sinh viên không hợp lệ.'
      );
      return;
    }

    if (fullname.length < 2) {
      setError(
        'Họ tên phải có ít nhất 2 ký tự.'
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Email không hợp lệ.');
      return;
    }

    if (!/^\d{10,11}$/.test(phone)) {
      setError(
        'Số điện thoại phải có 10 hoặc 11 chữ số.'
      );
      return;
    }

    if (
      !/^\d+(\.\d+)?$/.test(scoreText) ||
      !Number.isFinite(score) ||
      score < 0 ||
      score > 10
    ) {
      setError(
        'Điểm phải là số từ 0 đến 10.'
      );
      return;
    }

    if (
      !classes.some(
        c => c.id === studentForm.class_id
      )
    ) {
      setError(
        'Vui lòng chọn lớp học hợp lệ.'
      );
      return;
    }

    try {
      setSaving(true);

      const editing = Boolean(studentForm.id);

      await saveStudent({
        id: studentForm.id,
        code,
        fullname,
        email,
        phone,
        score,
        class_id: studentForm.class_id
      });

      setKeyword(code);
      setClassId(0);

      await refresh();

      setModal(null);
      setError('');

      Alert.alert(
        'Thành công',
        editing
          ? 'Đã cập nhật sinh viên.'
          : 'Đã thêm sinh viên mới.'
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // Kiểm tra và lưu lớp học
  async function handleSaveClass() {
    if (saving) return;

    const name = classForm.name.trim();

    if (!name) {
      setError('Vui lòng nhập tên lớp.');
      return;
    }

    if (name.length > 50) {
      setError(
        'Tên lớp không được vượt quá 50 ký tự.'
      );
      return;
    }

    try {
      setSaving(true);

      const editing = Boolean(classForm.id);

      await saveClass(classForm.id, name);
      await refresh();

      setModal(null);
      setError('');

      Alert.alert(
        'Thành công',
        editing
          ? 'Đã cập nhật lớp học.'
          : 'Đã thêm lớp học mới.'
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // Xác nhận xóa sinh viên
  function confirmDeleteStudent(student) {
    Alert.alert(
      'Xác nhận xóa',
      `Bạn có muốn xóa sinh viên ${student.fullname}?`,
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel'
        },
        {
          text: 'Đồng ý',
          style: 'destructive',

          onPress: async () => {
            try {
              await deleteStudent(student.id);

              setKeyword('');

              await refresh();

              Alert.alert(
                'Thành công',
                'Đã xóa sinh viên.'
              );
            } catch (err) {
              Alert.alert(
                'Lỗi',
                err.message
              );
            }
          }
        }
      ]
    );
  }

  // Xác nhận xóa lớp học
  function confirmDeleteClass(item) {
    Alert.alert(
      'Xác nhận xóa',
      `Bạn có muốn xóa lớp ${item.name}?`,
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel'
        },
        {
          text: 'Đồng ý',
          style: 'destructive',

          onPress: async () => {
            try {
              await deleteClass(item.id);

              if (classId === item.id) {
                setClassId(0);
              }

              await refresh();

              Alert.alert(
                'Thành công',
                'Đã xóa lớp học.'
              );
            } catch (err) {
              Alert.alert(
                'Không thể xóa',
                err.message
              );
            }
          }
        }
      ]
    );
  }

  // Danh sách tab
  const tabs = [
    {
      id: 'students',
      label: 'Sinh viên'
    },
    {
      id: 'classes',
      label: 'Lớp học'
    },
    {
      id: 'stats',
      label: 'Thống kê'
    }
  ];

  // Các lựa chọn sắp xếp
  const sortOptions = [
    {
      id: 'name',
      label: 'Họ tên A-Z'
    },
    {
      id: 'scoreDesc',
      label: 'Điểm cao nhất'
    },
    {
      id: 'scoreAsc',
      label: 'Điểm thấp nhất'
    }
  ];

  // Màn hình khởi tạo
  if (!ready) {
    return (
      <View style={styles.center}>
        <StatusBar
          barStyle="light-content"
          backgroundColor="#09121F"
        />

        <Text style={styles.brand}>
          NEON CAMPUS
        </Text>

        <Text style={styles.subtitle}>
          Nguyễn Lê Duy Anh
        </Text>

        {loadError ? (
          <>
            <Text style={styles.loadingText}>
              {loadError}
            </Text>

            <View style={{ marginTop: 20 }}>
              <Button
                title="Thử lại"
                onPress={initialize}
              />
            </View>
          </>
        ) : (
          <>
            <ActivityIndicator
              size="large"
              color="#4DEBD0"
              style={{ marginTop: 25 }}
            />

            <Text style={styles.loadingText}>
              Đang khởi tạo cơ sở dữ liệu SQLite...
            </Text>
          </>
        )}
      </View>
    );
  }

  // Giao diện chính
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#09121F"
      />

      <View style={styles.container}>
        <Header />

        <Dashboard overview={overview} />

        {/* Thanh điều hướng */}

        <View style={styles.tabs}>
          {tabs.map(item => (
            <TouchableOpacity
              key={item.id}
              onPress={() => setTab(item.id)}
              style={[
                styles.tab,
                tab === item.id && styles.tabActive
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  tab === item.id &&
                    styles.tabTextActive
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Màn hình sinh viên */}

        {tab === 'students' && (
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>
              Quản lý sinh viên
            </Text>

            <Text style={styles.sectionSubtitle}>
              STUDENT DIRECTORY / DATABASE 01
            </Text>

            <TextInput
              style={styles.input}
              value={keyword}
              onChangeText={setKeyword}
              placeholder="Tìm mã hoặc họ tên sinh viên..."
              placeholderTextColor="#64758B"
              autoCapitalize="none"
            />

            <Text style={styles.filterLabel}>
              LỌC THEO LỚP
            </Text>

            <View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                <Chip
                  title="Tất cả"
                  active={classId === 0}
                  onPress={() => setClassId(0)}
                />

                {classes.map(item => (
                  <Chip
                    key={item.id}
                    title={item.name}
                    active={classId === item.id}
                    onPress={() => setClassId(item.id)}
                  />
                ))}
              </ScrollView>
            </View>

            <Text style={styles.filterLabel}>
              SẮP XẾP
            </Text>

            <View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                {sortOptions.map(item => (
                  <Chip
                    key={item.id}
                    title={item.label}
                    active={sort === item.id}
                    onPress={() => setSort(item.id)}
                  />
                ))}
              </ScrollView>
            </View>

            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <Text style={styles.countText}>
                Tìm thấy {students.length} sinh viên
              </Text>

              {!!keyword && (
                <TouchableOpacity
                  onPress={() => setKeyword('')}
                >
                  <Text
                    style={{
                      color: '#4DEBD0',
                      marginTop: 14,
                      fontSize: 12
                    }}
                  >
                    Xóa tìm kiếm
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            <FlatList
              style={{ flex: 1 }}
              contentContainerStyle={styles.list}
              data={students}
              keyExtractor={item => String(item.id)}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <StudentCard
                  student={item}
                  onEdit={openStudent}
                  onDelete={confirmDeleteStudent}
                />
              )}
              ListEmptyComponent={
                <View style={styles.empty}>
                  <Text style={styles.emptyText}>
                    Không tìm thấy sinh viên.
                  </Text>
                </View>
              }
            />

            <View style={styles.footer}>
              <Button
                title="+ THÊM SINH VIÊN"
                onPress={() => openStudent()}
              />

              <Text style={styles.footerText}>
                SQLITE • OFFLINE STORAGE • 2026
              </Text>
            </View>
          </View>
        )}

        {/* Màn hình lớp học */}

        {tab === 'classes' && (
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>
              Quản lý lớp học
            </Text>

            <Text style={styles.sectionSubtitle}>
              CLASS DIRECTORY / DATABASE 02
            </Text>

            <FlatList
              style={{ flex: 1 }}
              contentContainerStyle={styles.list}
              data={statistics}
              keyExtractor={item => String(item.id)}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <ClassCard
                  item={item}
                  onEdit={openClass}
                  onDelete={confirmDeleteClass}
                />
              )}
              ListEmptyComponent={
                <View style={styles.empty}>
                  <Text style={styles.emptyText}>
                    Chưa có lớp học.
                  </Text>
                </View>
              }
            />

            <View style={styles.footer}>
              <Button
                title="+ THÊM LỚP HỌC"
                onPress={() => openClass()}
              />

              <Text style={styles.footerText}>
                RELATIONAL DATABASE • 1:N
              </Text>
            </View>
          </View>
        )}

        {/* Màn hình thống kê */}

        {tab === 'stats' && (
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>
              Thống kê học tập
            </Text>

            <Text style={styles.sectionSubtitle}>
              CAMPUS ANALYTICS / LIVE REPORT
            </Text>

            <FlatList
              style={{ flex: 1 }}
              contentContainerStyle={styles.list}
              data={statistics}
              keyExtractor={item => String(item.id)}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <StatisticsCard item={item} />
              )}
              ListEmptyComponent={
                <View style={styles.empty}>
                  <Text style={styles.emptyText}>
                    Chưa có dữ liệu thống kê.
                  </Text>
                </View>
              }
            />

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                AUTO CALCULATED BY SQLITE
              </Text>
            </View>
          </View>
        )}
      </View>

      {/* Hộp thoại nhập thông tin */}

      <Modal
        visible={modal !== null}
        animationType="slide"
        onRequestClose={closeModal}
      >
        <SafeAreaView style={styles.safe}>
          <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={
              Platform.OS === 'ios'
                ? 'padding'
                : undefined
            }
          >
            <ScrollView
              style={styles.modal}
              contentContainerStyle={{
                paddingBottom: 40
              }}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.modalHeader}>
                <Text style={styles.sectionTitle}>
                  {modal === 'student'
                    ? studentForm.id
                      ? 'Sửa sinh viên'
                      : 'Thêm sinh viên'
                    : classForm.id
                      ? 'Sửa lớp học'
                      : 'Thêm lớp học'}
                </Text>

                <TouchableOpacity
                  onPress={closeModal}
                  disabled={saving}
                >
                  <Text style={styles.closeText}>
                    Đóng
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Form sinh viên */}

              {modal === 'student' && (
                <>
                  <Field
                    label="MÃ SINH VIÊN"
                    value={studentForm.code}
                    onChangeText={value =>
                      changeStudent('code', value)
                    }
                    placeholder="Ví dụ: SV021"
                  />

                  <Field
                    label="HỌ VÀ TÊN"
                    value={studentForm.fullname}
                    onChangeText={value =>
                      changeStudent('fullname', value)
                    }
                    placeholder="Nhập họ tên"
                  />

                  <Field
                    label="EMAIL"
                    value={studentForm.email}
                    onChangeText={value =>
                      changeStudent('email', value)
                    }
                    placeholder="student@example.com"
                    keyboardType="email-address"
                  />

                  <Field
                    label="SỐ ĐIỆN THOẠI"
                    value={studentForm.phone}
                    onChangeText={value =>
                      changeStudent('phone', value)
                    }
                    placeholder="0900000021"
                    keyboardType="phone-pad"
                  />

                  <Field
                    label="ĐIỂM SỐ"
                    value={studentForm.score}
                    onChangeText={value =>
                      changeStudent('score', value)
                    }
                    placeholder="0 - 10"
                    keyboardType="decimal-pad"
                  />

                  <Text style={styles.fieldLabel}>
                    CHỌN LỚP HỌC
                  </Text>

                  <View
                    style={{
                      flexDirection: 'row',
                      flexWrap: 'wrap',
                      rowGap: 8,
                      marginBottom: 22
                    }}
                  >
                    {classes.map(item => (
                      <Chip
                        key={item.id}
                        title={item.name}
                        active={
                          studentForm.class_id === item.id
                        }
                        onPress={() =>
                          changeStudent(
                            'class_id',
                            item.id
                          )
                        }
                      />
                    ))}
                  </View>
                </>
              )}

              {/* Form lớp học */}

              {modal === 'class' && (
                <Field
                  label="TÊN LỚP HỌC"
                  value={classForm.name}
                  onChangeText={value => {
                    setClassForm(old => ({
                      ...old,
                      name: value
                    }));

                    setError('');
                  }}
                  placeholder="Ví dụ: CNTT18D"
                />
              )}

              {/* Hiển thị lỗi */}

              {!!error && (
                <View style={styles.errorBox}>
                  <Text style={styles.errorText}>
                    {error}
                  </Text>
                </View>
              )}

              {/* Nút lưu */}

              <Button
                title={
                  saving
                    ? 'ĐANG LƯU...'
                    : 'LƯU THÔNG TIN'
                }
                onPress={
                  modal === 'student'
                    ? handleSaveStudent
                    : handleSaveClass
                }
              />

              <View style={{ marginTop: 10 }}>
                <Button
                  title="Hủy bỏ"
                  variant="secondary"
                  onPress={closeModal}
                />
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}