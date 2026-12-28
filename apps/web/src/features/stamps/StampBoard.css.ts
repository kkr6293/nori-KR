import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 지역 도장판: 우리나라 지도 그림
export const map = style({
  display: 'block',
  width: '100%',
  maxWidth: 440,
  height: 'auto',
  margin: `${vars.space.lg} auto 0`,
});

// 도장이 없는 지역은 회색, 받은 지역은 검은색
export const region = style({
  fill: '#e9ecef',
  stroke: '#ffffff',
  strokeWidth: 1.5,
  strokeLinejoin: 'round',
});

export const regionOn = style([region, { fill: '#191f28' }]);

// 작은 지역에서 이름이 밖으로 나가도 읽히게 글자 둘레를 지역 색으로 칠한다.
export const regionName = style({
  fill: '#6b7684',
  stroke: '#e9ecef',
  strokeWidth: 2,
  strokeLinejoin: 'round',
  paintOrder: 'stroke',
  fontSize: 9,
  fontWeight: 700,
  textAnchor: 'middle',
  dominantBaseline: 'central',
});

export const regionNameOn = style([
  regionName,
  { fill: '#ffffff', stroke: '#191f28' },
]);

export const count = style({ fill: '#ffd54a', fontSize: 8 });

export const islandName = style({
  fill: '#8b95a1',
  fontSize: 7,
  textAnchor: 'middle',
});

export const list = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
  gap: vars.space.md,
  margin: 0,
  padding: 0,
  listStyle: 'none',
});

export const item = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 6,
  color: 'inherit',
  textAlign: 'center',
  textDecoration: 'none',
});

// 둥근 도장
export const seal = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 84,
  height: 84,
  border: '3px double #d8433b',
  borderRadius: '50%',
  color: '#d8433b',
  fontSize: 17,
  fontWeight: 800,
  rotate: '-8deg',
});

export const sealTitle = style({
  maxWidth: '100%',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  fontSize: 14,
  fontWeight: 700,
});

export const sealSub = style({ fontSize: 12, color: '#6b7684' });
