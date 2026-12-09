import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import InputField from './InputField';
import ProgressBar from './ProgressBar';
import ActionButton from './ActionButton';

export default function ProfileForm({
  form,
  errors,
  onChange,
  onSave,
  onDelete,
  onReset,
  hasProfile,
  busy,
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.tag}>01 / PERSONAL INFORMATION</Text>

      <Text style={styles.title}>
        Hồ sơ của bạn
      </Text>

      <Text style={styles.subtitle}>
        Điền thông tin để tạo hồ sơ sinh viên.
      </Text>

      <ProgressBar form={form} />

      <InputField
        label="Mã sinh viên"
        icon="card-outline"
        value={form.studentId}
        onChangeText={value => onChange('studentId', value)}
        placeholder="Nhập mã sinh viên"
        error={errors.studentId}
        required
      />

      <InputField
        label="Họ và tên"
        icon="person-outline"
        value={form.fullname}
        onChangeText={value => onChange('fullname', value)}
        placeholder="Nhập họ và tên"
        error={errors.fullname}
        required
      />

      <InputField
        label="Lớp học"
        icon="school-outline"
        value={form.className}
        onChangeText={value => onChange('className', value)}
        placeholder="Nhập tên lớp"
        error={errors.className}
        required
      />

      <InputField
        label="Địa chỉ email"
        icon="mail-outline"
        value={form.email}
        onChangeText={value => onChange('email', value)}
        placeholder="example@email.com"
        keyboardType="email-address"
        error={errors.email}
        required
      />

      <InputField
        label="Sở thích"
        icon="heart-outline"
        value={form.hobbies}
        onChangeText={value => onChange('hobbies', value)}
        placeholder="Âm nhạc, lập trình, du lịch..."
        multiline
      />

      <Text style={styles.note}>
        * Thông tin bắt buộc phải nhập
      </Text>

      <ActionButton
        title={hasProfile ? 'Cập nhật hồ sơ' : 'Lưu hồ sơ'}
        icon={hasProfile ? 'refresh-outline' : 'save-outline'}
        onPress={onSave}
        loading={busy}
      />

      <ActionButton
        title="Làm mới biểu mẫu"
        icon="sync-outline"
        type="secondary"
        onPress={onReset}
        disabled={busy}
      />

      <ActionButton
        title="Xóa hồ sơ"
        icon="trash-outline"
        type="danger"
        onPress={onDelete}
        disabled={!hasProfile || busy}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ECE4F8',
    elevation: 4,
    shadowColor: '#8B69BB',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
  },
  tag: {
    fontSize: 9,
    color: '#A07AC9',
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },
  title: {
    fontSize: 25,
    color: '#402C5D',
    fontWeight: '900',
    marginTop: 8,
  },
  subtitle: {
    color: '#9785AA',
    fontSize: 12,
    marginTop: 5,
    marginBottom: 20,
  },
  note: {
    color: '#AD7C9C',
    fontSize: 11,
    marginBottom: 8,
  },
});