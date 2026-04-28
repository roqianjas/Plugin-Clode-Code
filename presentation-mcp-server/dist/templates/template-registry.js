import { modernMinimalTemplate } from './modern-minimal.js';
import { corporateBlueTemplate } from './corporate-blue.js';
import { creativeGradientTemplate } from './creative-gradient.js';
export class TemplateRegistry {
    templates;
    constructor() {
        this.templates = new Map();
        this.registerDefaultTemplates();
    }
    registerDefaultTemplates() {
        this.register(modernMinimalTemplate);
        this.register(corporateBlueTemplate);
        this.register(creativeGradientTemplate);
    }
    register(template) {
        this.templates.set(template.name, template);
    }
    get(name) {
        return this.templates.get(name);
    }
    getDefault() {
        return modernMinimalTemplate;
    }
    list() {
        return Array.from(this.templates.values());
    }
    exists(name) {
        return this.templates.has(name);
    }
}
export const templateRegistry = new TemplateRegistry();
//# sourceMappingURL=template-registry.js.map