export interface SlideContent {
    type: 'title' | 'bullets' | 'two-column' | 'section' | 'chart' | 'image';
    title?: string;
    subtitle?: string;
    bullets?: string[];
    leftContent?: string[];
    rightContent?: string[];
}
export declare class ContentGenerator {
    static parseMarkdownBullets(text: string): string[];
    static detectSlideType(content: string): SlideContent['type'];
    static splitTwoColumnContent(content: string): {
        left: string[];
        right: string[];
    };
    static extractTitle(content: string): string;
}
//# sourceMappingURL=content-generator.d.ts.map