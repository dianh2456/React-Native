import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.badge}>
        ✦ PERSONAL WORKSPACE
      </Text>

      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.initial}>DA</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.hello}>
            Xin chào!
          </Text>

          <Text style={styles.name}>
            Nguyễn Lê Duy Anh
          </Text>

          <Text style={styles.subtitle}>
            Không gian làm việc cá nhân
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  badge: {
    color: '#C4B5FD',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 24,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#7C3AED',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#C084FC',
    marginRight: 14,
  },
  initial: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
  info: {
    flex: 1,
  },
  hello: {
    color: '#C4B5FD',
    fontSize: 13,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 5,
  },
  subtitle: {
    color: '#A89BC5',
    fontSize: 12,
  },
});