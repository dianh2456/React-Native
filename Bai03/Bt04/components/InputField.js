import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function InputField({
  label,
  icon,
  value,
  onChangeText,
  placeholder,
  error,
  required,
  keyboardType = 'default',
  multiline = false,
}) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.star}> *</Text>}
      </Text>

      <View
        style={[
          styles.inputBox,
          focused && styles.focused,
          error && styles.errorBorder,
        ]}
      >
        <View style={styles.iconBox}>
          <Ionicons
            name={icon}
            size={20}
            color={error ? '#DC5277' : '#8B60CB'}
          />
        </View>

        <TextInput
          style={[
            styles.input,
            multiline && styles.multiline,
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#A79AB9"
          keyboardType={keyboardType}
          autoCapitalize={
            keyboardType === 'email-address'
              ? 'none'
              : 'sentences'
          }
          multiline={multiline}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      </View>

      {error ? (
        <Text style={styles.errorText}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 17,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#58446F',
    marginBottom: 8,
  },
  star: {
    color: '#DF527B',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F5FD',
    borderWidth: 1.3,
    borderColor: '#E8DFF4',
    borderRadius: 16,
    paddingHorizontal: 12,
    minHeight: 56,
  },
  focused: {
    borderColor: '#9868D6',
    backgroundColor: '#F2EBFF',
  },
  errorBorder: {
    borderColor: '#DC5277',
    backgroundColor: '#FFF2F5',
  },
  iconBox: {
    width: 35,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 14,
    color: '#3C2A55',
    paddingLeft: 5,
  },
  multiline: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  errorText: {
    color: '#DC5277',
    fontSize: 11,
    marginTop: 6,
    marginLeft: 5,
  },
});