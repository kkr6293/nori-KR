import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 밝은 회색 칸. 이미지는 안쪽 여백을 둬서 전체가 작게 보인다.
export const stage = style({
  position: 'relative',
  aspectRatio: '1 / 1',
  maxHeight: 'calc(100svh - 200px)',
  width: '100%',
  borderRadius: vars.radius.md,
  overflow: 'hidden',
  background: '#f7f7f8',
  display: 'grid',
  placeItems: 'center',
});

// 누르면 크게 본다. 칸 전체를 덮고 안쪽 여백을 둔 뒤, 그 안에서 이미지 전체가 가운데에 맞춰 들어간다.
export const stageButton = style({
  position: 'absolute',
  inset: 0,
  boxSizing: 'border-box',
  padding: '14%',
  border: 0,
  background: 'transparent',
  cursor: 'zoom-in',
  // 세로 스크롤은 브라우저가, 옆으로 미는 동작은 우리가 처리한다.
  touchAction: 'pan-y',
  userSelect: 'none',
});

// 상하좌우 가운데에 놓고, 칸보다 크면 비율을 지킨 채 줄여서 전체가 보이게 한다.
export const image = style({
  display: 'block',
  pointerEvents: 'none', // 이미지 끌기(고스트)가 밀기를 방해하지 않게
  userSelect: 'none',
  width: '100%',
  height: '100%',
  objectFit: 'contain',
  objectPosition: 'center',
});

// 이미지 박스 안 좌우 가운데의 얇은 화살표. 모바일(768px 미만)에서는 숨긴다.
export const sideArrow = style({
  display: 'none',
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  zIndex: 1,
  width: 44,
  height: 64,
  padding: 0,
  border: 0,
  background: 'transparent',
  color: vars.color.text,
  cursor: 'pointer',
  placeItems: 'center',
  '@media': { '(min-width: 768px)': { display: 'grid' } },
  selectors: {
    '&:hover': { color: '#000000' },
    '&:focus-visible': { outline: `2px solid ${vars.color.text}` },
  },
});

export const sideArrowLeft = style({ left: 4 });
export const sideArrowRight = style({ right: 4 });

globalStyle(`${sideArrow} svg`, {
  width: 24,
  height: 24,
  strokeWidth: 1.6,
});

export const empty = style({ color: vars.color.textMuted });

export const counter = style({
  position: 'absolute',
  top: 16,
  right: 16,
  padding: '4px 12px',
  borderRadius: vars.radius.pill,
  background: 'rgba(80, 84, 90, 0.85)',
  color: 'rgba(255, 255, 255, 0.75)',
  fontSize: 13,
  fontVariantNumeric: 'tabular-nums',
  pointerEvents: 'none',
});

export const counterCurrent = style({ color: '#ffffff', fontWeight: 700 });

// 이미지 아래 출처·공공누리 유형 표시
export const credit = style({
  margin: `${vars.space.sm} 0 0`,
  fontSize: 12,
  color: vars.color.textMuted,
});

export const creditDark = style({
  margin: `${vars.space.sm} 0`,
  fontSize: 12,
  textAlign: 'center',
  color: 'rgba(255, 255, 255, 0.75)',
});

export const strip = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: vars.space.sm,
  marginTop: vars.space.md,
});

export const arrow = style({
  flexShrink: 0,
  width: 32,
  height: 32,
  display: 'grid',
  placeItems: 'center',
  border: 0,
  borderRadius: '50%',
  background: 'transparent',
  color: vars.color.text,
  cursor: 'pointer',
  selectors: { '&:hover': { background: vars.color.surfaceMuted } },
});

export const thumbs = style({
  display: 'flex',
  gap: vars.space.sm,
  margin: 0,
  padding: 2,
  listStyle: 'none',
  minWidth: 0,
  overflowX: 'auto',
  scrollbarWidth: 'none',
});

// 옅은 회색 타일. 고른 것은 검은 테두리.
export const thumb = style({
  flexShrink: 0,
  width: 62,
  height: 62,
  padding: 6,
  border: '1.5px solid transparent',
  borderRadius: 8,
  overflow: 'hidden',
  background: '#f7f7f8',
  cursor: 'pointer',
  selectors: { '&[aria-current="true"]': { borderColor: vars.color.text } },
});

export const thumbImage = style({
  width: '100%',
  height: '100%',
  objectFit: 'contain',
  display: 'block',
});

// 검은 배경 전체 화면(크게 보기)
export const lightbox = style({
  position: 'fixed',
  inset: 0,
  zIndex: 100,
  width: '100%',
  maxWidth: '100%',
  height: '100%',
  maxHeight: '100%',
  margin: 0,
  padding: 0,
  border: 0,
  background: '#000000',
  color: '#ffffff',
  display: 'grid',
  placeItems: 'center',
});

export const backdrop = style({ position: 'absolute', inset: 0 });

export const close = style({
  position: 'absolute',
  top: 16,
  right: 16,
  zIndex: 1,
  width: 44,
  height: 44,
  display: 'grid',
  placeItems: 'center',
  border: 0,
  borderRadius: '50%',
  background: 'transparent',
  color: '#ffffff',
  cursor: 'pointer',
  selectors: { '&:hover': { background: 'rgba(255, 255, 255, 0.15)' } },
});

export const lightboxBody = style({
  // 바깥 클릭용 배경(backdrop)보다 위에 그린다.
  position: 'relative',
  width: '100%',
  maxHeight: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: vars.space.md,
  padding: `64px ${vars.space.sm} ${vars.space.md}`,
  // 빈 곳의 클릭은 뒤의 배경(닫기)으로 보내고, 이미지·버튼만 클릭을 받는다.
  pointerEvents: 'none',
});

export const lightboxRow = style({
  touchAction: 'pan-y',
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: vars.space.sm,
  '@media': { '(min-width: 768px)': { gap: 56 } },
});

export const bigImage = style({
  pointerEvents: 'auto',
  userSelect: 'none',
  minWidth: 0,
  maxWidth: 'calc(100% - 96px)',
  maxHeight: 'calc(100svh - 220px)',
  objectFit: 'contain',
  display: 'block',
});

export const bigArrow = style({
  pointerEvents: 'auto',
  flexShrink: 0,
  width: 44,
  height: 44,
  display: 'grid',
  placeItems: 'center',
  border: 0,
  borderRadius: '50%',
  background: 'transparent',
  color: '#ffffff',
  cursor: 'pointer',
  selectors: { '&:hover': { background: 'rgba(255, 255, 255, 0.15)' } },
});

// 큰 화면의 화살표 아이콘은 크게
globalStyle(`${bigArrow} svg`, { width: 28, height: 28 });

export const thumbDark = style({
  pointerEvents: 'auto',
  flexShrink: 0,
  width: 64,
  height: 64,
  padding: 0,
  border: '2px solid transparent',
  borderRadius: 6,
  overflow: 'hidden',
  background: '#1a1a1a',
  cursor: 'pointer',
  opacity: 0.6,
  selectors: {
    '&[aria-current="true"]': { borderColor: '#ffffff', opacity: 1 },
  },
});
