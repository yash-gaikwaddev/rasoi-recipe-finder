import { StyleSheet } from 'react-native';
import { colors, radius, spacing } from './theme';

export default StyleSheet.create({
  content: { paddingHorizontal: spacing.md, paddingBottom: spacing.xl },
  header: { paddingTop: spacing.md, marginBottom: spacing.md },
  appName: { fontSize: 14, fontWeight: '900', color: colors.primary, letterSpacing: 3 },
  greeting: { fontSize: 26, fontWeight: '800', color: colors.text, marginTop: spacing.xs },
  subGreeting: { fontSize: 14, color: colors.mutedText, marginTop: spacing.xs },
  quoteCard: {
    backgroundColor: colors.primary, borderRadius: radius.lg, padding: spacing.md,
    marginTop: spacing.md,
  },
  quoteText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  quoteLabel: { color: '#FFFFFF', opacity: 0.85, fontSize: 12, marginBottom: spacing.xs },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: spacing.lg, marginBottom: spacing.md },
  categoryTile: {
    width: 92, height: 92, backgroundColor: colors.card, borderRadius: radius.lg,
    alignItems: 'center', justifyContent: 'center', marginRight: spacing.sm,
    borderWidth: 1, borderColor: colors.border,
  },
  categoryEmoji: { fontSize: 28 },
  categoryName: { fontSize: 12, fontWeight: '700', color: colors.text, marginTop: spacing.xs, textAlign: 'center' },
  rowScroll: { paddingBottom: spacing.sm },
});
