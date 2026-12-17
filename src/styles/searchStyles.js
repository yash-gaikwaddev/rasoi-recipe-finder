import { StyleSheet } from 'react-native';
import { colors, spacing } from './theme';

export default StyleSheet.create({
  header: { paddingHorizontal: spacing.md, paddingTop: spacing.md },
  chipRow: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  filterLabel: { fontSize: 12, fontWeight: '700', color: colors.mutedText, paddingHorizontal: spacing.md, marginTop: spacing.sm },
  resultsInfo: { paddingHorizontal: spacing.md, marginVertical: spacing.sm, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  resultsText: { fontSize: 14, color: colors.mutedText },
  clearAll: { fontSize: 14, fontWeight: '700', color: colors.primary, paddingVertical: spacing.xs },
  listContent: { paddingHorizontal: spacing.md, paddingBottom: spacing.xl, flexGrow: 1 },
});
