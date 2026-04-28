export interface ColorScheme {
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  textLight: string;
  background: string;
  backgroundAlt: string;
}

export const colorSchemes = {
  modernMinimal: {
    primary: '2C3E50',
    secondary: '34495E',
    accent: '3498DB',
    text: '2C3E50',
    textLight: '7F8C8D',
    background: 'FFFFFF',
    backgroundAlt: 'ECF0F1'
  },
  corporateBlue: {
    primary: '1E3A8A',
    secondary: '3B82F6',
    accent: '60A5FA',
    text: '1E293B',
    textLight: '64748B',
    background: 'FFFFFF',
    backgroundAlt: 'F1F5F9'
  },
  creativeGradient: {
    primary: '7C3AED',
    secondary: 'EC4899',
    accent: 'F59E0B',
    text: '1F2937',
    textLight: '6B7280',
    background: 'FFFFFF',
    backgroundAlt: 'F9FAFB'
  }
};
