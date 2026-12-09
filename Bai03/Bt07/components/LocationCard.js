
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function LocationCard({ location }) {
  const coords = location?.coords;

  const data = [
    {
      icon: 'location-outline',
      label: 'VĨ ĐỘ',
      value: coords
        ? coords.latitude.toFixed(6) + '°'
        : '--',
    },
    {
      icon: 'navigate-outline',
      label: 'KINH ĐỘ',
      value: coords
        ? coords.longitude.toFixed(6) + '°'
        : '--',
    },
    {
      icon: 'locate-outline',
      label: 'ĐỘ CHÍNH XÁC',
      value: coords?.accuracy != null
        ? coords.accuracy.toFixed(1) + ' m'
        : '--',
    },
    {
      icon: 'time-outline',
      label: 'GHI NHẬN',
      value: location
        ? new Date(location.timestamp).toLocaleTimeString('vi-VN')
        : '--',
    },
  ];

  return (
    <View>
      <Text style={styles.heading}>GPS Metrics</Text>

      <View style={styles.grid}>
        {data.map(item => (
          <View key={item.label} style={styles.card}>
            <View style={styles.iconBox}>
              <Ionicons
                name={item.icon}
                size={22}
                color="#D4FA52"
              />
            </View>

            <Text style={styles.label}>{item.label}</Text>
            <Text style={styles.value}>{item.value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: '800',
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48.5%',
    backgroundColor: '#1D211B',
    borderRadius: 20,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#30372A',
  },
  iconBox: {
    backgroundColor: '#303A24',
    width: 39,
    height: 39,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },
  label: {
    color: '#92998A',
    fontSize: 10,
    letterSpacing: 1,
    marginBottom: 6,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
