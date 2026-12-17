import { StyleSheet } from 'react-native';
import { colors, spacing } from './theme';

export default StyleSheet.create({
  content: { flexGrow: 1, justifyContent: 'center', padding: spacing.lg },
  logo: { fontSize: 64, textAlign: 'center' },
  appName: { fontSize: 34, fontWeight: '900', color: colors.primary, textAlign: 'center', letterSpacing: 4 },
  tagline: { fontSize: 14, color: colors.mutedText, textAlign: 'center', marginBottom: spacing.xl },
  heading: { fontSize: 22, fontWeight: '800', color: colors.text, marginBottom: spacing.md },
  formError: { color: colors.error, fontSize: 14, marginBottom: spacing.md },
  switchRow: { flexDirection: 'row', justifyContent: 'center', marginTop: spacing.lg },
  switchText: { fontSize: 14, color: colors.mutedText },
  switchLink: { fontSize: 14, color: colors.primary, fontWeight: '700' },
  demoNote: { fontSize: 12, color: colors.mutedText, textAlign: 'center', marginTop: spacing.lg },
});
