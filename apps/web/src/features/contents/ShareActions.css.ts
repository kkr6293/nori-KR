import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 오른쪽 끝에 붙는다(왼쪽의 상태 뱃지와 같은 줄).
export const actions = style({
  marginLeft: 'auto',
  // 버튼 안쪽 여백만큼 당겨서 아이콘이 오른쪽 끝선에 닿게 한다.
  marginRight: -7,
  display: 'flex',
  alignItems: 'center',
  gap: 4,
});

export const button = style({
  display: 'grid',
  placeItems: 'center',
  width: 36,
  height: 36,
  padding: 0,
  border: 0,
  borderRadius: '50%',
  background: 'transparent',
  // 아이콘은 연한 회색(마우스를 올리면 조금 진해진다).
  color: '#9ba2ae',
  cursor: 'pointer',
  selectors: {
    '&:hover': { background: vars.color.surfaceMuted, color: '#6b7380' },
  },
});

// 화면 아래 가운데에 잠깐 뜨는 안내
export const toast = style({
  position: 'fixed',
  left: '50%',
  bottom: 32,
  zIndex: 80,
  transform: 'translateX(-50%)',
  padding: '12px 20px',
  borderRadius: vars.radius.pill,
  background: 'rgba(26, 29, 35, 0.92)',
  color: '#ffffff',
  fontSize: 14,
  fontWeight: 600,
  whiteSpace: 'nowrap',
  boxShadow: '0 6px 20px rgba(0, 0, 0, 0.2)',
});
