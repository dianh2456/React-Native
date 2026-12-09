import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function Header({ profile }) {
  const name = profile?.fullname || 'Nguyễn Lê Duy Anh';

  const initials = name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map(word => word.charAt(0).toUpperCase())
    .join('');

  return (
    <LinearGradient
      colors={['#49317D', '#9565BC', '#529AC8']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.circleOne} />
      <View style={styles.circleTwo} />

      <View style={styles.top}>
        <Text style={styles.brand}>
          ✦ AURORA DIGITAL ID
        </Text>

        <Ionicons
          name="sparkles-outline"
          size={25}
          color="#FFFFFF"
        />
      </View>

      <Text style={styles.title}>My Profile.</Text>

      <Text style={styles.subtitle}>
        Không gian hồ sơ của riêng bạn
      </Text>

      <View style={styles.divider} />

      <View style={styles.profileRow}>
        <View style={styles.avatar}>
          <Text style={styles.initials}>
            {initials}
          </Text>
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{name}</Text>

          <Text style={styles.role}>
            STUDENT • REACT NATIVE
          </Text>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {profile ? '● Đã lưu hồ sơ' : '○ Chưa lưu hồ sơ'}
            </Text>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 28,
    padding: 23,
    overflow: 'hidden',
    marginBottom: 20,
  },
  circleOne: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: 'rgba(255,255,255,0.10)',
    top: -100,
    right: -65,
  },
  circleTwo: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(190,240,255,0.15)',
    bottom: -100,
    left: -40,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    color: '#F0DEFF',
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 38,
    fontWeight: '900',
    color: '#FFFFFF',
    marginTop: 12,
  },
  subtitle: {
    color: '#EEE4FA',
    fontSize: 13,
    marginTop: 5,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.25)',
    marginVertical: 20,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    backgroundColor: 'rgba(255,255,255,0.20)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '900',
  },
  name: {
    fontSize: 17,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  role: {
    color: '#EDE0FF',
    fontSize: 9,
    letterSpacing: 1,
    marginTop: 5,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.20)',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 8,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
});