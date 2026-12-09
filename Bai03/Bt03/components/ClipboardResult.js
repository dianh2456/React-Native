import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function ClipboardResult({ content }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        Nội dung Clipboard
      </Text>

      <View style={styles.result}>
        <Text
          selectable
          style={[
            styles.content,
            !content && styles.empty,
          ]}
        >
          {content || 'Chưa có nội dung được dán.'}
        </Text>
      </View>

      <Text style={styles.footer}>
        Số ký tự đã dán: {Array.from(content).length}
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
    marginTop: 18,
  },
  title: {
    color: '#9a3412',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 14,
  },
  result: {
    backgroundColor: '#fff7ed',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#fdba74',
    padding: 15,
    minHeight: 85,
    justifyContent: 'center',
  },
  content: {
    color: '#0f766e',
    fontSize: 16,
    lineHeight: 24,
  },
  empty: {
    color: '#a8a29e',
    fontStyle: 'italic',
    fontSize: 14,
  },
  footer: {
    color: '#a16207',
    fontSize: 12,
    marginTop: 12,
  },
});