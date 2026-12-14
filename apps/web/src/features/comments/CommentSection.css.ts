import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const section = style({ marginTop: vars.space.xl });

export const title = style({
  fontSize: 20,
  fontWeight: 700,
  marginBottom: vars.space.md,
});

export const form = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
  marginBottom: vars.space.lg,
});

export const textarea = style({
  width: '100%',
  minHeight: 88,
  padding: vars.space.md,
  borderRadius: vars.radius.md,
  border: `1px solid ${vars.color.border}`,
  background: vars.color.surface,
  fontSize: 16,
  fontFamily: 'inherit',
  color: 'inherit',
  resize: 'vertical',
  selectors: { '&:disabled': { background: vars.color.endedBg } },
});

export const formFooter = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space.md,
});

export const hint = style({ fontSize: 13, color: vars.color.textMuted });

export const submit = style({
  padding: `${vars.space.sm} ${vars.space.lg}`,
  borderRadius: vars.radius.pill,
  border: 0,
  background: vars.color.primary,
  color: vars.color.primaryText,
  fontWeight: 600,
  fontSize: 15,
  fontFamily: 'inherit',
  cursor: 'pointer',
  selectors: { '&:disabled': { opacity: 0.5, cursor: 'default' } },
});

export const error = style({ color: '#b3261e', fontSize: 14 });

export const list = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.md,
});

export const item = style({
  display: 'flex',
  gap: vars.space.md,
  padding: vars.space.md,
  background: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
});

export const avatar = style({
  flexShrink: 0,
  width: 36,
  height: 36,
  borderRadius: '50%',
  background: vars.color.primary,
  color: vars.color.primaryText,
  display: 'grid',
  placeItems: 'center',
  fontWeight: 700,
  overflow: 'hidden',
});

export const avatarImage = style({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

export const content = style({ flex: 1, minWidth: 0 });

export const meta = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.sm,
  flexWrap: 'wrap',
});

export const author = style({ fontWeight: 700, fontSize: 15 });
export const date = style({ fontSize: 13, color: vars.color.textMuted });

export const body = style({
  marginTop: vars.space.xs,
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
});

export const deleteButton = style({
  marginLeft: 'auto',
  border: 0,
  background: 'transparent',
  color: vars.color.textMuted,
  fontSize: 13,
  fontFamily: 'inherit',
  cursor: 'pointer',
  textDecoration: 'underline',
  selectors: { '&:disabled': { opacity: 0.5, cursor: 'default' } },
});

export const empty = style({
  color: vars.color.textMuted,
  padding: `${vars.space.lg} 0`,
  textAlign: 'center',
});

export const more = style({
  alignSelf: 'center',
  marginTop: vars.space.md,
  padding: `${vars.space.sm} ${vars.space.lg}`,
  borderRadius: vars.radius.pill,
  border: `1px solid ${vars.color.primary}`,
  background: vars.color.surface,
  color: vars.color.primary,
  fontWeight: 600,
  fontSize: 15,
  fontFamily: 'inherit',
  cursor: 'pointer',
  selectors: { '&:disabled': { opacity: 0.6, cursor: 'default' } },
});
