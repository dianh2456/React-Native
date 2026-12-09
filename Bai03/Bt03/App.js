import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  StatusBar,
  StyleSheet,
  Keyboard,
  Platform,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import Header from './components/Header';
import InputCard from './components/InputCard';
import ActionButton from './components/ActionButton';
import ClipboardResult from './components/ClipboardResult';

export default function App() {
  const [input, setInput] = useState('');
  const [pastedText, setPastedText] = useState('');

  const [message, setMessage] = useState(
    'Sẵn sàng thực hiện thao tác.'
  );

  const [status, setStatus] = useState('normal');

  const notify = (text, type = 'success') => {
    setMessage(text);
    setStatus(type);
  };

  // Sao chép văn bản
  const handleCopy = async () => {
    if (!input.trim()) {
      notify(
        'Vui lòng nhập nội dung trước khi sao chép!',
        'error'
      );
      return;
    }

    try {
      const success = await Clipboard.setStringAsync(input);

      if (success === false) {
        notify('Không thể sao chép nội dung.', 'error');
        return;
      }

      Keyboard.dismiss();

      notify('Sao chép nội dung thành công!');
    } catch (error) {
      notify('Không thể truy cập Clipboard.', 'error');
    }
  };

  // Dán văn bản
  const handlePaste = async () => {
    try {
      const text = await Clipboard.getStringAsync();

      if (!text) {
        notify('Clipboard chưa có nội dung.', 'error');
        return;
      }

      setPastedText(text);
      Keyboard.dismiss();

      notify('Dán nội dung thành công!');
    } catch (error) {
      notify('Không thể đọc Clipboard.', 'error');
    }
  };

  // Xóa nội dung
  const handleClear = () => {
    setInput('');
    setPastedText('');

    Keyboard.dismiss();

    notify('Đã xóa nội dung trên giao diện!');
  };

  const statusColor =
    status === 'error'
      ? '#be123c'
      : status === 'success'
      ? '#0f766e'
      : '#c2410c';

  return (
    <View style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#fff7ed"
      />

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Header />

        <InputCard
          value={input}
          onChange={setInput}
        />

        <View style={styles.actions}>
          <ActionButton
            title="Sao chép"
            icon="📄"
            color="#ea580c"
            onPress={handleCopy}
          />

          <ActionButton
            title="Dán"
            icon="📋"
            color="#0d9488"
            onPress={handlePaste}
          />

          <ActionButton
            title="Xóa"
            icon="🗑️"
            color="#be123c"
            onPress={handleClear}
          />
        </View>

        <ClipboardResult content={pastedText} />

        <View
          style={[
            styles.statusBox,
            { borderColor: statusColor },
          ]}
        >
          <Text style={styles.statusTitle}>
            TRẠNG THÁI HOẠT ĐỘNG
          </Text>

          <Text
            style={[
              styles.statusText,
              { color: statusColor },
            ]}
          >
            ● {message}
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>
            DESIGNED BY
          </Text>

          <Text style={styles.author}>
            NGUYỄN LÊ DUY ANH
          </Text>

          <Text style={styles.footerText}>
            ClipboardApp • Version 1.0.0
          </Text>

          <Text style={styles.footerText}>
            React Native • Expo Clipboard API
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff7ed',
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : Platform.OS === 'ios'
        ? 50
        : 0,
  },
  container: {
    padding: 18,
    paddingBottom: 30,
    width: '100%',
    maxWidth: 550,
    alignSelf: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  statusBox: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginTop: 18,
  },
  statusTitle: {
    color: '#78716c',
    fontSize: 10,
    letterSpacing: 1.5,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 20,
  },
  footer: {
    alignItems: 'center',
    marginTop: 25,
  },
  footerTitle: {
    color: '#a16207',
    fontSize: 10,
    letterSpacing: 2,
  },
  author: {
    color: '#9a3412',
    fontSize: 14,
    fontWeight: 'bold',
    marginVertical: 6,
  },
  footerText: {
    color: '#a16207',
    fontSize: 11,
    marginTop: 5,
  },
});