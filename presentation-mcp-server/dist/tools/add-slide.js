import { presentationManager } from './create-presentation.js';
import { templateRegistry } from '../templates/template-registry.js';
import { typography } from '../utils/typography.js';
import { LayoutEngine } from '../generators/layout-engine.js';
import { ContentGenerator } from '../generators/content-generator.js';
export class SlideManager {
    addSlide(args) {
        const { presentationId, slideType, title = '', content = '', subtitle = '', template = 'modern-minimal' } = args;
        const pres = presentationManager.getPresentation(presentationId);
        if (!pres) {
            return { success: false, message: `Presentation with ID ${presentationId} not found` };
        }
        const selectedTemplate = templateRegistry.get(template) || templateRegistry.getDefault();
        const slide = pres.addSlide();
        switch (slideType) {
            case 'title':
                this.addTitleSlide(slide, title, subtitle, selectedTemplate);
                break;
            case 'bullets':
                this.addBulletSlide(slide, title, content, selectedTemplate);
                break;
            case 'two-column':
                this.addTwoColumnSlide(slide, title, content, selectedTemplate);
                break;
            case 'section':
                this.addSectionSlide(slide, title, subtitle, selectedTemplate);
                break;
            case 'blank':
                slide.background = { color: selectedTemplate.colors.background };
                break;
        }
        return { success: true, message: `Added ${slideType} slide to presentation ${presentationId}` };
    }
    addTitleSlide(slide, title, subtitle, template) {
        slide.background = { color: template.layouts.title.background };
        slide.addText(title, {
            x: '10%',
            y: template.layouts.title.titleY,
            w: '80%',
            h: '15%',
            fontSize: typography.title.fontSize,
            bold: typography.title.bold,
            fontFace: typography.title.fontFace,
            color: template.colors.primary,
            align: 'center',
            valign: 'middle'
        });
        if (subtitle) {
            slide.addText(subtitle, {
                x: '10%',
                y: template.layouts.title.contentY,
                w: '80%',
                h: '10%',
                fontSize: typography.subtitle.fontSize,
                fontFace: typography.subtitle.fontFace,
                color: template.colors.textLight,
                align: 'center',
                valign: 'top'
            });
        }
    }
    addBulletSlide(slide, title, content, template) {
        slide.background = { color: template.layouts.content.background };
        if (title) {
            slide.addText(title, {
                x: '8%',
                y: template.layouts.content.titleY,
                w: '84%',
                h: '10%',
                fontSize: typography.heading1.fontSize,
                bold: typography.heading1.bold,
                fontFace: typography.heading1.fontFace,
                color: template.colors.primary,
                align: 'left',
                valign: 'middle'
            });
        }
        const bullets = ContentGenerator.parseMarkdownBullets(content);
        const bulletPos = LayoutEngine.bulletListPosition();
        if (bullets.length > 0) {
            slide.addText(bullets.map(bullet => ({ text: bullet, options: { bullet: true } })), {
                x: bulletPos.x,
                y: bulletPos.y,
                w: bulletPos.w,
                h: bulletPos.h,
                fontSize: typography.body.fontSize,
                fontFace: typography.body.fontFace,
                color: template.colors.text,
                align: 'left',
                valign: 'top'
            });
        }
    }
    addTwoColumnSlide(slide, title, content, template) {
        slide.background = { color: template.layouts.content.background };
        if (title) {
            slide.addText(title, {
                x: '8%',
                y: template.layouts.content.titleY,
                w: '84%',
                h: '10%',
                fontSize: typography.heading1.fontSize,
                bold: typography.heading1.bold,
                fontFace: typography.heading1.fontFace,
                color: template.colors.primary,
                align: 'left',
                valign: 'middle'
            });
        }
        const { left, right } = ContentGenerator.splitTwoColumnContent(content);
        const columns = LayoutEngine.splitTwoColumn();
        if (left.length > 0) {
            slide.addText(left.map(item => ({ text: item, options: { bullet: true } })), {
                x: columns.left.x,
                y: columns.left.y,
                w: columns.left.w,
                h: columns.left.h,
                fontSize: typography.body.fontSize,
                fontFace: typography.body.fontFace,
                color: template.colors.text,
                align: 'left',
                valign: 'top'
            });
        }
        if (right.length > 0) {
            slide.addText(right.map(item => ({ text: item, options: { bullet: true } })), {
                x: columns.right.x,
                y: columns.right.y,
                w: columns.right.w,
                h: columns.right.h,
                fontSize: typography.body.fontSize,
                fontFace: typography.body.fontFace,
                color: template.colors.text,
                align: 'left',
                valign: 'top'
            });
        }
    }
    addSectionSlide(slide, title, subtitle, template) {
        slide.background = { color: template.layouts.section.background };
        slide.addText(title, {
            x: '10%',
            y: template.layouts.section.titleY,
            w: '80%',
            h: '10%',
            fontSize: typography.heading1.fontSize,
            bold: typography.heading1.bold,
            fontFace: typography.heading1.fontFace,
            color: 'FFFFFF',
            align: 'center',
            valign: 'middle'
        });
        if (subtitle) {
            slide.addText(subtitle, {
                x: '10%',
                y: template.layouts.section.contentY,
                w: '80%',
                h: '8%',
                fontSize: typography.body.fontSize,
                fontFace: typography.body.fontFace,
                color: 'FFFFFF',
                align: 'center',
                valign: 'top'
            });
        }
    }
}
export const slideManager = new SlideManager();
//# sourceMappingURL=add-slide.js.map