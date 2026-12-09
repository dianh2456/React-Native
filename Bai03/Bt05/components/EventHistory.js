
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function EventHistory({ events }) {
  return (
    <View>
      <View style={styles.heading}>
        <View style={styles.left}>
          <Ionicons
            name="time-outline"
            size={23}
            color={COLORS.primary}
          />
          <Text style={styles.title}>Nhật ký hoạt động</Text>
        </View>

        <Text style={styles.count}>
          {events.length}/5
        </Text>
      </View>

      {events.length === 0 && (
        <Text style={styles.empty}>
          Chưa có sự kiện được ghi nhận.
        </Text>
      )}

      {events.map((event, index) => (
        <View key={event.id} style={styles.card}>
          <View style={[
            styles.icon,
            { backgroundColor: event.color + '20' }
          ]}>
            <Ionicons
              name={event.icon}
              size={20}
              color={event.color}
            />
          </View>

          <View style={styles.info}>
            <Text style={styles.eventTitle}>{event.title}</Text>
            <Text style={styles.time}>
              {event.date} • {event.time}
            </Text>
          </View>

          {index === 0 ? (
            <Text style={styles.latest}>MỚI</Text>
          ) : (
            <View style={[
              styles.dot,
              { backgroundColor: event.color }
            ]} />
          )}
        </View>
      ))}

      <Text style={styles.note}>
        Hệ thống tự động giữ lại 5 sự kiện mới nhất.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    fontSize: 18,
    color: COLORS.white,
    fontWeight: '800',
  },
  count: {
    color: COLORS.primary,
    backgroundColor: '#29234D',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    fontWeight: 'bold',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    padding: 12,
    marginBottom: 9,
  },
  icon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  eventTitle: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 13,
  },
  time: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 5,
  },
  latest: {
    color: COLORS.primary,
    fontSize: 9,
    fontWeight: 'bold',
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 5,
  },
  empty: {
    color: COLORS.muted,
    textAlign: 'center',
    padding: 20,
  },
  note: {
    color: COLORS.muted,
    fontSize: 11,
    textAlign: 'center',
    marginTop: 8,
  },
});
