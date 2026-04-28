export interface LayoutPosition {
  x: string | number;
  y: string | number;
  w: string | number;
  h: string | number;
}

export class LayoutEngine {
  static calculatePosition(
    x: string | number,
    y: string | number,
    w: string | number,
    h: string | number
  ): LayoutPosition {
    return { x, y, w, h };
  }

  static centerHorizontal(width: string | number): string | number {
    if (typeof width === 'string' && width.includes('%')) {
      const w = parseFloat(width);
      return `${(100 - w) / 2}%`;
    }
    return '50%';
  }

  static splitTwoColumn(): { left: LayoutPosition; right: LayoutPosition } {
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

  static chartPosition(slideType: string = 'content'): LayoutPosition {
    return {
      x: '15%',
      y: '30%',
      w: '70%',
      h: '55%'
    };
  }

  static imagePosition(position: 'center' | 'left' | 'right' | 'custom' = 'center'): LayoutPosition {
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

  static bulletListPosition(): LayoutPosition {
    return {
      x: '10%',
      y: '25%',
      w: '80%',
      h: '60%'
    };
  }
}
