import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';
import { MOBILE_GUTTER, MOBILE_QUERY } from '@/styles/layout';
import { buttonPrimary, buttonSecondary } from '@/components/ui.css';

export const wrap = style({
  maxWidth: 480,
  margin: '0 auto',
  padding: `${vars.space.xl} ${vars.space.md}`,
  textAlign: 'center',
  '@media': {
    [MOBILE_QUERY]: { paddingLeft: MOBILE_GUTTER, paddingRight: MOBILE_GUTTER },
  },
});

export const title = style({ fontSize: 24, fontWeight: 800 });
export const text = style({
  color: vars.color.textMuted,
  margin: `${vars.space.sm} 0 ${vars.space.lg}`,
});
export const link = buttonPrimary;
export const secondary = buttonSecondary;

export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: vars.space.sm,
});
