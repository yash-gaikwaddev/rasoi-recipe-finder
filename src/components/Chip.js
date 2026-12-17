// Chip.js - small rounded button used for category and time filters.
import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, spacing } from '../styles/theme';

export default function Chip({ label, selected, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, selected && styles.selectedChip]}>
      <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: 40, paddingHorizontal: spacing.md, justifyContent: 'center',
    borderRadius: radius.pill, backgroundColor: colors.card, borderWidth: 1,
    borderColor: colors.border, marginRight: spacing.sm,
  },
  selectedChip: { backgroundColor: colors.primary, borderColor: colors.primary },
  label: { fontSize: 14, fontWeight: '600', color: colors.text },
  selectedLabel: { color: '#FFFFFF' },
});
