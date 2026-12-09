
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { formatDuration } from '../utils/gps';

export default function DistanceCard({
  distance,
  seconds,
  tracking,
  points,
  active
}) {
  const circumference = 2 * Math.PI * 100;
  const progress = Math.min(distance / 1, 1);

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <Text style={styles.label}>LIVE ACTIVITY</Text>
        <Text style={styles.status}>
          {tracking
            ? active ? '● ĐANG GHI' : '● TẠM DỪNG'
            : '● SẴN SÀNG'}
        </Text>
      </View>

      <View style={styles.circleContainer}>
        <Svg width={240} height={240}>
          <Circle
            cx={120}
            cy={120}
            r={100}
            stroke="#343B2C"
            strokeWidth={14}
            fill="none"
          />

          <Circle
            cx={120}
            cy={120}
            r={100}
            stroke="#D4FA52"
            strokeWidth={14}
            fill="none"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={circumference * (1 - progress)}
            strokeLinecap="round"
            rotation={-90}
            originX={120}
            originY={120}
          />

          <Circle
            cx={120}
            cy={120}
            r={83}
            stroke="#30352A"
            strokeWidth={1}
            fill="none"
            strokeDasharray="3 7"
          />
        </Svg>

        <View style={styles.center}>
          <Text style={styles.small}>DISTANCE</Text>
          <Text style={styles.distance}>
            {distance.toFixed(3)}
          </Text>
          <Text style={styles.unit}>KILOMETERS</Text>
        </View>
      </View>

      <Text style={styles.goal}>
        Vòng đo tham chiếu 1 km
      </Text>

      <View style={styles.bottom}>
        <View style={styles.stat}>
          <Ionicons name="time-outline" size={22} color="#D4FA52" />
          <Text style={styles.value}>
            {formatDuration(seconds)}
          </Text>
          <Text style={styles.small}>THỜI GIAN</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.stat}>
          <Ionicons name="navigate-outline" size={22} color="#D4FA52" />
          <Text style={styles.value}>{points}</Text>
          <Text style={styles.small}>ĐIỂM GPS</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1D211B',
    borderRadius: 30,
    padding: 20,
    borderWidth: 1,
    borderColor: '#30372A',
    marginBottom: 18,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#9CA393',
    fontSize: 11,
    letterSpacing: 2,
  },
  status: {
    color: '#D4FA52',
    fontSize: 10,
    fontWeight: 'bold',
  },
  circleContainer: {
    alignSelf: 'center',
    marginTop: 20,
    width: 240,
    height: 240,
  },
  center: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: {
    color: '#92998A',
    fontSize: 10,
    letterSpacing: 1,
  },
  distance: {
    color: '#FFFFFF',
    fontSize: 49,
    fontWeight: '900',
    letterSpacing: -3,
    marginVertical: 4,
  },
  unit: {
    color: '#D4FA52',
    fontSize: 12,
    letterSpacing: 3,
    fontWeight: 'bold',
  },
  goal: {
    color: '#858A83',
    fontSize: 11,
    textAlign: 'center',
    marginBottom: 15,
  },
  bottom: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: '#343B2C',
    paddingTop: 20,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 7,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
  },
  divider: {
    width: 1,
    backgroundColor: '#343B2C',
  },
});
