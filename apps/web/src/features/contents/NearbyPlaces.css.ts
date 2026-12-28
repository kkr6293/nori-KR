import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 위의 지도와는 선 없이 여백으로만 나눈다.
// 아래 댓글 구획의 구분선까지 80px를 띄운다(여기 40 + 댓글 구획 위 40).
export const section = style({
  marginTop: 70,
  paddingBottom: vars.space.xl,
});

export const title = style({
  margin: 0,
  fontSize: 19,
  fontWeight: 800,
  letterSpacing: '-0.02em',
});

export const note = style({
  margin: `${vars.space.xs} 0 ${vars.space.md}`,
  fontSize: 13,
  color: vars.color.textMuted,
});
