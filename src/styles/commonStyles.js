// commonStyles.js - small styles reused by several screens.
import { StyleSheet } from 'react-native';
import { colors, spacing } from './theme';

export default StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  screenPadding: { paddingHorizontal: spacing.md },
  title: { fontSize: 24, fontWeight: '800', color: colors.text },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: colors.text },
  mutedText: { fontSize: 14, color: colors.mutedText },
});
