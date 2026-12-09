import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProductCard({
  product,
  cardWidth,
}) {
  return (
    <View
      style={[
        styles.card,
        { width: cardWidth },
      ]}
    >
      <View style={styles.imageBox}>
        <View style={styles.numberBadge}>
          <Text style={styles.numberText}>
            #{product.id}
          </Text>
        </View>

        <Text style={styles.productIcon}>
          {product.icon}
        </Text>

        <Text style={styles.collection}>
          ICE COLLECTION
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.category}>
          {product.category}
        </Text>

        <Text style={styles.name}>
          {product.name}
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.price}>
          {product.price}
        </Text>

        <View style={styles.stock}>
          <Text style={styles.stockText}>
            ● Còn hàng
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#C8DCE9',
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 3,

    shadowColor: '#7CAAC8',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },

  imageBox: {
    height: 155,
    backgroundColor: '#E4EEF5',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#D3E2EB',
  },

  numberBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    borderRadius: 9,
    paddingHorizontal: 9,
    paddingVertical: 5,
    backgroundColor: '#FFFFFF',
  },

  numberText: {
    color: '#0284C7',
    fontSize: 10,
    fontWeight: 'bold',
  },

  productIcon: {
    fontSize: 65,
  },

  collection: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#7A99B0',
    marginTop: 10,
    letterSpacing: 2,
  },

  content: {
    padding: 15,
    flex: 1,
  },

  category: {
    color: '#38A3DB',
    fontSize: 9,
    fontWeight: 'bold',
    marginBottom: 7,
  },

  name: {
    color: '#164E73',
    fontSize: 17,
    fontWeight: 'bold',
  },

  description: {
    color: '#64748B',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 8,
    flex: 1,
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 12,
  },

  price: {
    fontSize: 20,
    fontWeight: '900',
    color: '#0284C7',
  },

  stock: {
    backgroundColor: '#E0F2FE',
    padding: 9,
    borderRadius: 10,
    marginTop: 12,
  },

  stockText: {
    color: '#0369A1',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
});