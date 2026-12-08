import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cart';
import { COLORS, money } from '../theme';

export default function ProductCard({
  product,
  onPress,
}) {
  const dispatch = useDispatch();

  return (
    <View style={styles.card}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => onPress(product)}
      >
        <View
          style={[
            styles.image,
            { backgroundColor: product.color },
          ]}
        >
          <Text style={styles.emoji}>
            {product.emoji}
          </Text>

          <Text style={styles.tag}>
            FRESH
          </Text>
        </View>

        <Text style={styles.category}>
          {product.category}
        </Text>

        <Text style={styles.name}>
          {product.name}
        </Text>

        <Text style={styles.price}>
          {money(product.price)}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => dispatch(addToCart(product))}
      >
        <Text style={styles.buttonText}>
          ＋ Thêm giỏ hàng
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    padding: 10,
    marginBottom: 14,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  image: {
    height: 130,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emoji: {
    fontSize: 68,
  },

  tag: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: COLORS.white,
    color: COLORS.primary,
    fontSize: 9,
    fontWeight: 'bold',
    padding: 5,
    borderRadius: 7,
  },

  category: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 12,
  },

  name: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: 5,
    minHeight: 36,
  },

  price: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: 'bold',
  },
});