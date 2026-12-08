import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import {
  Provider,
  useDispatch,
  useSelector,
} from 'react-redux';

import {
  store,
  clearCart,
  selectCartItems,
  selectTotalQuantity,
  selectTotalPrice,
} from './store/cart';

import { products } from './data/products';
import { COLORS, money } from './theme';

import ProductCard from './components/ProductCard';
import ProductDetail from './components/ProductDetail';
import CartItem from './components/CartItem';
import CartBadge from './components/CartBadge';
import CartSummary from './components/CartSummary';

function ShoppingApp() {
  const dispatch = useDispatch();

  const cartItems = useSelector(selectCartItems);
  const quantity = useSelector(selectTotalQuantity);
  const total = useSelector(selectTotalPrice);

  const [screen, setScreen] = useState('home');
  const [selectedProduct, setSelectedProduct] =
    useState(null);

  const [search, setSearch] = useState('');

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const [error, setError] = useState('');
  const [order, setOrder] = useState(null);

  const filteredProducts = products.filter(
    (product) =>
      product.name
        .toLowerCase()
        .includes(search.trim().toLowerCase())
  );

  const openDetail = (product) => {
    setSelectedProduct(product);
    setScreen('detail');
  };

  const openCheckout = () => {
    if (quantity === 0) return;

    setError('');
    setScreen('checkout');
  };

  const handleOrder = () => {
    if (quantity === 0) {
      setScreen('cart');
      return;
    }

    if (
      !customerName.trim() ||
      !phone.trim() ||
      !address.trim()
    ) {
      setError('Vui lòng nhập đầy đủ thông tin.');
      return;
    }

    if (!/^\d{10}$/.test(phone.trim())) {
      setError('Số điện thoại phải gồm 10 chữ số.');
      return;
    }

    const newOrder = {
      id: 'SS' + Date.now().toString().slice(-6),
      name: customerName.trim(),
      quantity: quantity,
      total: total,
    };

    setOrder(newOrder);
    dispatch(clearCart());

    setError('');
    setCustomerName('');
    setPhone('');
    setAddress('');
    setScreen('success');
  };

  const renderHome = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.page}
    >
      <View style={styles.hero}>
        <View style={styles.heroContent}>
          <Text style={styles.heroLabel}>
            FRESH BAKERY • EST. 2026
          </Text>

          <Text style={styles.heroTitle}>
            Một chút{'\n'}ngọt ngào.
          </Text>

          <Text style={styles.heroDescription}>
            Gửi yêu thương qua từng chiếc bánh.
          </Text>

          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>
              08 MÓN NGON
            </Text>
          </View>
        </View>

        <Text style={styles.heroEmoji}>🍰</Text>
      </View>

      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>🔍</Text>

        <TextInput
          style={styles.searchInput}
          placeholder="Tìm bánh yêu thích..."
          placeholderTextColor={COLORS.muted}
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <TouchableOpacity
            onPress={() => setSearch('')}
          >
            <Text style={styles.clearSearch}>×</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.eyebrow}>
            OUR COLLECTION
          </Text>

          <Text style={styles.sectionTitle}>
            Khám phá thực đơn
          </Text>
        </View>

        <Text style={styles.productCount}>
          {filteredProducts.length} sản phẩm
        </Text>
      </View>

      {filteredProducts.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🔍</Text>

          <Text style={styles.emptyTitle}>
            Không tìm thấy sản phẩm
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => setSearch('')}
          >
            <Text style={styles.primaryButtonText}>
              Xem tất cả sản phẩm
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.productGrid}>
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onPress={openDetail}
            />
          ))}
        </View>
      )}

      <Text style={styles.footerText}>
        SWEET STUDIO — Made with sweetness ♡
      </Text>
    </ScrollView>
  );

  const renderCart = () => (
    <ScrollView
      contentContainerStyle={styles.page}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.eyebrow}>
        YOUR SHOPPING BAG
      </Text>

      <Text style={styles.pageTitle}>
        Giỏ hàng của bạn
      </Text>

      <Text style={styles.subtitle}>
        Bạn đang có {quantity} sản phẩm trong giỏ.
      </Text>

      {cartItems.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>🛍️</Text>

          <Text style={styles.emptyTitle}>
            Giỏ hàng đang trống
          </Text>

          <Text style={styles.emptyDescription}>
            Hãy lựa chọn những món bánh yêu thích.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => setScreen('home')}
          >
            <Text style={styles.primaryButtonText}>
              Khám phá cửa hàng
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={item}
            />
          ))}

          <CartSummary
            onCheckout={openCheckout}
          />

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => setScreen('home')}
          >
            <Text style={styles.secondaryButtonText}>
              ← Tiếp tục mua sắm
            </Text>
          </TouchableOpacity>
        </>
      )}
    </ScrollView>
  );

  const renderCheckout = () => (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.page}
    >
      <TouchableOpacity
        onPress={() => setScreen('cart')}
      >
        <Text style={styles.backText}>
          ← Quay lại giỏ hàng
        </Text>
      </TouchableOpacity>

      <Text style={styles.eyebrow}>
        CHECKOUT
      </Text>

      <Text style={styles.pageTitle}>
        Thanh toán
      </Text>

      <Text style={styles.subtitle}>
        Hoàn tất thông tin để đặt hàng.
      </Text>

      <View style={styles.form}>
        <Text style={styles.formTitle}>
          Thông tin khách hàng
        </Text>

        <Text style={styles.inputLabel}>
          Họ và tên
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập họ và tên"
          placeholderTextColor={COLORS.muted}
          value={customerName}
          onChangeText={setCustomerName}
        />

        <Text style={styles.inputLabel}>
          Số điện thoại
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập số điện thoại"
          placeholderTextColor={COLORS.muted}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          maxLength={10}
        />

        <Text style={styles.inputLabel}>
          Địa chỉ giao hàng
        </Text>

        <TextInput
          style={[
            styles.input,
            styles.addressInput,
          ]}
          placeholder="Nhập địa chỉ giao hàng"
          placeholderTextColor={COLORS.muted}
          value={address}
          onChangeText={setAddress}
          multiline
        />

        <Text style={styles.formTitle}>
          Phương thức thanh toán
        </Text>

        <View style={styles.payment}>
          <Text style={styles.paymentIcon}>
            💵
          </Text>

          <View style={{ flex: 1 }}>
            <Text style={styles.paymentTitle}>
              Thanh toán khi nhận hàng
            </Text>

            <Text style={styles.paymentDescription}>
              COD — Thanh toán giả lập
            </Text>
          </View>

          <Text style={styles.paymentCheck}>●</Text>
        </View>

        {!!error && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>
              {error}
            </Text>
          </View>
        )}
      </View>

      <CartSummary />

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={handleOrder}
      >
        <Text style={styles.primaryButtonText}>
          Xác nhận đặt hàng
        </Text>
      </TouchableOpacity>

      <Text style={styles.demoText}>
        Đây là ứng dụng thực hành.
        Không phát sinh giao dịch thực tế.
      </Text>
    </ScrollView>
  );

  const renderSuccess = () => (
    <ScrollView
      contentContainerStyle={styles.successPage}
    >
      <View style={styles.successIcon}>
        <Text style={styles.successCheck}>✓</Text>
      </View>

      <Text style={styles.eyebrow}>
        THANK YOU!
      </Text>

      <Text style={styles.successTitle}>
        Đặt hàng thành công!
      </Text>

      <Text style={styles.successDescription}>
        Cảm ơn bạn đã lựa chọn SWEET STUDIO.
      </Text>

      {order && (
        <View style={styles.receipt}>
          <Text style={styles.receiptHeading}>
            THÔNG TIN ĐƠN HÀNG
          </Text>

          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>
              Mã đơn hàng
            </Text>

            <Text style={styles.receiptValue}>
              #{order.id}
            </Text>
          </View>

          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>
              Khách hàng
            </Text>

            <Text style={styles.receiptValue}>
              {order.name}
            </Text>
          </View>

          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>
              Số lượng
            </Text>

            <Text style={styles.receiptValue}>
              {order.quantity} sản phẩm
            </Text>
          </View>

          <View style={styles.receiptRow}>
            <Text style={styles.receiptLabel}>
              Tổng tiền
            </Text>

            <Text style={styles.receiptTotal}>
              {money(order.total)}
            </Text>
          </View>

          <View style={styles.successBadge}>
            <Text style={styles.successBadgeText}>
              ✓ Đã xác nhận đơn hàng
            </Text>
          </View>
        </View>
      )}

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => {
          setSearch('');
          setScreen('home');
        }}
      >
        <Text style={styles.primaryButtonText}>
          Tiếp tục mua sắm
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={COLORS.background}
      />

      <View style={styles.app}>
        {/* HEADER */}

        <View style={styles.header}>
          <TouchableOpacity
            style={styles.brand}
            onPress={() => setScreen('home')}
          >
            <View style={styles.logo}>
              <Text style={styles.logoText}>S</Text>
            </View>

            <View>
              <Text style={styles.brandName}>
                SWEET STUDIO
              </Text>

              <Text style={styles.brandSubtitle}>
                BAKERY & DESSERT
              </Text>
            </View>
          </TouchableOpacity>

          <CartBadge
            onPress={() => setScreen('cart')}
          />
        </View>

        {/* MAIN CONTENT */}

        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={
            Platform.OS === 'ios'
              ? 'padding'
              : undefined
          }
        >
          <View style={styles.main}>
            {screen === 'home' && renderHome()}

            {screen === 'detail' && (
              <ProductDetail
                product={selectedProduct}
                onBack={() => setScreen('home')}
                onCart={() => setScreen('cart')}
              />
            )}

            {screen === 'cart' && renderCart()}

            {screen === 'checkout' &&
              renderCheckout()}

            {screen === 'success' &&
              renderSuccess()}
          </View>
        </KeyboardAvoidingView>

        {/* BOTTOM MENU */}

        <View style={styles.bottomMenu}>
          <TouchableOpacity
            style={[
              styles.navItem,
              screen === 'home' &&
                styles.navActive,
            ]}
            onPress={() => setScreen('home')}
          >
            <Text style={styles.navIcon}>⌂</Text>

            <Text
              style={[
                styles.navText,
                screen === 'home' &&
                  styles.navTextActive,
              ]}
            >
              Cửa hàng
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.navItem,
              screen === 'cart' &&
                styles.navActive,
            ]}
            onPress={() => setScreen('cart')}
          >
            <Text style={styles.navIcon}>🛍️</Text>

            <Text
              style={[
                styles.navText,
                screen === 'cart' &&
                  styles.navTextActive,
              ]}
            >
              Giỏ hàng ({quantity})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.navItem,
              screen === 'checkout' &&
                styles.navActive,
              quantity === 0 && { opacity: 0.5 },
            ]}
            disabled={quantity === 0}
            onPress={openCheckout}
          >
            <Text style={styles.navIcon}>▤</Text>

            <Text
              style={[
                styles.navText,
                screen === 'checkout' &&
                  styles.navTextActive,
              ]}
            >
              Thanh toán
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <ShoppingApp />
    </Provider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 0,
  },

  app: {
    flex: 1,
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
    backgroundColor: COLORS.background,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  brand: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logo: {
    width: 44,
    height: 44,
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },

  logoText: {
    color: COLORS.white,
    fontSize: 28,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },

  brandName: {
    color: COLORS.primaryDark,
    fontWeight: 'bold',
    fontSize: 17,
    letterSpacing: 0.8,
  },

  brandSubtitle: {
    fontSize: 9,
    color: COLORS.muted,
    letterSpacing: 2,
    marginTop: 4,
  },

  main: {
    flex: 1,
  },

  page: {
    padding: 18,
    paddingBottom: 35,
  },

  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.secondary,
    borderRadius: 24,
    padding: 20,
    minHeight: 200,
    overflow: 'hidden',
  },

  heroContent: {
    flex: 1,
  },

  heroLabel: {
    color: COLORS.primary,
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  heroTitle: {
    fontSize: 32,
    lineHeight: 37,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginVertical: 12,
  },

  heroDescription: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 18,
  },

  heroEmoji: {
    fontSize: 85,
  },

  heroBadge: {
    backgroundColor: COLORS.primary,
    borderRadius: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginTop: 15,
  },

  heroBadgeText: {
    color: COLORS.white,
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    marginVertical: 20,
    paddingHorizontal: 13,
    height: 49,
  },

  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 13,
    color: COLORS.text,
  },

  clearSearch: {
    fontSize: 24,
    color: COLORS.muted,
    paddingHorizontal: 5,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 17,
  },

  eyebrow: {
    color: COLORS.primary,
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 7,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
  },

  productCount: {
    fontSize: 11,
    color: COLORS.muted,
  },

  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  footerText: {
    textAlign: 'center',
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 20,
  },

  pageTitle: {
    color: COLORS.text,
    fontSize: 29,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  subtitle: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 24,
  },

  empty: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    padding: 26,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },

  emptyEmoji: {
    fontSize: 65,
    marginBottom: 18,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
  },

  emptyDescription: {
    fontSize: 13,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 20,
  },

  primaryButton: {
    backgroundColor: COLORS.primary,
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20,
    width: '100%',
  },

  primaryButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
  },

  secondaryButton: {
    borderWidth: 1,
    borderColor: COLORS.primary,
    padding: 15,
    borderRadius: 14,
    marginTop: 15,
    alignItems: 'center',
  },

  secondaryButtonText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },

  backText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    marginBottom: 22,
  },

  form: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 18,
  },

  formTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 18,
  },

  inputLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: 13,
    color: COLORS.text,
    fontSize: 14,
    marginBottom: 18,
  },

  addressInput: {
    minHeight: 85,
    textAlignVertical: 'top',
  },

  payment: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 14,
    padding: 12,
    backgroundColor: COLORS.background,
  },

  paymentIcon: {
    fontSize: 26,
    marginRight: 10,
  },

  paymentTitle: {
    fontWeight: 'bold',
    color: COLORS.text,
    fontSize: 12,
  },

  paymentDescription: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 4,
  },

  paymentCheck: {
    fontSize: 19,
    color: COLORS.primary,
  },

  errorBox: {
    backgroundColor: '#FDE8E8',
    borderRadius: 10,
    padding: 12,
    marginTop: 15,
  },

  errorText: {
    color: COLORS.danger,
    fontSize: 13,
  },

  demoText: {
    color: COLORS.muted,
    textAlign: 'center',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 15,
  },

  successPage: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  successIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E0F3E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25,
  },

  successCheck: {
    fontSize: 58,
    color: COLORS.success,
    fontWeight: 'bold',
  },

  successTitle: {
    fontSize: 27,
    color: COLORS.text,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  successDescription: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 25,
  },

  receipt: {
    backgroundColor: COLORS.white,
    width: '100%',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  receiptHeading: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: 'bold',
    letterSpacing: 1,
    marginBottom: 22,
  },

  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  receiptLabel: {
    color: COLORS.muted,
    fontSize: 13,
  },

  receiptValue: {
    color: COLORS.text,
    fontWeight: 'bold',
    fontSize: 13,
    flexShrink: 1,
    marginLeft: 10,
    textAlign: 'right',
  },

  receiptTotal: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 19,
  },

  successBadge: {
    backgroundColor: '#E0F3E8',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 5,
  },

  successBadgeText: {
    color: COLORS.success,
    fontWeight: 'bold',
    fontSize: 12,
  },

  bottomMenu: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    padding: 9,
    paddingBottom: 12,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 13,
  },

  navActive: {
    backgroundColor: COLORS.secondary,
  },

  navIcon: {
    fontSize: 23,
    color: COLORS.primaryDark,
    marginBottom: 4,
  },

  navText: {
    fontSize: 10,
    color: COLORS.muted,
  },

  navTextActive: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
});