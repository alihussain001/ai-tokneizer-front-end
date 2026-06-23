export interface TokenColor {
  bg: string;
  text: string;
  border: string;
  name: string;
}

// 10 distinct, professional, harmonious pastel/translucent colors
// that contrast beautifully against a dark background and keep text readable.
export const TOKEN_COLORS: TokenColor[] = [
  {
    bg: 'rgba(59, 130, 246, 0.15)',       // Blue
    text: '#93c5fd',
    border: 'rgba(59, 130, 246, 0.3)',
    name: 'blue',
  },
  {
    bg: 'rgba(16, 185, 129, 0.15)',      // Green / Emerald
    text: '#6ee7b7',
    border: 'rgba(16, 185, 129, 0.3)',
    name: 'green',
  },
  {
    bg: 'rgba(239, 68, 68, 0.15)',        // Red
    text: '#fca5a5',
    border: 'rgba(239, 68, 68, 0.3)',
    name: 'red',
  },
  {
    bg: 'rgba(245, 158, 11, 0.15)',       // Amber / Yellow
    text: '#fcd34d',
    border: 'rgba(245, 158, 11, 0.3)',
    name: 'amber',
  },
  {
    bg: 'rgba(139, 92, 246, 0.15)',       // Purple
    text: '#c084fc',
    border: 'rgba(139, 92, 246, 0.3)',
    name: 'purple',
  },
  {
    bg: 'rgba(236, 72, 153, 0.15)',       // Pink
    text: '#f472b6',
    border: 'rgba(236, 72, 153, 0.3)',
    name: 'pink',
  },
  {
    bg: 'rgba(20, 184, 166, 0.15)',       // Teal
    text: '#5eead4',
    border: 'rgba(20, 184, 166, 0.3)',
    name: 'teal',
  },
  {
    bg: 'rgba(249, 115, 22, 0.15)',       // Orange
    text: '#ffedd5',
    border: 'rgba(249, 115, 22, 0.3)',
    name: 'orange',
  },
  {
    bg: 'rgba(99, 102, 241, 0.15)',       // Indigo
    text: '#a5b4fc',
    border: 'rgba(99, 102, 241, 0.3)',
    name: 'indigo',
  },
  {
    bg: 'rgba(6, 182, 212, 0.15)',        // Cyan
    text: '#67e8f9',
    border: 'rgba(6, 182, 212, 0.3)',
    name: 'cyan',
  }
];

export function getTokenColor(index: number): TokenColor {
  return TOKEN_COLORS[index % TOKEN_COLORS.length];
}
