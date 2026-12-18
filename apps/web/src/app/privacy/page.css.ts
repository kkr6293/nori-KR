import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';
import { MOBILE_GUTTER, MOBILE_QUERY } from '@/styles/layout';

export const page = style({
  maxWidth: 720,
  margin: '0 auto',
  padding: `${vars.space.xl} ${vars.space.md} 0`,
  '@media': {
    [MOBILE_QUERY]: { paddingLeft: MOBILE_GUTTER, paddingRight: MOBILE_GUTTER },
  },
  lineHeight: 1.7,
});

export const title = style({ fontSize: 32, fontWeight: 800 });

export const updated = style({
  color: vars.color.textMuted,
  fontSize: 14,
  margin: `${vars.space.sm} 0 ${vars.space.xl}`,
});

export const heading = style({
  fontSize: 20,
  fontWeight: 700,
  margin: `${vars.space.xl} 0 ${vars.space.sm}`,
});

export const list = style({
  margin: `${vars.space.sm} 0 0`,
  paddingLeft: vars.space.lg,
});
