
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { formatDate, formatDuration } from '../utils/gps';

export default function HistoryCard({ item, onCopy }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.icon}>
          <Ionicons name="footsteps-outline" size={25} color="#D4FA52" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Hành trình GPS</Text>
          <Text style={styles.date}>{formatDate(item.startTime)}</Text>
        </View>

        <TouchableOpacity
          style={styles.copy}
          onPress={() => onCopy(item)}
        >
          <Ionicons name="copy-outline" size={20} color="#D4FA52" />
        </TouchableOpacity>
      </View>

      <View style={styles.info}>
        <View style={styles.stat}>
          <Text style={styles.value}>{item.distance.toFixed(3)}</Text>
          <Text style={styles.label}>KM</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.value}>{formatDuration(item.duration)}</Text>
          <Text style={styles.label}>THỜI GIAN</Text>
        </View>

        <View style={styles.stat}>
          <Text style={styles.value}>{item.points}</Text>
          <Text style={styles.label}>ĐIỂM GPS</Text>
        </View>
      </View>

      <Text style={styles.saved}>✓ Đã lưu trên thiết bị</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1D211B',
    borderRadius: 22,
    padding: 17,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#30372A',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: '#303A24',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  date: {
    color: '#858A83',
    fontSize: 11,
    marginTop: 5,
  },
  copy: {
    padding: 10,
    backgroundColor: '#303A24',
    borderRadius: 12,
  },
  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 18,
  },
  stat: {
    alignItems: 'center',
    flex: 1,
  },
  value: {
    color: '#D4FA52',
    fontSize: 18,
    fontWeight: 'bold',
  },
  label: {
    color: '#92998A',
    fontSize: 9,
    marginTop: 5,
  },
  saved: {
    color: '#858A83',
    fontSize: 11,
    borderTopWidth: 1,
    borderColor: '#30372A',
    paddingTop: 12,
  },
});
