import { StyleSheet } from 'react-native';
import { colors, radius, shadow, spacing } from './theme';

export default StyleSheet.create({
  image: { height: 260 },
  backButton: {
    position: 'absolute', left: spacing.md, width: 44, height: 44, borderRadius: 22,
    backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', ...shadow,
  },
  backText: { fontSize: 22, color: colors.text, fontWeight: '700' },
  sheet: {
    backgroundColor: colors.background, borderTopLeftRadius: radius.lg * 1.5,
    borderTopRightRadius: radius.lg * 1.5, marginTop: -24, padding: spacing.lg,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  name: { flex: 1, fontSize: 26, fontWeight: '800', color: colors.text },
  vegBadge: { paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: radius.pill, marginLeft: spacing.sm },
  vegBadgeText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  category: { fontSize: 13, fontWeight: '700', color: colors.primary, marginTop: spacing.xs },
  description: { fontSize: 15, color: colors.mutedText, marginTop: spacing.sm, lineHeight: 22 },
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.md, marginHorizontal: -spacing.xs },
  infoBox: {
    width: '48%', margin: '1%', backgroundColor: colors.card, borderRadius: radius.md,
    padding: spacing.md, ...shadow,
  },
  infoLabel: { fontSize: 12, color: colors.mutedText },
  infoValue: { fontSize: 16, fontWeight: '700', color: colors.text, marginTop: 2 },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: spacing.lg, marginBottom: spacing.sm },
  ingredientRow: { flexDirection: 'row', marginBottom: spacing.sm },
  bullet: { color: colors.primary, fontSize: 16, marginRight: spacing.sm },
  ingredientText: { flex: 1, fontSize: 15, color: colors.text, lineHeight: 22 },
  stepRow: { flexDirection: 'row', marginBottom: spacing.md },
  stepNumber: {
    width: 28, height: 28, borderRadius: 14, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center', marginRight: spacing.md,
  },
  stepNumberText: { color: '#FFFFFF', fontWeight: '800', fontSize: 14 },
  stepText: { flex: 1, fontSize: 15, color: colors.text, lineHeight: 22 },
});
