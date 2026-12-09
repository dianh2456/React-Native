import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../theme';

export default function CategoryCard({
  item,
  count,
  selected,
  onPress,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.card,
        {
          borderColor: selected
            ? item.color
            : COLORS.border,
        },
      ]}
    >
      <View style={styles.top}>
        <Text
          style={[
            styles.icon,
            { color: item.color },
          ]}
        >
          {item.icon}
        </Text>

        <Text
          style={[
            styles.count,
            { color: item.color },
          ]}
        >
          {String(count).padStart(2, '0')}
        </Text>
      </View>

      <Text style={styles.name}>
        {item.name}
      </Text>

      <View
        style={[
          styles.line,
          { backgroundColor: item.color },
        ]}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    marginBottom: 12,
  },

  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  icon: {
    fontSize: 25,
    fontWeight: '700',
  },

  count: {
    fontSize: 19,
    fontWeight: '800',
  },

  name: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 12,
  },

  line: {
    width: 35,
    height: 3,
    borderRadius: 5,
    marginTop: 12,
  },
});