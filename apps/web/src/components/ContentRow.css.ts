import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const row = style({
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: vars.space.lg,
  padding: `${vars.space.xl} 0`,
  borderBottom: `1px solid ${vars.color.divider}`,
  color: 'inherit',
  textDecoration: 'none',
});

export const text = style({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
});

export const title = style({
  margin: 0,
  fontSize: 20,
  fontWeight: 500,
  lineHeight: 1.4,
  letterSpacing: '-0.02em',
  // 한 줄로 보여 주고 넘치면 …으로 줄인다.
  maxWidth: '100%',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  '@media': { '(min-width: 768px)': { fontSize: 22 } },
});

export const sub = style({
  margin: '10px 0 0',
  fontSize: 14,
  fontWeight: 400,
  lineHeight: 1.5,
  color: vars.color.textMuted,
  // 한 줄로 보여 주고 넘치면 …으로 줄인다.
  maxWidth: '100%',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
});

export const meta = style({
  margin: '14px 0 0',
  fontSize: 14,
  fontWeight: 400,
  color: vars.color.textMuted,
  fontVariantNumeric: 'tabular-nums',
});

// 알약 모양의 보조 버튼 모양(실제 링크는 행 전체)
export const button = style({
  marginTop: vars.space.lg,
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 36,
  padding: `0 ${vars.space.md}`,
  border: `1px solid ${vars.color.divider}`,
  borderRadius: vars.radius.pill,
  background: vars.color.surface,
  fontSize: 13,
  fontWeight: 600,
  boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
  selectors: { [`${row}:hover &`]: { borderColor: vars.color.border } },
});

export const media = style({
  flexShrink: 0,
  width: 96,
  height: 96,
  borderRadius: vars.radius.md,
  overflow: 'hidden',
  background: vars.color.surfaceMuted,
  '@media': {
    '(min-width: 768px)': { width: 140, height: 140, borderRadius: 18 },
  },
});

export const image = style({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center top',
  display: 'block',
});

export const placeholder = style({
  width: '100%',
  height: '100%',
  display: 'grid',
  placeItems: 'center',
  color: vars.color.textMuted,
  fontSize: 12,
});
