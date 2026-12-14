import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const grid = style({
  display: 'grid',
  gap: vars.space.md,
  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
  listStyle: 'none',
  padding: 0,
  margin: 0,
});

export const footer = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: vars.space.sm,
  marginTop: vars.space.lg,
});

export const button = style({
  padding: `${vars.space.sm} ${vars.space.lg}`,
  borderRadius: vars.radius.pill,
  border: `1px solid ${vars.color.primary}`,
  background: vars.color.surface,
  color: vars.color.primary,
  fontWeight: 600,
  fontSize: 15,
  fontFamily: 'inherit',
  cursor: 'pointer',
  selectors: {
    '&:disabled': { opacity: 0.6, cursor: 'default' },
  },
});

export const error = style({ color: '#b3261e', fontSize: 14 });

export const empty = style({
  textAlign: 'center',
  color: vars.color.textMuted,
  padding: `${vars.space.xl} 0`,
});
