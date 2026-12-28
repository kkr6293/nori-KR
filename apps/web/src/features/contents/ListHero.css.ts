import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

const WIDE = '(min-width: 900px)';

// 가로로 넓은 사진 한 장 위에 문구를 얹는다. 모바일은 아래쪽, 900px 이상은 왼쪽 가운데.
export const hero = style({
  position: 'relative',
  display: 'flex',
  alignItems: 'flex-end',
  minHeight: 400,
  margin: `${vars.space.md} 0 ${vars.space.xl}`,
  overflow: 'hidden',
  borderRadius: 20,
  background: '#1b1d22',
  color: '#fff',
  '@media': {
    [WIDE]: {
      alignItems: 'center',
      minHeight: 540,
      margin: `${vars.space.lg} 0 56px`,
      borderRadius: 28,
      '::after': {
        background:
          'linear-gradient(to right, rgba(12, 14, 20, 0.85) 0%, rgba(12, 14, 20, 0.6) 32%, rgba(12, 14, 20, 0) 62%)',
      },
    },
  },
  // 흰 글자가 눈 위에서도 읽히도록 문구 쪽만 어둡게 한다.
  '::after': {
    content: '',
    position: 'absolute',
    inset: 0,
    background:
      'linear-gradient(to top, rgba(12, 14, 20, 0.88) 0%, rgba(12, 14, 20, 0.68) 45%, rgba(12, 14, 20, 0.05) 85%)',
  },
});

export const copy = style({
  position: 'relative',
  zIndex: 1,
  display: 'flex',
  flexDirection: 'column',
  padding: vars.space.lg,
  '@media': { [WIDE]: { padding: '56px 64px' } },
});

export const eyebrow = style({
  margin: 0,
  fontSize: 16,
  fontWeight: 400,
  letterSpacing: '-0.01em',
  '@media': { [WIDE]: { fontSize: 18 } },
});

// 굵기는 중간(500)으로 두고 크기로 위계를 만든다.
export const heading = style({
  margin: '12px 0 0',
  fontSize: 30,
  fontWeight: 500,
  letterSpacing: '-0.03em',
  lineHeight: 1.35,
  '@media': { [WIDE]: { fontSize: 44 } },
});

export const sub = style({
  margin: '16px 0 0',
  maxWidth: 440,
  fontSize: 14,
  fontWeight: 400,
  lineHeight: 1.7,
  color: 'rgba(255, 255, 255, 0.88)',
  '@media': { [WIDE]: { margin: '24px 0 0', fontSize: 15 } },
});

// 건물이 사진의 오른쪽(약 67%)에 있다. 모바일은 폭이 좁아 건물이 가운데 오도록 맞춘다.
export const image = style({
  position: 'absolute',
  inset: 0,
  display: 'block',
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: '81% 40%',
  '@media': {
    [WIDE]: { objectPosition: '50% 50%' },
  },
});
