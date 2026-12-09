import React from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../theme';

export default function BackupScreen({
  count,
  backupInfo,
  onBackup,
  onRestore,
  onClear,
  busy,
}) {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
    >
      <Text style={styles.caption}>
        NOTEBOOK X / DATA CENTER
      </Text>

      <Text style={styles.title}>
        Data Vault.
      </Text>

      <Text style={styles.description}>
        Quản lý và bảo vệ dữ liệu ghi chú cá nhân.
      </Text>

      <View style={styles.storageCard}>
        <Text style={styles.label}>
          LOCAL STORAGE
        </Text>

        <Text style={styles.number}>
          {String(count).padStart(2, '0')}
        </Text>

        <Text style={styles.description}>
          Ghi chú trong bộ nhớ thiết bị
        </Text>

        <View style={styles.fileRow}>
          <Text style={styles.file}>
            notes.json
          </Text>

          <Text style={styles.status}>
            ● LOCAL
          </Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>
          Bản sao lưu
        </Text>

        <Text style={styles.file}>
          backup.json
        </Text>

        {backupInfo ? (
          <>
            <Text style={styles.info}>
              Số ghi chú: {backupInfo.count}
            </Text>

            <Text style={styles.info}>
              Dung lượng: {backupInfo.size} bytes
            </Text>

            <Text style={styles.info}>
              Thời gian: {backupInfo.date}
            </Text>

            <Text style={styles.status}>
              ● BACKUP AVAILABLE
            </Text>
          </>
        ) : (
          <Text style={styles.info}>
            Chưa có bản sao lưu dữ liệu.
          </Text>
        )}
      </View>

      <TouchableOpacity
        disabled={busy}
        style={styles.primaryButton}
        onPress={onBackup}
      >
        <Text style={styles.primaryText}>
          ↑ Tạo bản sao lưu
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        disabled={busy}
        style={styles.secondaryButton}
        onPress={onRestore}
      >
        <Text style={styles.secondaryText}>
          ↓ Khôi phục dữ liệu
        </Text>
      </TouchableOpacity>

      <View style={styles.dangerCard}>
        <Text style={styles.dangerTitle}>
          DANGER ZONE
        </Text>

        <Text style={styles.info}>
          Xóa toàn bộ ghi chú hiện tại nhưng
          vẫn giữ nguyên bản sao lưu.
        </Text>

        <TouchableOpacity
          disabled={busy}
          onPress={onClear}
          style={styles.dangerButton}
        >
          <Text style={styles.dangerTitle}>
            Xóa toàn bộ ghi chú
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 35,
  },

  caption: {
    fontSize: 10,
    letterSpacing: 2,
    color: COLORS.primary,
  },

  title: {
    color: COLORS.white,
    fontSize: 35,
    fontWeight: '900',
    marginTop: 12,
  },

  description: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 7,
  },

  storageCard: {
    backgroundColor: COLORS.card,
    borderRadius: 23,
    padding: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginTop: 25,
  },

  label: {
    color: COLORS.primary,
    letterSpacing: 2,
    fontSize: 11,
  },

  number: {
    fontSize: 58,
    color: COLORS.white,
    fontWeight: '900',
    marginTop: 10,
  },

  fileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderColor: COLORS.border,
    paddingTop: 16,
    marginTop: 20,
  },

  file: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '600',
  },

  status: {
    color: COLORS.green,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 8,
  },

  card: {
    padding: 20,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    marginVertical: 16,
  },

  heading: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },

  info: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },

  primaryButton: {
    backgroundColor: COLORS.primary,
    padding: 17,
    alignItems: 'center',
    borderRadius: 13,
  },

  primaryText: {
    color: COLORS.background,
    fontWeight: '800',
    fontSize: 15,
  },

  secondaryButton: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 13,
    padding: 17,
    alignItems: 'center',
  },

  secondaryText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 15,
  },

  dangerCard: {
    backgroundColor: '#21181E',
    borderRadius: 17,
    padding: 18,
    marginTop: 26,
    borderWidth: 1,
    borderColor: '#4A2934',
  },

  dangerTitle: {
    color: COLORS.danger,
    fontWeight: '700',
    fontSize: 12,
  },

  dangerButton: {
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: COLORS.danger,
    borderRadius: 11,
    marginTop: 15,
  },
});