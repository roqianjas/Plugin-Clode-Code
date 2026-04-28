import { ColorScheme } from '../utils/color-schemes.js';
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
export declare const modernMinimalTemplate: PresentationTemplate;
//# sourceMappingURL=modern-minimal.d.ts.map