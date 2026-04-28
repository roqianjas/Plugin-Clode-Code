interface AddSlideArgs {
    presentationId: string;
    slideType: 'title' | 'bullets' | 'two-column' | 'section' | 'blank';
    title?: string;
    content?: string;
    subtitle?: string;
    template?: string;
}
export declare class SlideManager {
    addSlide(args: AddSlideArgs): {
        success: boolean;
        message: string;
    };
    private addTitleSlide;
    private addBulletSlide;
    private addTwoColumnSlide;
    private addSectionSlide;
}
export declare const slideManager: SlideManager;
export {};
//# sourceMappingURL=add-slide.d.ts.map