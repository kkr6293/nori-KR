import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const header = style({
  position: 'sticky',
  top: 0,
  zIndex: 10,
  background: vars.color.surface,
  borderBottom: `1px solid ${vars.color.border}`,
});

export const inner = style({
  maxWidth: 1080,
  margin: '0 auto',
  padding: `0 ${vars.space.md}`,
  height: 56,
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.lg,
});

export const logo = style({
  fontWeight: 800,
  fontSize: 20,
  letterSpacing: '-0.02em',
  color: vars.color.primary,
});

export const nav = style({ display: 'flex', gap: vars.space.xs });

export const tab = style({
  padding: `${vars.space.sm} ${vars.space.md}`,
  borderRadius: vars.radius.pill,
  fontWeight: 600,
  fontSize: 15,
  color: vars.color.textMuted,
  selectors: {
    '&[aria-current="page"]': {
      background: vars.color.primary,
      color: vars.color.primaryText,
    },
  },
});
