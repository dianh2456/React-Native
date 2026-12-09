import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function Main({
  quantity,
  price,
  onIncrease,
  onDecrease,
}) {
  const [selectedSize, setSelectedSize] = useState(41);

  const sizes = [39, 40, 41, 42, 43];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.sectionHeader}>
        <Text style={styles.collection}>
          COLLECTION / 01
        </Text>

        <Text style={styles.stock}>
          ● Còn hàng
        </Text>
      </View>

      <View style={styles.imageCard}>
        <Text style={styles.backgroundText}>
          AIR
        </Text>

        <View style={styles.tag}>
          <Text style={styles.tagText}>
            NEW DROP
          </Text>
        </View>

        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=85',
          }}
          style={styles.productImage}
          resizeMode="contain"
        />

        <Text style={styles.imageCaption}>
          STREET SERIES — 001
        </Text>
      </View>

      <Text style={styles.category}>
        PERFORMANCE / LIFESTYLE
      </Text>

      <Text style={styles.productName}>
        Nike Air Revolution
      </Text>

      <View style={styles.priceRow}>
        <Text style={styles.price}>
          {price.toLocaleString('vi-VN')} đ
        </Text>

        <Text style={styles.rating}>
          ★ 4.9
        </Text>
      </View>

      <Text style={styles.description}>
        Thiết kế thể thao hiện đại, chất liệu nhẹ,
        đế đàn hồi và phong cách đường phố cá tính.
        Phù hợp cho các hoạt động hằng ngày.
      </Text>

      <Text style={styles.sectionTitle}>
        Chọn kích thước
      </Text>

      <View style={styles.sizeRow}>
        {sizes.map(size => (
          <TouchableOpacity
            key={size}
            onPress={() => setSelectedSize(size)}
            style={[
              styles.sizeButton,
              selectedSize === size &&
                styles.activeSize,
            ]}
          >
            <Text
              style={[
                styles.sizeText,
                selectedSize === size &&
                  styles.activeSizeText,
              ]}
            >
              {size}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.quantityCard}>
        <View>
          <Text style={styles.sectionTitle}>
            Số lượng
          </Text>

          <Text style={styles.quantityHint}>
            Chọn số lượng sản phẩm
          </Text>
        </View>

        <View style={styles.quantityControl}>
          <TouchableOpacity
            onPress={onDecrease}
            style={styles.minusButton}
          >
            <Text style={styles.minusText}>−</Text>
          </TouchableOpacity>

          <Text style={styles.quantityText}>
            {quantity}
          </Text>

          <TouchableOpacity
            onPress={onIncrease}
            style={styles.plusButton}
          >
            <Text style={styles.plusText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.serviceCard}>
        <Text style={styles.serviceText}>
          ✓ Miễn phí vận chuyển
        </Text>

        <Text style={styles.serviceText}>
          ✓ Đổi trả trong 7 ngày
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  content: {
    padding: 22,
    paddingBottom: 30,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  collection: {
    color: '#858993',
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: 'bold',
  },

  stock: {
    color: '#C5FF41',
    fontSize: 12,
  },

  imageCard: {
    height: 260,
    borderRadius: 25,
    backgroundColor: '#202228',
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },

  backgroundText: {
    position: 'absolute',
    fontSize: 130,
    fontWeight: '900',
    color: '#303239',
    letterSpacing: 12,
  },

  productImage: {
    width: '88%',
    height: 205,
    borderRadius: 16,
  },

  tag: {
    position: 'absolute',
    top: 14,
    left: 14,
    backgroundColor: '#C5FF41',
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 6,
    zIndex: 2,
  },

  tagText: {
    color: '#101113',
    fontSize: 10,
    fontWeight: '900',
  },

  imageCaption: {
    position: 'absolute',
    bottom: 12,
    color: '#A3A6AE',
    fontSize: 10,
    letterSpacing: 3,
  },

  category: {
    color: '#C5FF41',
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 22,
    fontWeight: 'bold',
  },

  productName: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '900',
    marginTop: 7,
  },

  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },

  price: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
  },

  rating: {
    color: '#FFD76A',
    fontSize: 16,
    fontWeight: 'bold',
  },

  description: {
    color: '#969AA4',
    fontSize: 13,
    lineHeight: 22,
    marginTop: 15,
    marginBottom: 22,
  },

  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  sizeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 22,
  },

  sizeButton: {
    width: '17%',
    height: 45,
    borderWidth: 1,
    borderColor: '#34363C',
    backgroundColor: '#202228',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeSize: {
    backgroundColor: '#C5FF41',
    borderColor: '#C5FF41',
  },

  sizeText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },

  activeSizeText: {
    color: '#101113',
  },

  quantityCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#202228',
    borderRadius: 16,
    padding: 16,
  },

  quantityHint: {
    color: '#858993',
    fontSize: 11,
    marginTop: 5,
  },

  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  minusButton: {
    width: 36,
    height: 36,
    backgroundColor: '#34363D',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  minusText: {
    color: '#FFFFFF',
    fontSize: 22,
  },

  quantityText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    minWidth: 36,
    textAlign: 'center',
  },

  plusButton: {
    width: 36,
    height: 36,
    backgroundColor: '#C5FF41',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  plusText: {
    color: '#101113',
    fontSize: 23,
    fontWeight: 'bold',
  },

  serviceCard: {
    marginTop: 20,
    gap: 9,
  },

  serviceText: {
    color: '#A0A4AD',
    fontSize: 12,
  },
});