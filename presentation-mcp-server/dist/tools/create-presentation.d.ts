import PptxGenJS from 'pptxgenjs';
interface CreatePresentationArgs {
    title: string;
    author?: string;
    template?: string;
    outputPath?: string;
}
export declare class PresentationManager {
    private presentations;
    private presentationPaths;
    constructor();
    createPresentation(args: CreatePresentationArgs): {
        id: string;
        message: string;
    };
    getPresentation(id: string): PptxGenJS | undefined;
    getPath(id: string): string | undefined;
    savePresentation(id: string, customPath?: string): Promise<string>;
    private generateId;
    listPresentations(): Array<{
        id: string;
        path: string;
    }>;
}
export declare const presentationManager: PresentationManager;
export {};
//# sourceMappingURL=create-presentation.d.ts.map