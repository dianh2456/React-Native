
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function Header() {
  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <View style={styles.logo}>
          <Ionicons name="hardware-chip-outline" size={30} color={COLORS.primary} />
        </View>

        <View style={styles.info}>
          <Text style={styles.title}>AURORA DEVICE</Text>
          <Text style={styles.subtitle}>SMART SYSTEM MONITOR</Text>
        </View>

        <View style={styles.live}>
          <View style={styles.dot} />
          <Text style={styles.liveText}>LIVE</Text>
        </View>
      </View>

      <Text style={styles.heading}>Trung tâm giám sát</Text>

      <Text style={styles.description}>
        Theo dõi trạng thái thiết bị theo thời gian thực.
      </Text>

      <Text style={styles.author}>
        DESIGNED BY NGUYỄN LÊ DUY ANH
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: 22,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },
  logo: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: '#241D48',
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
  },
  subtitle: {
    color: COLORS.primary,
    fontSize: 9,
    marginTop: 5,
    letterSpacing: 1.3,
  },
  live: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#123C32',
    padding: 8,
    borderRadius: 20,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: COLORS.green,
    marginRight: 5,
  },
  liveText: {
    color: COLORS.green,
    fontSize: 10,
    fontWeight: 'bold',
  },
  heading: {
    color: COLORS.white,
    fontSize: 29,
    fontWeight: '900',
  },
  description: {
    color: COLORS.muted,
    marginTop: 8,
    fontSize: 13,
  },
  author: {
    color: COLORS.primary,
    fontSize: 10,
    letterSpacing: 1.5,
    marginTop: 14,
    fontWeight: 'bold',
  },
});
