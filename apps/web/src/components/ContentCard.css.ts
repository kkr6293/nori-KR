import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 테두리 없이 이미지와 글만 둔다. 눌렀을 때 살짝 줄어들어 반응을 보여 준다.
export const card = style({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  transition: 'transform 0.1s ease',
  selectors: { '&:active': { transform: 'scale(0.985)' } },
});

export const media = style({
  aspectRatio: '4 / 3',
  borderRadius: vars.radius.lg,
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

export const body = style({
  padding: `${vars.space.md} 2px 0`,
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

export const meta = style({ fontSize: 15, color: vars.color.textMuted });
