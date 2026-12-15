import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 배너 안쪽 콘텐츠를 1400px 컨테이너 가장자리에 맞추기 위한 좌우 여백
const edge = 'max(20px, calc((100% - 1400px) / 2 + 16px))';

// 배경은 사진(public/images/hero*.jpg)이 가득 채운다. 페이지를 넘기면 사진이 서서히 바뀐다.
export const hero = style({
  position: 'relative',
  height: '100svh',
  minHeight: 560,
  overflow: 'hidden',
  color: '#ffffff',
  background: '#c9a77a',
});

// 배경 사진: 배너를 가득 채운다. 현재 페이지의 사진만 보인다.
export const photo = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  opacity: 0,
  transition: 'opacity 0.5s ease',
});

export const photoActive = style({ opacity: 1 });

// 모바일에서 사진의 어느 부분을 보여 줄지(데스크톱은 가운데).
// 탑 사진: N서울타워가 보이도록 왼쪽에 맞춘다. 창 사진: 가운데 창이 보이게 한다.
export const focusTower = style({
  objectPosition: '30% center',
  '@media': { '(min-width: 768px)': { objectPosition: 'center' } },
});

// 가운데 건물이 보이게 한다.
export const focusCenter = style({
  objectPosition: '50% center',
  '@media': { '(min-width: 768px)': { objectPosition: 'center' } },
});

export const focusWindow = style({
  objectPosition: '47% center',
  '@media': { '(min-width: 768px)': { objectPosition: 'center' } },
});

// 글자가 읽히도록 위(헤더)와 아래(문구)를 살짝 어둡게 덮는다.
export const shade = style({
  position: 'absolute',
  inset: 0,
  background: [
    'linear-gradient(180deg, rgba(20, 24, 34, 0.5) 0%, rgba(20, 24, 34, 0) 200px)',
    'linear-gradient(0deg, rgba(20, 24, 34, 0.7) 0%, rgba(20, 24, 34, 0) 58%)',
    'linear-gradient(90deg, rgba(20, 24, 34, 0.45) 0%, rgba(20, 24, 34, 0) 60%)',
  ].join(', '),
});

// 글 영역(왼쪽 아래): 작은 제목, 두 줄 문구, 설명, 페이지 이동
export const copy = style({
  position: 'absolute',
  zIndex: 1,
  // 밝은 배경 위에서도 읽히도록 부드러운 그림자를 준다.
  textShadow: '0 1px 14px rgba(0, 0, 0, 0.4)',
  left: 20,
  right: 20,
  bottom: 72,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.space.md,
  '@media': {
    '(min-width: 768px)': {
      left: edge,
      right: 'auto',
      bottom: 104,
      maxWidth: 640,
    },
  },
});

export const kicker = style({
  fontSize: 14,
  fontWeight: 600,
  letterSpacing: '0.08em',
  opacity: 0.9,
});

export const headline = style({
  fontSize: 'clamp(24px, 3.9vw, 48px)',
  fontWeight: 800,
  lineHeight: 1.25,
  letterSpacing: '-0.03em',
});

export const description = style({
  fontSize: 'clamp(14px, 1.3vw, 16px)',
  lineHeight: 1.6,
  opacity: 0.92,
});

// 왼쪽 아래 페이지 이동: 01 / 06  <  >
export const pager = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 2,
  padding: '2px 6px 2px 12px',
  borderRadius: vars.radius.pill,
  background: 'rgba(255, 255, 255, 0.22)',
  // 문구와의 간격. 글 영역이 아래 기준이라 이 값을 키우면 문구만 위로 올라간다.
  marginTop: vars.space.lg,
});

export const counter = style({
  marginRight: 4,
  fontSize: 13,
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums',
});

// 두 버튼 모두 마우스를 올렸을 때만 배경이 나온다.
const hoverFill = 'rgba(255, 255, 255, 0.32)';

export const arrow = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 28,
  height: 28,
  padding: 0,
  border: 0,
  borderRadius: '50%',
  background: 'transparent',
  color: 'inherit',
  cursor: 'pointer',
  selectors: { '&:hover': { background: hoverFill } },
});
