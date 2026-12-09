import React from 'react';

import {
  ScrollView,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

const categories = [
  'Tất cả',
  'Học tập',
  'Cá nhân',
  'Công việc',
  'Quan trọng'
];

export default function CategoryFilter({
  selected,
  onChange
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
    >
      {categories.map(category => (
        <TouchableOpacity
          key={category}
          onPress={() => onChange(category)}
          style={[
            styles.button,
            selected === category && styles.active
          ]}
        >
          <Text style={[
            styles.text,
            selected === category && styles.activeText
          ]}>
            {category.toUpperCase()}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 0,
    marginVertical: 15
  },

  button: {
    backgroundColor: '#262629',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginRight: 7,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#39393c'
  },

  active: {
    backgroundColor: '#69527d',
    borderColor: '#b7a3ce'
  },

  text: {
    color: '#a0a0a5',
    fontSize: 11,
    fontWeight: '800'
  },

  activeText: {
    color: '#ffffff'
  }
});