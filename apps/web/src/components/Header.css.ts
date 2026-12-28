import { createVar, style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';
import { MOBILE_GUTTER, MOBILE_QUERY } from '@/styles/layout';

// 헤더 색은 이 변수로 바꾼다.
const fg = createVar();
const fgMuted = createVar();
// 로고와 현재 탭의 글자색(흰 배경 위에서는 검정, 배너 위에서는 흰색)
const fgStrong = createVar();

export const header = style({
  top: 0,
  left: 0,
  right: 0,
  zIndex: 20,
  color: fg,
  transition: 'background-color 0.2s ease, border-color 0.2s ease',
  borderBottom: '1px solid transparent',
});

// 메인(/)에서만: 배너 위에 겹치도록 화면에 고정한다. 그 밖의 화면은 위에 붙는다(sticky).
export const fixedPosition = style({ position: 'fixed' });
export const stickyPosition = style({ position: 'sticky' });

// 메인 배너 위: 투명 배경에 흰 글자
export const overlay = style({
  vars: {
    [fg]: '#ffffff',
    [fgMuted]: 'rgba(255, 255, 255, 0.85)',
    [fgStrong]: '#ffffff',
  },
  background: 'transparent',
});

export const solid = style({
  vars: {
    [fg]: vars.color.text,
    [fgMuted]: vars.color.textMuted,
    [fgStrong]: '#000000',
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
  // 모바일: 한 줄에 로고·아이콘·햄버거(카테고리는 햄버거 메뉴 안)
  gridTemplateColumns: '1fr auto',
  gridTemplateAreas: '"logo actions"',
  gridTemplateRows: '56px',
  '@media': {
    [MOBILE_QUERY]: { paddingLeft: MOBILE_GUTTER, paddingRight: MOBILE_GUTTER },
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
  color: fgStrong,
});

export const nav = style({
  gridArea: 'nav',
  // 모바일에서는 숨기고 햄버거 메뉴로 보여 준다.
  display: 'none',
  alignSelf: 'stretch',
  minWidth: 0,
  overflowX: 'auto',
  scrollbarWidth: 'none',
  // 첫 탭 글자가 로고와 같은 왼쪽 선에 오도록 탭 안쪽 여백만큼 당긴다.
  marginLeft: `calc(${vars.space.xs} * -1)`,
  '@media': {
    '(min-width: 768px)': {
      display: 'flex',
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
  fontWeight: 300,
  fontSize: 14,
  // 카테고리는 아주 얇은 연한 글씨, 현재 탭은 검정에 굵게(2026-12-18).
  color: fgMuted,
  opacity: 0.7,
  '@media': {
    '(min-width: 768px)': { padding: `0 ${vars.space.md}`, fontSize: 16 },
  },
  selectors: {
    '&[aria-current="page"]': {
      fontWeight: 700,
      color: fgStrong,
      opacity: 1,
    },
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

// 모바일 햄버거 버튼(데스크톱에서는 숨김)
export const menuButton = style({
  '@media': { '(min-width: 768px)': { display: 'none' } },
});

// 햄버거를 누르면 헤더 아래로 펼쳐지는 카테고리 목록(모바일만)
export const menuBackdrop = style({
  position: 'fixed',
  inset: 0,
  top: 56,
  zIndex: -1,
  background: 'rgba(26, 29, 35, 0.35)',
  '@media': { '(min-width: 768px)': { display: 'none' } },
});

export const menuPanel = style({
  position: 'absolute',
  top: '100%',
  left: 0,
  right: 0,
  display: 'flex',
  flexDirection: 'column',
  padding: `0 ${MOBILE_GUTTER}px ${vars.space.sm}`,
  background: vars.color.surface,
  borderBottom: `1px solid ${vars.color.divider}`,
  '@media': { '(min-width: 768px)': { display: 'none' } },
});

export const menuItem = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  minHeight: 52,
  fontSize: 17,
  fontWeight: 600,
  color: vars.color.text,
  borderTop: `1px solid ${vars.color.divider}`,
  selectors: {
    '&:first-child': { borderTop: 0 },
    '&[aria-current="page"]': { color: vars.color.primary },
    '&[aria-disabled="true"]': { color: vars.color.textMuted, opacity: 0.7 },
  },
});

export const menuSoon = style({
  fontSize: 12,
  fontWeight: 400,
  color: vars.color.textMuted,
});

// 언어 전환: 배경·테두리 없이 글자만. 고른 언어는 진하게 보인다.
export const lang = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: 5,
  minHeight: 40,
  padding: `0 ${vars.space.sm}`,
  border: 0,
  background: 'transparent',
  color: 'inherit',
  fontSize: 14,
  cursor: 'pointer',
});

export const langOn = style({ fontWeight: 700, color: fgStrong });
export const langOff = style({ fontWeight: 400, color: fgMuted, opacity: 0.7 });
