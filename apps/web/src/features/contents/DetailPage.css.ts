import { style } from '@vanilla-extract/css';
import { slot } from '@/features/stamps/Stamp.css';
import { vars } from '@/styles/tokens.css';
import { MOBILE_GUTTER, MOBILE_QUERY } from '@/styles/layout';

export const page = style({
  // 목록 화면과 같은 폭·좌우 여백
  maxWidth: 1400,
  margin: '0 auto',
  padding: `100px ${vars.space.md} ${vars.space.xl}`,
  '@media': {
    [MOBILE_QUERY]: { paddingLeft: MOBILE_GUTTER, paddingRight: MOBILE_GUTTER },
  },
});

// 모바일은 한 열(이미지 → 정보), 데스크톱은 왼쪽 이미지·오른쪽 정보의 두 열이다.
export const layout = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: 0,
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
  position: 'relative', // 뒤로 가기 아이콘의 기준(데스크톱은 아래에서 sticky로 바뀜)
  // 모바일: 이미지 아래 문구 ~ 회색선 사이 합쳐서 80px(이 50 + 선 위 30)
  paddingBottom: 50,
  '@media': {
    '(min-width: 900px)': {
      position: 'sticky',
      top: 88, // 위에 붙는 헤더(약 64px) 아래
      paddingBottom: 0,
      paddingRight: 48,
    },
  },
});

// 데스크톱(900px 이상)에서는 이미지와 정보 사이에 세로선을 둔다.
// 세로선은 위로는 헤더 아래까지, 아래로는 댓글 위의 가로선까지 이어지고,
// 가로선은 화면 왼쪽·오른쪽 끝까지 이어져 둘이 서로 닿는다(모바일은 기존 그대로).
export const side = style({
  position: 'relative',
  minWidth: 0,
  // 모바일: 밝은 회색선, 위아래 여백 30px씩
  marginTop: 30,
  paddingTop: 30,
  borderTop: `1px solid ${vars.color.divider}`,
  '@media': {
    '(min-width: 900px)': {
      marginTop: 0,
      paddingTop: 0,
      borderTop: 0,
      paddingLeft: 48,
      // 정보가 이미지보다 짧아도 세로선이 끝까지 이어지도록 열 높이를 맞춘다.
      alignSelf: 'stretch',
      selectors: {
        '&::before': {
          content: '""',
          position: 'absolute',
          left: 0,
          top: -100, // 페이지 위 여백(100px)만큼 올라가 헤더 아래에 닿는다.
          bottom: `calc(-1 * ${vars.space.xl})`, // 댓글 위 여백만큼 내려가 가로선에 닿는다.
          width: 1,
          background: vars.color.divider,
        },
      },
    },
  },
});

// 두 열 아래의 가로 구획(지도, 주변 갈 만한 곳, 댓글): 위에 화면 끝까지 닿는 선을 둔다.
export const comments = style({
  position: 'relative',
  marginTop: vars.space.xl,
  paddingTop: vars.space.lg,
  borderTop: `1px solid ${vars.color.divider}`,
  '@media': {
    '(min-width: 900px)': {
      borderTop: 0,
      selectors: {
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: '50%',
          width: '100vw',
          height: 1,
          transform: 'translateX(-50%)',
          background: vars.color.divider,
        },
      },
    },
  },
});

// 날씨·지도 묶음: 구분선과 첫 제목 사이를 80px 띄운다.
export const location = style([comments, { paddingTop: 80 }]);

// 뱃지 줄: 아이콘 버튼이 더 높아도 줄 높이가 흔들리지 않게 한다.
export const topRow = style({
  display: 'flex',
  alignItems: 'center',
  minHeight: 36,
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
  // 위아래 선과 글자 사이를 각각 10px 더 띄운다(2026-12-18).
  padding: `calc(${vars.space.md} + 10px) 0 ${vars.space.md}`,
  borderTop: `1px solid ${vars.color.divider}`,
  rowGap: 14,
});

// 아래 안내 문구가 없을 때는 정보 목록 바로 아래 선과의 간격을 직접 늘린다.
export const infoNoNote = style({
  paddingBottom: `calc(${vars.space.md} + 10px)`,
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

// 줄바꿈이 있는 원문(이용 시간·요금·쉬는 날)
export const valueText = style([value, { whiteSpace: 'pre-line' }]);

export const websiteLink = style({
  color: vars.color.primary,
  textDecoration: 'underline',
  textUnderlineOffset: 3,
});

export const note = style({
  margin: `-${vars.space.xs} 0 0`,
  paddingBottom: `calc(${vars.space.md} + 10px)`,
  fontSize: 13,
  color: vars.color.textMuted,
});

export const translationNote = style({
  marginTop: vars.space.sm,
  fontSize: 13,
  color: vars.color.textMuted,
});

// 번역 안내 문구와 원문 보기 사이에 30px 여백
export const original = style({ marginTop: 30 });

// 펼친 원문은 "View original" 링크와 15px 떨어져 나온다.
export const originalText = style({ marginTop: 15 });

export const originalSummary = style({
  cursor: 'pointer',
  fontSize: 14,
  color: vars.color.primary,
  selectors: { '&:hover': { textDecoration: 'underline' } },
});

export const section = style({
  padding: `${vars.space.lg} 0`,
  borderTop: `1px solid ${vars.color.divider}`,
  // 바로 위 도장 칸에 구분선이 있으면 겹치지 않게 뺀다.
  selectors: { [`${slot} + &`]: { borderTop: 0 } },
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

export const removed = style({
  maxWidth: 480,
  margin: '0 auto',
  padding: `${vars.space.xl} 0`,
  textAlign: 'center',
});

export const removedTitle = style({ fontSize: 24, fontWeight: 800 });

export const removedText = style({
  color: vars.color.textMuted,
  margin: `${vars.space.sm} 0 ${vars.space.lg}`,
});

export const map = style({
  display: 'block',
  width: '100%',
  height: '260px',
  '@media': { '(min-width: 900px)': { height: '360px' } },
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
