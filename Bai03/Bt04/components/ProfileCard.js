import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

function InfoRow({ icon, label, value }) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <Ionicons
          name={icon}
          size={19}
          color="#9168C7"
        />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{label}</Text>

        <Text style={styles.value}>
          {value || 'Chưa cung cấp'}
        </Text>
      </View>
    </View>
  );
}

export default function ProfileCard({ profile }) {
  return (
    <View style={styles.container}>
      <Text style={styles.tag}>
        02 / LOCAL STORAGE
      </Text>

      <Text style={styles.title}>
        Hồ sơ đã lưu
      </Text>

      {!profile ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="folder-open-outline"
              size={42}
              color="#B18DDA"
            />
          </View>

          <Text style={styles.emptyTitle}>
            Chưa có hồ sơ
          </Text>

          <Text style={styles.emptyText}>
            Thông tin của bạn sẽ xuất hiện tại đây sau khi lưu.
          </Text>
        </View>
      ) : (
        <>
          <LinearGradient
            colors={['#EEE2FD', '#F9E8F5', '#E0F3FF']}
            style={styles.identity}
          >
            <View style={styles.identityTop}>
              <Ionicons
                name="shield-checkmark"
                size={25}
                color="#835ABF"
              />

              <Text style={styles.verified}>
                ĐÃ LƯU THÀNH CÔNG
              </Text>
            </View>

            <Text style={styles.identityName}>
              {profile.fullname}
            </Text>

            <Text style={styles.identityCode}>
              ID: {profile.studentId}
            </Text>

            <Text style={styles.identityClass}>
              {profile.className}
            </Text>
          </LinearGradient>

          <InfoRow
            icon="card-outline"
            label="Mã sinh viên"
            value={profile.studentId}
          />

          <InfoRow
            icon="person-outline"
            label="Họ và tên"
            value={profile.fullname}
          />

          <InfoRow
            icon="school-outline"
            label="Lớp"
            value={profile.className}
          />

          <InfoRow
            icon="mail-outline"
            label="Email"
            value={profile.email}
          />

          <InfoRow
            icon="heart-outline"
            label="Sở thích"
            value={profile.hobbies}
          />

          <View style={styles.timeBox}>
            <Ionicons
              name="time-outline"
              size={16}
              color="#9879BA"
            />

            <Text style={styles.time}>
              Cập nhật: {
                new Date(profile.updatedAt).toLocaleString('vi-VN')
              }
            </Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ECE4F8',
  },
  tag: {
    color: '#A07AC9',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },
  title: {
    color: '#402C5D',
    fontSize: 24,
    fontWeight: '900',
    marginTop: 8,
    marginBottom: 18,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 28,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 25,
    backgroundColor: '#F4ECFD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    color: '#755C93',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 15,
  },
  emptyText: {
    color: '#A292B5',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  identity: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 12,
  },
  identityTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  verified: {
    fontSize: 10,
    color: '#8057B6',
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  identityName: {
    fontSize: 23,
    fontWeight: '900',
    color: '#483061',
    marginTop: 18,
  },
  identityCode: {
    fontSize: 13,
    color: '#8364A2',
    marginTop: 6,
  },
  identityClass: {
    color: '#8364A2',
    fontSize: 12,
    marginTop: 4,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F2ECF8',
    gap: 12,
  },
  infoIcon: {
    backgroundColor: '#F3EBFC',
    width: 42,
    height: 42,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    color: '#A28DB9',
    fontSize: 11,
    marginBottom: 4,
  },
  value: {
    fontSize: 14,
    color: '#4D3767',
    fontWeight: '600',
  },
  timeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F7F2FD',
    padding: 12,
    borderRadius: 12,
    marginTop: 17,
  },
  time: {
    flex: 1,
    fontSize: 11,
    color: '#9879BA',
  },
});