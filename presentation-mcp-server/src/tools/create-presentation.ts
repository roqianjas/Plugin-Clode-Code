import PptxGenJS from 'pptxgenjs';
import { templateRegistry } from '../templates/template-registry.js';
import { typography } from '../utils/typography.js';

interface CreatePresentationArgs {
  title: string;
  author?: string;
  template?: string;
  outputPath?: string;
}

export class PresentationManager {
  private presentations: Map<string, PptxGenJS>;
  private presentationPaths: Map<string, string>;

  constructor() {
    this.presentations = new Map();
    this.presentationPaths = new Map();
  }

  createPresentation(args: CreatePresentationArgs): { id: string; message: string } {
    const { title, author = 'Claude Code', template = 'modern-minimal', outputPath } = args;

    const selectedTemplate = templateRegistry.get(template) || templateRegistry.getDefault();
    const pres = new PptxGenJS();

    pres.author = author;
    pres.title = title;
    pres.subject = title;
    pres.layout = 'LAYOUT_16x9';

    const id = this.generateId();
    this.presentations.set(id, pres);

    const path = outputPath || `${title.replace(/[^a-z0-9]/gi, '_')}.pptx`;
    this.presentationPaths.set(id, path);

    const titleSlide = pres.addSlide();
    titleSlide.background = { color: selectedTemplate.layouts.title.background };

    titleSlide.addText(title, {
      x: '10%',
      y: selectedTemplate.layouts.title.titleY as any,
      w: '80%',
      h: '15%',
      fontSize: typography.title.fontSize,
      bold: typography.title.bold,
      fontFace: typography.title.fontFace,
      color: selectedTemplate.colors.primary,
      align: 'center',
      valign: 'middle'
    });

    titleSlide.addText(`Created by ${author}`, {
      x: '10%',
      y: selectedTemplate.layouts.title.contentY as any,
      w: '80%',
      h: '10%',
      fontSize: typography.subtitle.fontSize,
      fontFace: typography.subtitle.fontFace,
      color: selectedTemplate.colors.textLight,
      align: 'center',
      valign: 'top'
    });

    return {
      id,
      message: `Presentation "${title}" created with ${selectedTemplate.displayName} template. ID: ${id}`
    };
  }

  getPresentation(id: string): PptxGenJS | undefined {
    return this.presentations.get(id);
  }

  getPath(id: string): string | undefined {
    return this.presentationPaths.get(id);
  }

  async savePresentation(id: string, customPath?: string): Promise<string> {
    const pres = this.presentations.get(id);
    if (!pres) {
      throw new Error(`Presentation with ID ${id} not found`);
    }

    const path = customPath || this.presentationPaths.get(id) || 'presentation.pptx';
    await pres.writeFile({ fileName: path });

    return path;
  }

  private generateId(): string {
    return `pres_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  listPresentations(): Array<{ id: string; path: string }> {
    const list: Array<{ id: string; path: string }> = [];
    for (const [id, path] of this.presentationPaths.entries()) {
      list.push({ id, path });
    }
    return list;
  }
}

export const presentationManager = new PresentationManager();
