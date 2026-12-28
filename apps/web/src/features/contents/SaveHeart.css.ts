import { globalStyle, style } from '@vanilla-extract/css';

// 하트: 사진 위의 반투명 흰 원
export const heart = style({
  position: 'absolute',
  zIndex: 2,
  display: 'grid',
  placeItems: 'center',
  width: 32,
  height: 32,
  padding: 0,
  border: 0,
  borderRadius: '50%',
  background: 'rgba(255, 255, 255, 0.85)',
  color: '#4e5968',
  cursor: 'pointer',
  transition: 'background-color 0.15s ease, transform 0.1s ease',
  selectors: {
    // 보이는 원보다 누르는 영역을 넓게(44px)
    '&::before': { content: '', position: 'absolute', inset: -6 },
    '&:hover': { background: '#ffffff' },
    '&:active': { transform: 'scale(0.92)' },
  },
});

globalStyle(`${heart} svg`, { width: 18, height: 18 });
