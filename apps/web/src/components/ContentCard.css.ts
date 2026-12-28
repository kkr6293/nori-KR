import { globalStyle, style, styleVariants } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 테두리가 있는 카드. 위는 이미지(배지가 올라감), 아래는 글 영역으로 나뉜다.
export const card = style({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  background: vars.color.surface,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  overflow: 'hidden',
  transition: 'transform 0.1s ease, box-shadow 0.15s ease',
  selectors: {
    '&:hover': { boxShadow: '0 6px 20px rgba(26, 29, 35, 0.08)' },
    '&:active': { transform: 'scale(0.985)' },
  },
});

export const media = style({
  position: 'relative',
  aspectRatio: '1 / 1',
  overflow: 'hidden',
  background: vars.color.surfaceMuted,
});

export const image = style({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  // 잘릴 때는 아래쪽만 잘리도록 이미지 맨 위를 기준으로 맞춘다.
  objectPosition: 'center top',
});

export const placeholder = style({
  width: '100%',
  height: '100%',
  display: 'grid',
  placeItems: 'center',
  color: vars.color.textMuted,
  fontSize: 14,
});

const overlayBase = style({
  position: 'absolute',
  top: vars.space.sm,
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  maxWidth: '60%',
  padding: '4px 10px',
  borderRadius: vars.radius.sm,
  fontSize: 13,
  fontWeight: 600,
  lineHeight: 1.4,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});

// 왼쪽 위: 행사 상태 (어두운 배경 + 상태 색 점)
export const statusBadge = style([
  overlayBase,
  {
    left: vars.space.sm,
    background: 'rgba(26, 29, 35, 0.78)',
    color: '#ffffff',
  },
]);

export const dot = styleVariants({
  ONGOING: { background: '#4ade80' },
  UPCOMING: { background: '#fbbf24' },
  ENDED: { background: '#9ca3af' },
});

export const dotBase = style({
  flexShrink: 0,
  width: 8,
  height: 8,
  borderRadius: '50%',
});

// 날짜 아래: 지역 (옅은 회색 배지)
export const regionBadge = style({
  alignSelf: 'flex-start',
  maxWidth: '100%',
  marginTop: vars.space.xs,
  padding: '4px 10px',
  borderRadius: vars.radius.sm,
  background: vars.color.surfaceMuted,
  color: vars.color.text,
  fontSize: 13,
  fontWeight: 600,
  lineHeight: 1.4,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});

export const body = style({
  flex: 1,
  padding: `20px 20px 24px`,
  background: vars.color.surface,
  borderTop: `1px solid ${vars.color.divider}`,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
});

export const title = style({
  fontSize: 18,
  fontWeight: 700,
  lineHeight: 1.35,
  letterSpacing: '-0.01em',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
});

export const meta = style({
  fontSize: 14,
  color: vars.color.textMuted,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const titleOneLine = style([
  title,
  { display: 'block', whiteSpace: 'nowrap', textOverflow: 'ellipsis' },
]);

// 카드 맨 아래 줄: 왼쪽 거리, 오른쪽 지역 배지
export const distanceRow = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space.sm,
  marginTop: 'auto',
});

export const distance = style({ fontSize: 14, fontWeight: 700 });

globalStyle(`${distanceRow} > ${regionBadge}`, {
  marginTop: 0,
  marginLeft: 'auto',
});
