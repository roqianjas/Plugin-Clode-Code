import axios from 'axios';
import { presentationManager } from './create-presentation.js';
import { templateRegistry } from '../templates/template-registry.js';
import { typography } from '../utils/typography.js';
import { LayoutEngine } from '../generators/layout-engine.js';
import * as fs from 'fs';
import * as path from 'path';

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

export class ImageManager {
  async addImage(args: AddImageArgs): Promise<{ success: boolean; message: string }> {
    const {
      presentationId,
      imagePath,
      title = '',
      position = 'center',
      x,
      y,
      w,
      h,
      template = 'modern-minimal'
    } = args;

    const pres = presentationManager.getPresentation(presentationId);
    if (!pres) {
      return { success: false, message: `Presentation with ID ${presentationId} not found` };
    }

    const selectedTemplate = templateRegistry.get(template) || templateRegistry.getDefault();
    const slide = pres.addSlide();
    slide.background = { color: selectedTemplate.colors.background };

    if (title) {
      slide.addText(title, {
        x: '8%',
        y: '8%',
        w: '84%',
        h: '10%',
        fontSize: typography.heading1.fontSize,
        bold: typography.heading1.bold,
        fontFace: typography.heading1.fontFace,
        color: selectedTemplate.colors.primary,
        align: 'left',
        valign: 'middle'
      });
    }

    let imageSource = imagePath;

    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      try {
        imageSource = await this.downloadImage(imagePath);
      } catch (error) {
        return { success: false, message: `Failed to download image: ${error}` };
      }
    } else {
      if (!fs.existsSync(imagePath)) {
        return { success: false, message: `Image file not found: ${imagePath}` };
      }
    }

    const imagePos = x && y && w && h
      ? { x, y, w, h }
      : LayoutEngine.imagePosition(position);

    try {
      slide.addImage({
        path: imageSource,
        x: imagePos.x as any,
        y: imagePos.y as any,
        w: imagePos.w as any,
        h: imagePos.h as any,
        sizing: { type: 'contain', w: imagePos.w as any, h: imagePos.h as any }
      });

      return { success: true, message: `Added image to presentation ${presentationId}` };
    } catch (error) {
      return { success: false, message: `Failed to add image: ${error}` };
    }
  }

  private async downloadImage(url: string): Promise<string> {
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    const buffer = Buffer.from(response.data);

    const ext = path.extname(url).split('?')[0] || '.jpg';
    const tempPath = path.join(process.cwd(), `temp_image_${Date.now()}${ext}`);

    fs.writeFileSync(tempPath, buffer);
    return tempPath;
  }
}

export const imageManager = new ImageManager();
