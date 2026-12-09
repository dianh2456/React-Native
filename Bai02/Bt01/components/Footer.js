import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function Footer({ total, onOrder }) {
  return (
    <View style={styles.footer}>
      <View style={styles.row}>
        <View>
          <Text style={styles.label}>
            TỔNG THANH TOÁN
          </Text>

          <Text style={styles.total}>
            {total.toLocaleString('vi-VN')} đ
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={onOrder}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            Đặt hàng →
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.copyright}>
        SNEAKER STUDIO • MyApp_V2
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: '#303239',
    backgroundColor: '#18191D',
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  label: {
    color: '#858993',
    fontSize: 10,
    letterSpacing: 1,
  },

  total: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '900',
    marginTop: 5,
  },

  button: {
    backgroundColor: '#C5FF41',
    paddingHorizontal: 23,
    paddingVertical: 17,
    borderRadius: 13,
  },

  buttonText: {
    color: '#101113',
    fontSize: 14,
    fontWeight: '900',
  },

  copyright: {
    color: '#646872',
    fontSize: 10,
    textAlign: 'center',
    letterSpacing: 1,
    marginTop: 15,
  },
});