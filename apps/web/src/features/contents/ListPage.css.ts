import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const page = style({
  maxWidth: 1400,
  margin: '0 auto',
  padding: `${vars.space.sm} ${vars.space.md} ${vars.space.xl}`,
});

export const skeleton = style({
  display: 'grid',
  gap: vars.space.lg,
  gridTemplateColumns: 'minmax(0, 1fr)',
});

export const skeletonCard = style({
  height: 180,
  borderRadius: vars.radius.lg,
  background: vars.color.surfaceMuted,
});

export const errorBox = style({
  padding: vars.space.lg,
  borderRadius: vars.radius.lg,
  background: vars.color.surfaceSubtle,
  border: `1px solid ${vars.color.border}`,
  textAlign: 'center',
  color: vars.color.textMuted,
});
