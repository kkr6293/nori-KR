import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const page = style({
  maxWidth: 1400,
  margin: '0 auto',
  padding: `${vars.space.xl} ${vars.space.md} ${vars.space.xl}`,
});

// 가운데 정렬한 섹션 머리말: 작은 영문 라벨, 큰 제목, 옅은 설명. 위(배너)와 아래(목록) 여백을 넉넉히 둔다.
export const intro = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: vars.space.sm,
  padding: `${vars.space.xl} 0`,
  textAlign: 'center',
  '@media': {
    '(min-width: 768px)': { padding: '96px 0 64px' },
  },
});

export const eyebrow = style({
  fontSize: 14,
  fontWeight: 700,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
});

export const heading = style({
  fontSize: 32,
  fontWeight: 800,
  letterSpacing: '-0.03em',
  lineHeight: 1.3,
  '@media': { '(min-width: 768px)': { fontSize: 44 } },
});

export const sub = style({
  maxWidth: 640,
  color: vars.color.textMuted,
  fontSize: 16,
  lineHeight: 1.6,
});

export const skeleton = style({
  display: 'grid',
  gap: `${vars.space.lg} ${vars.space.md}`,
  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
});

export const skeletonCard = style({
  height: 260,
  borderRadius: vars.radius.lg,
  background: vars.color.surfaceMuted,
});

export const errorBox = style({
  padding: vars.space.lg,
  borderRadius: vars.radius.lg,
  background: vars.color.surfaceSubtle,
  border: `1px solid ${vars.color.border}`,
  textAlign: 'center',
  color: vars.color.textMuted,
});
