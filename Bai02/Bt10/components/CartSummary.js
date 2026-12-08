import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useSelector } from 'react-redux';

import {
  selectTotalQuantity,
  selectTotalPrice,
} from '../store/cart';

import { COLORS, money } from '../theme';

export default function CartSummary({ onCheckout }) {
  const quantity = useSelector(selectTotalQuantity);
  const total = useSelector(selectTotalPrice);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        Tổng kết đơn hàng
      </Text>

      <View style={styles.row}>
        <Text style={styles.label}>
          Tổng số lượng
        </Text>

        <Text style={styles.value}>
          {quantity} sản phẩm
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>
          Tạm tính
        </Text>

        <Text style={styles.value}>
          {money(total)}
        </Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>
          Phí giao hàng
        </Text>

        <Text style={styles.free}>
          Miễn phí
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.row}>
        <Text style={styles.totalLabel}>
          Tổng thanh toán
        </Text>

        <Text style={styles.totalPrice}>
          {money(total)}
        </Text>
      </View>

      {onCheckout && (
        <TouchableOpacity
          disabled={quantity === 0}
          style={[
            styles.button,
            quantity === 0 && styles.disabled,
          ]}
          onPress={onCheckout}
        >
          <Text style={styles.buttonText}>
            Tiến hành thanh toán →
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 18,
    marginTop: 15,
  },

  heading: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 18,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  label: {
    color: COLORS.muted,
    fontSize: 13,
  },

  value: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '600',
  },

  free: {
    color: COLORS.success,
    fontWeight: 'bold',
    fontSize: 13,
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 10,
  },

  totalLabel: {
    color: COLORS.text,
    fontWeight: 'bold',
    fontSize: 14,
  },

  totalPrice: {
    color: COLORS.primary,
    fontSize: 21,
    fontWeight: 'bold',
  },

  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 13,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },

  disabled: {
    opacity: 0.4,
  },

  buttonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
});