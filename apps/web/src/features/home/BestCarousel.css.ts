import { globalStyle, style } from '@vanilla-extract/css';
import { arrow as reviewArrow } from './Reviews.css';

export { arrowNext, arrowPrev } from './Reviews.css';

export const carousel = style({ position: 'relative' });

// 리뷰와 같은 흰 동그라미. 모바일은 큰 사진(높이 320)의 가운데, 900px 이상은 박스 세로 가운데
export const arrow = style([
  reviewArrow,
  { top: 160, '@media': { '(min-width: 900px)': { top: '50%' } } },
]);

export const row = style({
  display: 'grid',
  gridAutoFlow: 'column',
  gridAutoColumns: '100%',
  gap: 20,
  margin: 0,
  padding: 0,
  listStyle: 'none',
  overflowX: 'auto',
  scrollSnapType: 'x mandatory',
  scrollbarWidth: 'none',
  selectors: { '&::-webkit-scrollbar': { display: 'none' } },
});

export const page = style({ minWidth: 0, scrollSnapAlign: 'start' });

// 묶음마다 높이가 조금 달라도 박스 높이를 맞춘다.
globalStyle(`${page} > div`, { height: '100%', boxSizing: 'border-box' });
