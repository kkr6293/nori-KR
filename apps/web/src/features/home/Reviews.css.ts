import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

const AVATAR = 88;

export const section = style({
  maxWidth: 1400,
  margin: '0 auto',
  padding: `64px ${vars.space.md} ${vars.space.lg}`,
  '@media': { '(min-width: 768px)': { padding: '110px 32px 40px' } },
});

// 불러오는 동안 아래 섹션이 밀리지 않게 비워 두는 자리
export const placeholder = style({
  height: 480,
  '@media': { '(min-width: 768px)': { height: 570 } },
});

export const title = style({
  textAlign: 'center',
  fontSize: 19,
  fontWeight: 800,
  letterSpacing: '-0.03em',
  lineHeight: 1.25,
  '@media': { '(min-width: 768px)': { fontSize: 30 } },
});

export const sub = style({
  textAlign: 'center',
  marginTop: 10,
  fontSize: 15,
  color: vars.color.textMuted,
});

export const carousel = style({
  position: 'relative',
  marginTop: 32,
  '@media': { '(min-width: 768px)': { marginTop: 48 } },
});

// 양쪽 이동 버튼: 줄의 좌우 끝, 카드(프로필 사진이 튀어나온 부분 제외) 세로 가운데
export const arrow = style({
  position: 'absolute',
  top: `calc(50% + ${AVATAR / 4}px)`,
  zIndex: 2,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 40,
  height: 40,
  padding: 0,
  border: `1px solid ${vars.color.border}`,
  borderRadius: '50%',
  background: '#ffffff',
  color: '#6b7684',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
  transform: 'translateY(-50%)',
  cursor: 'pointer',
  selectors: {
    '&:hover:not(:disabled)': { color: vars.color.text },
    '&:disabled': { opacity: 0.5, cursor: 'default' },
  },
});

export const arrowPrev = style({
  left: -12,
  '@media': { '(min-width: 768px)': { left: -20 } },
});

export const arrowNext = style({
  right: -12,
  '@media': { '(min-width: 768px)': { right: -20 } },
});

const GAP = 20;
const perView = (n: number) => `calc((100% - ${GAP * (n - 1)}px) / ${n})`;

// 화면에 보이는 장 수: 모바일은 1장과 다음 장 일부, 600px 이상 2, 900px 이상 4
export const row = style({
  display: 'grid',
  gridAutoFlow: 'column',
  gridAutoColumns: '82%',
  gap: GAP,
  margin: 0,
  padding: 0,
  listStyle: 'none',
  overflowX: 'auto',
  scrollSnapType: 'x mandatory',
  scrollbarWidth: 'none',
  selectors: { '&::-webkit-scrollbar': { display: 'none' } },
  '@media': {
    '(min-width: 600px)': { gridAutoColumns: perView(2) },
    '(min-width: 900px)': { gridAutoColumns: perView(4) },
  },
});

export const item = style({ minWidth: 0, scrollSnapAlign: 'start' });

// 프로필 사진이 카드 위쪽 가장자리에 반쯤 걸친다.
export const card = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  height: `calc(100% - ${AVATAR / 2}px)`,
  boxSizing: 'border-box',
  marginTop: AVATAR / 2,
  padding: '0 24px 28px',
  borderRadius: vars.radius.md,
  background: '#f6f7f9',
  textAlign: 'center',
  transition: 'background-color 0.15s ease',
  selectors: { '&:hover': { background: vars.color.surfaceMuted } },
});

export const avatar = style({ display: 'flex', marginTop: -AVATAR / 2 });

globalStyle(`${avatar} > :first-child`, {
  width: AVATAR,
  height: AVATAR,
  fontSize: 30,
});

export const body = style({
  marginTop: 24,
  marginBottom: 20,
  fontSize: 15,
  lineHeight: 1.65,
  display: '-webkit-box',
  WebkitLineClamp: 4,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  overflowWrap: 'anywhere',
});

export const content = style({
  marginTop: 'auto',
  maxWidth: '100%',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  fontSize: 14,
  fontWeight: 600,
});

export const author = style({
  marginTop: 4,
  fontSize: 14,
  color: vars.color.textMuted,
});
