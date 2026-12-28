import { style } from '@vanilla-extract/css';

// 배경은 사진(public/images/hero*.jpg)이 가득 채운다. 페이지를 넘기면 사진이 서서히 바뀐다.
export const hero = style({
  position: 'relative',
  height: '100svh',
  // 사진 속 문구가 좁은 화면에서 좌우로 잘리지 않게 높이를 너비에 맞춰 줄인다.
  maxHeight: '140vw',
  '@media': { '(min-width: 768px)': { minHeight: 560 } },
  overflow: 'hidden',
  color: '#ffffff',
  background: '#2a1a10',
});

// 배경 사진: 배너를 가득 채운다. 현재 페이지의 사진만 보인다.
export const photo = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  opacity: 0,
  transition: 'opacity 0.5s ease',
});

export const photoActive = style({ opacity: 1 });

// 가운데 문구가 보이게 한다.
export const focusCenter = style({
  objectPosition: '50% center',
  '@media': { '(min-width: 768px)': { objectPosition: 'center' } },
});

// 투명 헤더의 글자가 읽히도록 맨 위만 살짝 어둡게 덮는다.
export const shade = style({
  position: 'absolute',
  inset: 0,
  background:
    'linear-gradient(180deg, rgba(20, 24, 34, 0.5) 0%, rgba(20, 24, 34, 0) 200px)',
});

// 배너 아래 빨간 띠. 좁은 화면에서는 가운데 문구가 다 보이도록 높이를 너비에 맞춰 줄인다.
export const band = style({
  display: 'block',
  width: '100%',
  height: 'min(212px, 32vw)',
  objectFit: 'cover',
  background: '#6a1c21',
});
