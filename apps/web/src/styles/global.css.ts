import { globalStyle } from '@vanilla-extract/css';
import { vars } from './tokens.css';

globalStyle('*, *::before, *::after', { boxSizing: 'border-box' });

globalStyle('html', { WebkitTextSizeAdjust: '100%' });

globalStyle('body', {
  margin: 0,
  background: vars.color.bg,
  color: vars.color.text,
  fontFamily: vars.font.body,
  fontSize: 16,
  lineHeight: 1.5,
  WebkitFontSmoothing: 'antialiased',
  // 화면 폭만큼 긴 선(100vw)이 스크롤바 폭 때문에 가로 스크롤을 만들지 않게 한다.
  overflowX: 'clip',
});

globalStyle('a', { color: 'inherit', textDecoration: 'none' });
globalStyle('img', { maxWidth: '100%', display: 'block' });
globalStyle('h1, h2, h3, p', { margin: 0 });

// 검색 아이콘으로 이동했을 때 고정 헤더에 가려지지 않게 한다.
globalStyle('#search', { scrollMarginTop: 110 });

// 키보드로 이동할 때 현재 위치가 보이도록 한다.
globalStyle(':focus-visible', {
  outline: `3px solid ${vars.color.focus}`,
  outlineOffset: 2,
  borderRadius: 4,
});

// 움직임을 줄이도록 설정한 사용자에게는 전환 효과를 끈다.
globalStyle('*, *::before, *::after', {
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transition: 'none !important',
      animation: 'none !important',
    },
  },
});
