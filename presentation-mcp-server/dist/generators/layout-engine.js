export class LayoutEngine {
    static calculatePosition(x, y, w, h) {
        return { x, y, w, h };
    }
    static centerHorizontal(width) {
        if (typeof width === 'string' && width.includes('%')) {
            const w = parseFloat(width);
            return `${(100 - w) / 2}%`;
        }
        return '50%';
    }
    static splitTwoColumn() {
        return {
            left: {
                x: '8%',
                y: '22%',
                w: '42%',
                h: '63%'
            },
            right: {
                x: '52%',
                y: '22%',
                w: '42%',
                h: '63%'
            }
        };
    }
    static chartPosition(slideType = 'content') {
        return {
            x: '15%',
            y: '30%',
            w: '70%',
            h: '55%'
        };
    }
    static imagePosition(position = 'center') {
        switch (position) {
            case 'center':
                return { x: '25%', y: '25%', w: '50%', h: '50%' };
            case 'left':
                return { x: '8%', y: '25%', w: '40%', h: '50%' };
            case 'right':
                return { x: '52%', y: '25%', w: '40%', h: '50%' };
            default:
                return { x: '25%', y: '25%', w: '50%', h: '50%' };
        }
    }
    static bulletListPosition() {
        return {
            x: '10%',
            y: '25%',
            w: '80%',
            h: '60%'
        };
    }
}
//# sourceMappingURL=layout-engine.js.map