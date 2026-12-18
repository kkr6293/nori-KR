import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';
import { MOBILE_GUTTER, MOBILE_QUERY } from '@/styles/layout';

export const page = style({
  maxWidth: 1400,
  margin: '0 auto',
  padding: `${vars.space.sm} ${vars.space.md} ${vars.space.xl}`,
  '@media': {
    [MOBILE_QUERY]: { paddingLeft: MOBILE_GUTTER, paddingRight: MOBILE_GUTTER },
  },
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
