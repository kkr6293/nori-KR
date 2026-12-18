import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';
import { MOBILE_GUTTER, MOBILE_QUERY } from '@/styles/layout';

export const footer = style({
  marginTop: 120,
  background: vars.color.surfaceSubtle,
  borderTop: `1px solid ${vars.color.divider}`,
  color: vars.color.textMuted,
  fontSize: 14,
});

export const inner = style({
  maxWidth: 1400,
  margin: '0 auto',
  padding: `${vars.space.xl} ${vars.space.md}`,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.md,
  '@media': {
    [MOBILE_QUERY]: { paddingLeft: MOBILE_GUTTER, paddingRight: MOBILE_GUTTER },
    '(min-width: 768px)': {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: vars.space.xl,
    },
  },
});

export const brand = style({
  color: '#000000',
  fontWeight: 800,
  fontSize: 18,
});

export const text = style({ maxWidth: 520, lineHeight: 1.6 });

export const links = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: `${vars.space.sm} ${vars.space.lg}`,
});

export const link = style({
  color: vars.color.text,
  selectors: { '&:hover': { textDecoration: 'underline' } },
});
