// theme.js - every colour, spacing and size lives here so the whole app stays consistent.
// Want a new look? Change the values in this one file.
export const colors = {
  primary: '#E76F32',
  secondary: '#263238',
  background: '#FFF8F2',
  card: '#FFFFFF',
  success: '#2E7D32',
  error: '#DC2626',
  text: '#263238',
  mutedText: '#78868C',
  border: '#F0E4DA',
  primaryLight: '#FDE9DD',
};

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

export const radius = { sm: 8, md: 14, lg: 20, pill: 999 };

// A soft shadow that works on both Android (elevation) and iOS (shadow*).
export const shadow = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.08,
  shadowRadius: 6,
  elevation: 3,
};
