
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

import ProfileCard from './components/ProfileCard';
import SettingSection from './components/SettingSection';
import SettingRow from './components/SettingRow';
import OptionSelector from './components/OptionSelector';

const STORAGE_KEY = '@nexus_settings_v1';

// Cấu hình mặc định
const DEFAULT_SETTINGS = {
  name: 'Nguyễn Lê Duy Anh',
  email: '',
  language: 'vi',
  fontSize: 16,
  darkMode: false,
  notifications: true,
};

// Bảng màu giao diện sáng
const LIGHT = {
  background: '#F2F4FA',
  card: '#FFFFFF',
  text: '#172033',
  subtext: '#788298',
  border: '#E8EBF3',
  primary: '#5558DC',
  iconBackground: '#EEF0FF',
  danger: '#D94A60',
  dangerBackground: '#FFF0F2',
};

// Bảng màu giao diện tối
const DARK = {
  background: '#0D111C',
  card: '#191F2F',
  text: '#F3F5FF',
  subtext: '#949EB5',
  border: '#2A3245',
  primary: '#777AF0',
  iconBackground: '#292D4C',
  danger: '#FF8095',
  dangerBackground: '#35202D',
};

// Nội dung hai ngôn ngữ
const TRANSLATIONS = {
  vi: {
    title: 'Cài đặt',
    description: 'Cá nhân hóa trải nghiệm của bạn',
    profile: 'Thông tin cá nhân',
    name: 'Họ và tên',
    email: 'Địa chỉ email',
    appearance: 'Giao diện và hiển thị',
    dark: 'Chế độ tối',
    darkSub: 'Thay đổi màu sắc giao diện',
    language: 'Ngôn ngữ',
    fontSize: 'Cỡ chữ',
    preview: 'Xem trước kích thước chữ',
    notifications: 'Thông báo',
    notificationSub: 'Tùy chọn nhận thông báo',
    system: 'Hệ thống',
    reset: 'Khôi phục mặc định',
    resetSub: 'Đặt lại toàn bộ cấu hình',
    confirmTitle: 'Khôi phục cài đặt?',
    confirmMessage: 'Toàn bộ cấu hình cá nhân sẽ trở về mặc định.',
    cancel: 'Hủy bỏ',
    confirm: 'Đặt lại',
    saved: 'Đã lưu trên thiết bị',
    saving: 'Đang lưu...',
    saveError: 'Không thể lưu cấu hình',
    loadError: 'Không thể đọc cấu hình đã lưu.',
    small: 'Nhỏ',
    medium: 'Vừa',
    large: 'Lớn',
    enabled: 'Đang bật',
    disabled: 'Đang tắt',
  },

  en: {
    title: 'Settings',
    description: 'Personalize your experience',
    profile: 'Personal information',
    name: 'Full name',
    email: 'Email address',
    appearance: 'Appearance and display',
    dark: 'Dark mode',
    darkSub: 'Change interface colors',
    language: 'Language',
    fontSize: 'Font size',
    preview: 'Preview your text size',
    notifications: 'Notifications',
    notificationSub: 'Notification preferences',
    system: 'System',
    reset: 'Restore defaults',
    resetSub: 'Reset all preferences',
    confirmTitle: 'Restore settings?',
    confirmMessage: 'All personal settings will return to default.',
    cancel: 'Cancel',
    confirm: 'Reset',
    saved: 'Saved on device',
    saving: 'Saving...',
    saveError: 'Unable to save settings',
    loadError: 'Unable to load saved settings.',
    small: 'Small',
    medium: 'Medium',
    large: 'Large',
    enabled: 'Enabled',
    disabled: 'Disabled',
  },
};

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState('saved');

  const theme = settings.darkMode ? DARK : LIGHT;
  const t = TRANSLATIONS[settings.language] || TRANSLATIONS.vi;

  // Khôi phục cấu hình khi mở ứng dụng
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);

        if (saved) {
          setSettings({
            ...DEFAULT_SETTINGS,
            ...JSON.parse(saved),
          });
        }
      } catch (error) {
        Alert.alert('NEXUS', TRANSLATIONS.vi.loadError);
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  // Tự động lưu mỗi khi cấu hình thay đổi
  useEffect(() => {
    if (loading) return;

    let active = true;

    const saveSettings = async () => {
      try {
        setSaveStatus('saving');

        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(settings)
        );

        if (active) setSaveStatus('saved');
      } catch (error) {
        if (active) setSaveStatus('error');
      }
    };

    saveSettings();

    return () => {
      active = false;
    };
  }, [settings, loading]);

  // Cập nhật một thuộc tính
  const updateSetting = (key, value) => {
    setSettings(previous => ({
      ...previous,
      [key]: value,
    }));
  };

  // Khôi phục mặc định có xác nhận
  const resetSettings = () => {
    const performReset = () => {
      setSettings({ ...DEFAULT_SETTINGS });
    };

    // Hỗ trợ kiểm thử trên Expo Web
    if (
      Platform.OS === 'web' &&
      typeof window !== 'undefined'
    ) {
      if (window.confirm(t.confirmMessage)) {
        performReset();
      }
      return;
    }

    Alert.alert(
      t.confirmTitle,
      t.confirmMessage,
      [
        {
          text: t.cancel,
          style: 'cancel',
        },
        {
          text: t.confirm,
          style: 'destructive',
          onPress: performReset,
        },
      ],
      { cancelable: true }
    );
  };

  if (loading) {
    return (
      <View
        style={[
          styles.loading,
          { backgroundColor: theme.background },
        ]}
      >
        <ActivityIndicator
          size="large"
          color={theme.primary}
        />

        <Text
          style={{
            color: theme.text,
            marginTop: 16,
            fontWeight: 'bold',
            letterSpacing: 4,
          }}
        >
          NEXUS
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView
      style={[
        styles.safe,
        { backgroundColor: theme.background },
      ]}
    >
      <StatusBar
        barStyle={
          settings.darkMode
            ? 'light-content'
            : 'dark-content'
        }
        backgroundColor={theme.background}
      />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.brand}>
          <View
            style={[
              styles.logo,
              { backgroundColor: theme.primary },
            ]}
          >
            <Ionicons
              name="layers-outline"
              size={21}
              color="#FFFFFF"
            />
          </View>

          <Text
            style={[
              styles.brandName,
              { color: theme.text },
            ]}
          >
            NEXUS
          </Text>
        </View>

        <View
          style={[
            styles.headerIcon,
            { backgroundColor: theme.card },
          ]}
        >
          <Ionicons
            name="settings-outline"
            size={23}
            color={theme.primary}
          />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scroll}
      >
        {/* Tiêu đề */}
        <Text
          style={[
            styles.title,
            { color: theme.text },
          ]}
        >
          {t.title}
        </Text>

        <Text
          style={{
            color: theme.subtext,
            fontSize: settings.fontSize - 2,
            marginBottom: 22,
          }}
        >
          {t.description}
        </Text>

        <ProfileCard settings={settings} />

        {/* Thông tin cá nhân */}
        <SettingSection
          title={t.profile}
          theme={theme}
        >
          <View style={styles.inputGroup}>
            <View style={styles.inputLabel}>
              <Ionicons
                name="person-outline"
                size={19}
                color={theme.primary}
              />

              <Text
                style={{
                  color: theme.text,
                  fontWeight: '600',
                  fontSize: settings.fontSize,
                }}
              >
                {t.name}
              </Text>
            </View>

            <TextInput
              value={settings.name}
              onChangeText={value =>
                updateSetting('name', value)
              }
              placeholder={t.name}
              placeholderTextColor={theme.subtext}
              style={[
                styles.input,
                {
                  color: theme.text,
                  backgroundColor: theme.background,
                  borderColor: theme.border,
                  fontSize: settings.fontSize,
                },
              ]}
            />
          </View>

          <View style={styles.inputGroup}>
            <View style={styles.inputLabel}>
              <Ionicons
                name="mail-outline"
                size={19}
                color={theme.primary}
              />

              <Text
                style={{
                  color: theme.text,
                  fontWeight: '600',
                  fontSize: settings.fontSize,
                }}
              >
                {t.email}
              </Text>
            </View>

            <TextInput
              value={settings.email}
              onChangeText={value =>
                updateSetting('email', value)
              }
              placeholder="example@gmail.com"
              placeholderTextColor={theme.subtext}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              style={[
                styles.input,
                {
                  color: theme.text,
                  backgroundColor: theme.background,
                  borderColor: theme.border,
                  fontSize: settings.fontSize,
                },
              ]}
            />
          </View>
        </SettingSection>

        {/* Giao diện */}
        <SettingSection
          title={t.appearance}
          theme={theme}
        >
          <SettingRow
            icon={
              settings.darkMode
                ? 'moon'
                : 'sunny-outline'
            }
            title={t.dark}
            subtitle={t.darkSub}
            theme={theme}
            fontSize={settings.fontSize}
          >
            <Switch
              value={settings.darkMode}
              onValueChange={value =>
                updateSetting('darkMode', value)
              }
              trackColor={{
                false: '#BFC5D2',
                true: theme.primary,
              }}
              thumbColor="#FFFFFF"
            />
          </SettingRow>

          <SettingRow
            icon="globe-outline"
            title={t.language}
            subtitle={
              settings.language === 'vi'
                ? 'Tiếng Việt'
                : 'English'
            }
            theme={theme}
            fontSize={settings.fontSize}
            last
          />

          <OptionSelector
            options={[
              { label: 'Tiếng Việt', value: 'vi' },
              { label: 'English', value: 'en' },
            ]}
            value={settings.language}
            onChange={value =>
              updateSetting('language', value)
            }
            theme={theme}
          />

          <SettingRow
            icon="text-outline"
            title={t.fontSize}
            subtitle={settings.fontSize + ' px'}
            theme={theme}
            fontSize={settings.fontSize}
            last
          />

          <OptionSelector
            options={[
              { label: t.small, value: 14 },
              { label: t.medium, value: 16 },
              { label: t.large, value: 20 },
            ]}
            value={settings.fontSize}
            onChange={value =>
              updateSetting('fontSize', value)
            }
            theme={theme}
          />

          <View
            style={[
              styles.preview,
              { backgroundColor: theme.background },
            ]}
          >
            <Text
              style={{
                color: theme.subtext,
                fontSize: settings.fontSize,
                textAlign: 'center',
              }}
            >
              Aa — {t.preview}
            </Text>
          </View>
        </SettingSection>

        {/* Cài đặt thông báo */}
        <SettingSection
          title={t.notifications}
          theme={theme}
        >
          <SettingRow
            icon="notifications-outline"
            title={t.notifications}
            subtitle={
              settings.notifications
                ? t.enabled
                : t.disabled
            }
            theme={theme}
            fontSize={settings.fontSize}
            last
          >
            <Switch
              value={settings.notifications}
              onValueChange={value =>
                updateSetting('notifications', value)
              }
              trackColor={{
                false: '#BFC5D2',
                true: theme.primary,
              }}
              thumbColor="#FFFFFF"
            />
          </SettingRow>
        </SettingSection>

        {/* Khôi phục cấu hình */}
        <Text
          style={[
            styles.sectionLabel,
            { color: theme.subtext },
          ]}
        >
          {t.system.toUpperCase()}
        </Text>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={resetSettings}
          style={[
            styles.resetButton,
            {
              backgroundColor: theme.dangerBackground,
            },
          ]}
        >
          <Ionicons
            name="refresh-circle-outline"
            size={28}
            color={theme.danger}
          />

          <View style={{ flex: 1 }}>
            <Text
              style={{
                color: theme.danger,
                fontSize: settings.fontSize,
                fontWeight: '700',
              }}
            >
              {t.reset}
            </Text>

            <Text
              style={{
                color: theme.danger,
                fontSize: settings.fontSize - 4,
                marginTop: 4,
              }}
            >
              {t.resetSub}
            </Text>
          </View>

          <Ionicons
            name="chevron-forward"
            size={18}
            color={theme.danger}
          />
        </TouchableOpacity>

        {/* Trạng thái lưu */}
        <View style={styles.footer}>
          <View style={styles.saveStatus}>
            <Ionicons
              name={
                saveStatus === 'error'
                  ? 'alert-circle-outline'
                  : saveStatus === 'saving'
                    ? 'sync-outline'
                    : 'checkmark-circle'
              }
              size={16}
              color={
                saveStatus === 'error'
                  ? theme.danger
                  : saveStatus === 'saving'
                    ? theme.primary
                    : '#24B881'
              }
            />

            <Text
              style={{
                color: theme.subtext,
                fontSize: 12,
              }}
            >
              {saveStatus === 'saving'
                ? t.saving
                : saveStatus === 'error'
                  ? t.saveError
                  : t.saved}
            </Text>
          </View>

          <Text
            style={[
              styles.version,
              { color: theme.subtext },
            ]}
          >
            NEXUS SETTINGS • VERSION 1.0
          </Text>

          <Text
            style={{
              color: theme.subtext,
              fontSize: 11,
              marginTop: 6,
            }}
          >
            Developed by Nguyễn Lê Duy Anh
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight
        : 0,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  header: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 22,
    paddingVertical: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  logo: {
    width: 37,
    height: 37,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  brandName: {
    fontSize: 19,
    fontWeight: '900',
    letterSpacing: 4,
  },

  headerIcon: {
    width: 43,
    height: 43,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  scroll: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 35,
  },

  title: {
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -1.3,
    marginBottom: 7,
  },

  inputGroup: {
    paddingVertical: 14,
  },

  inputLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 11,
  },

  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    minHeight: 48,
  },

  preview: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 16,
  },

  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.8,
    marginLeft: 5,
    marginBottom: 10,
  },

  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 17,
    borderRadius: 18,
    gap: 12,
  },

  footer: {
    alignItems: 'center',
    paddingVertical: 26,
  },

  saveStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 16,
  },

  version: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
});
