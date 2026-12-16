import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 모바일은 위에 사진 띠 + 아래 로그인, 데스크톱은 왼쪽 사진 + 오른쪽 로그인.
export const page = style({
  minHeight: '100svh',
  display: 'grid',
  gridTemplateRows: '28svh 1fr',
  background: vars.color.surface,
  '@media': {
    '(min-width: 900px)': {
      gridTemplateRows: 'none',
      gridTemplateColumns: '1fr 1fr',
    },
  },
});

export const photo = style({
  position: 'relative',
  overflow: 'hidden',
  background: '#c9a77a',
});

export const photoImg = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: '47% center',
});

// 사진 위 글자가 읽히도록 아래쪽을 살짝 어둡게 한다.
export const photoShade = style({
  position: 'absolute',
  inset: 0,
  background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 55%)',
});

export const photoCaption = style({
  position: 'absolute',
  left: vars.space.lg,
  bottom: vars.space.lg,
  right: vars.space.lg,
  margin: 0,
  color: '#ffffff',
  fontSize: 15,
  fontWeight: 600,
  lineHeight: 1.4,
  textShadow: '0 1px 12px rgba(0, 0, 0, 0.4)',
  display: 'none',
  '@media': { '(min-width: 900px)': { display: 'block', fontSize: 18 } },
});

export const side = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: `${vars.space.xl} ${vars.space.lg}`,
});

export const logo = style({
  position: 'absolute',
  top: vars.space.lg,
  left: vars.space.lg,
  fontWeight: 800,
  fontSize: 24,
  letterSpacing: '-0.03em',
  color: vars.color.primary,
});

export const box = style({
  width: '100%',
  maxWidth: 360,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: vars.space.md,
  textAlign: 'center',
});

export const title = style({
  margin: 0,
  fontSize: 32,
  fontWeight: 800,
  letterSpacing: '-0.02em',
  color: vars.color.text,
});

export const subtitle = style({
  margin: `0 0 ${vars.space.md}`,
  fontSize: 15,
  lineHeight: 1.5,
  color: vars.color.textMuted,
});

// 흰 바탕에 테두리가 있는 알약형 Google 버튼
export const googleButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: vars.space.sm,
  minHeight: vars.size.control,
  padding: `0 ${vars.space.lg}`,
  borderRadius: vars.radius.pill,
  border: `1px solid ${vars.color.border}`,
  background: vars.color.surface,
  color: vars.color.text,
  fontSize: 16,
  fontWeight: 700,
  transition: 'background-color 0.15s ease, box-shadow 0.15s ease',
  selectors: {
    '&:hover': {
      background: vars.color.surfaceSubtle,
      boxShadow: '0 1px 6px rgba(0, 0, 0, 0.1)',
    },
    '&:active': { background: vars.color.surfaceMuted },
  },
});

export const notice = style({
  margin: 0,
  fontSize: 13,
  lineHeight: 1.5,
  color: vars.color.textMuted,
});

export const error = style({
  margin: 0,
  padding: `${vars.space.sm} ${vars.space.md}`,
  borderRadius: vars.radius.sm,
  background: '#fdecea',
  color: vars.color.danger,
  fontSize: 14,
});

export const back = style({
  marginTop: vars.space.md,
  fontSize: 14,
  color: vars.color.textMuted,
  textDecoration: 'underline',
  textUnderlineOffset: 3,
});
