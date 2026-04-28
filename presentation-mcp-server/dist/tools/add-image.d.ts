interface AddImageArgs {
    presentationId: string;
    imagePath: string;
    title?: string;
    position?: 'center' | 'left' | 'right';
    x?: string;
    y?: string;
    w?: string;
    h?: string;
    template?: string;
}
export declare class ImageManager {
    addImage(args: AddImageArgs): Promise<{
        success: boolean;
        message: string;
    }>;
    private downloadImage;
}
export declare const imageManager: ImageManager;
export {};
//# sourceMappingURL=add-image.d.ts.map