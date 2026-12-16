import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';
import { buttonPrimary } from '@/components/ui.css';

export const page = style({
  maxWidth: 1400,
  margin: '0 auto',
  padding: `${vars.space.lg} ${vars.space.md} ${vars.space.xl}`,
});

export const heading = style({
  fontSize: 28,
  fontWeight: 800,
  letterSpacing: '-0.03em',
  lineHeight: 1.3,
});

export const sub = style({
  color: vars.color.textMuted,
  marginTop: vars.space.sm,
  marginBottom: vars.space.lg,
});

export const search = style({
  display: 'flex',
  gap: vars.space.sm,
  marginBottom: vars.space.md,
});

export const input = style({
  flex: 1,
  minWidth: 0,
  minHeight: vars.size.control,
  padding: `0 ${vars.space.md}`,
  borderRadius: vars.radius.md,
  border: `1px solid ${vars.color.border}`,
  background: vars.color.surface,
  fontSize: 16,
  fontFamily: 'inherit',
  color: 'inherit',
  selectors: {
    '&::placeholder': { color: vars.color.textMuted },
    '&:focus': { borderColor: vars.color.focus, outline: 'none' },
  },
});

export const submit = buttonPrimary;

export const skeleton = style({
  display: 'grid',
  gap: `${vars.space.lg} ${vars.space.md}`,
  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
});

export const skeletonCard = style({
  height: 260,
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
