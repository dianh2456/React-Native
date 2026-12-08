
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function StudyControls({
  onPrevious,
  onNext,
  onRemember,
  onReview,
  first,
  last,
  status,
}) {
  return (
    <View>
      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.button,
            styles.remember,
            status === 'remembered' && styles.selected,
          ]}
          onPress={onRemember}>
          <Text style={styles.text}>✓ Đã nhớ</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            styles.review,
            status === 'review' && styles.selected,
          ]}
          onPress={onReview}>
          <Text style={styles.text}>↻ Cần ôn tập</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          disabled={first}
          style={[
            styles.button,
            styles.previous,
            first && { opacity: 0.35 },
          ]}
          onPress={onPrevious}>
          <Text style={styles.text}>← Quay lại</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.next]}
          onPress={onNext}>
          <Text style={styles.text}>
            {last ? 'Hoàn thành ✓' : 'Tiếp theo →'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 5,
    marginHorizontal: 4,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  remember: { backgroundColor: '#15803D' },
  review: { backgroundColor: '#B45309' },
  previous: { backgroundColor: '#334155' },
  next: { backgroundColor: '#0369A1' },
  selected: { borderColor: '#FFFFFF' },
  text: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
