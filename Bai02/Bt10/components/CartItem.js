import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useDispatch } from 'react-redux';

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../store/cart';

import { COLORS, money } from '../theme';

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <View style={styles.card}>
      <View
        style={[
          styles.image,
          { backgroundColor: item.color },
        ]}
      >
        <Text style={styles.emoji}>
          {item.emoji}
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.name}>
          {item.name}
        </Text>

        <Text style={styles.unitPrice}>
          {money(item.price)} / sản phẩm
        </Text>

        <Text style={styles.price}>
          {money(item.price * item.quantity)}
        </Text>

        <View style={styles.controls}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() =>
              dispatch(decreaseQuantity(item.id))
            }
          >
            <Text style={styles.quantityButtonText}>
              −
            </Text>
          </TouchableOpacity>

          <Text style={styles.quantity}>
            {item.quantity}
          </Text>

          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() =>
              dispatch(increaseQuantity(item.id))
            }
          >
            <Text style={styles.quantityButtonText}>
              +
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() =>
          dispatch(removeFromCart(item.id))
        }
      >
        <Text style={styles.deleteText}>
          Xóa
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
  },

  image: {
    width: 80,
    height: 100,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emoji: {
    fontSize: 46,
  },

  content: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  unitPrice: {
    color: COLORS.muted,
    fontSize: 11,
    marginVertical: 5,
  },

  price: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 15,
  },

  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },

  quantityButton: {
    width: 30,
    height: 30,
    backgroundColor: COLORS.secondary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },

  quantityButtonText: {
    fontSize: 20,
    color: COLORS.primaryDark,
    fontWeight: 'bold',
  },

  quantity: {
    minWidth: 35,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  deleteButton: {
    alignSelf: 'flex-start',
    padding: 6,
  },

  deleteText: {
    color: COLORS.danger,
    fontSize: 12,
    fontWeight: 'bold',
  },
});