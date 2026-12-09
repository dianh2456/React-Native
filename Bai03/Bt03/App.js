import React from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  StatusBar,
  useWindowDimensions,
  Platform,
} from 'react-native';

import Header from './components/Header';
import ScreenInfo from './components/ScreenInfo';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';

import { products } from './data/products';

export default function App() {
  // Lấy kích thước vùng hiển thị
  const { width, height } = useWindowDimensions();

  // Xác định hướng màn hình
  const orientation =
    width > height ? 'Ngang' : 'Dọc';

  // Xác định số cột theo chiều rộng
  const columns =
    width < 500 ? 1 : width < 900 ? 2 : 3;

  // Khoảng cách giữa các thẻ
  const spacing = 12;
  const padding = 16;

  // Tính chiều rộng từng thẻ
  const cardWidth =
    (width -
      padding * 2 -
      spacing * (columns - 1)) /
    columns;

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#EAF6FF"
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header />

        <ScreenInfo
          width={width}
          height={height}
          orientation={orientation}
          columns={columns}
        />

        <View style={styles.sectionHeader}>
          <View style={styles.sectionContent}>
            <Text style={styles.sectionTitle}>
              Thiết bị công nghệ
            </Text>

            <Text style={styles.sectionSubtitle}>
              Khám phá bộ sưu tập Ice Technology
            </Text>
          </View>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {products.length} sản phẩm
            </Text>
          </View>
        </View>

        <View style={styles.productGrid}>
          {products.map((product, index) => (
            <View
              key={product.id}
              style={{
                marginRight:
                  (index + 1) % columns === 0
                    ? 0
                    : spacing,
              }}
            >
              <ProductCard
                product={product}
                cardWidth={cardWidth}
              />
            </View>
          ))}
        </View>

        <Footer />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF6FF',
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 24
        : Platform.OS === 'ios'
        ? 50
        : 0,
  },

  scrollView: {
    flex: 1,
  },

  content: {
    padding: 16,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  sectionContent: {
    flex: 1,
    marginRight: 8,
  },

  sectionTitle: {
    color: '#164E73',
    fontSize: 21,
    fontWeight: '900',
  },

  sectionSubtitle: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 5,
  },

  badge: {
    backgroundColor: '#D5EAF8',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
  },

  badgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0369A1',
  },

  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'flex-start',
  },
});