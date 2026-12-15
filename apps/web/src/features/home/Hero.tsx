'use client';

import { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons';
import { HeroCopy } from './HeroCopy';
import * as styles from './Hero.css';

// 배너 페이지 수. 배너에 들어갈 내용(이미지 등)이 정해지면 그 데이터 개수로 바꾼다.
const PAGE_COUNT = 6;

const pad = (n: number) => String(n).padStart(2, '0');

// 전체 화면 배너. 지금은 문구와 페이지 이동 버튼만 있다.
export function Hero() {
  const [page, setPage] = useState(0);
  const go = (step: number) =>
    setPage((p) => (p + step + PAGE_COUNT) % PAGE_COUNT);

  return (
    <section
      className={styles.hero}
      aria-roledescription="carousel"
      aria-label="Welcome"
    >
      {/* 이미지는 정적 파일이라 next/image 대신 기본 img를 쓴다(이미지 호스트 정책 확정 전). */}
      {/* oxlint-disable-next-line nextjs/no-img-element */}
      <img
        src="/images/hero.jpg"
        alt=""
        className={styles.photo}
        fetchPriority="high"
      />
      <div className={styles.shade} />
      <HeroCopy>
        <div className={styles.pager}>
          <span className={styles.counter} aria-live="polite">
            {pad(page + 1)} / {pad(PAGE_COUNT)}
          </span>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => go(-1)}
            aria-label="Previous slide"
          >
            <ChevronLeftIcon />
          </button>
          <button
            type="button"
            className={`${styles.arrow} ${styles.arrowNext}`}
            onClick={() => go(1)}
            aria-label="Next slide"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </HeroCopy>
    </section>
  );
}
