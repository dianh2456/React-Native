import React, { useState, useEffect, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Keyboard,
  ActivityIndicator,
  Animated,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import Header from './components/Header';
import ProfileForm from './components/ProfileForm';
import ProfileCard from './components/ProfileCard';
import ConfirmDialog from './components/ConfirmDialog';
import Footer from './components/Footer';

import {
  saveProfile,
  loadProfile,
  removeProfile,
} from './utils/storage';

const EMPTY_FORM = {
  studentId: '',
  fullname: '',
  className: '',
  email: '',
  hobbies: '',
};

export default function App() {
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [profile, setProfile] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const [message, setMessage] = useState({
    text: '',
    type: 'success',
  });

  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    restoreProfile();
  }, []);

  function showMessage(text, type = 'success') {
    setMessage({ text, type });

    opacity.setValue(0);

    Animated.timing(opacity, {
      toValue: 1,
      duration: 350,
      useNativeDriver: true,
    }).start();
  }

  async function restoreProfile() {
    try {
      const saved = await loadProfile();

      if (saved) {
        setProfile(saved);

        setForm({
          studentId: saved.studentId || '',
          fullname: saved.fullname || '',
          className: saved.className || '',
          email: saved.email || '',
          hobbies: saved.hobbies || '',
        });

        showMessage(
          'Đã khôi phục hồ sơ từ AsyncStorage.'
        );
      }
    } catch (error) {
      showMessage(
        'Không thể đọc dữ liệu đã lưu.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  }

  function handleChange(field, value) {
    setForm(previous => ({
      ...previous,
      [field]: value,
    }));

    setErrors(previous => ({
      ...previous,
      [field]: '',
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (!form.studentId.trim()) {
      newErrors.studentId = 'Vui lòng nhập mã sinh viên.';
    }

    if (!form.fullname.trim()) {
      newErrors.fullname = 'Vui lòng nhập họ và tên.';
    }

    if (!form.className.trim()) {
      newErrors.className = 'Vui lòng nhập tên lớp.';
    }

    if (!form.email.trim()) {
      newErrors.email = 'Vui lòng nhập email.';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      newErrors.email = 'Email không đúng định dạng.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  async function handleSave() {
    Keyboard.dismiss();

    if (!validateForm()) {
      showMessage(
        'Vui lòng kiểm tra các thông tin bắt buộc.',
        'error'
      );

      return;
    }

    setBusy(true);

    const newProfile = {
      studentId: form.studentId.trim(),
      fullname: form.fullname.trim(),
      className: form.className.trim(),
      email: form.email.trim(),
      hobbies: form.hobbies.trim(),
      updatedAt: new Date().toISOString(),
    };

    try {
      await saveProfile(newProfile);

      const isUpdate = Boolean(profile);

      setProfile(newProfile);

      setForm({
        studentId: newProfile.studentId,
        fullname: newProfile.fullname,
        className: newProfile.className,
        email: newProfile.email,
        hobbies: newProfile.hobbies,
      });

      setErrors({});

      showMessage(
        isUpdate
          ? 'Cập nhật hồ sơ thành công!'
          : 'Lưu hồ sơ thành công!'
      );
    } catch (error) {
      showMessage(
        'Lưu hồ sơ thất bại. Vui lòng thử lại.',
        'error'
      );
    } finally {
      setBusy(false);
    }
  }

  function handleReset() {
    Keyboard.dismiss();

    setForm({ ...EMPTY_FORM });
    setErrors({});

    showMessage(
      'Đã làm mới biểu mẫu. Hồ sơ đã lưu vẫn được giữ.',
      'info'
    );
  }

  function handleDeleteRequest() {
    Keyboard.dismiss();

    if (!profile) {
      showMessage(
        'Chưa có hồ sơ để xóa.',
        'error'
      );

      return;
    }

    setConfirmVisible(true);
  }

  function handleCancelDelete() {
    setConfirmVisible(false);

    showMessage(
      'Đã hủy thao tác xóa hồ sơ.',
      'info'
    );
  }

  async function handleConfirmDelete() {
    setConfirmVisible(false);
    setBusy(true);

    try {
      await removeProfile();

      setProfile(null);
      setForm({ ...EMPTY_FORM });
      setErrors({});

      showMessage(
        'Đã xóa hồ sơ thành công!'
      );
    } catch (error) {
      showMessage(
        'Không thể xóa hồ sơ.',
        'error'
      );
    } finally {
      setBusy(false);
    }
  }

  const messageColor =
    message.type === 'error'
      ? '#C94F77'
      : message.type === 'info'
      ? '#6E65C1'
      : '#368B77';

  const messageBackground =
    message.type === 'error'
      ? '#FDEAF1'
      : message.type === 'info'
      ? '#EEEAFD'
      : '#E5F7F0';

  const messageIcon =
    message.type === 'error'
      ? 'alert-circle-outline'
      : message.type === 'info'
      ? 'information-circle-outline'
      : 'checkmark-circle-outline';

  if (loading) {
    return (
      <View style={styles.loadingScreen}>
        <ActivityIndicator
          size="large"
          color="#9869D0"
        />

        <Text style={styles.loadingText}>
          Đang tải Aurora Profile...
        </Text>
      </View>
    );
  }

  return (
    <LinearGradient
      colors={[
        '#F1E8FE',
        '#F9EFF7',
        '#E8F4FD',
      ]}
      style={styles.background}
    >
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F1E8FE"
      />

      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scroll}
        >
          <View style={styles.content}>
            <View style={styles.topBar}>
              <View style={styles.logo}>
                <Ionicons
                  name="sparkles"
                  size={21}
                  color="#FFFFFF"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.brand}>
                  AURORA
                </Text>

                <Text style={styles.brandSubtitle}>
                  DIGITAL IDENTITY
                </Text>
              </View>

              <View style={styles.offlineBadge}>
                <View style={styles.dot} />

                <Text style={styles.offlineText}>
                  LOCAL
                </Text>
              </View>
            </View>

            <Header profile={profile} />

            {message.text !== '' && (
              <Animated.View
                style={[
                  styles.message,
                  {
                    opacity,
                    backgroundColor: messageBackground,
                  },
                ]}
              >
                <Ionicons
                  name={messageIcon}
                  size={23}
                  color={messageColor}
                />

                <Text
                  style={[
                    styles.messageText,
                    { color: messageColor },
                  ]}
                >
                  {message.text}
                </Text>
              </Animated.View>
            )}

            <ProfileForm
              form={form}
              errors={errors}
              onChange={handleChange}
              onSave={handleSave}
              onDelete={handleDeleteRequest}
              onReset={handleReset}
              hasProfile={Boolean(profile)}
              busy={busy}
            />

            <ProfileCard profile={profile} />

            <View style={styles.storageCard}>
              <View style={styles.storageIcon}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={27}
                  color="#9368CC"
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.storageTitle}>
                  Lưu trữ ngoại tuyến
                </Text>

                <Text style={styles.storageText}>
                  Dữ liệu được lưu cục bộ bằng AsyncStorage,
                  không cần kết nối Internet.
                </Text>
              </View>
            </View>

            <Footer />
          </View>
        </ScrollView>

        <ConfirmDialog
          visible={confirmVisible}
          title="Xóa hồ sơ?"
          message="Bạn có chắc chắn muốn xóa toàn bộ thông tin sinh viên đã lưu không?"
          onCancel={handleCancelDelete}
          onConfirm={handleConfirmDelete}
        />
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scroll: {
    padding: 17,
    paddingBottom: 30,
    paddingTop: 20,
  },
  content: {
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginBottom: 20,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: '#A77BD9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brand: {
    fontSize: 17,
    color: '#65468B',
    fontWeight: '900',
    letterSpacing: 3,
  },
  brandSubtitle: {
    fontSize: 8,
    color: '#A68BBB',
    letterSpacing: 1.7,
    marginTop: 3,
  },
  offlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 5,
  },
  dot: {
    width: 7,
    height: 7,
    backgroundColor: '#55B997',
    borderRadius: 4,
  },
  offlineText: {
    fontSize: 9,
    color: '#8B72A4',
    fontWeight: 'bold',
  },
  message: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 10,
    borderRadius: 15,
    marginBottom: 17,
  },
  messageText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 19,
  },
  storageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 17,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderWidth: 1,
    borderColor: '#E7DCF2',
  },
  storageIcon: {
    backgroundColor: '#F0E6FC',
    width: 51,
    height: 51,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storageTitle: {
    color: '#72538F',
    fontSize: 14,
    fontWeight: 'bold',
  },
  storageText: {
    color: '#9C88B1',
    fontSize: 11,
    lineHeight: 18,
    marginTop: 5,
  },
  loadingScreen: {
    flex: 1,
    backgroundColor: '#F1E8FE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#9674B7',
    fontSize: 14,
    marginTop: 15,
  },
});