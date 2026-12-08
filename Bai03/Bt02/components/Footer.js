import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function Footer() {
  return (
    <View style={styles.container}>
      <Text style={styles.star}>
        ✦
      </Text>

      <Text style={styles.name}>
        NGUYỄN LÊ DUY ANH
      </Text>

      <Text style={styles.description}>
        AllertApp • React Native • 2026
      </Text>

      <Text style={styles.description}>
        Bài 03 - Bài tập 01
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#493669',
    marginTop: 15,
    paddingVertical: 18,
  },
  star: {
    fontSize: 24,
    color: '#C084FC',
    marginBottom: 7,
  },
  name: {
    color: '#C4B5FD',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  description: {
    color: '#A89BC5',
    fontSize: 11,
    marginTop: 6,
  },
});