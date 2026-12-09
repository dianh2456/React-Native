import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        ☀ SUNSET COLLECTION
      </Text>

      <Text style={styles.title}>ClipboardApp</Text>

      <Text style={styles.subtitle}>
        Lưu từng dòng, kết nối ý tưởng.
      </Text>

      <View style={styles.line} />

      <Text style={styles.author}>
        Nguyễn Lê Duy Anh
      </Text>

      <Text style={styles.course}>
        REACT NATIVE • BÀI 03 - BT02
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#9a3412',
    padding: 24,
    borderRadius: 22,
    marginBottom: 20,
  },
  label: {
    color: '#fed7aa',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  title: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 16,
  },
  subtitle: {
    color: '#ffedd5',
    fontSize: 14,
    marginTop: 8,
  },
  line: {
    height: 1,
    backgroundColor: '#c2410c',
    marginVertical: 18,
  },
  author: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  course: {
    color: '#fed7aa',
    fontSize: 11,
    marginTop: 7,
    letterSpacing: 1,
  },
});