import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const section = style({
  maxWidth: 1400,
  margin: '0 auto',
  // 위의 배너·앞 섹션과 여백을 넉넉히 둔다.
  padding: `${vars.space.lg} ${vars.space.md} ${vars.space.xl}`,
  '@media': { '(min-width: 768px)': { padding: '72px 32px 24px' } },
});

// 제목은 가운데, 오른쪽 끝에 "전체보기"(첫 칸은 제목을 가운데에 두기 위한 빈칸)
export const head = style({
  display: 'grid',
  gridTemplateColumns: '1fr auto 1fr',
  alignItems: 'center',
  marginBottom: 36,
  '@media': { '(min-width: 768px)': { marginBottom: 52 } },
});

globalStyle(`${head} > h2`, { gridColumn: 2 });
globalStyle(`${head} > a`, { justifySelf: 'end' });

export const title = style({
  fontSize: 19,
  fontWeight: 800,
  letterSpacing: '-0.03em',
  lineHeight: 1.25,
  '@media': { '(min-width: 768px)': { fontSize: 30 } },
});

// 좁은 화면에서도 한 줄로 두고, 머리말이 줄어든다.
export const viewAll = style({
  flexShrink: 0,
  padding: `${vars.space.sm} 0`, // 배경 없이 글자만 두되 누르는 영역은 넉넉히
  whiteSpace: 'nowrap',
  fontSize: 15,
  fontWeight: 400,
  color: vars.color.textMuted,
  textDecoration: 'none',
});

export const bestTitle = style([
  title,
  { paddingTop: 50, textAlign: 'center' },
]);

// 제목 아래: 가운데에 분류 선택, "전체보기"는 넓은 화면에서 같은 줄 오른쪽 끝·모바일에서 목록 바로 위 오른쪽
export const tabRow = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  marginTop: vars.space.lg,
  marginBottom: vars.space.sm,
  '@media': {
    '(min-width: 768px)': {
      display: 'grid',
      gridTemplateColumns: '1fr auto 1fr',
      alignItems: 'center',
      marginTop: 28,
      marginBottom: 40,
    },
  },
});

export const tabs = style({
  gridColumn: 2,
  display: 'flex',
  gap: vars.space.sm,
});

export const tab = style({
  minHeight: 44,
  padding: '0 20px',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.pill,
  background: vars.color.surface,
  color: vars.color.textMuted,
  fontFamily: 'inherit',
  fontSize: 15,
  fontWeight: 500,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  transition: 'background-color 0.15s ease, color 0.15s ease',
  selectors: {
    '&:hover': { color: vars.color.text },
    '&[aria-pressed="true"]': {
      borderColor: '#191f28',
      background: '#191f28',
      color: '#ffffff',
      fontWeight: 700,
    },
  },
});

export const tabViewAll = style({
  alignSelf: 'flex-end',
  marginTop: vars.space.md,
  '@media': {
    '(min-width: 768px)': {
      gridColumn: 3,
      alignSelf: 'center',
      justifySelf: 'end',
      margin: 0,
      padding: 0,
    },
  },
});

export const note = style({
  padding: vars.space.lg,
  borderRadius: vars.radius.lg,
  background: vars.color.surfaceSubtle,
  border: `1px solid ${vars.color.border}`,
  textAlign: 'center',
  color: vars.color.textMuted,
});
