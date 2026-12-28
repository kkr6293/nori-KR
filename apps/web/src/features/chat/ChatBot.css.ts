import { keyframes, style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 왼쪽 끝에서 오른쪽 끝까지 갔다가 돌아온다.
const walk = keyframes({
  '0%, 100%': { transform: 'translateX(0)' },
  '50%': { transform: 'translateX(calc(100vw - 128px))' },
});
// 가는 방향을 본다.
const face = keyframes({
  '0%, 49.9%': { transform: 'scaleX(1)' },
  '50%, 100%': { transform: 'scaleX(-1)' },
});
// 걷는 대신 통통 뛰며 움직인다.
const hop = keyframes({
  '0%, 100%': { transform: 'translateY(0)' },
  '50%': { transform: 'translateY(-5px)' },
});
const sway = keyframes({
  '0%, 100%': { transform: 'rotate(0deg)' },
  '50%': { transform: 'rotate(10deg)' },
});

// 천천히 깜빡인다. 눈을 누르면 노려보는 것처럼 보여서, 뜬 눈과 감은 눈을 바꿔 보여 준다.
const eyesOpen = keyframes({
  '0%, 77.9%, 90%, 100%': { opacity: 1 },
  '78%, 89.9%': { opacity: 0 },
});
const eyesClosed = keyframes({
  '0%, 77.9%, 90%, 100%': { opacity: 0 },
  '78%, 89.9%': { opacity: 1 },
});

const WALK_SECONDS = '48s';

export const walker = style({
  position: 'fixed',
  left: 16,
  bottom: 4,
  zIndex: 50,
  animation: `${walk} ${WALK_SECONDS} linear infinite`,
  selectors: {
    '&:hover, &:focus-within': { animationPlayState: 'paused' },
  },
  '@media': {
    // "동작 줄이기"를 켜면 오른쪽 아래에 가만히 있는다.
    '(prefers-reduced-motion: reduce)': {
      left: 'auto',
      right: 16,
      animation: 'none',
    },
  },
});

// 대화창이 열려 있는 동안에는 멈춘다(아래 sprite·다리도 같이).
export const paused = style({ animationPlayState: 'paused' });

export const character = style({
  display: 'block',
  padding: 0,
  border: 0,
  background: 'none',
  cursor: 'pointer',
});

const stopWithWalker = {
  [`${walker}:hover &, ${walker}:focus-within &, ${paused} &`]: {
    animationPlayState: 'paused',
  },
} as const;

const stillWhenReduced = {
  '(prefers-reduced-motion: reduce)': { animation: 'none' },
} as const;

export const sprite = style({
  display: 'block',
  animation: `${face} ${WALK_SECONDS} linear infinite`,
  selectors: stopWithWalker,
  '@media': stillWhenReduced,
});

export const body = style({
  display: 'block',
  animation: `${hop} 0.8s ease-in-out infinite`,
  selectors: stopWithWalker,
  '@media': stillWhenReduced,
});

// 몸에 붙은 쪽(오른쪽 아래)을 축으로 살랑인다.
export const tail = style({
  transformBox: 'fill-box',
  transformOrigin: 'right bottom',
  animation: `${sway} 2.4s ease-in-out infinite`,
  '@media': stillWhenReduced,
});

export const eyes = style({
  animation: `${eyesOpen} 4s linear infinite`,
  '@media': stillWhenReduced,
});

export const closedEyes = style({
  opacity: 0,
  animation: `${eyesClosed} 4s linear infinite`,
  '@media': stillWhenReduced,
});

// 화면 끝에서 잘리지 않게: 왼쪽 끝에서는 고양이 왼쪽에, 오른쪽 끝에서는 고양이 오른쪽에 맞춘다.
const speechShift = keyframes({
  '0%, 100%': { transform: 'translateX(0)' },
  '50%': { transform: 'translateX(calc(88px - 100%))' },
});

// 꼬리는 항상 고양이 머리 위(말풍선의 왼쪽 ↔ 오른쪽)를 따라간다.
const tailShift = keyframes({
  '0%, 100%': { left: 30 },
  '50%': { left: 'calc(100% - 52px)' },
});

export const speech = style({
  position: 'absolute',
  left: 0,
  bottom: 'calc(100% + 12px)',
  width: 'max-content',
  maxWidth: 260,
  padding: '13px 22px',
  borderRadius: 999,
  background: '#212124',
  color: '#ffffff',
  fontSize: 15,
  fontWeight: 700,
  letterSpacing: '-0.02em',
  lineHeight: 1.4,
  wordBreak: 'keep-all',
  // 꼬리까지 함께 그림자가 지도록 box-shadow 대신 drop-shadow를 쓴다.
  filter: 'drop-shadow(0 6px 14px rgba(25, 31, 40, 0.18))',
  opacity: 0,
  visibility: 'hidden',
  scale: '0.7',
  transformOrigin: 'bottom left',
  transition:
    'opacity 0.25s ease, visibility 0.25s, scale 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
  animation: `${speechShift} ${WALK_SECONDS} linear infinite`,
  selectors: {
    ...stopWithWalker,
    // 아래로 뾰족하게 말린 꼬리
    '&::after': {
      content: '""',
      position: 'absolute',
      top: 'calc(100% - 5px)',
      left: 30,
      width: 22,
      height: 16,
      background: 'inherit',
      clipPath: 'path("M2 0H22C16 3 12 9 2 16C6 9 6 4 2 0Z")',
      animation: `${tailShift} ${WALK_SECONDS} linear infinite`,
    },
    [`${walker}:hover &::after, ${walker}:focus-within &::after`]: {
      animationPlayState: 'paused',
    },
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      left: 'auto',
      right: 0,
      animation: 'none',
      transition: 'none',
    },
  },
});

