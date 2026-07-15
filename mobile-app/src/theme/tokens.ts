/**
 * Design tokens mirrored 1:1 from website/tailwind.config.js
 * so the app, website, and admin panel are visually identical.
 */
export const colors = {
  primary: '#0B3D91',
  secondary: '#1E40AF',
  accent: '#D4AF37',
  accentLight: '#F4D26A',
  success: '#16A34A',
  warning: '#F59E0B',
  error: '#DC2626',
  bgLight: '#F8FAFC',
  bgDark: '#0F172A',
  cardLight: '#FFFFFF',
  cardDark: '#1E293B',
  textPrimary: '#111827',
  textSecondary: '#6B7280',
  white: '#FFFFFF',
};

export const radius = {
  button: 16,
  card: 20,
};

export const gradients = {
  brand: [colors.primary, colors.bgDark] as const,
  gold: [colors.accentLight, colors.accent] as const,
};

export const fonts = {
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semiBold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
  extraBold: 'Poppins_800ExtraBold',
};

export const spacing = (n: number) => n * 4;
