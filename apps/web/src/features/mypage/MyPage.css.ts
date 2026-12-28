import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

const wide = '(min-width: 900px)';

export const page = style({
  minHeight: '70svh',
  padding: `${vars.space.lg} ${vars.space.md} ${vars.space.xl}`,
});

export const inner = style({ maxWidth: 1060, margin: '0 auto' });

export const title = style({
  fontSize: 22,
  fontWeight: 800,
  letterSpacing: '-0.02em',
  margin: `${vars.space.sm} 0 ${vars.space.md}`,
});

// 좁은 화면은 한 열, 900px 이상은 왼쪽 240px + 오른쪽
export const layout = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: vars.space.md,
  alignItems: 'start',
  '@media': { [wide]: { gridTemplateColumns: '240px minmax(0, 1fr)' } },
});

export const sidebar = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.md,
});

export const main = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.md,
  minWidth: 0,
});

const box = {
  background: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
} as const;

export const sideCard = style({ ...box, overflow: 'hidden' });

export const card = style({
  ...box,
  padding: vars.space.lg,
  // 왼쪽 메뉴로 이동했을 때 고정 헤더에 가려지지 않게
  scrollMarginTop: 80,
});

export const profile = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: vars.space.xs,
  padding: vars.space.lg,
  textAlign: 'center',
});

export const avatar = style({
  width: 80,
  height: 80,
  marginBottom: vars.space.sm,
  borderRadius: '50%',
  objectFit: 'cover',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: vars.color.surfaceMuted,
  fontSize: 28,
  fontWeight: 700,
});

export const name = style({
  margin: 0,
  fontSize: 17,
  fontWeight: 700,
  overflowWrap: 'anywhere',
});

export const sub = style({
  margin: 0,
  fontSize: 14,
  color: vars.color.textMuted,
});

export const sideRow = style({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  minHeight: vars.size.control,
  padding: `0 ${vars.space.md}`,
  border: 0,
  background: 'none',
  color: 'inherit',
  font: 'inherit',
  fontSize: 15,
  cursor: 'pointer',
  selectors: {
    '&:hover': { background: vars.color.surfaceSubtle },
    '&[aria-current="page"]': {
      background: vars.color.surfaceMuted,
      fontWeight: 700,
    },
  },
});

export const banner = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
  padding: vars.space.md,
  borderRadius: vars.radius.sm,
  background: vars.color.upcomingBg,
  fontSize: 14,
});

export const cardTitle = style({
  margin: `0 0 ${vars.space.md}`,
  fontSize: 17,
  fontWeight: 700,
});

export const stats = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  rowGap: vars.space.md,
  margin: 0,
  '@media': {
    '(min-width: 600px)': { gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' },
  },
});

export const stat = style({
  display: 'flex',
  flexDirection: 'column-reverse',
  alignItems: 'center',
  gap: vars.space.xs,
  '@media': {
    '(min-width: 600px)': {
      selectors: {
        '& + &': { borderLeft: `1px solid ${vars.color.divider}` },
      },
    },
  },
});

export const statValue = style({ margin: 0, fontSize: 28, fontWeight: 400 });

export const statLabel = style({ fontSize: 13, color: vars.color.textMuted });

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: vars.space.md,
  listStyle: 'none',
  margin: 0,
  padding: 0,
  '@media': {
    '(min-width: 600px)': { gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' },
  },
});

export const empty = style({
  margin: 0,
  padding: `${vars.space.md} 0`,
  textAlign: 'center',
  color: vars.color.textMuted,
  fontSize: 15,
});

export const cardFoot = style({
  display: 'flex',
  justifyContent: 'flex-end',
  marginTop: vars.space.md,
});

export const outlineButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: vars.size.chip,
  minWidth: 180,
  padding: `0 ${vars.space.lg}`,
  border: `1px solid ${vars.color.primary}`,
  borderRadius: vars.radius.pill,
  color: vars.color.primary,
  fontSize: 14,
  fontWeight: 700,
});

export const commentList = style({ listStyle: 'none', margin: 0, padding: 0 });

export const commentRow = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
  padding: `${vars.space.md} 0`,
  borderTop: `1px solid ${vars.color.divider}`,
});

export const commentTitle = style({ fontSize: 14, fontWeight: 700 });

export const commentBody = style({
  fontSize: 14,
  color: vars.color.textMuted,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});
