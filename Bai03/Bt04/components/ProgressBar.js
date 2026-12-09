import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProgressBar({ form }) {
  const fields = [
    form.studentId,
    form.fullname,
    form.className,
    form.email,
    form.hobbies,
  ];

  const completed = fields.filter(
    item => item.trim() !== ''
  ).length;

  const percent = Math.round(
    (completed / fields.length) * 100
  );

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>
          Tiến độ điền hồ sơ
        </Text>

        <Text style={styles.percent}>
          {percent}%
        </Text>
      </View>

      <View style={styles.track}>
        <LinearGradient
          colors={['#B48AF0', '#EBA6D4', '#75BFEB']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[
            styles.fill,
            { width: `${percent}%` },
          ]}
        />
      </View>

      <Text style={styles.caption}>
        {completed}/5 thông tin đã nhập
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F7F2FF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 22,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    color: '#71588D',
    fontSize: 12,
    fontWeight: '600',
  },
  percent: {
    color: '#895AC8',
    fontSize: 14,
    fontWeight: 'bold',
  },
  track: {
    height: 9,
    backgroundColor: '#E6DBF5',
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 10,
  },
  fill: {
    height: '100%',
    borderRadius: 10,
  },
  caption: {
    marginTop: 8,
    fontSize: 10,
    color: '#9B87B5',
  },
});