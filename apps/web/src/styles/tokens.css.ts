import { createGlobalTheme } from '@vanilla-extract/css';

// 임시 디자인 토큰. 공통 디자인 시스템(색·타이포)이 확정되면 이 파일만 교체한다.
// 원칙: 색은 중립 회색 + 포인트색 하나, 상태색은 상태 표시에만 쓴다. 구분은 테두리보다 면 대비와 여백으로 한다.
export const vars = createGlobalTheme(':root', {
  color: {
    bg: '#ffffff',
    surface: '#ffffff',
    surfaceMuted: '#eceef2',
    surfaceSubtle: '#f8f9fb',
    text: '#1a1d23',
    textMuted: '#596273',
    border: '#e3e6eb',
    divider: '#edeff2',
    primary: '#2b4c7e',
    primaryText: '#ffffff',
    focus: '#4c7bd1',
    danger: '#b3261e',
    ongoing: '#1b7a4b',
    ongoingBg: '#e1f4e9',
    upcoming: '#96590a',
    upcomingBg: '#fcefd8',
    ended: '#596273',
    endedBg: '#eceef2',
  },
  space: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '40px' },
  radius: { sm: '8px', md: '12px', lg: '16px', pill: '999px' },
  // 누르는 요소의 최소 높이(터치 영역)
  size: { control: '48px', chip: '40px' },
  font: {
    body: "'Pretendard Variable', Pretendard, -apple-system, system-ui, sans-serif",
  },
});
