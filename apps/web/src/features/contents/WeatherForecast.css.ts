import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 아래 지도와의 간격
export const section = style({ marginBottom: vars.space.xl });

export const title = style({
  margin: `0 0 ${vars.space.md}`,
  fontSize: 19,
  fontWeight: 800,
  letterSpacing: '-0.02em',
});

// 좁은 화면에서는 옆으로 밀어서 본다.
export const list = style({
  display: 'grid',
  gridAutoFlow: 'column',
  gridAutoColumns: 'minmax(100px, 1fr)',
  gap: vars.space.sm,
  margin: 0,
  padding: 0,
  listStyle: 'none',
  overflowX: 'auto',
});

export const day = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 10,
  padding: '32px 8px',
  border: `1px solid ${vars.color.divider}`,
  borderRadius: 14,
});

export const name = style({ fontSize: 17, fontWeight: 800 });
export const date = style({ fontSize: 13, color: '#6b7684' });
export const icon = style({ fontSize: 40, lineHeight: 1.3 });
export const sky = style({ fontSize: 14, whiteSpace: 'nowrap' });
export const temp = style({ fontSize: 19, fontWeight: 800 });
export const min = style({ fontWeight: 500, color: '#6b7684' });
export const rain = style({ minHeight: 18, fontSize: 13, color: '#3182f6' });

export const note = style({
  margin: `${vars.space.sm} 0 0`,
  fontSize: 12,
  color: '#6b7684',
});

globalStyle(`${note} a`, { color: 'inherit' });

// 첫 번째(오늘) 카드만 아주 연한 회색 바탕
globalStyle(`${day}:first-child`, {
  background: '#fafafa',
});
