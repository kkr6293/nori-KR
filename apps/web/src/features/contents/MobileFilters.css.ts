import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 모바일(900px 미만)에서만 보이는 가로 필터 칩 줄과 아래에서 올라오는 선택창.
// 데스크톱은 왼쪽 패널을 쓴다.
const CHECK =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 18'%3E%3Cpath d='M4.5 9.5l3 3 6-6.5' fill='none' stroke='%23fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")";

export const bar = style({
  display: 'flex',
  gap: vars.space.sm,
  margin: `0 0 ${vars.space.md}`,
  overflowX: 'auto',
  scrollbarWidth: 'none',
  selectors: { '&::-webkit-scrollbar': { display: 'none' } },
  '@media': { '(min-width: 900px)': { display: 'none' } },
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

export const dates = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.md,
});

export const dateField = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.xs,
  fontSize: 13,
  color: vars.color.textMuted,
});

export const dateInput = style({
  minHeight: vars.size.control,
  padding: `0 ${vars.space.md}`,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  background: vars.color.surface,
  color: vars.color.text,
  font: 'inherit',
  fontSize: 15,
});

export const apply = style({
  minHeight: vars.size.control,
  border: 0,
  borderRadius: vars.radius.pill,
  background: vars.color.text,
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
