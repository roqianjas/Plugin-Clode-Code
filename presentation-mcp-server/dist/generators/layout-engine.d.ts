export interface LayoutPosition {
    x: string | number;
    y: string | number;
    w: string | number;
    h: string | number;
}
export declare class LayoutEngine {
    static calculatePosition(x: string | number, y: string | number, w: string | number, h: string | number): LayoutPosition;
    static centerHorizontal(width: string | number): string | number;
    static splitTwoColumn(): {
        left: LayoutPosition;
        right: LayoutPosition;
    };
    static chartPosition(slideType?: string): LayoutPosition;
    static imagePosition(position?: 'center' | 'left' | 'right' | 'custom'): LayoutPosition;
    static bulletListPosition(): LayoutPosition;
}
//# sourceMappingURL=layout-engine.d.ts.map