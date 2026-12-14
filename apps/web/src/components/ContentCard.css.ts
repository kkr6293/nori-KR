import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const card = style({
  display: 'flex',
  flexDirection: 'column',
  background: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  overflow: 'hidden',
  height: '100%',
  transition: 'box-shadow 0.15s ease',
  selectors: { '&:hover': { boxShadow: '0 4px 16px rgba(31, 36, 48, 0.1)' } },
});

export const media = style({
  position: 'relative',
  aspectRatio: '4 / 3',
  background: vars.color.endedBg,
});

export const image = style({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

export const placeholder = style({
  width: '100%',
  height: '100%',
  display: 'grid',
  placeItems: 'center',
  color: vars.color.textMuted,
  fontSize: 14,
});

export const body = style({
  padding: vars.space.md,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
});

export const title = style({
  fontSize: 17,
  fontWeight: 700,
  lineHeight: 1.3,
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
});

export const meta = style({ fontSize: 14, color: vars.color.textMuted });

export const badgeBase = style({
  position: 'absolute',
  top: vars.space.sm,
  left: vars.space.sm,
  padding: `2px ${vars.space.sm}`,
  borderRadius: vars.radius.pill,
  fontSize: 12,
  fontWeight: 700,
});

export const badge = styleVariants({
  ONGOING: [
    badgeBase,
    { background: vars.color.ongoingBg, color: vars.color.ongoing },
  ],
  UPCOMING: [
    badgeBase,
    { background: vars.color.upcomingBg, color: vars.color.upcoming },
  ],
  ENDED: [
    badgeBase,
    { background: vars.color.endedBg, color: vars.color.ended },
  ],
});
