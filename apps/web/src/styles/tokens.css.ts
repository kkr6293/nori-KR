import { createGlobalTheme } from '@vanilla-extract/css';

// 임시 디자인 토큰. 공통 디자인 시스템(색·타이포)이 확정되면 이 파일만 교체한다.
export const vars = createGlobalTheme(':root', {
  color: {
    bg: '#faf8f5',
    surface: '#ffffff',
    text: '#1f2430',
    textMuted: '#5f6675',
    border: '#e6e1d8',
    primary: '#2b4c7e',
    primaryText: '#ffffff',
    ongoing: '#1f7a4d',
    ongoingBg: '#e3f4ea',
    upcoming: '#9a5b00',
    upcomingBg: '#fdf0d9',
    ended: '#5f6675',
    endedBg: '#ecebe8',
  },
  space: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '40px' },
  radius: { sm: '8px', md: '12px', pill: '999px' },
  font: {
    body: "'Pretendard Variable', Pretendard, -apple-system, system-ui, sans-serif",
  },
});
