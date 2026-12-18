import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const page = style({
  // 목록 화면과 같은 폭·좌우 여백
  maxWidth: 1400,
  margin: '0 auto',
  padding: `100px ${vars.space.md} ${vars.space.xl}`,
});

// 모바일은 한 열(이미지 → 정보), 데스크톱은 왼쪽 이미지·오른쪽 정보의 두 열이다.
export const layout = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: vars.space.lg,
  '@media': {
    '(min-width: 900px)': {
      gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
      gap: 0,
      alignItems: 'start',
    },
  },
});

// 정보 영역이 길어도 이미지는 화면에 머문다(데스크톱).
export const media = style({
  '@media': {
    '(min-width: 900px)': {
      position: 'sticky',
      top: 88, // 위에 붙는 헤더(약 64px) 아래
      paddingRight: 48,
    },
  },
});

// 데스크톱에서는 이미지와 정보 사이에 세로선을 둔다.
export const side = style({
  minWidth: 0,
  '@media': {
    '(min-width: 900px)': {
      paddingLeft: 48,
      borderLeft: `1px solid ${vars.color.divider}`,
    },
  },
});

export const comments = style({
  marginTop: vars.space.xl,
  paddingTop: vars.space.lg,
  borderTop: `1px solid ${vars.color.divider}`,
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

// 정보 목록: 라벨과 값을 한 줄씩, 영역 사이는 얇은 선으로 나눈다.
export const info = style({
  display: 'grid',
  gridTemplateColumns: '88px 1fr',
  margin: `${vars.space.lg} 0 0`,
  padding: `${vars.space.md} 0`,
  borderTop: `1px solid ${vars.color.divider}`,
  rowGap: 14,
});

export const label = style({
  color: vars.color.textMuted,
  fontSize: 14,
});

export const value = style({
  margin: 0,
  fontSize: 15,
  overflowWrap: 'anywhere',
});

export const section = style({
  padding: `${vars.space.lg} 0`,
  borderTop: `1px solid ${vars.color.divider}`,
});

export const sectionTitle = style({
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '-0.02em',
  marginBottom: vars.space.md,
});

export const text = style({
  whiteSpace: 'pre-line',
  lineHeight: 1.75,
  fontSize: 16,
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
