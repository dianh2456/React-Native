
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme';

export default function NetworkCard({ network }) {
  const connected = network.isConnected;

  const color =
    connected === null
      ? COLORS.muted
      : connected
      ? COLORS.green
      : COLORS.red;

  const background =
    connected === null
      ? '#17213C'
      : connected
      ? '#092C29'
      : '#351923';

  const types = {
    wifi: 'Wi-Fi',
    cellular: 'Dữ liệu di động',
    ethernet: 'Ethernet',
    bluetooth: 'Bluetooth',
    vpn: 'VPN',
    none: 'Không có kết nối',
    unknown: 'Chưa xác định',
    other: 'Kết nối khác',
  };

  return (
    <View style={[
      styles.card,
      { backgroundColor: background, borderColor: color + '55' }
    ]}>
      <View style={styles.top}>
        <Ionicons
          name={connected === false
            ? 'cloud-offline-outline'
            : 'wifi-outline'}
          size={38}
          color={color}
        />

        <View style={styles.info}>
          <Text style={styles.label}>KẾT NỐI MẠNG</Text>

          <Text style={[styles.title, { color }]}>
            {connected === null
              ? 'Đang kiểm tra'
              : connected
              ? 'Đã kết nối'
              : 'Mất kết nối'}
          </Text>
        </View>

        <View style={[styles.badge, { borderColor: color }]}>
          <Text style={{ color, fontSize: 10, fontWeight: 'bold' }}>
            {connected === null
              ? 'WAIT'
              : connected
              ? 'ONLINE'
              : 'OFFLINE'}
          </Text>
        </View>
      </View>

      <View style={styles.details}>
        <Text style={styles.detailLabel}>Loại kết nối</Text>
        <Text style={[styles.detailValue, { color }]}>
          {types[network.type] || network.type}
        </Text>
      </View>

      <View style={styles.details}>
        <Text style={styles.detailLabel}>Truy cập Internet</Text>
        <Text style={[styles.detailValue, { color }]}>
          {network.isInternetReachable === null
            ? 'Chưa xác định'
            : network.isInternetReachable
            ? 'Có'
            : 'Không'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 22,
    padding: 18,
    marginBottom: 15,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  label: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  title: {
    fontSize: 23,
    fontWeight: '900',
    marginTop: 5,
  },
  badge: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 10,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#FFFFFF15',
  },
  detailLabel: {
    color: COLORS.muted,
    fontSize: 12,
  },
  detailValue: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});
