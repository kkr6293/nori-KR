import type { ReactNode } from 'react';
import * as styles from './Hero.css';

// 배너 고정 문구(영문). 모든 페이지에서 같다.
export function HeroCopy({ children }: { children?: ReactNode }) {
  return (
    <div className={styles.copy}>
      <p className={styles.kicker}>NORI · Korea</p>
      <p className={styles.headline}>
        The most special moments
        <br />
        in Korea right now
      </p>
      <p className={styles.description}>
        Festivals, shows and exhibitions across Korea.
      </p>
      {children}
    </div>
  );
}
