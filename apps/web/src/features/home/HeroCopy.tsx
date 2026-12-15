import type { ReactNode } from 'react';
import * as styles from './Hero.css';

// 배너 고정 문구(지금은 한글). 사용자 문구는 영어가 기본이므로 번역 정책이 정해지면 다시 맞춘다.
export function HeroCopy({ children }: { children?: ReactNode }) {
  return (
    <div className={styles.copy}>
      <p className={styles.kicker}>NORI · 한국 여행</p>
      <p className={styles.headline}>
        지금 한국에서 열리는
        <br />
        가장 특별한 순간들
      </p>
      <p className={styles.description}>
        전국의 축제와 공연, 전시를 한눈에 확인해 보세요.
        <br />
        여행 일정에 맞는 행사를 쉽게 찾을 수 있어요.
      </p>
      {children}
    </div>
  );
}
