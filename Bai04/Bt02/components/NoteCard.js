import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import {
  COLORS,
  categoryColor,
} from '../theme';

export default function NoteCard({
  note,
  onEdit,
  onDelete,
}) {
  const color = categoryColor(note.category);

  return (
    <View style={styles.card}>
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.content}
        onPress={onEdit}
      >
        <View style={styles.top}>
          <View
            style={[
              styles.tag,
              { backgroundColor: color + '20' },
            ]}
          >
            <Text
              style={{
                color,
                fontSize: 11,
                fontWeight: '700',
              }}
            >
              {note.category.toUpperCase()}
            </Text>
          </View>

          <Text style={styles.id}>
            #{note.id.slice(-6)}
          </Text>
        </View>

        <Text style={styles.title}>
          {note.title}
        </Text>

        <Text
          style={styles.description}
          numberOfLines={2}
        >
          {note.content || 'Chưa có nội dung'}
        </Text>

        <Text style={styles.date}>
          Cập nhật:{' '}
          {new Date(
            note.updatedAt
          ).toLocaleString('vi-VN')}
        </Text>
      </TouchableOpacity>

      <View style={styles.actions}>
        <TouchableOpacity
          onPress={onEdit}
          style={styles.button}
        >
          <Text style={styles.edit}>
            Chỉnh sửa
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onDelete}
          style={styles.button}
        >
          <Text style={styles.delete}>
            Xóa
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    marginBottom: 12,
    overflow: 'hidden',
  },

  content: {
    padding: 16,
  },

  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  tag: {
    borderRadius: 7,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },

  id: {
    color: COLORS.muted,
    fontSize: 10,
  },

  title: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
    marginTop: 13,
  },

  description: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 6,
  },

  date: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 14,
  },

  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },

  button: {
    paddingVertical: 12,
    paddingHorizontal: 17,
  },

  edit: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 12,
  },

  delete: {
    color: COLORS.danger,
    fontWeight: '600',
    fontSize: 12,
  },
});