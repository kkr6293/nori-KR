import { keyframes, style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const section = style({
  maxWidth: 1400,
  margin: '0 auto',
  padding: `${vars.space.lg} ${vars.space.md} ${vars.space.xl}`,
  '@media': { '(min-width: 768px)': { padding: '72px 32px 24px' } },
});

export const head = style({
  textAlign: 'center',
  marginBottom: 36,
  '@media': { '(min-width: 768px)': { marginBottom: 52 } },
});

export const title = style({
  fontSize: 19,
  fontWeight: 800,
  letterSpacing: '-0.03em',
  lineHeight: 1.25,
  '@media': { '(min-width: 768px)': { fontSize: 30 } },
});

// 모바일은 위(지도)·아래(버튼), 768px 이상은 왼쪽 지도·오른쪽 버튼
export const body = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: vars.space.lg,
  '@media': {
    '(min-width: 768px)': {
      gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
      gap: 48,
      alignItems: 'center',
    },
  },
});

export const mapBox = style({
  position: 'relative',
  width: '100%',
  aspectRatio: '1 / 1',
  borderRadius: 20,
  overflow: 'hidden',
  background: '#f7f7f8',
});

export const map = style({
  position: 'absolute',
  inset: '4%',
  width: '92%',
  height: '92%',
});

export const shape = style({
  fill: '#dfe3e8',
  stroke: '#f7f7f8',
  strokeWidth: 1.5,
  strokeLinejoin: 'round',
  cursor: 'pointer',
  transition: 'fill 0.15s ease',
  selectors: { '&:hover': { fill: '#b8c0ca' } },
});

export const island = style({ fill: '#dfe3e8' });

export const islandName = style({
  fill: '#8b95a1',
  fontSize: 7,
  textAnchor: 'middle',
});

export const shapeName = style({
  fill: '#4e5968',
  fontSize: 9,
  fontWeight: 700,
  textAnchor: 'middle',
  dominantBaseline: 'central',
  pointerEvents: 'none',
});

const grow = keyframes({
  from: { opacity: 0, transform: 'scale(0.6)' },
  to: { opacity: 1, transform: 'scale(1)' },
});

// 고른 지역 그림: 위(전체 지도 버튼)·아래(이름·링크) 자리를 비우고 가운데에 크게
export const regionLarge = style({
  position: 'absolute',
  left: '10%',
  top: '13%',
  width: '80%',
  height: '60%', // 비율을 바꾸면 RegionExplorer의 STAGE_RATIO도 맞춘다.
  animation: `${grow} 0.3s ease-out`,
  '@media': { '(prefers-reduced-motion: reduce)': { animation: 'none' } },
});

export const regionSvg = style({
  display: 'block',
  width: '100%',
  height: '100%',
});

// 전체 지도와 같은 색
export const shapeSelected = style({ fill: '#dfe3e8' });

// 진행 중인 축제의 위치 핀: 회색, 가리키거나 고르면 빨간색. 핀의 아래 끝이 위치에 온다.
export const pin = style({
  position: 'absolute',
  padding: 0,
  border: 0,
  background: 'none',
  color: '#b8c0ca', // 전체 지도에서 지역을 가리킬 때의 색과 같다.
  lineHeight: 0,
  transform: 'translate(-50%, -100%)',
  cursor: 'pointer',
  transition: 'color 0.15s ease',
  selectors: {
    '&:hover, &[aria-pressed="true"]': { zIndex: 1, color: '#d8433b' },
  },
});

export const festivalLine = style({
  position: 'absolute',
  left: 24,
  right: 24,
  bottom: 60,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: vars.space.md,
  minHeight: 32,
  fontSize: 14,
  color: vars.color.textMuted,
});

export const festivalLink = style({
  minWidth: 0,
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  fontWeight: 700,
  color: vars.color.text,
});

export const back = style({
  position: 'absolute',
  top: 12,
  left: 12,
  padding: '10px 12px',
  border: 0,
  background: 'none',
  color: vars.color.textMuted,
  fontSize: 14,
  cursor: 'pointer',
});

export const caption = style({
  position: 'absolute',
  left: 24,
  right: 24,
  bottom: 14,
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.md,
});

export const captionName = style({
  marginRight: 'auto',
  fontSize: 22,
  fontWeight: 800,
  letterSpacing: '-0.03em',
});

export const captionLink = style({
  padding: '10px 0',
  fontSize: 14,
  color: vars.color.textMuted,
  whiteSpace: 'nowrap',
});

export const buttons = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: vars.space.sm,
  '@media': {
    '(min-width: 480px)': { gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' },
  },
});

export const regionButton = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  color: 'inherit',
  cursor: 'pointer',
  minHeight: vars.size.control,
  padding: `0 ${vars.space.md}`,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.pill,
  background: vars.color.surface,
  fontSize: 15,
  fontWeight: 500,
  whiteSpace: 'nowrap',
  transition: 'border-color 0.15s ease, background-color 0.15s ease',
  selectors: {
    '&:hover': { borderColor: '#000000', background: vars.color.surfaceSubtle },
    '&:active': { transform: 'scale(0.98)' },
    '&[aria-pressed="true"]': {
      borderColor: '#191f28',
      background: '#191f28',
      color: '#ffffff',
    },
  },
});
