// 헤더에서 쓰는 선 아이콘. 색은 글자색(currentColor)을 따른다.
const base = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

export const SearchIcon = () => (
  <svg {...base}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </svg>
);

export const UserIcon = () => (
  <svg {...base}>
    <circle cx="12" cy="8.5" r="3.8" />
    <path d="M4.5 20c.8-3.6 3.7-5.5 7.5-5.5s6.7 1.9 7.5 5.5" />
  </svg>
);

export const ChevronLeftIcon = () => (
  <svg {...base} width={14} height={14}>
    <path d="m14.5 5.5-6.5 6.5 6.5 6.5" />
  </svg>
);

export const ChevronRightIcon = () => (
  <svg {...base} width={14} height={14}>
    <path d="m9.5 5.5 6.5 6.5-6.5 6.5" />
  </svg>
);

export const MenuIcon = () => (
  <svg {...base}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const CloseIcon = () => (
  <svg {...base}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

// 필터 초기화용 얇은 시계 방향 화살표(원이 열려 있고 끝에 화살촉이 있다)
export const ResetIcon = () => (
  <svg {...base} width={18} height={18} strokeWidth={1.4}>
    <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
  </svg>
);

// 링크 공유: 동그라미 세 개를 선으로 이은 모양
export const ShareIcon = () => (
  <svg {...base} strokeWidth={1.6}>
    <circle cx="18" cy="5.5" r="2.8" />
    <circle cx="6" cy="12" r="2.8" />
    <circle cx="18" cy="18.5" r="2.8" />
    <path d="m8.5 10.7 6.9-3.9M8.5 13.3l6.9 3.9" />
  </svg>
);

// 하트: 켜면(filled) 빨갛게 칠한다.
export const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg
    {...base}
    strokeWidth={1.6}
    fill={filled ? '#e5384c' : 'none'}
    stroke={filled ? '#e5384c' : 'currentColor'}
  >
    <path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.8 4.5 7 4.5c2 0 3.5 1.1 5 3 1.5-1.9 3-3 5-3 3.2 0 5.4 3.1 4.2 6.6-1.7 4.8-9.2 9.4-9.2 9.4Z" />
  </svg>
);

// 뒤로 가기: 왼쪽 화살표(←)
export const ArrowLeftIcon = () => (
  <svg {...base} strokeWidth={1.8}>
    <path d="M20 12H4.5M11 5.5 4.5 12l6.5 6.5" />
  </svg>
);
