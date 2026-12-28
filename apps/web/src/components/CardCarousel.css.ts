import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const carousel = style({ position: 'relative' });

// 화면에 보이는 장 수: 모바일 2, 태블릿 3, 900px 이상 5
const perView = (n: number) =>
  `calc((100% - ${vars.space.md} * ${n - 1}) / ${n})`;

export const row = style({
  display: 'grid',
  gridAutoFlow: 'column',
  gridAutoColumns: perView(2),
  gap: vars.space.md,
  listStyle: 'none',
  margin: 0,
  padding: 0,
  overflowX: 'auto',
  scrollSnapType: 'x mandatory',
  scrollbarWidth: 'none',
  selectors: { '&::-webkit-scrollbar': { display: 'none' } },
  '@media': {
    '(min-width: 600px)': { gridAutoColumns: perView(3) },
    '(min-width: 900px)': { gridAutoColumns: perView(5) },
  },
});

export const item = style({ minWidth: 0, scrollSnapAlign: 'start' });

// 양쪽 이동 버튼: 카드 줄의 좌우 끝, 카드 세로 가운데에 겹쳐 놓는다.
export const arrow = style({
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  zIndex: 2,
  width: 40,
  height: 40,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  border: `1px solid ${vars.color.border}`,
  borderRadius: '50%',
  background: vars.color.surface,
  color: vars.color.text,
  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.14)',
  cursor: 'pointer',
  selectors: { '&:disabled': { opacity: 0.35, cursor: 'default' } },
});

export const arrowPrev = style({ left: -12 });

export const arrowNext = style({ right: -12 });
