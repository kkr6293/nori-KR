import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';
import { buttonSecondary } from '@/components/ui.css';

export const grid = style({
  display: 'grid',
  gap: `${vars.space.lg} ${vars.space.md}`,
  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
  listStyle: 'none',
  padding: 0,
  margin: 0,
});

export const footer = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: vars.space.sm,
  marginTop: vars.space.xl,
});

export const button = buttonSecondary;

export const error = style({ color: vars.color.danger, fontSize: 14 });

export const empty = style({
  textAlign: 'center',
  color: vars.color.textMuted,
  padding: `${vars.space.xl} 0`,
});
