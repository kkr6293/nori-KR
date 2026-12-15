import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 배너 안쪽 콘텐츠를 1400px 컨테이너 가장자리에 맞추기 위한 좌우 여백
const edge = 'max(20px, calc((100% - 1400px) / 2 + 16px))';

// 배경은 밝은 회색 단색이다. 이미지는 아직 넣지 않는다.
export const hero = style({
  position: 'relative',
  height: '100svh',
  minHeight: 560,
  overflow: 'hidden',
  color: vars.color.text,
  background: '#e9ebef',
});

// 글 영역(왼쪽 아래): 작은 제목, 두 줄 문구, 설명, 페이지 이동
export const copy = style({
  position: 'absolute',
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
  color: vars.color.textMuted,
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
  color: vars.color.textMuted,
});

// 왼쪽 아래 페이지 이동: 01 / 06  <  >
export const pager = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 2,
  padding: '4px 8px 4px 16px',
  borderRadius: vars.radius.pill,
  background: 'rgba(0, 0, 0, 0.06)',
  marginTop: vars.space.sm,
});

export const counter = style({
  marginRight: 6,
  fontSize: 14,
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums',
});

const hoverFill = 'rgba(0, 0, 0, 0.12)';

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
  selectors: { '&:hover': { background: hoverFill } },
});

// 다음(>) 버튼은 마우스를 올렸을 때의 배경을 기본으로 보여 준다.
export const arrowNext = style({ background: hoverFill });