export const speechVisible = style({
  opacity: 1,
  visibility: 'visible',
  scale: '1',
});

export const speechStill = style({
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      selectors: {
        '&::after': { left: 'calc(100% - 52px)', animation: 'none' },
      },
    },
  },
});

export const panel = style({
  position: 'fixed',
  right: 16,
  bottom: 96,
  zIndex: 55,
  display: 'flex',
  flexDirection: 'column',
  width: 'min(360px, calc(100vw - 32px))',
  height: 'min(520px, calc(100svh - 180px))',
  border: `1px solid ${vars.color.divider}`,
  borderRadius: 18,
  background: '#ffffff',
  color: '#191f28',
  boxShadow: '0 12px 40px rgba(0, 0, 0, 0.18)',
  overflow: 'hidden',
});

export const head = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '12px 16px',
  borderBottom: `1px solid ${vars.color.divider}`,
});

export const title = style({ margin: 0, fontSize: 16, fontWeight: 800 });

export const close = style({
  display: 'flex',
  padding: 4,
  border: 0,
  background: 'none',
  color: 'inherit',
  cursor: 'pointer',
});

export const log = style({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  padding: 14,
  overflowY: 'auto',
});

const bubble = style({
  margin: 0,
  padding: '10px 12px',
  borderRadius: 14,
  fontSize: 14,
  lineHeight: 1.5,
  whiteSpace: 'pre-line',
});

export const mine = style([
  bubble,
  {
    alignSelf: 'flex-end',
    maxWidth: '80%',
    background: '#191f28',
    color: '#ffffff',
  },
]);

export const bot = style({ display: 'flex', flexDirection: 'column', gap: 6 });

export const botText = style([
  bubble,
  { alignSelf: 'flex-start', maxWidth: '92%', background: '#f2f4f6' },
]);

export const item = style({
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: 8,
  border: `1px solid ${vars.color.divider}`,
  borderRadius: 12,
  color: 'inherit',
  textDecoration: 'none',
});

export const thumb = style({
  flex: 'none',
  width: 48,
  height: 48,
  borderRadius: 8,
  objectFit: 'cover',
  background: '#f2f4f6',
});

export const itemText = style({
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
});

export const itemTitle = style({
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  textOverflow: 'ellipsis',
  fontSize: 14,
  fontWeight: 700,
});

export const itemSub = style({ fontSize: 12, color: '#6b7684' });

export const more = style({
  alignSelf: 'flex-start',
  fontSize: 13,
  fontWeight: 700,
  color: 'inherit',
});

export const suggestions = style({
  display: 'flex',
  gap: 6,
  padding: '8px 12px 0',
  overflowX: 'auto',
});

export const chip = style({
  flex: 'none',
  padding: '6px 10px',
  border: `1px solid ${vars.color.divider}`,
  borderRadius: 999,
  background: '#ffffff',
  fontSize: 12,
  fontWeight: 600,
  color: 'inherit',
  cursor: 'pointer',
});

export const form = style({ display: 'flex', gap: 8, padding: 12 });

export const input = style({
  flex: 1,
  minWidth: 0,
  padding: '10px 12px',
  border: `1px solid ${vars.color.divider}`,
  borderRadius: 10,
  // 16px 미만이면 iOS에서 누를 때 화면이 확대된다.
  fontSize: 16,
  color: 'inherit',
  selectors: { '&:focus': { outline: '2px solid #191f28' } },
});

export const send = style({
  padding: '0 14px',
  border: 0,
  borderRadius: 10,
  background: '#191f28',
  color: '#ffffff',
  fontSize: 14,
  fontWeight: 700,
  cursor: 'pointer',
});
