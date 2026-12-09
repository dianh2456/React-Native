
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileCard({ settings }) {
  const initials = settings.name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map(word => word[0])
    .join('')
    .toUpperCase() || 'U';

  return (
    <View style={styles.card}>
      <View style={styles.circle1} />
      <View style={styles.circle2} />

      <View style={styles.top}>
        <Text style={styles.label}>PERSONAL ACCOUNT</Text>
        <Ionicons name="shield-checkmark" size={22} color="#fff" />
      </View>

      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.initials}>{initials}</Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.name}>
            {settings.name || 'Người dùng'}
          </Text>
          <Text style={styles.email}>
            {settings.email || 'Chưa cập nhật email'}
          </Text>
          <Text style={styles.member}>● NEXUS MEMBER</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#5558DC',
    borderRadius: 24,
    padding: 22,
    overflow: 'hidden',
    marginBottom: 24,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
  },
  label: {
    color: '#DADAFE',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 22,
    backgroundColor: '#FFFFFF30',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FFFFFF50',
  },
  initials: {
    color: '#fff',
    fontSize: 25,
    fontWeight: 'bold',
  },
  name: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  email: {
    color: '#E0E1FF',
    fontSize: 12,
    marginTop: 5,
  },
  member: {
    color: '#C8FFD9',
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 9,
    letterSpacing: 1,
  },
  circle1: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: '#FFFFFF0E',
    right: -70,
    top: -90,
  },
  circle2: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#FFFFFF0B',
    right: -20,
    bottom: -95,
  },
});
