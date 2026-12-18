import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 모바일(900px 미만)에서만 보이는 가로 필터 칩 줄과 아래에서 올라오는 선택창.
// 데스크톱은 왼쪽 패널을 쓴다.
const CHECK =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 18'%3E%3Cpath d='M4.5 9.5l3 3 6-6.5' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")";

// 칩 줄(가로 스크롤)과 그 오른쪽에 고정된 초기화 버튼
export const barRow = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.sm,
  margin: `0 0 ${vars.space.md}`,
  '@media': { '(min-width: 900px)': { display: 'none' } },
});

export const bar = style({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  gap: vars.space.sm,
  overflowX: 'auto',
  scrollbarWidth: 'none',
  selectors: { '&::-webkit-scrollbar': { display: 'none' } },
});

export const reset = style({
  flexShrink: 0,
  width: vars.size.chip,
  height: vars.size.chip,
  display: 'grid',
  placeItems: 'center',
  borderRadius: '50%',
  color: vars.color.textMuted,
  selectors: {
    '&:active': { background: vars.color.surfaceMuted },
    '&[aria-disabled="true"]': { opacity: 0.35, pointerEvents: 'none' },
  },
});

export const chip = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space.xs,
  flexShrink: 0,
  minHeight: vars.size.chip,
  padding: `0 ${vars.space.md}`,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.pill,
  background: vars.color.surface,
  color: vars.color.text,
  font: 'inherit',
  fontSize: 13,
  fontWeight: 500,
  cursor: 'pointer',
});

// 값이 골라져 있으면 테두리를 진하게
export const chipActive = style({ borderColor: vars.color.text });

export const chevron = style({
  width: 6,
  height: 6,
  borderRight: `1.5px solid ${vars.color.textMuted}`,
  borderBottom: `1.5px solid ${vars.color.textMuted}`,
  transform: 'rotate(45deg) translateY(-2px)',
});

export const overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 60,
  background: 'rgba(26, 29, 35, 0.45)',
});

export const sheet = style({
  position: 'fixed',
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 61,
  width: '100%',
  maxWidth: '100%',
  margin: 0,
  border: 0,
  color: vars.color.text,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.md,
  maxHeight: '80svh',
  padding: `${vars.space.lg} ${vars.space.md} ${vars.space.md}`,
  borderRadius: '20px 20px 0 0',
  background: vars.color.surface,
});

export const sheetHead = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space.md,
});

export const sheetTitle = style({
  margin: 0,
  fontSize: 17,
  fontWeight: 700,
});

export const close = style({
  display: 'grid',
  placeItems: 'center',
  width: 36,
  height: 36,
  border: 0,
  borderRadius: '50%',
  background: vars.color.surfaceMuted,
  color: vars.color.text,
  fontSize: 18,
  lineHeight: 1,
  cursor: 'pointer',
});

export const options = style({
  flex: 1,
  minHeight: 0,
  overflowY: 'auto',
  scrollbarWidth: 'thin',
  scrollbarColor: '#e3e6eb transparent',
  paddingRight: vars.space.sm,
  display: 'flex',
  flexDirection: 'column',
});

export const option = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.md,
  minHeight: vars.size.control,
  fontSize: 15,
  cursor: 'pointer',
});

// 네모 체크박스(선택하면 검은 바탕에 흰 체크). 라디오도 같은 모양을 쓴다.
export const box = style({
  appearance: 'none',
  flexShrink: 0,
  width: 22,
  height: 22,
  margin: 0,
  border: `2px solid ${vars.color.border}`,
  borderRadius: 4,
  background: vars.color.surface,
  selectors: {
    '&:checked': {
      borderColor: vars.color.text,
      background: `${vars.color.text} ${CHECK} center / 100% 100% no-repeat`,
    },
  },
});

export const count = style({
  marginLeft: 'auto',
  fontSize: 13,
  color: vars.color.textMuted,
});

// 기간 선택창: 달력이 넓게 보이도록 더 높게
export const sheetTall = style({ height: '90svh', maxHeight: '90svh' });

// 빠른 기간 칩 줄(가로 스크롤)
export const quickRow = style({
  display: 'flex',
  gap: vars.space.sm,
  overflowX: 'auto',
  scrollbarWidth: 'none',
  flexShrink: 0,
});

export const quickChip = style({
  flexShrink: 0,
  minHeight: 34,
  padding: '0 14px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.pill,
  background: vars.color.surface,
  color: vars.color.text,
  font: 'inherit',
  fontSize: 13,
  fontWeight: 500,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
});

export const quickChipActive = style({
  borderColor: '#000000',
  background: '#000000',
  color: '#ffffff',
});

export const range = style({
  margin: `-${vars.space.xs} 0 0`,
  fontSize: 14,
  color: vars.color.textMuted,
});

// 맨 아래 "초기화 / 완료" 줄
export const footer = style({
  display: 'flex',
  gap: vars.space.sm,
  paddingTop: vars.space.sm,
  borderTop: `1px solid ${vars.color.divider}`,
});

const footerButton = style({
  minHeight: 52,
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: vars.space.sm,
  border: 0,
  borderRadius: vars.radius.sm,
  font: 'inherit',
  fontSize: 16,
  fontWeight: 700,
  cursor: 'pointer',
  selectors: { '&:disabled': { opacity: 0.45, cursor: 'default' } },
});

export const footerReset = style([
  footerButton,
  { flex: 1, background: vars.color.surfaceMuted, color: vars.color.text },
]);

export const footerApply = style([
  footerButton,
  { flex: 2, background: '#000000', color: '#ffffff' },
]);

export const apply = style({
  minHeight: vars.size.control,
  border: 0,
  borderRadius: vars.radius.pill,
  background: '#000000',
  color: '#ffffff',
  font: 'inherit',
  fontSize: 15,
  fontWeight: 700,
  cursor: 'pointer',
  selectors: {
    '&:disabled': {
      background: vars.color.surfaceMuted,
      color: vars.color.textMuted,
      cursor: 'default',
    },
  },
});
