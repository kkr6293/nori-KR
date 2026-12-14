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

// 필터는 한 줄로 두고 좁은 화면에서는 옆으로 밀어서 본다.
export const chips = style({
  display: 'flex',
  gap: vars.space.sm,
  marginBottom: vars.space.lg,
  overflowX: 'auto',
  scrollbarWidth: 'none',
  margin: `0 -${vars.space.md} ${vars.space.lg}`,
  padding: `0 ${vars.space.md}`,
  selectors: { '&::-webkit-scrollbar': { display: 'none' } },
});

export const chip = style({
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
  minHeight: vars.size.chip,
  padding: `0 ${vars.space.md}`,
  borderRadius: vars.radius.pill,
  background: vars.color.surfaceMuted,
  fontSize: 15,
  fontWeight: 600,
  color: vars.color.textMuted,
  whiteSpace: 'nowrap',
  selectors: {
    '&[aria-current="true"]': {
      background: vars.color.text,
      color: vars.color.surface,
    },
  },
});

export const summary = style({
  fontSize: 15,
  color: vars.color.textMuted,
  marginBottom: vars.space.md,
});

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
