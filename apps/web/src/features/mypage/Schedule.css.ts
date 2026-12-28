import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

const columns = 'repeat(7, minmax(0, 1fr))';

export const nav = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.sm,
  marginBottom: vars.space.md,
});

const control = {
  minHeight: vars.size.chip,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.pill,
  background: vars.color.surface,
  color: 'inherit',
  font: 'inherit',
  cursor: 'pointer',
} as const;

export const navButton = style({ ...control, width: 40, fontSize: 20 });

export const todayButton = style({
  ...control,
  marginLeft: 'auto',
  padding: `0 ${vars.space.md}`,
  fontSize: 14,
});

export const monthTitle = style({
  margin: 0,
  minWidth: 120,
  textAlign: 'center',
  fontSize: 18,
  fontWeight: 700,
});

export const weekdays = style({
  display: 'grid',
  gridTemplateColumns: columns,
  paddingBottom: vars.space.xs,
  textAlign: 'center',
  fontSize: 13,
  color: vars.color.textMuted,
});

export const calendar = style({
  borderBottom: `1px solid ${vars.color.divider}`,
});

export const week = style({
  minHeight: 84,
  paddingBottom: vars.space.xs,
  borderTop: `1px solid ${vars.color.divider}`,
});

export const days = style({ display: 'grid', gridTemplateColumns: columns });

export const day = style({
  padding: `${vars.space.xs} 0`,
  textAlign: 'center',
  fontSize: 13,
});

export const outside = style({ opacity: 0.35 });

export const today = style({
  display: 'inline-block',
  minWidth: 22,
  borderRadius: vars.radius.pill,
  background: vars.color.text,
  color: vars.color.surface,
  fontWeight: 700,
});

export const bars = style({
  display: 'grid',
  gridTemplateColumns: columns,
  rowGap: 2,
});

export const bar = style({
  margin: '0 2px',
  padding: '2px 6px',
  borderRadius: vars.radius.sm,
  background: vars.color.ongoingBg,
  color: vars.color.ongoing,
  fontSize: 12,
  fontWeight: 700,
  lineHeight: 1.5,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

// 다른 주에서 이어지는 쪽은 모서리를 없애고 칸 끝까지 붙인다.
export const openStart = style({
  marginLeft: 0,
  borderTopLeftRadius: 0,
  borderBottomLeftRadius: 0,
});

export const openEnd = style({
  marginRight: 0,
  borderTopRightRadius: 0,
  borderBottomRightRadius: 0,
});

export const list = style({
  listStyle: 'none',
  margin: `${vars.space.md} 0 0`,
  padding: 0,
});

export const listRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  gap: vars.space.xs,
  padding: `${vars.space.sm} 0`,
  fontSize: 14,
});

export const listTitle = style({ fontWeight: 700 });

export const listDate = style({ color: vars.color.textMuted });
