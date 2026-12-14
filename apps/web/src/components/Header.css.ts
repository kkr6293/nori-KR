import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const header = style({
  position: 'sticky',
  top: 0,
  zIndex: 10,
  background: vars.color.surface,
  borderBottom: `1px solid ${vars.color.divider}`,
});

export const inner = style({
  maxWidth: 1400,
  margin: '0 auto',
  padding: `0 ${vars.space.md}`,
  height: 56,
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.lg,
});

export const logo = style({
  fontWeight: 800,
  fontSize: 22,
  letterSpacing: '-0.03em',
  color: vars.color.primary,
});

export const nav = style({ display: 'flex', alignSelf: 'stretch' });

// 탭: 선택된 탭은 글자색과 아래 막대로 표시한다.
export const tab = style({
  display: 'flex',
  alignItems: 'center',
  padding: `0 ${vars.space.md}`,
  fontWeight: 600,
  fontSize: 16,
  color: vars.color.textMuted,
  selectors: {
    '&[aria-current="page"]': {
      color: vars.color.text,
      fontWeight: 700,
      boxShadow: `inset 0 -3px 0 ${vars.color.primary}`,
    },
  },
});
