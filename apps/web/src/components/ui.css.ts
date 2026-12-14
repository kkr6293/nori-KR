import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 공통 버튼. 화면마다 따로 만들지 않고 이 스타일을 가져다 쓴다.
export const button = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: vars.size.control,
  padding: `0 ${vars.space.lg}`,
  borderRadius: vars.radius.md,
  border: 0,
  fontFamily: 'inherit',
  fontSize: 16,
  fontWeight: 700,
  cursor: 'pointer',
  transition: 'transform 0.1s ease, opacity 0.15s ease',
  selectors: {
    '&:active:not(:disabled)': { transform: 'scale(0.98)' },
    '&:disabled': { opacity: 0.45, cursor: 'default' },
  },
});

export const buttonPrimary = style([
  button,
  { background: vars.color.primary, color: vars.color.primaryText },
]);

export const buttonSecondary = style([
  button,
  { background: vars.color.surfaceMuted, color: vars.color.text },
]);

// 공통 상태 뱃지(행사 상태)
const badgeBase = style({
  display: 'inline-block',
  alignSelf: 'flex-start',
  padding: '2px 8px',
  borderRadius: vars.radius.sm,
  fontSize: 13,
  fontWeight: 700,
  lineHeight: 1.5,
});

export const badge = styleVariants({
  ONGOING: [
    badgeBase,
    { background: vars.color.ongoingBg, color: vars.color.ongoing },
  ],
  UPCOMING: [
    badgeBase,
    { background: vars.color.upcomingBg, color: vars.color.upcoming },
  ],
  ENDED: [
    badgeBase,
    { background: vars.color.endedBg, color: vars.color.ended },
  ],
});
