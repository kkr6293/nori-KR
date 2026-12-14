import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const page = style({
  maxWidth: 1080,
  margin: '0 auto',
  padding: `${vars.space.lg} ${vars.space.md} ${vars.space.xl}`,
});

export const heading = style({
  fontSize: 28,
  fontWeight: 800,
  letterSpacing: '-0.02em',
});

export const sub = style({
  color: vars.color.textMuted,
  marginTop: vars.space.xs,
  marginBottom: vars.space.md,
});

export const search = style({
  display: 'flex',
  gap: vars.space.sm,
  marginBottom: vars.space.md,
});

export const input = style({
  flex: 1,
  minWidth: 0,
  padding: `10px ${vars.space.md}`,
  borderRadius: vars.radius.pill,
  border: `1px solid ${vars.color.border}`,
  background: vars.color.surface,
  fontSize: 16,
  fontFamily: 'inherit',
  color: 'inherit',
});

export const submit = style({
  padding: `10px ${vars.space.lg}`,
  borderRadius: vars.radius.pill,
  border: 0,
  background: vars.color.primary,
  color: vars.color.primaryText,
  fontWeight: 600,
  fontSize: 15,
  fontFamily: 'inherit',
  cursor: 'pointer',
});

export const chips = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space.sm,
  marginBottom: vars.space.lg,
});

export const chip = style({
  padding: `6px ${vars.space.md}`,
  borderRadius: vars.radius.pill,
  border: `1px solid ${vars.color.border}`,
  background: vars.color.surface,
  fontSize: 14,
  fontWeight: 600,
  color: vars.color.textMuted,
  selectors: {
    '&[aria-current="true"]': {
      background: vars.color.primary,
      borderColor: vars.color.primary,
      color: vars.color.primaryText,
    },
  },
});

export const summary = style({
  fontSize: 14,
  color: vars.color.textMuted,
  marginBottom: vars.space.md,
});

export const skeleton = style({
  display: 'grid',
  gap: vars.space.md,
  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
});

export const skeletonCard = style({
  height: 260,
  borderRadius: vars.radius.md,
  background: vars.color.endedBg,
});

export const errorBox = style({
  padding: vars.space.lg,
  borderRadius: vars.radius.md,
  background: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
  textAlign: 'center',
  color: vars.color.textMuted,
});
