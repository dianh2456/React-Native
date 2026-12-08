import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';

export default function InputCard({ value, onChange }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Nhập văn bản
        </Text>

        <Text style={styles.counter}>
          {Array.from(value).length} ký tự
        </Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Nhập nội dung tại đây..."
        placeholderTextColor="#b99a80"
        value={value}
        onChangeText={onChange}
        multiline
        textAlignVertical="top"
      />

      <Text style={styles.hint}>
        Nhập nội dung bạn muốn sao chép.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#fed7aa',
    marginBottom: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    color: '#9a3412',
    fontSize: 16,
    fontWeight: 'bold',
  },
  counter: {
    color: '#c2410c',
    backgroundColor: '#ffedd5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    fontSize: 12,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#fff7ed',
    color: '#431407',
    fontSize: 16,
    minHeight: 120,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#fdba74',
  },
  hint: {
    color: '#a16207',
    fontSize: 12,
    marginTop: 12,
  },
});