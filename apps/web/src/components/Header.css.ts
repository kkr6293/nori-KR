import { createVar, style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 헤더 색은 이 변수로 바꾼다. 이미지 위에서는 흰색, 스크롤하면 기본 색.
const fg = createVar();
const fgMuted = createVar();
const accent = createVar();

export const header = style({
  top: 0,
  left: 0,
  right: 0,
  zIndex: 20,
  color: fg,
  transition: 'background-color 0.2s ease, border-color 0.2s ease',
  borderBottom: '1px solid transparent',
});

// 첫 화면: 이미지 위에 겹치도록 화면에 고정한다.
export const fixedPosition = style({ position: 'fixed' });
// 그 밖의 화면: 평소처럼 위에 붙는다.
export const stickyPosition = style({ position: 'sticky' });

export const overlay = style({
  vars: {
    [fg]: '#ffffff',
    [fgMuted]: 'rgba(255, 255, 255, 0.78)',
    [accent]: '#ffffff',
  },
  background: 'transparent',
});

export const solid = style({
  vars: {
    [fg]: vars.color.text,
    [fgMuted]: vars.color.textMuted,
    [accent]: vars.color.primary,
  },
  background: vars.color.surface,
  borderBottomColor: vars.color.divider,
});

export const inner = style({
  maxWidth: 1400,
  margin: '0 auto',
  padding: `0 ${vars.space.md}`,
  height: 64,
  display: 'grid',
  alignItems: 'center',
  gap: vars.space.sm,
  gridTemplateColumns: 'auto 1fr auto',
  '@media': {
    '(min-width: 768px)': {
      gridTemplateColumns: '1fr auto 1fr',
      gap: vars.space.lg,
    },
  },
});

export const logo = style({
  fontWeight: 800,
  fontSize: 24,
  letterSpacing: '-0.03em',
  color: accent,
});

export const nav = style({
  display: 'flex',
  justifySelf: 'center',
  alignSelf: 'stretch',
});

// 탭: 선택된 탭은 글자색과 아래 막대로 표시한다.
export const tab = style({
  display: 'flex',
  alignItems: 'center',
  padding: `0 ${vars.space.md}`,
  fontWeight: 600,
  fontSize: 16,
  color: fgMuted,
  selectors: {
    '&[aria-current="page"]': {
      color: fg,
      fontWeight: 700,
      boxShadow: `inset 0 -3px 0 ${accent}`,
    },
  },
});

export const actions = style({
  display: 'flex',
  justifySelf: 'end',
  alignItems: 'center',
});

export const iconButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 40,
  height: 40,
  padding: 0,
  border: 0,
  borderRadius: '50%',
  background: 'transparent',
  color: 'inherit',
  cursor: 'pointer',
  selectors: {
    '&:hover:not(:disabled)': { background: 'rgba(127, 127, 127, 0.18)' },
    // 아직 없는 기능은 흐리게 보여 준다.
    '&:disabled': { opacity: 0.45, cursor: 'default' },
  },
});
