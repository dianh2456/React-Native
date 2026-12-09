import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ScreenInfo({
  width,
  height,
  orientation,
  columns,
}) {
  const information = [
    {
      label: 'CHIỀU RỘNG',
      value: `${Math.round(width)} px`,
      icon: '↔',
    },
    {
      label: 'CHIỀU CAO',
      value: `${Math.round(height)} px`,
      icon: '↕',
    },
    {
      label: 'HƯỚNG HIỂN THỊ',
      value: orientation,
      icon: '▣',
    },
    {
      label: 'BỐ CỤC',
      value: `${columns} cột`,
      icon: '▦',
    },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        THÔNG SỐ MÀN HÌNH
      </Text>

      <Text style={styles.subtitle}>
        ● Tự động cập nhật kích thước
      </Text>

      <View style={styles.grid}>
        {information.map((item) => (
          <View
            key={item.label}
            style={styles.card}
          >
            <Text style={styles.icon}>
              {item.icon}
            </Text>

            <Text style={styles.label}>
              {item.label}
            </Text>

            <Text style={styles.value}>
              {item.value}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.status}>
        <Text style={styles.statusText}>
          Responsive Layout đang hoạt động
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#DCEFFA',
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: '#BDD8EA',
    marginBottom: 24,
  },

  title: {
    fontSize: 17,
    color: '#164E73',
    fontWeight: '900',
  },

  subtitle: {
    color: '#0284C7',
    fontSize: 11,
    marginTop: 6,
    marginBottom: 16,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  card: {
    width: '48%',
    padding: 14,
    backgroundColor: '#F8FCFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#CFDFEA',
    marginBottom: 10,
  },

  icon: {
    color: '#38A3DB',
    fontSize: 22,
    marginBottom: 5,
  },

  label: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#64748B',
  },

  value: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0369A1',
    marginTop: 6,
  },

  status: {
    backgroundColor: '#CBE9FA',
    borderRadius: 10,
    padding: 10,
    marginTop: 4,
  },

  statusText: {
    color: '#0369A1',
    fontSize: 12,
    textAlign: 'center',
    fontWeight: '600',
  },
});