
import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';

export default function ProgressBar({ current, total }) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: current / total,
      duration: 350,
      useNativeDriver: false,
    }).start();
  }, [current, total, progress]);

  const width = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View>
      <View style={styles.row}>
        <Text style={styles.text}>Tiến độ học tập</Text>
        <Text style={styles.number}>{current}/{total} thẻ</Text>
      </View>

      <View style={styles.track}>
        <Animated.View style={[styles.fill, { width }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  text: { color: '#CBD5E1', fontSize: 14 },
  number: { color: '#38BDF8', fontWeight: 'bold' },
  track: {
    height: 9,
    backgroundColor: '#334155',
    borderRadius: 10,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#38BDF8',
    borderRadius: 10,
  },
});
