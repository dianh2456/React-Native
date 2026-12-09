import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import {
  COLORS,
  CATEGORIES,
} from '../theme';

export default function EditorScreen({
  note,
  onSave,
  onCancel,
  busy,
}) {
  const [title, setTitle] = useState(
    note?.title || ''
  );

  const [content, setContent] = useState(
    note?.content || ''
  );

  const [category, setCategory] = useState(
    note?.category || 'Học tập'
  );

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert(
        'Thiếu thông tin',
        'Vui lòng nhập tiêu đề và nội dung.'
      );

      return;
    }

    onSave({
      id:
        note?.id ||
        Date.now().toString() +
          Math.random().toString(36).slice(2, 7),
      title: title.trim(),
      content: content.trim(),
      category,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
    >
      <View style={styles.header}>
        <TouchableOpacity
          onPress={onCancel}
          disabled={busy}
        >
          <Text style={styles.back}>‹ Quay lại</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleSave}
          disabled={busy}
          style={styles.save}
        >
          <Text style={styles.saveText}>
            {busy ? 'Đang lưu...' : 'Lưu ghi chú'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.body}
      >
        <Text style={styles.caption}>
          NOTEBOOK X / EDITOR
        </Text>

        <Text style={styles.heading}>
          {note ? 'Chỉnh sửa ghi chú' : 'Ý tưởng mới.'}
        </Text>

        <Text style={styles.label}>TIÊU ĐỀ</Text>

        <TextInput
          style={styles.titleInput}
          placeholder="Nhập tiêu đề..."
          placeholderTextColor={COLORS.muted}
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>DANH MỤC</Text>

        <View style={styles.categories}>
          {CATEGORIES.map((item) => (
            <TouchableOpacity
              key={item.name}
              onPress={() => setCategory(item.name)}
              style={[
                styles.category,
                {
                  borderColor:
                    category === item.name
                      ? item.color
                      : COLORS.border,

                  backgroundColor:
                    category === item.name
                      ? item.color + '20'
                      : COLORS.surface,
                },
              ]}
            >
              <Text
                style={{
                  color:
                    category === item.name
                      ? item.color
                      : COLORS.muted,
                  fontWeight: '600',
                }}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>NỘI DUNG</Text>

        <TextInput
          multiline
          textAlignVertical="top"
          style={styles.contentInput}
          placeholder="Bắt đầu viết suy nghĩ của bạn..."
          placeholderTextColor={COLORS.muted}
          value={content}
          onChangeText={setContent}
        />

        <Text style={styles.counter}>
          {content.length} ký tự
        </Text>

        <Text style={styles.hint}>
          Dữ liệu được lưu trực tiếp vào notes.json.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },

  back: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 15,
  },

  save: {
    backgroundColor: COLORS.primary,
    padding: 13,
    borderRadius: 12,
  },

  saveText: {
    color: COLORS.background,
    fontWeight: '800',
  },

  body: {
    padding: 20,
  },

  caption: {
    color: COLORS.primary,
    letterSpacing: 2,
    fontSize: 10,
  },

  heading: {
    color: COLORS.white,
    fontSize: 30,
    fontWeight: '900',
    marginVertical: 14,
  },

  label: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginTop: 22,
    marginBottom: 10,
  },

  titleInput: {
    backgroundColor: COLORS.surface,
    color: COLORS.white,
    fontSize: 18,
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },

  category: {
    padding: 11,
    borderWidth: 1,
    borderRadius: 11,
    marginRight: 8,
    marginBottom: 8,
  },

  contentInput: {
    minHeight: 240,
    backgroundColor: COLORS.surface,
    color: COLORS.white,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    fontSize: 16,
    lineHeight: 25,
  },

  counter: {
    color: COLORS.muted,
    textAlign: 'right',
    marginTop: 10,
    fontSize: 12,
  },

  hint: {
    color: COLORS.green,
    fontSize: 12,
    marginTop: 20,
  },
});