
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function BottomMenu({ tab, onChange }) {
  const tabs = [
    { key: 'gps', icon: 'navigate-outline', title: 'GPS' },
    { key: 'history', icon: 'time-outline', title: 'Lịch sử' },
    { key: 'profile', icon: 'person-circle-outline', title: 'Cá nhân' },
  ];

  return (
    <View style={styles.menu}>
      {tabs.map(item => {
        const selected = tab === item.key;

        return (
          <TouchableOpacity
            key={item.key}
            onPress={() => onChange(item.key)}
            style={[styles.item, selected && styles.active]}
          >
            <Ionicons
              name={item.icon}
              size={23}
              color={selected ? '#D4FA52' : '#858A83'}
            />
            <Text style={{
              color: selected ? '#D4FA52' : '#858A83',
              fontSize: 11,
              fontWeight: selected ? 'bold' : 'normal',
            }}>
              {item.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  menu: {
    flexDirection: 'row',
    backgroundColor: '#181B16',
    borderTopWidth: 1,
    borderColor: '#30372A',
    padding: 10,
    paddingBottom: 15,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    padding: 9,
    gap: 5,
    borderRadius: 16,
    marginHorizontal: 5,
  },
  active: {
    backgroundColor: '#2C3520',
  },
});
