import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';
import { buttonSecondary } from '@/components/ui.css';
import { withPanel } from './FilterLayout.css';

// 가로 행 목록: 한 열, 필터 패널 옆에서도 넓으면 두 열
export const rows = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  columnGap: 56,
  listStyle: 'none',
  padding: 0,
  margin: 0,
  '@media': {
    '(min-width: 1200px)': {
      selectors: {
        [`${withPanel} &`]: {
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        },
      },
    },
  },
});

export const footer = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: vars.space.sm,
  marginTop: vars.space.xl,
});

// 흰 배경에 테두리만 있는 알약 모양(모서리 최대) 버튼. 높이·글자는 필터 지역의 더 보기 버튼과 같다.
export const button = style([
  buttonSecondary,
  {
    gap: vars.space.xs,
    minHeight: vars.size.chip,
    padding: `0 ${vars.space.lg}`,
    border: `1px solid ${vars.color.border}`,
    borderRadius: vars.radius.pill,
    background: vars.color.surface,
    fontSize: 13,
    fontWeight: 500,
    lineHeight: 1.5,
  },
]);

export const error = style({ color: vars.color.danger, fontSize: 14 });

export const empty = style({
  textAlign: 'center',
  color: vars.color.textMuted,
  padding: `${vars.space.xl} 0`,
});

export const item = style({ position: 'relative' });

// 행 오른쪽 사진의 오른쪽 위(행의 위 여백 40 + 8)
export const itemHeart = style({ top: 48, right: 8 });
