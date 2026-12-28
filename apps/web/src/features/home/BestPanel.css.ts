import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '@/styles/tokens.css';

// 900px 이상은 왼쪽 사진·오른쪽 목록 반반, 그 아래는 사진 위·목록 아래
export const panel = style({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  border: `1px solid ${vars.color.border}`,
  borderRadius: 15,
  overflow: 'hidden',
  background: vars.color.surface,
  '@media': {
    '(min-width: 900px)': {
      gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
    },
  },
});

export const featured = style({
  position: 'relative',
  minHeight: 320,
  background: '#3d4a5c',
});

export const featuredLink = style({
  position: 'absolute',
  inset: 0,
  display: 'flex',
  alignItems: 'flex-end',
  color: '#ffffff',
  textDecoration: 'none',
  selectors: {
    // 사진 위 글자가 읽히도록 아래쪽을 어둡게
    '&::after': {
      content: '',
      position: 'absolute',
      inset: 0,
      background:
        'linear-gradient(to top, rgba(0, 0, 0, 0.68), rgba(0, 0, 0, 0.12) 60%, rgba(0, 0, 0, 0))',
    },
    '&:focus-visible': { outlineOffset: -4 },
  },
});

export const featuredImage = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center top',
});

export const featuredText = style({
  position: 'relative',
  zIndex: 1,
  minWidth: 0,
  padding: vars.space.lg,
  '@media': { '(min-width: 768px)': { padding: 44 } },
});

export const featuredBadge = style({
  display: 'inline-block',
  padding: '5px 12px',
  border: '1px solid rgba(255, 255, 255, 0.7)',
  borderRadius: vars.radius.pill,
  fontSize: 13,
  fontWeight: 500,
  lineHeight: 1.4,
});

export const featuredTitle = style({
  marginTop: 14,
  fontSize: 22,
  fontWeight: 700,
  lineHeight: 1.35,
  letterSpacing: '-0.02em',
  wordBreak: 'keep-all',
  '@media': { '(min-width: 768px)': { fontSize: 28 } },
});

export const featuredSub = style({
  marginTop: vars.space.sm,
  fontSize: 15,
  lineHeight: 1.5,
  wordBreak: 'keep-all',
});

export const list = style({
  listStyle: 'none',
  margin: 0,
  padding: `0 ${vars.space.md}`,
  '@media': { '(min-width: 768px)': { padding: '0 40px' } },
});

export const item = style({ position: 'relative' });

// 목록 화면의 행을 그대로 쓰되, 세 개가 한 칸에 들어가게 위아래 여백만 줄인다.
globalStyle(`${item} > a`, { paddingTop: 28, paddingBottom: 28 });
globalStyle(`${item}:last-child > a`, { borderBottom: 0 });

export const featuredHeart = style({ top: 20, right: 20 });

// 행 오른쪽 사진의 오른쪽 위(행의 위 여백 28 + 8)
export const itemHeart = style({ top: 36, right: 8 });

export const skeleton = style({
  height: 600,
  borderRadius: 15,
  background: vars.color.surfaceMuted,
});
