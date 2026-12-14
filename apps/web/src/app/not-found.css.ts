import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const wrap = style({
  maxWidth: 480,
  margin: '0 auto',
  padding: `${vars.space.xl} ${vars.space.md}`,
  textAlign: 'center',
});

export const title = style({ fontSize: 24, fontWeight: 800 });
export const text = style({
  color: vars.color.textMuted,
  margin: `${vars.space.sm} 0 ${vars.space.lg}`,
});
export const link = style({
  color: vars.color.primary,
  fontWeight: 600,
  textDecoration: 'underline',
});
