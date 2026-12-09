import React from 'react';
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function ActionButton({
  title,
  icon,
  onPress,
  type = 'primary',
  disabled = false,
  loading = false,
}) {
  const colors =
    type === 'danger'
      ? ['#FCE7EF', '#FADCE9']
      : type === 'secondary'
      ? ['#EEE5FC', '#E4DDF9']
      : ['#9566D6', '#B578D2', '#6BA9DA'];

  const textColor =
    type === 'danger'
      ? '#C64F7B'
      : type === 'secondary'
      ? '#7955B3'
      : '#FFFFFF';

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled || loading}
      style={[
        styles.button,
        (disabled || loading) && styles.disabled,
      ]}
    >
      <LinearGradient
        colors={colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        {loading ? (
          <ActivityIndicator color={textColor} />
        ) : (
          <Ionicons
            name={icon}
            size={21}
            color={textColor}
          />
        )}

        <Text style={[styles.title, { color: textColor }]}>
          {title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 16,
    marginTop: 10,
    overflow: 'hidden',
  },
  gradient: {
    minHeight: 55,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 9,
    padding: 14,
  },
  title: {
    fontSize: 15,
    fontWeight: '800',
  },
  disabled: {
    opacity: 0.5,
  },
});