import React, { useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Alert,
  Platform,
  Modal,
  TouchableOpacity,
} from 'react-native';

import Header from './components/Header';
import ActionButton from './components/ActionButton';
import ResultCard from './components/ResultCard';
import Footer from './components/Footer';

export default function App() {
  const [status, setStatus] = useState(
    'Sẵn sàng hoạt động'
  );

  const [message, setMessage] = useState(
    'Chào mừng Nguyễn Lê Duy Anh đến với AllertApp.'
  );

  const [color, setColor] = useState('#86EFAC');
  const [count, setCount] = useState(0);
  const [dialog, setDialog] = useState(null);

  const updateResult = (title, content, newColor) => {
    setStatus(title);
    setMessage(content);
    setColor(newColor);
    setCount((previous) => previous + 1);
  };

  const showAlert = (title, content, buttons) => {
    if (Platform.OS === 'web') {
      setDialog({
        title,
        content,
        buttons,
      });
    } else {
      Alert.alert(
        title,
        content,
        buttons,
        { cancelable: false }
      );
    }
  };

  // Chức năng lưu thông tin
  const handleSave = () => {
    updateResult(
      'Lưu thành công',
      'Thông tin cá nhân đã được ghi nhận thành công.',
      '#86EFAC'
    );

    showAlert(
      'Lưu thành công',
      'Thông tin của Nguyễn Lê Duy Anh đã được lưu!',
      [
        {
          text: 'OK',
        },
      ]
    );
  };

  // Chức năng xóa dữ liệu
  const handleDelete = () => {
    showAlert(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa dữ liệu không?',
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel',
          onPress: () => {
            updateResult(
              'Đã hủy thao tác xóa',
              'Dữ liệu hiện tại vẫn được giữ nguyên.',
              '#FBBF24'
            );
          },
        },
        {
          text: 'Đồng ý',
          style: 'destructive',
          onPress: () => {
            updateResult(
              'Xóa thành công',
              'Dữ liệu đã được xóa thành công.',
              '#FB7185'
            );
          },
        },
      ]
    );
  };

  // Chức năng thoát
  const handleExit = () => {
    showAlert(
      'Xác nhận thoát',
      'Bạn có muốn kết thúc phiên làm việc không?',
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel',
          onPress: () => {
            updateResult(
              'Tiếp tục làm việc',
              'Bạn đã hủy yêu cầu kết thúc phiên.',
              '#60A5FA'
            );
          },
        },
        {
          text: 'Đồng ý',
          onPress: () => {
            updateResult(
              'Đã kết thúc phiên',
              'Cảm ơn Nguyễn Lê Duy Anh đã sử dụng AllertApp.',
              '#C084FC'
            );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#100C24"
      />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Header />

        <ResultCard
          status={status}
          message={message}
          color={color}
          count={count}
        />

        <Text style={styles.sectionTitle}>
          THAO TÁC NHANH
        </Text>

        <ActionButton
          title="Lưu thông tin"
          description="Ghi nhận thông tin cá nhân"
          icon="💾"
          color="#6D28D9"
          onPress={handleSave}
        />

        <ActionButton
          title="Xóa dữ liệu"
          description="Xác nhận trước khi xóa"
          icon="🗑️"
          color="#BE185D"
          onPress={handleDelete}
        />

        <ActionButton
          title="Thoát"
          description="Kết thúc phiên làm việc"
          icon="🚪"
          color="#1D4ED8"
          onPress={handleExit}
        />

        <Footer />
      </ScrollView>

      <Modal
        visible={dialog !== null}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setDialog(null)}
      >
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogIcon}>
              ✦
            </Text>

            <Text style={styles.dialogTitle}>
              {dialog?.title}
            </Text>

            <Text style={styles.dialogMessage}>
              {dialog?.content}
            </Text>

            <View style={styles.dialogActions}>
              {dialog?.buttons.map((button, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.dialogButton,
                    button.style === 'cancel'
                      ? styles.cancelButton
                      : button.style === 'destructive'
                      ? styles.deleteButton
                      : styles.confirmButton,
                  ]}
                  onPress={() => {
                    setDialog(null);
                    button.onPress?.();
                  }}
                >
                  <Text style={styles.dialogButtonText}>
                    {button.text}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#100C24',
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight
        : 0,
  },
  container: {
    padding: 22,
    paddingTop: 28,
    paddingBottom: 25,
    width: '100%',
    maxWidth: 550,
    alignSelf: 'center',
  },
  sectionTitle: {
    color: '#C4B5FD',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 15,
  },
  overlay: {
    flex: 1,
    backgroundColor: '#000000B5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },
  dialog: {
    backgroundColor: '#241942',
    width: '100%',
    maxWidth: 400,
    padding: 24,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#A855F7',
  },
  dialogIcon: {
    fontSize: 38,
    color: '#C084FC',
    textAlign: 'center',
    marginBottom: 12,
  },
  dialogTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  dialogMessage: {
    color: '#DDD6FE',
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
    marginVertical: 18,
  },
  dialogActions: {
    flexDirection: 'row',
    gap: 10,
  },
  dialogButton: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#493669',
  },
  confirmButton: {
    backgroundColor: '#7C3AED',
  },
  deleteButton: {
    backgroundColor: '#BE185D',
  },
  dialogButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});