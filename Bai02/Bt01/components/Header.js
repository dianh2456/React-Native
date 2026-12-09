import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function Header({ quantity }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.brand}>
          SNEAKER<Text style={styles.highlight}>.</Text>
        </Text>

        <Text style={styles.subtitle}>
          STUDIO / STREET CULTURE
        </Text>
      </View>

      <View style={styles.cart}>
        <Text style={styles.cartIcon}>🛒</Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {quantity}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 22,
    paddingVertical: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#292B30',
  },

  brand: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: 2,
  },

  highlight: {
    color: '#C5FF41',
  },

  subtitle: {
    color: '#777C85',
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 4,
  },

  cart: {
    width: 48,
    height: 48,
    backgroundColor: '#23252A',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cartIcon: {
    fontSize: 23,
  },

  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    minWidth: 22,
    height: 22,
    paddingHorizontal: 4,
    borderRadius: 12,
    backgroundColor: '#C5FF41',
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeText: {
    color: '#101113',
    fontSize: 11,
    fontWeight: 'bold',
  },
});