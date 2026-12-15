import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 배너 안쪽 콘텐츠를 1400px 컨테이너 가장자리에 맞추기 위한 좌우 여백
const edge = 'max(20px, calc((100% - 1400px) / 2 + 16px))';

// 배경은 단색이다. 이미지는 앞쪽 포스터로만 보여 준다.
export const hero = style({
  position: 'relative',
  height: '100svh',
  minHeight: 560,
  overflow: 'hidden',
  color: '#ffffff',
  background: '#1f2a44',
});

// 글 영역(왼쪽 아래): 작은 제목, 두 줄 문구, 설명, 페이지 이동
export const copy = style({
  position: 'absolute',
  left: 20,
  right: 20,
  bottom: 32,
  zIndex: 2,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.space.md,
  '@media': {
    '(min-width: 768px)': {
      left: edge,
      right: 'auto',
      bottom: 56,
      maxWidth: 640,
    },
  },
});

export const kicker = style({
  fontSize: 14,
  fontWeight: 600,
  letterSpacing: '0.08em',
  opacity: 0.8,
});

export const headline = style({
  fontSize: 'clamp(28px, 4.6vw, 56px)',
  fontWeight: 800,
  lineHeight: 1.25,
  letterSpacing: '-0.03em',
});

export const description = style({
  fontSize: 'clamp(14px, 1.3vw, 16px)',
  lineHeight: 1.6,
  opacity: 0.75,
});

// 왼쪽 아래 페이지 이동: 01 / 06  <  >
export const pager = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 2,
  padding: '4px 8px 4px 16px',
  borderRadius: vars.radius.pill,
  background: 'rgba(255, 255, 255, 0.16)',
  marginTop: vars.space.sm,
});

export const counter = style({
  marginRight: 6,
  fontSize: 14,
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums',
});

export const arrow = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 36,
  height: 36,
  padding: 0,
  border: 0,
  borderRadius: '50%',
  background: 'transparent',
  color: 'inherit',
  cursor: 'pointer',
  selectors: { '&:hover': { background: 'rgba(255, 255, 255, 0.2)' } },
});

export const slide = style({
  position: 'absolute',
  inset: 0,
  opacity: 0,
  visibility: 'hidden',
  transition: 'opacity 0.4s ease, visibility 0.4s',
});

export const slideActive = style({ opacity: 1, visibility: 'visible' });

// 앞쪽 포스터: 잘리지 않게 전체를 보여 준다. 모바일은 위쪽, 데스크톱은 오른쪽 크게.
export const posterLink = style({
  position: 'absolute',
  top: 76,
  left: 20,
  right: 20,
  height: '36svh',
  '@media': {
    '(min-width: 768px)': {
      top: 88,
      bottom: 180,
      height: 'auto',
      left: 'auto',
      right: edge,
      width: '44%',
    },
  },
});

export const poster = style({
  width: '100%',
  height: '100%',
  objectFit: 'contain',
  filter: 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.4))',
  '@media': { '(min-width: 768px)': { objectPosition: 'center right' } },
});

// 오른쪽 아래 작은 카드: 지금 보고 있는 행사로 가는 링크
export const eventCard = style({
  position: 'absolute',
  right: edge,
  bottom: 56,
  zIndex: 2,
  display: 'none',
  flexDirection: 'column',
  gap: 4,
  width: 260,
  padding: `${vars.space.md} 18px`,
  borderRadius: vars.radius.md,
  background: 'rgba(255, 255, 255, 0.14)',
  backdropFilter: 'blur(8px)',
  color: 'inherit',
  '@media': { '(min-width: 768px)': { display: 'flex' } },
});

export const eventCardStatus = style({
  fontSize: 12,
  fontWeight: 600,
  opacity: 0.75,
});

export const eventCardTitle = style({
  fontSize: 15,
  fontWeight: 700,
  lineHeight: 1.35,
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  overflowWrap: 'anywhere',
});

export const eventCardMeta = style({ fontSize: 13, opacity: 0.75 });
