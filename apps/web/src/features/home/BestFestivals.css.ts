import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';
import { buttonSecondary } from '@/components/ui.css';

export const section = style({
  maxWidth: 1400,
  margin: '0 auto',
  // 위의 배너와 여백을 넉넉히 둔다.
  padding: `${vars.space.lg} ${vars.space.md} ${vars.space.xl}`,
  '@media': { '(min-width: 768px)': { padding: '80px 32px 96px' } },
});

// 머리말은 왼쪽 정렬, 오른쪽 끝에 "View all"
export const head = style({
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: vars.space.md,
  marginBottom: vars.space.md,
  '@media': { '(min-width: 768px)': { marginBottom: 32 } },
});

export const eyebrow = style({
  fontSize: 14,
  fontWeight: 700,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
  marginBottom: vars.space.sm,
});

export const title = style({
  fontSize: 19,
  fontWeight: 800,
  letterSpacing: '-0.03em',
  lineHeight: 1.25,
  '@media': { '(min-width: 768px)': { fontSize: 30 } },
});

// 좁은 화면에서도 한 줄로 두고, 머리말이 줄어든다.
export const viewAll = style([
  buttonSecondary,
  { flexShrink: 0, whiteSpace: 'nowrap' },
]);

// 모바일 1열, 태블릿 2열, 데스크톱 4열
export const grid = style({
  display: 'grid',
  gap: vars.space.md,
  gridTemplateColumns: 'minmax(0, 1fr)',
  listStyle: 'none',
  padding: 0,
  margin: 0,
  '@media': {
    '(min-width: 600px)': { gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' },
    '(min-width: 1100px)': { gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' },
  },
});

export const skeletonCard = style({
  height: 300,
  borderRadius: vars.radius.lg,
  background: vars.color.surfaceMuted,
});

export const note = style({
  padding: vars.space.lg,
  borderRadius: vars.radius.lg,
  background: vars.color.surfaceSubtle,
  border: `1px solid ${vars.color.border}`,
  textAlign: 'center',
  color: vars.color.textMuted,
});
