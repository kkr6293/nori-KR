import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const toolbar = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space.md,
  marginBottom: vars.space.md,
});

export const summary = style({
  fontSize: 13,
  fontWeight: 500,
  lineHeight: 1.5,
  color: vars.color.textMuted,
});

// 패널이 있는 목록: PC(900px 이상)에서는 결과 수가 패널 맨 위로 옮겨 가므로 위 줄에서는 숨긴다.
export const summaryNarrow = style([
  summary,
  { '@media': { '(min-width: 900px)': { display: 'none' } } },
]);

export const noPanel = style({ display: 'block' });

export const withPanel = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: vars.space.md,
  '@media': {
    '(min-width: 900px)': {
      gridTemplateColumns: '256px minmax(0, 1fr)',
      gap: vars.space.lg,
      alignItems: 'start',
    },
  },
});

export const results = style({ minWidth: 0 });

export const panel = style({
  // 모바일은 패널 대신 목록 위의 가로 필터 칩(MobileFilters)을 쓴다.
  display: 'none',
  flexDirection: 'column',
  gap: vars.space.sm,
  '@media': {
    // 목록을 스크롤해도 패널이 고정 헤더 아래에 머문다.
    '(min-width: 900px)': {
      display: 'flex',
      position: 'sticky',
      top: 88,
      maxHeight: 'calc(100svh - 112px)',
      overflowY: 'auto',
      // 스크롤바는 섹션 오른쪽 바깥으로 빼고(여백 16px), 가늘고 연한 색으로 보인다.
      paddingRight: 16,
      scrollbarWidth: 'thin',
      scrollbarColor: '#e3e6eb transparent',
    },
  },
});

// 패널 맨 위 오른쪽에 놓는 필터 초기화 버튼(얇은 화살표 아이콘)
export const panelHead = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: -4,
});

// PC에서 초기화 버튼과 같은 줄 왼쪽에 보이는 결과 수
export const panelSummary = style({
  margin: 0,
  fontSize: 13,
  fontWeight: 500,
  color: vars.color.textMuted,
});

export const resetButton = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 28,
  height: 28,
  borderRadius: '50%',
  color: vars.color.textMuted,
  selectors: {
    '&:hover': { background: vars.color.surfaceSubtle, color: vars.color.text },
    // 초기화할 조건이 없을 때는 흐리게 보여 주고 누를 수 없다.
    '&[aria-disabled="true"]': { opacity: 0.35, pointerEvents: 'none' },
  },
});

// 접이식 섹션(제목을 누르면 선택지가 펼쳐진다)
export const section = style({
  background: vars.color.surfaceSubtle,
  borderRadius: 6,
  padding: `0 ${vars.space.md}`,
});

export const sectionTitle = style({
  fontSize: 15,
  fontWeight: 700,
  lineHeight: 1.5,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  minHeight: vars.size.control,
  cursor: 'pointer',
  listStyle: 'none',
  selectors: {
    '&::-webkit-details-marker': { display: 'none' },
    '&::after': {
      content: '""',
      width: 8,
      height: 8,
      borderRight: `2px solid ${vars.color.textMuted}`,
      borderBottom: `2px solid ${vars.color.textMuted}`,
      transform: 'rotate(45deg) translateY(-2px)',
      transition: 'transform 0.15s',
    },
    'details[open] > &::after': {
      transform: 'rotate(-135deg) translateY(-2px)',
    },
  },
});

export const options = style({
  listStyle: 'none',
  margin: 0,
  padding: `0 0 ${vars.space.sm}`,
  display: 'flex',
  flexDirection: 'column',
});

// 체크 표시 선택지(링크). 선택된 것은 검은 동그라미 안에 흰 체크.
export const option = style({
  fontSize: 13,
  fontWeight: 500,
  lineHeight: 1.5,
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.sm,
  minHeight: vars.size.control,
  color: vars.color.textMuted,
  selectors: {
    '&::before': {
      content: '""',
      flexShrink: 0,
      width: 18,
      height: 18,
      borderRadius: '50%',
      border: `2px solid ${vars.color.border}`,
      background: vars.color.surface,
    },
    '&[aria-current="true"]': { color: vars.color.text, fontWeight: 600 },
    '&[aria-current="true"]::before': {
      border: `2px solid ${vars.color.text}`,
      background: `${vars.color.text} url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 18'%3E%3Cpath d='M5 9.5l2.8 2.8L13 6.5' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center / 100% 100% no-repeat`,
    },
  },
});

