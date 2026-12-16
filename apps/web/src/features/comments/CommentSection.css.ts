import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';
import { buttonPrimary, buttonSecondary } from '@/components/ui.css';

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
  marginBottom: vars.space.lg,
});

export const textarea = style({
  width: '100%',
  minHeight: 96,
  padding: vars.space.md,
  borderRadius: vars.radius.md,
  border: `1px solid ${vars.color.border}`,
  background: vars.color.surface,
  fontSize: 16,
  lineHeight: 1.6,
  fontFamily: 'inherit',
  color: 'inherit',
  resize: 'vertical',
  selectors: {
    '&::placeholder': { color: vars.color.textMuted },
    '&:focus': { borderColor: vars.color.focus, outline: 'none' },
    '&:disabled': { background: vars.color.surfaceMuted },
  },
});

export const formFooter = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: vars.space.md,
});

export const hint = style({ fontSize: 14, color: vars.color.textMuted });

// 비로그인 안내의 로그인 링크와 공개 정보 안내(AUTH-04)
export const loginLink = style({
  color: vars.color.primary,
  fontWeight: 700,
  textDecoration: 'underline',
  textUnderlineOffset: 3,
});

export const loginNotice = style({
  display: 'block',
  marginTop: vars.space.xs,
});

export const submit = buttonPrimary;

export const error = style({ color: vars.color.danger, fontSize: 14 });

// 댓글은 카드 대신 구분선으로 나눈 목록으로 보여 준다.
export const list = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
});

export const item = style({
  display: 'flex',
  gap: vars.space.md,
  padding: `${vars.space.md} 0`,
  borderTop: `1px solid ${vars.color.divider}`,
});

export const avatar = style({
  flexShrink: 0,
  width: 40,
  height: 40,
  borderRadius: '50%',
  background: vars.color.primary,
  color: vars.color.primaryText,
  display: 'grid',
  placeItems: 'center',
  fontWeight: 700,
  overflow: 'hidden',
});

export const avatarImage = style({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
});

export const content = style({ flex: 1, minWidth: 0 });

// 이름과 날짜는 위아래로, 삭제 버튼은 오른쪽에 둔다. 좁은 화면에서도 줄이 바뀌지 않는다.
export const meta = style({
  display: 'grid',
  gridTemplateColumns: '1fr auto',
  columnGap: vars.space.sm,
});

export const author = style({
  gridColumn: 1,
  fontWeight: 700,
  fontSize: 16,
  lineHeight: 1.3,
});
export const date = style({
  gridColumn: 1,
  fontSize: 14,
  color: vars.color.textMuted,
});

export const body = style({
  marginTop: vars.space.xs,
  lineHeight: 1.65,
  whiteSpace: 'pre-wrap',
  overflowWrap: 'anywhere',
});

// 눈에 띄지 않는 글자 버튼이지만 누를 수 있는 영역은 넉넉히 둔다.
export const deleteButton = style({
  gridColumn: 2,
  gridRow: '1 / span 2',
  alignSelf: 'start',
  marginTop: -8,
  minHeight: 36,
  padding: `0 ${vars.space.sm}`,
  border: 0,
  background: 'transparent',
  color: vars.color.textMuted,
  fontSize: 14,
  fontFamily: 'inherit',
  cursor: 'pointer',
  selectors: {
    '&:hover': { color: vars.color.danger },
    '&:disabled': { opacity: 0.5, cursor: 'default' },
  },
});

export const empty = style({
  color: vars.color.textMuted,
  padding: `${vars.space.lg} 0`,
  textAlign: 'center',
});

export const more = style([
  buttonSecondary,
  { width: '100%', marginTop: vars.space.md },
]);
