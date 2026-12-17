// SearchBar.js - text box with a clear (✕) button.
import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, radius, shadow, spacing } from '../styles/theme';

export default function SearchBar({ value, onChangeText, onSubmit, onClear, placeholder }) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🔍</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        placeholder={placeholder || 'Search recipes or ingredients'}
        placeholderTextColor={colors.mutedText}
        returnKeyType="search"
      />
      {value.length > 0 && (
        <Pressable onPress={onClear} hitSlop={10} style={styles.clearButton}>
          <Text style={styles.clearText}>✕</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
    borderRadius: radius.pill, paddingHorizontal: spacing.md, height: 50, ...shadow,
  },
  icon: { fontSize: 16, marginRight: spacing.sm },
  input: { flex: 1, fontSize: 15, color: colors.text, paddingVertical: 0 },
  clearButton: { width: 30, height: 30, alignItems: 'center', justifyContent: 'center' },
  clearText: { fontSize: 16, color: colors.mutedText },
});
