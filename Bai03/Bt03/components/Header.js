import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>❄</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>TECH ZONE</Text>

        <Text style={styles.subtitle}>
          ICE TECHNOLOGY EDITION
        </Text>

        <Text style={styles.author}>
          Nguyễn Lê Duy Anh
        </Text>
      </View>

      <View style={styles.badge}>
        <Text style={styles.badgeText}>ICE</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#CADCE8',
    marginBottom: 18,
  },

  logo: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: '#D9EEFC',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  logoText: {
    fontSize: 36,
    color: '#0284C7',
  },

  content: {
    flex: 1,
  },

  title: {
    fontSize: 24,
    fontWeight: '900',
    color: '#164E73',
    letterSpacing: 1,
  },

  subtitle: {
    fontSize: 9,
    color: '#5284A6',
    marginTop: 4,
    fontWeight: 'bold',
  },

  author: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 5,
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 12,
    backgroundColor: '#E0F2FE',
  },

  badgeText: {
    color: '#0284C7',
    fontSize: 11,
    fontWeight: 'bold',
  },
});