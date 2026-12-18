import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';
import { buttonPrimary } from '@/components/ui.css';

export const section = style({ marginTop: vars.space.xl });

export const title = style({
  fontSize: 20,
  fontWeight: 700,
  letterSpacing: '-0.02em',
  marginBottom: vars.space.md,
});

export const form = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
  marginTop: 80,
});

export const textarea = style({
  width: '100%',
  minHeight: 96,
  padding: vars.space.md,
  borderRadius: vars.radius.md,
  border: '1px solid transparent',
  background: '#f4f5f7',
  fontSize: 16,
  lineHeight: 1.6,
  fontFamily: 'inherit',
  color: 'inherit',
  resize: 'vertical',
  selectors: {
    '&::placeholder': { color: vars.color.textMuted },
    '&:focus': { borderColor: vars.color.focus, outline: 'none' },
    '&:read-only': { cursor: 'pointer' },
    '&:disabled': { opacity: 0.7 },
  },
});

export const formFooter = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space.md,
});

export const hint = style({ fontSize: 14, color: vars.color.textMuted });

export const submit = buttonPrimary;

export const error = style({ color: vars.color.danger, fontSize: 14 });

// 댓글은 구분선으로 나눈 두 열 목록이다(좁은 화면은 한 열).
export const list = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'grid',
  gridTemplateColumns: '1fr',
  columnGap: 48,
  borderTop: `1px solid ${vars.color.divider}`,
  '@media': { '(min-width: 768px)': { gridTemplateColumns: '1fr 1fr' } },
});

export const item = style({
  display: 'flex',
  flexDirection: 'column',
  minWidth: 0,
  padding: `${vars.space.lg} 0 ${vars.space.md}`,
  borderBottom: `1px solid ${vars.color.divider}`,
});

// 이름은 왼쪽, 더 보기(…) 메뉴는 오른쪽 끝
export const head = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space.sm,
  minHeight: 28,
});

export const author = style({
  fontWeight: 700,
  fontSize: 16,
  lineHeight: 1.3,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
});

export const body = style({
  flex: 1,
  marginTop: vars.space.md,
  minHeight: 48,
  lineHeight: 1.65,
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
});

export const foot = style({
  marginTop: vars.space.md,
  textAlign: 'right',
  fontSize: 14,
  color: vars.color.textMuted,
  fontVariantNumeric: 'tabular-nums',
});

// 본인·관리자 댓글에만 보이는 … 메뉴(삭제)
export const menu = style({ position: 'relative', flexShrink: 0 });

export const menuButton = style({
  listStyle: 'none',
  width: 32,
  height: 32,
  display: 'grid',
  placeItems: 'center',
  borderRadius: '50%',
  color: vars.color.textMuted,
  cursor: 'pointer',
  selectors: {
    '&::-webkit-details-marker': { display: 'none' },
    '&:hover': { background: vars.color.surfaceMuted },
  },
});

export const menuPanel = style({
  position: 'absolute',
  right: 0,
  top: 34,
  zIndex: 2,
  minWidth: 96,
  padding: 4,
  borderRadius: vars.radius.sm,
  border: `1px solid ${vars.color.border}`,
  background: vars.color.surface,
  boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
});

export const deleteButton = style({
  width: '100%',
  minHeight: 36,
  padding: `0 ${vars.space.sm}`,
  border: 0,
  borderRadius: 6,
  background: 'transparent',
  color: vars.color.danger,
  fontSize: 14,
  fontFamily: 'inherit',
  textAlign: 'left',
  cursor: 'pointer',
  selectors: {
    '&:hover': { background: vars.color.surfaceMuted },
    '&:disabled': { opacity: 0.5, cursor: 'default' },
  },
});

export const empty = style({
  color: vars.color.textMuted,
  padding: `${vars.space.lg} 0`,
  textAlign: 'center',
});
