import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function ResultCard({
  status,
  message,
  color,
  count,
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>
        ✦ TRẠNG THÁI HỆ THỐNG
      </Text>

      <View style={styles.statusRow}>
        <View
          style={[
            styles.dot,
            { backgroundColor: color },
          ]}
        />

        <Text
          style={[
            styles.status,
            { color: color },
          ]}
        >
          {status}
        </Text>
      </View>

      <Text style={styles.message}>
        {message}
      </Text>

      <View style={styles.line} />

      <View style={styles.bottom}>
        <Text style={styles.countLabel}>
          Số lần thao tác
        </Text>

        <Text style={styles.count}>
          {String(count).padStart(2, '0')}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#241942',
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#6545A0',
    marginBottom: 25,
  },
  label: {
    fontSize: 11,
    color: '#C4B5FD',
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
  },
  dot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    marginRight: 9,
  },
  status: {
    flex: 1,
    fontSize: 19,
    fontWeight: 'bold',
  },
  message: {
    color: '#DDD6FE',
    fontSize: 14,
    lineHeight: 23,
    marginTop: 12,
  },
  line: {
    height: 1,
    backgroundColor: '#493669',
    marginVertical: 17,
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  countLabel: {
    color: '#C4B5FD',
    fontSize: 13,
  },
  count: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
});