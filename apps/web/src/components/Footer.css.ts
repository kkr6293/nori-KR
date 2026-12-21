import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';
import { MOBILE_GUTTER, MOBILE_QUERY } from '@/styles/layout';

// 아주 옅은 회색 배경과 위쪽 선으로 구분한다.
export const footer = style({
  marginTop: 120,
  background: '#fafafa',
  borderTop: `1px solid ${vars.color.divider}`,
  color: vars.color.textMuted,
  fontSize: 14,
});

export const inner = style({
  maxWidth: 1400,
  margin: '0 auto',
  padding: `${vars.space.xl} ${vars.space.md} 72px`,
  display: 'flex',
  flexDirection: 'column',
  '@media': {
    [MOBILE_QUERY]: { paddingLeft: MOBILE_GUTTER, paddingRight: MOBILE_GUTTER },
    '(min-width: 768px)': { paddingTop: 48, paddingBottom: 96 },
  },
});

// 링크 줄 아래(선 없이 간격만)에 브랜드·문구를 둔다.
export const bottom = style({
  marginTop: vars.space.lg,
  paddingTop: 56,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space.lg,
  '@media': {
    '(min-width: 768px)': {
      marginTop: 28,
      paddingTop: 72,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end',
      gap: vars.space.xl,
    },
  },
});

export const brand = style({
  color: '#000000',
  fontWeight: 800,
  fontSize: 18,
});

export const text = style({
  maxWidth: 560,
  marginTop: vars.space.sm,
  lineHeight: 1.7,
});

export const copyright = style({ flexShrink: 0 });

export const links = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: `${vars.space.sm} ${vars.space.lg}`,
  color: vars.color.text,
});

export const link = style({
  color: vars.color.text,
  selectors: { '&:hover': { textDecoration: 'underline' } },
});
