import React from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Keyboard,
  StyleSheet
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

const categories = [
  'Học tập',
  'Cá nhân',
  'Công việc'
];

export default function NoteEditor({
  draft,
  onChange,
  onSave,
  onCancel,
  onNotice
}) {

  const update = (field, value) => {
    onChange({
      ...draft,
      [field]: value
    });
  };

  const paste = async () => {
    try {
      const value = await Clipboard.getStringAsync();

      if (!value) {
        onNotice('Clipboard chưa có nội dung.');
        return;
      }

      update(
        'content',
        draft.content
          ? draft.content + '\n' + value
          : value
      );

      Keyboard.dismiss();

      onNotice('Đã dán nội dung từ Clipboard.');

    } catch {
      onNotice('Không thể đọc Clipboard.');
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        {draft.id ? 'EDIT YOUR NOTE!' : 'CREATE YOUR NOTE!'}
      </Text>

      <Text style={styles.subtitle}>
        MAKE YOUR IDEAS VISIBLE //
      </Text>

      <Text style={styles.label}>
        01 / TIÊU ĐỀ
      </Text>

      <TextInput
        style={styles.input}
        value={draft.title}
        onChangeText={text => update('title', text)}
        placeholder="Nhập tiêu đề ghi chú..."
        placeholderTextColor="#77777b"
      />

      <Text style={styles.label}>
        02 / PHÂN LOẠI
      </Text>

      <View style={styles.categories}>

        {categories.map(category => (
          <TouchableOpacity
            key={category}
            onPress={() => update('category', category)}
            style={[
              styles.category,
              draft.category === category &&
              styles.activeCategory
            ]}
          >
            <Text style={styles.categoryText}>
              {category}
            </Text>
          </TouchableOpacity>
        ))}

      </View>

      <Text style={styles.label}>
        03 / NỘI DUNG
      </Text>

      <TextInput
        style={[styles.input, styles.content]}
        multiline
        textAlignVertical="top"
        value={draft.content}
        onChangeText={text => update('content', text)}
        placeholder="Viết những ý tưởng của bạn..."
        placeholderTextColor="#77777b"
      />

      <Text style={styles.counter}>
        {draft.content.length} ký tự
      </Text>

      <TouchableOpacity
        style={styles.paste}
        onPress={paste}
      >
        <Text style={styles.pasteText}>
          ▣ DÁN TỪ CLIPBOARD
        </Text>
      </TouchableOpacity>

      <Text style={styles.draftInfo}>
        Nội dung đang soạn được lưu tự động.
      </Text>

      <View style={styles.buttons}>

        <TouchableOpacity
          style={styles.cancel}
          onPress={onCancel}
        >
          <Text style={styles.buttonText}>HỦY</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.save}
          onPress={onSave}
        >
          <Text style={styles.buttonText}>
            ✓ LƯU GHI CHÚ
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    backgroundColor: '#222225',
    borderWidth: 1,
    borderColor: '#69527d',
    borderRadius: 6,
    padding: 18,
    marginBottom: 18
  },

  heading: {
    color: '#b7a3ce',
    fontSize: 25,
    fontWeight: '900',
    fontStyle: 'italic'
  },

  subtitle: {
    color: '#a3b18a',
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 7,
    marginBottom: 13
  },

  label: {
    color: '#b7a3ce',
    fontWeight: '800',
    fontSize: 12,
    marginTop: 16,
    marginBottom: 9
  },

  input: {
    backgroundColor: '#151517',
    color: '#eeeeee',
    borderWidth: 1,
    borderColor: '#414146',
    padding: 13,
    fontSize: 15,
    borderRadius: 4
  },

  content: {
    minHeight: 140
  },

  categories: {
    flexDirection: 'row',
    gap: 7
  },

  category: {
    flex: 1,
    backgroundColor: '#343438',
    borderRadius: 4,
    paddingVertical: 12,
    alignItems: 'center'
  },

  activeCategory: {
    backgroundColor: '#69527d'
  },

  categoryText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 12
  },

  counter: {
    color: '#88888d',
    textAlign: 'right',
    marginTop: 7,
    fontSize: 12
  },

  paste: {
    backgroundColor: '#30392c',
    padding: 13,
    borderRadius: 4,
    marginTop: 14,
    alignItems: 'center'
  },

  pasteText: {
    color: '#b4c39b',
    fontWeight: '800',
    fontSize: 12
  },

  draftInfo: {
    color: '#a0a0a5',
    fontSize: 11,
    marginVertical: 14
  },

  buttons: {
    flexDirection: 'row',
    gap: 10
  },

  cancel: {
    flex: 1,
    backgroundColor: '#414146',
    padding: 14,
    borderRadius: 4,
    alignItems: 'center'
  },

  save: {
    flex: 2,
    backgroundColor: '#69527d',
    padding: 14,
    borderRadius: 4,
    alignItems: 'center'
  },

  buttonText: {
    color: '#ffffff',
    fontWeight: '800'
  }

});