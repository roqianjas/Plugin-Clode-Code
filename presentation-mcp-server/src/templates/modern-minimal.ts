import { ColorScheme, colorSchemes } from '../utils/color-schemes.js';
import { typography } from '../utils/typography.js';

export interface SlideLayout {
  name: string;
  background: string;
  titleY: string | number;
  contentY: string | number;
  contentX: string | number;
  contentW: string | number;
  contentH: string | number;
}

export interface PresentationTemplate {
  name: string;
  displayName: string;
  colors: ColorScheme;
  layouts: {
    title: SlideLayout;
    content: SlideLayout;
    twoColumn: SlideLayout;
    section: SlideLayout;
  };
}

export const modernMinimalTemplate: PresentationTemplate = {
  name: 'modern-minimal',
  displayName: 'Modern Minimal',
  colors: colorSchemes.modernMinimal,
  layouts: {
    title: {
      name: 'title',
      background: 'FFFFFF',
      titleY: '35%',
      contentY: '50%',
      contentX: '10%',
      contentW: '80%',
      contentH: '20%'
    },
    content: {
      name: 'content',
      background: 'FFFFFF',
      titleY: '8%',
      contentY: '20%',
      contentX: '8%',
      contentW: '84%',
      contentH: '65%'
    },
    twoColumn: {
      name: 'two-column',
      background: 'FFFFFF',
      titleY: '8%',
      contentY: '20%',
      contentX: '8%',
      contentW: '40%',
      contentH: '65%'
    },
    section: {
      name: 'section',
      background: '2C3E50',
      titleY: '45%',
      contentY: '55%',
      contentX: '10%',
      contentW: '80%',
      contentH: '10%'
    }
  }
};
