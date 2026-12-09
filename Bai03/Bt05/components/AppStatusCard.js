
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function AppStatusCard({ appState }) {
  const states = {
    active: {
      title: 'Đang hoạt động',
      subtitle: 'Foreground · Active',
      color: COLORS.green,
    },
    background: {
      title: 'Đang chạy nền',
      subtitle: 'Background',
      color: COLORS.yellow,
    },
    inactive: {
      title: 'Tạm ngưng',
      subtitle: 'Inactive',
      color: COLORS.secondary,
    },
  };

  const current = states[appState] || {
    title: 'Đang xác định',
    subtitle: 'Unknown',
    color: COLORS.muted,
  };

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.icon}>
          <Ionicons
            name="pulse-outline"
            size={28}
            color={COLORS.primary}
          />
        </View>

        <View style={styles.info}>
          <Text style={styles.label}>TRẠNG THÁI ỨNG DỤNG</Text>
          <Text style={[styles.title, { color: current.color }]}>
            {current.title}
          </Text>
          <Text style={styles.subtitle}>{current.subtitle}</Text>
        </View>

        <View style={[styles.dot, {
          backgroundColor: current.color
        }]} />
      </View>

      <View style={styles.line} />

      <Text style={styles.note}>
        AppState • Tự động giám sát vòng đời ứng dụng
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 22,
    padding: 17,
    marginBottom: 14,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    backgroundColor: '#29234D',
    padding: 12,
    borderRadius: 16,
  },
  info: {
    flex: 1,
    marginLeft: 13,
  },
  label: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  title: {
    fontSize: 21,
    fontWeight: '900',
    marginVertical: 5,
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 12,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 10,
  },
  line: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 15,
  },
  note: {
    color: COLORS.muted,
    fontSize: 11,
  },
});
