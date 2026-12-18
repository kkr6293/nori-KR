import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 모바일은 위(문구)·아래(이미지) 한 열, 900px 이상은 왼쪽 문구·오른쪽 이미지 두 열
export const hero = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  alignItems: 'center',
  gap: vars.space.lg,
  padding: `${vars.space.lg} 0 ${vars.space.xl}`,
  '@media': {
    '(min-width: 900px)': {
      gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.1fr)',
      gap: 64,
      padding: '56px 0 72px',
    },
  },
});

export const copy = style({
  display: 'flex',
  flexDirection: 'column',
  '@media': { '(min-width: 900px)': { paddingLeft: 24 } },
});

export const eyebrow = style({
  margin: 0,
  fontSize: 16,
  fontWeight: 400,
  letterSpacing: '-0.01em',
  '@media': { '(min-width: 900px)': { fontSize: 18 } },
});

// 굵기는 보통(400)으로 두고 크기로 위계를 만든다.
export const heading = style({
  margin: '12px 0 0',
  fontSize: 30,
  fontWeight: 400,
  letterSpacing: '-0.03em',
  lineHeight: 1.35,
  '@media': { '(min-width: 900px)': { fontSize: 44 } },
});

export const sub = style({
  margin: '24px 0 0',
  maxWidth: 440,
  fontSize: 14,
  fontWeight: 400,
  lineHeight: 1.7,
  color: vars.color.textMuted,
  '@media': { '(min-width: 900px)': { fontSize: 15 } },
});

export const media = style({
  aspectRatio: '16 / 9',
  overflow: 'hidden',
  borderRadius: 20,
  background: vars.color.surfaceMuted,
  '@media': { '(min-width: 900px)': { borderRadius: 28 } },
});

// 사진 한가운데(50%, 52%)에 있는 건물을 기준으로 확대한다.
export const image = style({
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transform: 'scale(1.9)',
  transformOrigin: '50% 52%',
});
