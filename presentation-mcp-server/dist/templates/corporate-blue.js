import { colorSchemes } from '../utils/color-schemes.js';
export const corporateBlueTemplate = {
    name: 'corporate-blue',
    displayName: 'Corporate Blue',
    colors: colorSchemes.corporateBlue,
    layouts: {
        title: {
            name: 'title',
            background: '1E3A8A',
            titleY: '40%',
            contentY: '52%',
            contentX: '10%',
            contentW: '80%',
            contentH: '15%'
        },
        content: {
            name: 'content',
            background: 'FFFFFF',
            titleY: '8%',
            contentY: '22%',
            contentX: '8%',
            contentW: '84%',
            contentH: '63%'
        },
        twoColumn: {
            name: 'two-column',
            background: 'FFFFFF',
            titleY: '8%',
            contentY: '22%',
            contentX: '8%',
            contentW: '40%',
            contentH: '63%'
        },
        section: {
            name: 'section',
            background: '3B82F6',
            titleY: '45%',
            contentY: '55%',
            contentX: '10%',
            contentW: '80%',
            contentH: '10%'
        }
    }
};
//# sourceMappingURL=corporate-blue.js.map