import { colorSchemes } from '../utils/color-schemes.js';
export const creativeGradientTemplate = {
    name: 'creative-gradient',
    displayName: 'Creative Gradient',
    colors: colorSchemes.creativeGradient,
    layouts: {
        title: {
            name: 'title',
            background: 'FFFFFF',
            titleY: '38%',
            contentY: '50%',
            contentX: '10%',
            contentW: '80%',
            contentH: '18%'
        },
        content: {
            name: 'content',
            background: 'FFFFFF',
            titleY: '10%',
            contentY: '24%',
            contentX: '8%',
            contentW: '84%',
            contentH: '60%'
        },
        twoColumn: {
            name: 'two-column',
            background: 'FFFFFF',
            titleY: '10%',
            contentY: '24%',
            contentX: '8%',
            contentW: '40%',
            contentH: '60%'
        },
        section: {
            name: 'section',
            background: '7C3AED',
            titleY: '45%',
            contentY: '55%',
            contentX: '10%',
            contentW: '80%',
            contentH: '10%'
        }
    }
};
//# sourceMappingURL=creative-gradient.js.map