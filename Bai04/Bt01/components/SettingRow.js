
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SettingRow({
  icon,
  title,
  subtitle,
  theme,
  fontSize = 16,
  children,
  last = false,
}) {
  return (
    <View
      style={[
        styles.row,
        {
          borderBottomColor: theme.border,
          borderBottomWidth: last ? 0 : 1,
        },
      ]}
    >
      <View
        style={[
          styles.iconBox,
          { backgroundColor: theme.iconBackground },
        ]}
      >
        <Ionicons name={icon} size={20} color={theme.primary} />
      </View>

      <View style={styles.content}>
        <Text
          style={{
            color: theme.text,
            fontSize,
            fontWeight: '600',
          }}
        >
          {title}
        </Text>

        {subtitle ? (
          <Text
            style={{
              color: theme.subtext,
              fontSize: Math.max(11, fontSize - 4),
              marginTop: 4,
            }}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>

      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 76,
    paddingVertical: 13,
    gap: 12,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 13,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
});
