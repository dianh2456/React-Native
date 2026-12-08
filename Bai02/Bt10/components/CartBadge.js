import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useSelector } from 'react-redux';
import { selectTotalQuantity } from '../store/cart';
import { COLORS } from '../theme';

export default function CartBadge({ onPress }) {
  const quantity = useSelector(selectTotalQuantity);

  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
    >
      <Text style={styles.icon}>🛒</Text>

      <View style={styles.badge}>
        <Text style={styles.badgeText}>
          {quantity > 99 ? '99+' : quantity}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 48,
    height: 48,
    backgroundColor: COLORS.secondary,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    fontSize: 24,
  },

  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    minWidth: 22,
    height: 22,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: COLORS.white,
    paddingHorizontal: 3,
  },

  badgeText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
});