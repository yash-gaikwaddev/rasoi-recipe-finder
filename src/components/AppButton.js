// AppButton.js - the one button style used everywhere.
// variant: 'primary' (orange, default) | 'outline' | 'danger'
import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, spacing } from '../styles/theme';

export default function AppButton({ title, onPress, variant = 'primary', style }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.base, styles[variant], pressed && { opacity: 0.8 }, style]}
    >
      <Text style={[styles.text, variant !== 'primary' && styles[variant + 'Text']]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 50, borderRadius: radius.md, alignItems: 'center',
    justifyContent: 'center', paddingHorizontal: spacing.lg,
  },
  primary: { backgroundColor: colors.primary },
  outline: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.primary },
  danger: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.error },
  text: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  outlineText: { color: colors.primary },
  dangerText: { color: colors.error },
});
