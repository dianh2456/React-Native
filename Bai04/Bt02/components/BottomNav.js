import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { COLORS } from '../theme';

const tabs = [
  { id: 'home', icon: '⌂', label: 'Home' },
  { id: 'notes', icon: '▤', label: 'Notes' },
  { id: 'folders', icon: '▦', label: 'Folders' },
  { id: 'backup', icon: '⇄', label: 'Backup' },
];

export default function BottomNav({
  active,
  onChange,
}) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const selected = active === tab.id;

        return (
          <TouchableOpacity
            key={tab.id}
            style={styles.tab}
            onPress={() => onChange(tab.id)}
          >
            <View
              style={[
                styles.iconBox,
                selected && styles.selected,
              ]}
            >
              <Text
                style={[
                  styles.icon,
                  selected && styles.activeText,
                ]}
              >
                {tab.icon}
              </Text>
            </View>

            <Text
              style={[
                styles.label,
                selected && styles.activeText,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    paddingVertical: 10,
  },

  tab: {
    flex: 1,
    alignItems: 'center',
  },

  iconBox: {
    width: 48,
    height: 32,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  selected: {
    backgroundColor: '#A4A8FF20',
  },

  icon: {
    color: COLORS.muted,
    fontSize: 24,
  },

  label: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 4,
  },

  activeText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});