import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cart';
import { COLORS, money } from '../theme';

export default function ProductDetail({
  product,
  onBack,
  onCart,
}) {
  const dispatch = useDispatch();

  if (!product) return null;

  return (
    <ScrollView
      contentContainerStyle={styles.container}
    >
      <TouchableOpacity onPress={onBack}>
        <Text style={styles.back}>
          ← Quay lại cửa hàng
        </Text>
      </TouchableOpacity>

      <View
        style={[
          styles.image,
          { backgroundColor: product.color },
        ]}
      >
        <Text style={styles.emoji}>
          {product.emoji}
        </Text>
      </View>

      <Text style={styles.category}>
        SWEET STUDIO / {product.category}
      </Text>

      <Text style={styles.name}>
        {product.name}
      </Text>

      <Text style={styles.price}>
        {money(product.price)}
      </Text>

      <View style={styles.info}>
        <Text style={styles.infoText}>
          ★ 4.9
        </Text>

        <Text style={styles.infoText}>
          ✓ Còn hàng
        </Text>

        <Text style={styles.infoText}>
          ♡ Bánh tươi
        </Text>
      </View>

      <Text style={styles.heading}>
        Giới thiệu sản phẩm
      </Text>

      <Text style={styles.description}>
        {product.description}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => dispatch(addToCart(product))}
      >
        <Text style={styles.buttonText}>
          🛒 Thêm vào giỏ hàng
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.outlineButton}
        onPress={onCart}
      >
        <Text style={styles.outlineText}>
          Xem giỏ hàng
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 35,
  },

  back: {
    color: COLORS.primary,
    fontWeight: 'bold',
    marginBottom: 18,
  },

  image: {
    height: 270,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 28,
  },

  emoji: {
    fontSize: 145,
  },

  category: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginTop: 24,
  },

  name: {
    color: COLORS.text,
    fontWeight: 'bold',
    fontSize: 30,
    marginTop: 10,
  },

  price: {
    fontSize: 26,
    color: COLORS.primary,
    fontWeight: 'bold',
    marginVertical: 12,
  },

  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.secondary,
    borderRadius: 12,
    padding: 14,
    marginVertical: 15,
  },

  infoText: {
    color: COLORS.primaryDark,
    fontSize: 12,
    fontWeight: 'bold',
  },

  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.text,
    marginVertical: 10,
  },

  description: {
    fontSize: 15,
    lineHeight: 25,
    color: COLORS.muted,
    marginBottom: 28,
  },

  button: {
    backgroundColor: COLORS.primary,
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
  },

  buttonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 15,
  },

  outlineButton: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 14,
    padding: 15,
    alignItems: 'center',
    marginTop: 12,
  },

  outlineText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
});