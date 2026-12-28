import { style } from '@vanilla-extract/css';

// 화면 전체를 덮되 누르는 것을 막지 않고, 헤더(20)와 챗봇(50)보다는 아래에 둔다.
// lvh: 모바일 주소창이 접히고 펴져도 크기가 바뀌지 않아 눈이 다시 그려지지 않는다.
export const snow = style({
  position: 'fixed',
  top: 0,
  left: 0,
  zIndex: 15,
  width: '100%',
  height: '100lvh',
  pointerEvents: 'none',
});
