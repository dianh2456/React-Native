import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../theme';

export default function Header() {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.caption}>
          DESIGNED FOR YOUR MIND
        </Text>

        <Text style={styles.logo}>
          NOTEBOOK
          <Text style={styles.accent}> X.</Text>
        </Text>
      </View>

      <View style={styles.avatar}>
        <Text style={styles.avatarText}>NX</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 18,
  },

  caption: {
    color: COLORS.muted,
    fontSize: 10,
    letterSpacing: 2,
    marginBottom: 5,
  },

  logo: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
  },

  accent: {
    color: COLORS.primary,
  },

  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: COLORS.primary,
    fontWeight: '800',
    fontSize: 15,
  },
});