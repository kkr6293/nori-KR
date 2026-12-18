import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

const SUN = '#d9482b';
const SAT = '#2f64d6';
const RANGE = '#e8eaee';

export const calendar = style({
  flex: 1,
  minHeight: 0,
  display: 'flex',
  flexDirection: 'column',
});

export const sun = style({ color: SUN });
export const sat = style({ color: SAT });

export const weekdays = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
  padding: `${vars.space.sm} 0`,
  textAlign: 'center',
  fontSize: 14,
  color: vars.color.textMuted,
  borderBottom: `1px solid ${vars.color.divider}`,
});

export const scroller = style({
  flex: 1,
  minHeight: 0,
  overflowY: 'auto',
  position: 'relative',
});

export const month = style({ paddingBottom: vars.space.md });

export const monthTitle = style({
  margin: `${vars.space.lg} 0 ${vars.space.sm}`,
  fontSize: 17,
  fontWeight: 800,
});

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
  rowGap: 4,
});

// 날짜 한 칸. 시작일~종료일 사이는 회색 띠가 이어진다.
export const cell = style({
  display: 'flex',
  justifyContent: 'center',
  height: 48,
});

export const cellInside = style({ background: RANGE });

export const cellStart = style({
  background: `linear-gradient(to right, transparent 50%, ${RANGE} 50%)`,
});

export const cellEnd = style({
  background: `linear-gradient(to left, transparent 50%, ${RANGE} 50%)`,
});

export const day = style({
  position: 'relative',
  width: 46,
  height: 46,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  border: 0,
  borderRadius: '50%',
  background: 'transparent',
  color: vars.color.text,
  font: 'inherit',
  fontSize: 16,
  lineHeight: 1.1,
  cursor: 'pointer',
});

export const dayToday = style({ fontWeight: 800 });

// 날짜 숫자 색: .day보다 뒤에 둬서 일요일 빨강·토요일 파랑이 적용되게 한다.
export const daySun = style({ color: SUN });
export const daySat = style({ color: SAT });

export const daySelected = style({
  background: '#4a4f58',
  color: '#ffffff',
  fontWeight: 700,
});

export const tag = style({
  fontSize: 10,
  fontWeight: 400,
  minHeight: 11,
});
