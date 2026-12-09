
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function Footer() {
  return (
    <View style={styles.container}>
      <Ionicons
        name="shield-checkmark-outline"
        size={24}
        color={COLORS.primary}
      />

      <Text style={styles.title}>AURORA MONITOR v1.0</Text>

      <Text style={styles.text}>
        Nguyễn Lê Duy Anh
      </Text>

      <Text style={styles.text}>
        React Native • Bài 03 • Bt05
      </Text>

      <Text style={styles.copyright}>
        © 2026 AURORA DEVICE
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 28,
    paddingTop: 20,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    alignItems: 'center',
  },
  title: {
    color: COLORS.primary,
    fontWeight: '900',
    letterSpacing: 2,
    fontSize: 12,
    marginVertical: 10,
  },
  text: {
    color: COLORS.muted,
    fontSize: 12,
    marginBottom: 5,
  },
  copyright: {
    color: '#64748B',
    fontSize: 10,
    marginTop: 12,
  },
});
