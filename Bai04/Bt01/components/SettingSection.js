
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SettingSection({
  title,
  theme,
  children,
}) {
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: theme.subtext }]}>
        {title.toUpperCase()}
      </Text>

      <View
        style={[
          styles.card,
          {
            backgroundColor: theme.card,
            borderColor: theme.border,
          },
        ]}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 22,
  },
  title: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.8,
    marginBottom: 10,
    marginLeft: 5,
  },
  card: {
    borderRadius: 20,
    paddingHorizontal: 16,
    borderWidth: 1,
  },
});
