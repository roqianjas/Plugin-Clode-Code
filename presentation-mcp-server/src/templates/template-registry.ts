import { PresentationTemplate } from './modern-minimal.js';
import { modernMinimalTemplate } from './modern-minimal.js';
import { corporateBlueTemplate } from './corporate-blue.js';
import { creativeGradientTemplate } from './creative-gradient.js';

export class TemplateRegistry {
  private templates: Map<string, PresentationTemplate>;

  constructor() {
    this.templates = new Map();
    this.registerDefaultTemplates();
  }

  private registerDefaultTemplates() {
    this.register(modernMinimalTemplate);
    this.register(corporateBlueTemplate);
    this.register(creativeGradientTemplate);
  }

  register(template: PresentationTemplate) {
    this.templates.set(template.name, template);
  }

  get(name: string): PresentationTemplate | undefined {
    return this.templates.get(name);
  }

  getDefault(): PresentationTemplate {
    return modernMinimalTemplate;
  }

  list(): PresentationTemplate[] {
    return Array.from(this.templates.values());
  }

  exists(name: string): boolean {
    return this.templates.has(name);
  }
}

export const templateRegistry = new TemplateRegistry();
