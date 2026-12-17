// EmptyState.js - friendly message when a list has nothing to show.
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import AppButton from './AppButton';
import { colors, spacing } from '../styles/theme';

export default function EmptyState({ emoji, title, message, buttonTitle, onButtonPress }) {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {buttonTitle && <AppButton title={buttonTitle} onPress={onButtonPress} style={styles.button} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', padding: spacing.xl },
  emoji: { fontSize: 56, marginBottom: spacing.md },
  title: { fontSize: 18, fontWeight: '700', color: colors.text, textAlign: 'center' },
  message: { fontSize: 14, color: colors.mutedText, textAlign: 'center', marginTop: spacing.sm },
  button: { marginTop: spacing.lg, alignSelf: 'stretch' },
});
