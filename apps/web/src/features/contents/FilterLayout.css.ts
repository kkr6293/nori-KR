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
  fontSize: 15,
  fontWeight: 600,
  color: vars.color.textMuted,
});

// "Hide filters" 스위치
export const toggle = style({
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.space.sm,
  minHeight: vars.size.control,
  padding: 0,
  background: 'none',
  border: 0,
  font: 'inherit',
  fontSize: 15,
  fontWeight: 600,
  color: 'inherit',
  cursor: 'pointer',
});

export const track = style({
  position: 'relative',
  width: 44,
  height: 24,
  borderRadius: vars.radius.pill,
  background: vars.color.border,
  transition: 'background 0.15s',
  selectors: {
    '[aria-checked="true"] > &': { background: vars.color.text },
  },
});

export const knob = style({
  position: 'absolute',
  top: 2,
  left: 2,
  width: 20,
  height: 20,
  borderRadius: '50%',
  background: vars.color.surface,
  boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
  transition: 'transform 0.15s',
  selectors: {
    '[aria-checked="true"] > * > &': { transform: 'translateX(20px)' },
  },
});

// 모바일은 한 열(필터 → 목록), 데스크톱은 왼쪽 패널 240px + 목록이다.
export const noPanel = style({ display: 'block' });

export const withPanel = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: vars.space.md,
  '@media': {
    '(min-width: 900px)': {
      gridTemplateColumns: '240px minmax(0, 1fr)',
      gap: vars.space.lg,
      alignItems: 'start',
    },
  },
});

export const results = style({ minWidth: 0 });

export const panel = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
  '@media': {
    // 목록을 스크롤해도 패널이 고정 헤더 아래에 머문다.
    '(min-width: 900px)': {
      position: 'sticky',
      top: 88,
      maxHeight: 'calc(100svh - 112px)',
      overflowY: 'auto',
    },
  },
});

// 접이식 섹션(제목을 누르면 선택지가 펼쳐진다)
export const section = style({
  background: vars.color.surfaceSubtle,
  borderRadius: vars.radius.md,
  padding: `0 ${vars.space.md}`,
});

export const sectionTitle = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  minHeight: vars.size.control,
  fontSize: 16,
  fontWeight: 700,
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

// 라디오처럼 보이는 선택지(링크). 선택된 것은 채워진 동그라미.
export const option = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.space.sm,
  minHeight: vars.size.control,
  fontSize: 15,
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
    '&[aria-current="true"]': { color: vars.color.text, fontWeight: 700 },
    '&[aria-current="true"]::before': {
      border: `5px solid ${vars.color.text}`,
    },
  },
});
