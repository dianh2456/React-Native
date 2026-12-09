
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header({ granted }) {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.logo}>
          PULSE<Text style={styles.dot}>.</Text>
        </Text>
        <Text style={styles.subtitle}>PERSONAL GPS JOURNAL</Text>
      </View>

      <View style={styles.badge}>
        <Ionicons
          name="radio-outline"
          size={16}
          color={granted ? '#D4FA52' : '#FF7373'}
        />
        <Text style={{
          color: granted ? '#D4FA52' : '#FF7373',
          fontWeight: 'bold',
          fontSize: 11
        }}>
          {granted ? 'GPS ON' : 'GPS OFF'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: -2,
  },
  dot: {
    color: '#D4FA52',
  },
  subtitle: {
    color: '#858A83',
    fontSize: 9,
    letterSpacing: 2,
  },
  badge: {
    backgroundColor: '#232820',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});
