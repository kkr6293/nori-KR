import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 화면 전체가 사진이고, 오른쪽(모바일은 가운데)에 흰 로그인 박스를 얹는다.
export const page = style({
  position: 'relative',
  minHeight: '100svh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: vars.space.md,
  overflow: 'hidden',
  background: '#2f3a2c',
});

export const photoImg = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center',
});

// 사진 위 글자와 흰 박스가 돋보이도록 살짝 어둡게 한다.
export const photoShade = style({
  position: 'absolute',
  inset: 0,
  background:
    'linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.1) 45%, rgba(0,0,0,0.25) 100%)',
});

export const logo = style({
  position: 'absolute',
  top: vars.space.lg,
  left: vars.space.lg,
  zIndex: 1,
  fontWeight: 800,
  fontSize: 24,
  letterSpacing: '-0.03em',
  color: '#ffffff',
  textShadow: '0 1px 12px rgba(0, 0, 0, 0.35)',
});

export const photoCaption = style({
  position: 'absolute',
  left: vars.space.lg,
  bottom: vars.space.lg,
  right: vars.space.lg,
  zIndex: 1,
  margin: 0,
  color: '#ffffff',
  fontSize: 15,
  fontWeight: 600,
  lineHeight: 1.4,
  textShadow: '0 1px 12px rgba(0, 0, 0, 0.45)',
  display: 'none',
  '@media': { '(min-width: 900px)': { display: 'block', fontSize: 18 } },
});

// 흰 로그인 박스. 모서리는 살짝만 둥글게.
export const box = style({
  position: 'relative',
  zIndex: 1,
  width: '100%',
  maxWidth: 420,
  minHeight: 460,
  padding: '64px 24px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'stretch',
  gap: vars.space.md,
  textAlign: 'center',
  background: vars.color.surface,
  borderRadius: vars.radius.md,
  boxShadow: '0 12px 40px rgba(0, 0, 0, 0.25)',
  '@media': {
    '(min-width: 900px)': { minHeight: 560, padding: '88px 48px' },
  },
});

export const title = style({
  margin: 0,
  fontSize: 32,
  fontWeight: 800,
  letterSpacing: '-0.02em',
  color: vars.color.text,
});

// 두 줄로 나누어 가운데 정렬한다(각 줄은 <span>, 줄바꿈은 block).
export const subtitle = style({
  margin: `0 0 ${vars.space.lg}`,
  fontSize: 15,
  lineHeight: 1.6,
  color: vars.color.textMuted,
});

export const subtitleLine = style({ display: 'block' });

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

export const error = style({
  margin: 0,
  padding: `${vars.space.sm} ${vars.space.md}`,
  borderRadius: vars.radius.sm,
  background: '#fdecea',
  color: vars.color.danger,
  fontSize: 14,
});

export const back = style({
  marginTop: vars.space.sm,
  fontSize: 14,
  color: vars.color.textMuted,
  textDecoration: 'underline',
  textUnderlineOffset: 3,
});
