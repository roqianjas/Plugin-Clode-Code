export class ContentGenerator {
    static parseMarkdownBullets(text) {
        const lines = text.split('\n');
        const bullets = [];
        for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                bullets.push(trimmed.substring(2));
            }
            else if (trimmed.startsWith('• ')) {
                bullets.push(trimmed.substring(2));
            }
            else if (trimmed && !trimmed.startsWith('#')) {
                bullets.push(trimmed);
            }
        }
        return bullets;
    }
    static detectSlideType(content) {
        const lower = content.toLowerCase();
        if (lower.includes('chart') || lower.includes('graph') || lower.includes('data')) {
            return 'chart';
        }
        if (lower.includes('image') || lower.includes('picture') || lower.includes('photo')) {
            return 'image';
        }
        if (lower.includes('section') || lower.includes('chapter')) {
            return 'section';
        }
        if (content.includes('|') || (content.includes('left:') && content.includes('right:'))) {
            return 'two-column';
        }
        return 'bullets';
    }
    static splitTwoColumnContent(content) {
        const parts = content.split('|');
        if (parts.length >= 2) {
            return {
                left: this.parseMarkdownBullets(parts[0]),
                right: this.parseMarkdownBullets(parts[1])
            };
        }
        const leftMatch = content.match(/left:([\s\S]*?)(?:right:|$)/i);
        const rightMatch = content.match(/right:([\s\S]*?)$/i);
        return {
            left: leftMatch ? this.parseMarkdownBullets(leftMatch[1]) : [],
            right: rightMatch ? this.parseMarkdownBullets(rightMatch[1]) : []
        };
    }
    static extractTitle(content) {
        const lines = content.split('\n');
        for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed.startsWith('# ')) {
                return trimmed.substring(2);
            }
            if (trimmed.startsWith('## ')) {
                return trimmed.substring(3);
            }
        }
        return '';
    }
}
//# sourceMappingURL=content-generator.js.map