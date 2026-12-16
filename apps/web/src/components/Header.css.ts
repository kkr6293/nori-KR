import { createVar, style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 헤더 색은 이 변수로 바꾼다. 배너(사진) 위에서는 흰 글자, 스크롤하면 흰 배경.
const fg = createVar();
const fgMuted = createVar();
const accent = createVar();

export const header = style({
  top: 0,
  left: 0,
  right: 0,
  zIndex: 20,
  color: fg,
  transition: 'background-color 0.2s ease, border-color 0.2s ease',
  borderBottom: '1px solid transparent',
});

// 첫 화면: 이미지 위에 겹치도록 화면에 고정한다.
export const fixedPosition = style({ position: 'fixed' });
// 그 밖의 화면: 평소처럼 위에 붙는다.
export const stickyPosition = style({ position: 'sticky' });

export const overlay = style({
  vars: {
    [fg]: '#ffffff',
    [fgMuted]: 'rgba(255, 255, 255, 0.85)',
    [accent]: '#ffffff',
  },
  background: 'transparent',
});

export const solid = style({
  vars: {
    [fg]: vars.color.text,
    [fgMuted]: vars.color.textMuted,
    [accent]: vars.color.primary,
  },
  background: vars.color.surface,
  borderBottomColor: vars.color.divider,
});

export const inner = style({
  maxWidth: 1400,
  margin: '0 auto',
  padding: `0 ${vars.space.md}`,
  display: 'grid',
  alignItems: 'center',
  // 모바일: 첫 줄 로고·아이콘, 둘째 줄 카테고리(가로 스크롤)
  gridTemplateColumns: '1fr auto',
  gridTemplateAreas: '"logo actions" "nav nav"',
  gridTemplateRows: '56px 44px',
  '@media': {
    // 데스크톱: 한 줄
    '(min-width: 768px)': {
      gridTemplateColumns: '1fr auto 1fr',
      gridTemplateAreas: '"logo nav actions"',
      gridTemplateRows: '64px',
      gap: vars.space.lg,
    },
  },
});

export const logo = style({
  gridArea: 'logo',
  justifySelf: 'start',
  fontWeight: 800,
  fontSize: 24,
  letterSpacing: '-0.03em',
  color: accent,
});

export const nav = style({
  gridArea: 'nav',
  display: 'flex',
  alignSelf: 'stretch',
  minWidth: 0,
  overflowX: 'auto',
  scrollbarWidth: 'none',
  // 첫 탭 글자가 로고와 같은 왼쪽 선에 오도록 탭 안쪽 여백만큼 당긴다.
  marginLeft: `calc(${vars.space.xs} * -1)`,
  '@media': {
    '(min-width: 768px)': {
      justifySelf: 'center',
      marginLeft: 0,
      overflowX: 'visible',
    },
  },
  selectors: { '&::-webkit-scrollbar': { display: 'none' } },
});

// 탭: 선택된 탭은 글자색과 아래 막대로 표시한다.
export const tab = style({
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  whiteSpace: 'nowrap',
  // 모바일은 영문 카테고리 5개가 한 줄에 다 보이도록 글자와 간격을 줄인다.
  padding: `0 ${vars.space.xs}`,
  fontWeight: 600,
  fontSize: 14,
  // 모든 카테고리를 같은 연한 색으로 보여 준다. 현재 탭은 글자를 굵게만 한다.
  color: fgMuted,
  opacity: 0.7,
  '@media': {
    '(min-width: 768px)': { padding: `0 ${vars.space.md}`, fontSize: 16 },
  },
  selectors: {
    '&[aria-current="page"]': { fontWeight: 700 },
    // 아직 화면이 없는 카테고리
    '&[aria-disabled="true"]': { cursor: 'default' },
  },
});

export const actions = style({
  gridArea: 'actions',
  display: 'flex',
  justifySelf: 'end',
  alignItems: 'center',
});

export const iconButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 40,
  height: 40,
  padding: 0,
  border: 0,
  borderRadius: '50%',
  background: 'transparent',
  color: 'inherit',
  cursor: 'pointer',
  selectors: {
    '&:hover:not(:disabled)': { background: 'rgba(127, 127, 127, 0.18)' },
    // 아직 없는 기능은 흐리게 보여 준다.
    '&:disabled': { opacity: 0.45, cursor: 'default' },
  },
});
