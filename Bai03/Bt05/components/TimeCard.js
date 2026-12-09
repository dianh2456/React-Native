
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

function Item({ title, value, icon, color }) {
  return (
    <View style={styles.card}>
      <View style={[styles.icon, {
        backgroundColor: color + '20'
      }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>

      <Text style={styles.label}>{title}</Text>

      <Text style={[styles.time, { color }]}>
        {value || '--:--:--'}
      </Text>

      <Text style={styles.note}>
        {value ? 'Lần gần nhất' : 'Chưa ghi nhận'}
      </Text>
    </View>
  );
}

export default function TimeCard({ background, foreground }) {
  return (
    <View style={styles.row}>
      <Item
        title="BACKGROUND"
        value={background}
        icon="arrow-down-circle-outline"
        color={COLORS.yellow}
      />

      <Item
        title="FOREGROUND"
        value={foreground}
        icon="arrow-up-circle-outline"
        color={COLORS.secondary}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  card: {
    flex: 1,
    padding: 14,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    color: COLORS.muted,
    fontWeight: 'bold',
    fontSize: 10,
    marginTop: 12,
    letterSpacing: 0.6,
  },
  time: {
    fontSize: 21,
    fontWeight: '900',
    marginTop: 7,
  },
  note: {
    fontSize: 10,
    color: COLORS.muted,
    marginTop: 6,
  },
});
