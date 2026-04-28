import { PresentationTemplate } from './modern-minimal.js';
export declare class TemplateRegistry {
    private templates;
    constructor();
    private registerDefaultTemplates;
    register(template: PresentationTemplate): void;
    get(name: string): PresentationTemplate | undefined;
    getDefault(): PresentationTemplate;
    list(): PresentationTemplate[];
    exists(name: string): boolean;
}
export declare const templateRegistry: TemplateRegistry;
//# sourceMappingURL=template-registry.d.ts.map