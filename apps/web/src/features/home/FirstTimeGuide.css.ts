import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 메인의 마지막 섹션이라 푸터와 여백을 넉넉히 둔다.
export const last = style({
  '@media': { '(min-width: 768px)': { paddingBottom: '120px !important' } },
});

// 모바일은 한 줄에 하나(아이콘 왼쪽), 600px 이상은 3개, 900px 이상은 5개
export const grid = style({
  display: 'grid',
  gap: vars.space.md,
  margin: 0,
  padding: 0,
  listStyle: 'none',
  '@media': {
    '(max-width: 599px)': { gap: vars.space.sm },
    '(min-width: 600px)': { gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' },
    '(min-width: 900px)': { gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' },
  },
});

export const card = style({
  display: 'grid',
  gridTemplateColumns: '28px 1fr',
  columnGap: vars.space.md,
  rowGap: vars.space.xs,
  height: '100%',
  boxSizing: 'border-box',
  padding: 20,
  borderRadius: vars.radius.lg,
  background: '#f7f7f8',
  transition: 'background-color 0.15s ease',
  selectors: { '&:hover': { background: vars.color.surfaceMuted } },
  '@media': {
    '(min-width: 600px)': {
      display: 'flex',
      flexDirection: 'column',
      gap: vars.space.sm,
      padding: 24,
    },
  },
});

export const icon = style({
  gridRow: 'span 2',
  alignSelf: 'center',
  width: 28,
  height: 28,
  fill: 'none',
  stroke: '#191f28',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  '@media': {
    '(min-width: 600px)': { alignSelf: 'flex-start', marginBottom: 20 },
  },
});

export const name = style({ fontSize: 17, fontWeight: 800 });

export const hook = style({
  fontSize: 14,
  lineHeight: 1.55,
  color: vars.color.textMuted,
  wordBreak: 'keep-all',
});
