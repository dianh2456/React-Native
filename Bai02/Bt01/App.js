import React, { useState } from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from
  'react-native-safe-area-context';

import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';

export default function App() {
  const [quantity, setQuantity] = useState(1);

  const price = 1890000;

  const increase = () => {
    setQuantity(prev => prev + 1);
  };

  const decrease = () => {
    setQuantity(prev => Math.max(1, prev - 1));
  };

  const handleOrder = () => {
    Alert.alert(
      'Đặt hàng thành công',
      `Số lượng: ${quantity}\nTổng tiền: ${(quantity * price).toLocaleString('vi-VN')} đ`
    );
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar
          barStyle="light-content"
          backgroundColor="#101113"
        />

        <Header quantity={quantity} />

        <Main
          quantity={quantity}
          price={price}
          onIncrease={increase}
          onDecrease={decrease}
        />

        <Footer
          total={quantity * price}
          onOrder={handleOrder}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101113',
  },
});