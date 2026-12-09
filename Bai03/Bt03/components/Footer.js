import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Footer() {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>❄</Text>

      <Text style={styles.title}>
        TECH ZONE
      </Text>

      <Text style={styles.author}>
        Nguyễn Lê Duy Anh
      </Text>

      <Text style={styles.description}>
        Bài 3 - BT03 - ScreenApp
      </Text>

      <Text style={styles.copyright}>
        React Native | Responsive Design
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CADCE8',
    borderRadius: 20,
    padding: 22,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 20,
  },

  icon: {
    fontSize: 30,
    color: '#38A3DB',
    marginBottom: 5,
  },

  title: {
    fontSize: 20,
    fontWeight: '900',
    color: '#164E73',
  },

  author: {
    color: '#0369A1',
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
  },

  description: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 8,
  },

  copyright: {
    color: '#94A3B8',
    fontSize: 10,
    marginTop: 8,
  },
});