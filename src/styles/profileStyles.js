import { StyleSheet } from 'react-native';
import { colors, radius, shadow, spacing } from './theme';

export default StyleSheet.create({
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  avatar: {
    width: 90, height: 90, borderRadius: 45, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center', alignSelf: 'center', marginTop: spacing.md,
  },
  avatarText: { fontSize: 38, color: '#FFFFFF', fontWeight: '800' },
  name: { fontSize: 24, fontWeight: '800', color: colors.text, textAlign: 'center', marginTop: spacing.md },
  email: { fontSize: 14, color: colors.mutedText, textAlign: 'center', marginTop: spacing.xs },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md, marginTop: spacing.lg, ...shadow },
  cardTitle: { fontSize: 16, fontWeight: '800', color: colors.text, marginBottom: spacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.sm },
  rowLabel: { fontSize: 14, color: colors.mutedText },
  rowValue: { fontSize: 14, fontWeight: '700', color: colors.text },
  logoutButton: { marginTop: spacing.lg },
});
