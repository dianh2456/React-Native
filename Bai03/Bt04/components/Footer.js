import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function Footer() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="sparkles-outline"
        size={24}
        color="#A07AC9"
      />

      <Text style={styles.title}>
        AURORA PROFILE
      </Text>

      <Text style={styles.author}>
        Designed by Nguyễn Lê Duy Anh
      </Text>

      <Text style={styles.description}>
        React Native • AsyncStorage • Bài 03 - BT04
      </Text>

      <Text style={styles.copyright}>
        © 2026 Aurora Digital Identity
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  title: {
    fontSize: 15,
    letterSpacing: 3,
    fontWeight: '900',
    color: '#8A66B2',
    marginTop: 8,
  },
  author: {
    color: '#8F7AA6',
    fontSize: 12,
    marginTop: 7,
  },
  description: {
    color: '#AD9CBE',
    fontSize: 10,
    marginTop: 5,
    textAlign: 'center',
  },
  copyright: {
    color: '#BAABCA',
    fontSize: 10,
    marginTop: 12,
  },
});