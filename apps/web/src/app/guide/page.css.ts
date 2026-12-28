import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

export const page = style({
  maxWidth: 1120,
  margin: '0 auto',
  padding: `48px 20px 80px`,
});

export const title = style({
  margin: 0,
  fontSize: 32,
  fontWeight: 800,
  letterSpacing: '-0.02em',
});

export const intro = style({ marginTop: vars.space.sm, lineHeight: 1.6 });

export const toc = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space.sm,
  marginTop: vars.space.lg,
});

export const chip = style({
  padding: '8px 14px',
  border: `1px solid ${vars.color.divider}`,
  borderRadius: 999,
  fontSize: 14,
  fontWeight: 600,
  color: 'inherit',
  textDecoration: 'none',
});

export const section = style({
  marginTop: 64,
  // 항목 링크로 이동했을 때 고정 헤더에 가리지 않게 한다.
  scrollMarginTop: 88,
});

// 카테고리 제목. 아래 진한 선으로 질문 목록과 묶는다.
export const heading = style({
  margin: 0,
  paddingBottom: vars.space.md,
  borderBottom: `1px solid ${vars.color.text}`,
  fontSize: 22,
  fontWeight: 800,
  letterSpacing: '-0.02em',
  '@media': { '(min-width: 768px)': { fontSize: 24 } },
});

export const item = style({
  position: 'relative',
  padding: '28px 0',
  borderBottom: `1px solid ${vars.color.divider}`,
});

export const summary = style({
  display: 'block',
  paddingRight: 48, // 오른쪽 화살표 자리
  fontSize: 17,
  fontWeight: 600,
  lineHeight: 1.5,
  letterSpacing: '-0.02em',
  cursor: 'pointer',
  listStyle: 'none',
  selectors: { '&::-webkit-details-marker': { display: 'none' } },
  '@media': { '(min-width: 768px)': { fontSize: 19 } },
});

export const question = style({
  margin: 0,
  font: 'inherit',
  wordBreak: 'keep-all',
});

// 화살표: 항목 전체의 세로 가운데, 펼치면 위·접으면 아래를 가리킨다.
export const chevron = style({
  position: 'absolute',
  top: '50%',
  right: 8,
  width: 11,
  height: 11,
  borderRight: '2px solid #8b95a1',
  borderBottom: '2px solid #8b95a1',
  transform: 'translateY(-70%) rotate(45deg)',
  selectors: {
    [`${item}[open] &`]: { transform: 'translateY(-30%) rotate(225deg)' },
  },
});

export const answer = style({
  margin: '16px 48px 0 0',
  padding: '18px 20px',
  borderRadius: vars.radius.sm,
  background: '#f7f8fa',
  fontSize: 15,
  lineHeight: 1.7,
  color: '#4e5968',
  wordBreak: 'keep-all',
  '@media': { '(min-width: 768px)': { padding: '22px 24px' } },
});
