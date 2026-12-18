import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 이미지 박스 바깥 위쪽 왼쪽(페이지 위 여백 자리)에 놓는다. 이미지·정보 영역의 위치는 바뀌지 않고,
// 아이콘 선이 이미지 박스의 왼쪽 끝선에 맞도록 버튼 안쪽 여백(9px)만큼 왼쪽으로 당긴다.
export const button = style({
  position: 'absolute',
  top: -48,
  left: -9,
  zIndex: 2,
  display: 'grid',
  placeItems: 'center',
  width: 40,
  height: 40,
  padding: 0,
  border: 0,
  borderRadius: '50%',
  background: 'transparent',
  color: vars.color.text,
  cursor: 'pointer',
  selectors: { '&:hover': { background: 'rgba(26, 29, 35, 0.08)' } },
});
