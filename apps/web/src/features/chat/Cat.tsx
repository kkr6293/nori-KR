import * as styles from './ChatBot.css';

const INK = '#0b0b0c';

// 도우미 캐릭터: 동글동글한 까만 고양이(자체 제작 그림). 앉은 모습이고 꼬리를 살랑이며 눈을 천천히 깜빡인다.
export function Cat() {
  return (
    <svg viewBox="0 0 96 96" width="88" height="88" aria-hidden>
      {/* 꼬리: 몸 뒤에서 살랑인다 */}
      <path
        className={styles.tail}
        d="M30 84C16 90 7 84 9 72"
        fill="none"
        stroke={INK}
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* 몸 */}
      <path
        d="M30 46C22 60 19 76 24 85c3 5 12 7 26 7s25-1 28-8c4-10-1-26-9-38z"
        fill={INK}
      />
      {/* 귀와 머리 */}
      <path
        d="M24 30C22 18 23 7 28 6c5 0 11 8 15 13 4-1 9-1 13 0 4-5 10-13 15-13 5 1 6 12 4 24 4 5 6 10 5 16-2 13-15 19-31 19S20 59 19 46c0-6 1-11 5-16z"
        fill={INK}
      />
      {/* 앞발 */}
      <ellipse cx="39" cy="89" rx="9" ry="6" fill={INK} />
      <ellipse cx="62" cy="89" rx="9" ry="6" fill={INK} />
      {/* 눈: 뜬 눈과 감은 눈(^^)을 번갈아 보여 주며 깜빡인다 */}
      <g className={styles.eyes}>
        <ellipse cx="37" cy="39" rx="10" ry="11" fill="#ffffff" />
        <ellipse cx="62" cy="39" rx="10" ry="11" fill="#ffffff" />
        <circle cx="39" cy="40" r="4" fill={INK} />
        <circle cx="60" cy="40" r="4" fill={INK} />
      </g>
      <path
        className={styles.closedEyes}
        d="M29 42q8-9 16 0M54 42q8-9 16 0"
        fill="none"
        stroke="#ffffff"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* 겨울 목도리 */}
      <path d="M24 58q25 14 51 0l2 7q-27 16-55 0z" fill="#d8433b" />
      <rect x="60" y="66" width="9" height="15" rx="4" fill="#c23630" />
    </svg>
  );
}
