export interface TypographyStyle {
  fontFace: string;
  fontSize: number;
  bold?: boolean;
  color?: string;
  align?: 'left' | 'center' | 'right';
}

export const typography = {
  title: {
    fontFace: 'Calibri',
    fontSize: 44,
    bold: true,
    align: 'center' as const
  },
  subtitle: {
    fontFace: 'Calibri',
    fontSize: 24,
    bold: false,
    align: 'center' as const
  },
  heading1: {
    fontFace: 'Calibri',
    fontSize: 36,
    bold: true,
    align: 'left' as const
  },
  heading2: {
    fontFace: 'Calibri',
    fontSize: 28,
    bold: true,
    align: 'left' as const
  },
  body: {
    fontFace: 'Calibri',
    fontSize: 18,
    bold: false,
    align: 'left' as const
  },
  caption: {
    fontFace: 'Calibri',
    fontSize: 14,
    bold: false,
    align: 'left' as const
  }
};