// 기간 필터: 날짜 두 칸과 적용 버튼
export const dateForm = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.md,
  paddingBottom: vars.space.md,
});

// 빠른 기간 칩(Today, This weekend …)
export const quickRow = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space.sm,
  paddingBottom: vars.space.md,
});

export const quickChip = style({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 32,
  padding: '0 14px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.pill,
  background: vars.color.surface,
  fontSize: 13,
  fontWeight: 500,
  whiteSpace: 'nowrap',
  selectors: { '&:hover': { borderColor: vars.color.text } },
});

export const quickChipActive = style({
  borderColor: '#000000',
  background: '#000000',
  color: '#ffffff',
});

export const dateField = style({
  fontSize: 12,
  fontWeight: 500,
  lineHeight: 1.5,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
  color: vars.color.textMuted,
});

export const dateInput = style({
  fontSize: 13,
  fontWeight: 500,
  lineHeight: 1.5,
  minHeight: vars.size.chip,
  padding: `0 ${vars.space.sm}`,
  border: `1px solid ${vars.color.border}`,
  borderRadius: 4,
  background: vars.color.surface,
  color: vars.color.text,
  font: 'inherit',
});

export const dateActions = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: vars.space.sm,
});

export const applyButton = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  minHeight: vars.size.chip,
  border: 0,
  borderRadius: 4,
  background: vars.color.text,
  color: '#ffffff',
  font: 'inherit',
  fontSize: 13,
  fontWeight: 500,
  lineHeight: 1.5,
  cursor: 'pointer',
});

export const clearLink = style({
  fontSize: 13,
  fontWeight: 500,
  lineHeight: 1.5,
  color: vars.color.textMuted,
  textDecoration: 'underline',
});

// 선택지 더 보기 버튼(흰 바탕, 가운데 정렬)
export const moreButton = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: vars.space.xs,
  width: '100%',
  minHeight: vars.size.chip,
  margin: `0 0 ${vars.space.md}`,
  border: 0,
  borderRadius: 4,
  background: vars.color.surface,
  color: vars.color.text,
  font: 'inherit',
  fontSize: 13,
  fontWeight: 500,
  cursor: 'pointer',
});

export const moreArrow = style({
  width: 6,
  height: 6,
  borderRight: `1.5px solid ${vars.color.textMuted}`,
  borderBottom: `1.5px solid ${vars.color.textMuted}`,
  transform: 'rotate(45deg) translateY(-2px)',
});

export const moreArrowOpen = style([
  moreArrow,
  { transform: 'rotate(-135deg) translateY(-2px)' },
]);

// 선택지 오른쪽 끝의 개수
export const optionCount = style({
  marginLeft: 'auto',
  fontSize: 13,
  fontWeight: 400,
  color: vars.color.textMuted,
  fontVariantNumeric: 'tabular-nums',
});

// 목록 위 줄 오른쪽 끝 검색창 (입력칸 + 돋보기 버튼)
export const searchWrap = style({
  width: 260,
  maxWidth: '55%',
  marginLeft: 'auto',
});

export const searchForm = style({
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  minHeight: vars.size.chip,
  border: `1px solid ${vars.color.border}`,
  borderRadius: 4,
  background: vars.color.surface,
  selectors: {
    '&:focus-within': { borderColor: vars.color.text },
  },
});

export const searchInput = style({
  flex: 1,
  minWidth: 0,
  height: '100%',
  padding: `0 ${vars.space.md}`,
  border: 0,
  outline: 'none',
  background: 'transparent',
  color: vars.color.text,
  font: 'inherit',
  fontSize: 13,
});

export const searchButton = style({
  display: 'grid',
  placeItems: 'center',
  flexShrink: 0,
  width: vars.size.chip,
  height: vars.size.chip,
  border: 0,
  background: 'transparent',
  color: vars.color.textMuted,
  cursor: 'pointer',
});
