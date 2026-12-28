import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const band = style({
  position: 'relative',
  isolation: 'isolate',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  height: 300,
  marginTop: vars.space.xl,
  padding: `0 ${vars.space.md}`,
  textAlign: 'center',
  color: '#ffffff',
  background: '#2b2f36', // 사진이 뜨기 전에도 흰 글자가 보이게
  selectors: {
    // 사진 위에 어두운 막을 깔아 글자가 읽히게 한다.
    '&::before': {
      content: '',
      position: 'absolute',
      inset: 0,
      zIndex: -1,
      background: 'rgba(15, 18, 24, 0.28)',
    },
  },
  '@media': { '(min-width: 768px)': { height: 470, marginTop: 72 } },
});

export const photo = style({
  zIndex: -2,
  objectFit: 'cover',
  objectPosition: 'center 45%',
});

export const label = style({
  fontSize: 15,
  '@media': { '(min-width: 768px)': { fontSize: 16 } },
});

export const title = style({
  marginTop: 14,
  fontSize: 24,
  fontWeight: 700,
  lineHeight: 1.45,
  letterSpacing: '-0.03em',
  '@media': { '(min-width: 768px)': { fontSize: 34 } },
});
