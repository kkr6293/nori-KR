import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 테두리가 있는 카드. 위는 이미지(배지가 올라감), 아래는 글 영역으로 나뉜다.
export const card = style({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  background: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.lg,
  overflow: 'hidden',
  transition: 'transform 0.1s ease, box-shadow 0.15s ease',
  selectors: {
    '&:hover': { boxShadow: '0 6px 20px rgba(26, 29, 35, 0.08)' },
    '&:active': { transform: 'scale(0.985)' },
  },
});

export const media = style({
  position: 'relative',
  margin: vars.space.sm,
  aspectRatio: '4 / 3',
  borderRadius: vars.radius.md,
  overflow: 'hidden',
  background: vars.color.surfaceMuted,
});

export const image = style({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

export const placeholder = style({
  width: '100%',
  height: '100%',
  display: 'grid',
  placeItems: 'center',
  color: vars.color.textMuted,
  fontSize: 14,
});

const overlayBase = style({
  position: 'absolute',
  top: vars.space.sm,
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  maxWidth: '60%',
  padding: '4px 10px',
  borderRadius: vars.radius.sm,
  fontSize: 13,
  fontWeight: 600,
  lineHeight: 1.4,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});

// 왼쪽 위: 행사 상태 (어두운 배경 + 상태 색 점)
export const statusBadge = style([
  overlayBase,
  {
    left: vars.space.sm,
    background: 'rgba(26, 29, 35, 0.78)',
    color: '#ffffff',
  },
]);

export const dot = styleVariants({
  ONGOING: { background: '#4ade80' },
  UPCOMING: { background: '#fbbf24' },
  ENDED: { background: '#9ca3af' },
});

export const dotBase = style({
  flexShrink: 0,
  width: 8,
  height: 8,
  borderRadius: '50%',
});

// 오른쪽 위: 지역 (밝은 배경)
export const regionBadge = style([
  overlayBase,
  {
    right: vars.space.sm,
    background: 'rgba(255, 255, 255, 0.92)',
    color: vars.color.text,
  },
]);

export const body = style({
  flex: 1,
  padding: `${vars.space.md} ${vars.space.md} ${vars.space.md}`,
  background: vars.color.surfaceSubtle,
  borderTop: `1px solid ${vars.color.divider}`,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
});

export const title = style({
  fontSize: 18,
  fontWeight: 700,
  lineHeight: 1.35,
  letterSpacing: '-0.01em',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
});

export const meta = style({
  fontSize: 14,
  color: vars.color.textMuted,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});
