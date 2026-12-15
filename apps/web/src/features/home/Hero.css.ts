import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';
import { button } from '@/components/ui.css';

// 배너 안쪽 콘텐츠를 1400px 컨테이너 가장자리에 맞추기 위한 좌우 여백
const edge = 'max(20px, calc((100% - 1400px) / 2 + 16px))';

export const hero = style({
  position: 'relative',
  height: 600,
  overflow: 'hidden',
  color: '#ffffff',
  background: 'linear-gradient(135deg, #243552 0%, #121826 100%)',
  '@media': { '(min-width: 768px)': { height: 560 } },
});

export const slide = style({
  position: 'absolute',
  inset: 0,
  opacity: 0,
  visibility: 'hidden',
  transition: 'opacity 0.5s ease, visibility 0.5s',
});

export const slideActive = style({ opacity: 1, visibility: 'visible' });

// 배경: 같은 사진을 크게 키워 흐리게 깔고, 위에 어두운 막을 덮어 글자가 읽히게 한다.
export const backdrop = style({
  position: 'absolute',
  inset: -40,
  width: 'calc(100% + 80px)',
  height: 'calc(100% + 80px)',
  maxWidth: 'none',
  objectFit: 'cover',
  filter: 'blur(32px) saturate(1.15) brightness(0.75)',
});

export const shade = style({
  position: 'absolute',
  inset: 0,
  background: [
    'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 150px)',
    'linear-gradient(0deg, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0) 55%)',
    'linear-gradient(90deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 65%)',
  ].join(', '),
});

// 앞쪽 사진: 잘리지 않게 전체를 보여 준다. 모바일은 위쪽 가운데, 데스크톱은 오른쪽.
export const posterBox = style({
  position: 'absolute',
  top: 76,
  left: 20,
  right: 20,
  height: 250,
  '@media': {
    '(min-width: 768px)': {
      top: 88,
      bottom: 96,
      height: 'auto',
      left: 'auto',
      right: edge,
      width: '38%',
    },
  },
});

export const poster = style({
  width: '100%',
  height: '100%',
  objectFit: 'contain',
  filter: 'drop-shadow(0 18px 36px rgba(0, 0, 0, 0.45))',
  '@media': { '(min-width: 768px)': { objectPosition: 'center right' } },
});

export const text = style({
  position: 'absolute',
  left: 20,
  right: 20,
  bottom: 84,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: vars.space.sm,
  '@media': {
    '(min-width: 768px)': {
      left: edge,
      right: 'auto',
      bottom: 88,
      maxWidth: 560,
    },
  },
});

export const kicker = style({
  fontSize: 14,
  fontWeight: 600,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  opacity: 0.85,
});

export const title = style({
  fontSize: 'clamp(26px, 4vw, 46px)',
  fontWeight: 800,
  lineHeight: 1.2,
  letterSpacing: '-0.03em',
  display: '-webkit-box',
  WebkitLineClamp: 3,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  overflowWrap: 'anywhere',
});

export const meta = style({ fontSize: 16, opacity: 0.88 });

// 흰 배경 버튼. 공통 버튼 모양을 그대로 쓴다.
export const cta = style([
  button,
  {
    marginTop: vars.space.sm,
    background: '#ffffff',
    color: vars.color.text,
  },
]);

// 오른쪽 아래 페이지 이동
export const controls = style({
  position: 'absolute',
  right: 20,
  bottom: 24,
  display: 'flex',
  alignItems: 'center',
  gap: 4,
  padding: 4,
  borderRadius: vars.radius.pill,
  background: 'rgba(0, 0, 0, 0.45)',
  backdropFilter: 'blur(8px)',
  '@media': { '(min-width: 768px)': { right: edge } },
});

export const counter = style({
  minWidth: 64,
  textAlign: 'center',
  fontSize: 14,
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums',
});

export const arrow = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 40,
  height: 40,
  padding: 0,
  border: 0,
  borderRadius: '50%',
  background: 'transparent',
  color: 'inherit',
  cursor: 'pointer',
  selectors: { '&:hover': { background: 'rgba(255, 255, 255, 0.2)' } },
});

// 불러오지 못했거나 보여 줄 행사가 없을 때의 기본 배너
export const fallbackText = style({
  position: 'absolute',
  left: 20,
  right: 20,
  bottom: 56,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
  '@media': { '(min-width: 768px)': { left: edge, bottom: 72, maxWidth: 560 } },
});
