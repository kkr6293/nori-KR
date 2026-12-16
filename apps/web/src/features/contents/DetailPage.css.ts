import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const page = style({
  maxWidth: 1200,
  margin: '0 auto',
  padding: `${vars.space.sm} ${vars.space.md} ${vars.space.xl}`,
});

// 모바일은 한 열(이미지 → 정보), 데스크톱은 왼쪽 이미지·오른쪽 정보의 두 열이다.
export const layout = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: vars.space.lg,
  '@media': {
    '(min-width: 900px)': {
      gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 1fr)',
      gap: vars.space.xl,
      alignItems: 'start',
    },
  },
});

// 정보 영역이 길어도 이미지는 화면에 머문다(데스크톱).
export const media = style({
  '@media': {
    '(min-width: 900px)': {
      position: 'sticky',
      top: 88, // 고정 헤더(약 64px) 아래
    },
  },
});

export const side = style({ minWidth: 0 });

export const comments = style({
  maxWidth: 720,
  marginTop: vars.space.xl,
});

// 누르기 쉽도록 높이를 확보한 뒤로 가기 링크
export const back = style({
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: vars.size.control,
  color: vars.color.textMuted,
  fontSize: 15,
  fontWeight: 600,
});

// 이미지는 자르지 않고 전체를 보여 준다. 원본 비율을 유지한 채 칸 너비에 맞춰 줄이고,
// 세로로 너무 길면 화면 높이를 넘지 않게 줄인다(남는 좌우는 배경색).
export const hero = style({
  borderRadius: vars.radius.lg,
  overflow: 'hidden',
  background: vars.color.surfaceMuted,
});

export const heroImage = style({
  display: 'block',
  width: '100%',
  height: 'auto',
  maxHeight: 'calc(100svh - 120px)',
  objectFit: 'contain',
});

export const heroEmpty = style({
  aspectRatio: '16 / 10',
  display: 'grid',
  placeItems: 'center',
  color: vars.color.textMuted,
});

export const head = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.sm,
});

export const title = style({
  fontSize: 28,
  fontWeight: 800,
  letterSpacing: '-0.03em',
  lineHeight: 1.3,
});

export const subtitle = style({ color: vars.color.textMuted });

// 정보 목록: 라벨과 값을 한 줄씩, 줄 사이는 얇은 구분선으로 나눈다.
export const info = style({
  display: 'grid',
  gridTemplateColumns: '96px 1fr',
  margin: `${vars.space.lg} 0 0`,
  padding: `0 ${vars.space.lg}`,
  background: vars.color.surfaceSubtle,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.lg,
});

const row = {
  padding: `14px 0`,
  selectors: {
    '&:nth-child(n+3)': { borderTop: `1px solid ${vars.color.border}` },
  },
};

export const label = style({
  ...row,
  paddingRight: vars.space.md,
  color: vars.color.textMuted,
  fontWeight: 600,
  fontSize: 15,
});

export const value = style({ ...row, margin: 0, overflowWrap: 'anywhere' });

export const section = style({ marginTop: vars.space.xl });

export const sectionTitle = style({
  fontSize: 20,
  fontWeight: 700,
  letterSpacing: '-0.02em',
  marginBottom: vars.space.md,
});

export const text = style({
  whiteSpace: 'pre-line',
  lineHeight: 1.75,
  fontSize: 17,
});

export const link = style({
  color: vars.color.primary,
  fontWeight: 600,
  textDecoration: 'underline',
});

export const missing = style({
  padding: `${vars.space.xl} 0`,
  textAlign: 'center',
  color: vars.color.textMuted,
});

export const map = style({
  display: 'block',
  width: '100%',
  height: '260px',
  border: 0,
  borderRadius: vars.radius.lg,
  background: vars.color.surfaceMuted,
});

export const mapLinks = style({
  display: 'flex',
  justifyContent: 'space-between',
  gap: vars.space.md,
  marginTop: vars.space.sm,
  fontSize: '0.8125rem',
});
