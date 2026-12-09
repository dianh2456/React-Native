import React from 'react';

import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function ConfirmDialog({
  visible,
  title,
  message,
  onCancel,
  onConfirm,
}) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.overlay}>
        <View style={styles.dialog}>
          <View style={styles.iconBox}>
            <Ionicons
              name="trash-outline"
              size={35}
              color="#D6638C"
            />
          </View>

          <Text style={styles.title}>
            {title}
          </Text>

          <Text style={styles.message}>
            {message}
          </Text>

          <View style={styles.buttons}>
            <TouchableOpacity
              style={styles.cancel}
              onPress={onCancel}
            >
              <Text style={styles.cancelText}>
                Hủy bỏ
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.confirm}
              onPress={onConfirm}
            >
              <Text style={styles.confirmText}>
                Đồng ý xóa
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(48,31,70,0.55)',
    padding: 24,
  },
  dialog: {
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    padding: 25,
    width: '100%',
    maxWidth: 380,
    alignItems: 'center',
  },
  iconBox: {
    width: 78,
    height: 78,
    borderRadius: 26,
    backgroundColor: '#FCE6F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 23,
    fontWeight: '900',
    color: '#4D3268',
    marginTop: 18,
  },
  message: {
    fontSize: 13,
    color: '#9B88B0',
    textAlign: 'center',
    lineHeight: 21,
    marginVertical: 14,
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
    width: '100%',
  },
  cancel: {
    flex: 1,
    backgroundColor: '#F1E9FC',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  confirm: {
    flex: 1,
    backgroundColor: '#D96994',
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  cancelText: {
    color: '#8963B6',
    fontWeight: 'bold',
  },
  confirmText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});