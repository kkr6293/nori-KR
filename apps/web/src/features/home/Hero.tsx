'use client';

import { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons';
import { HeroCopy } from './HeroCopy';
import * as styles from './Hero.css';

// 배너 페이지(사진). 페이지 수는 이 배열의 길이다. 문구는 모든 페이지에서 같다.
const SLIDES = [
  { src: '/images/hero-3.jpg', focus: styles.focusCenter },
  { src: '/images/hero-2.jpg', focus: styles.focusWindow },
  { src: '/images/hero.jpg', focus: styles.focusTower },
];
const PAGE_COUNT = SLIDES.length;

const pad = (n: number) => String(n).padStart(2, '0');

// 전체 화면 배너. 사진은 페이지 이동 버튼으로 넘기고(자동 전환 없음), 문구는 고정이다.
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
      {SLIDES.map((slide, i) => (
        <div key={slide.src} aria-hidden={i !== page}>
          {/* 이미지는 정적 파일이라 next/image 대신 기본 img를 쓴다(이미지 호스트 정책 확정 전). */}
          {/* oxlint-disable-next-line nextjs/no-img-element */}
          <img
            src={slide.src}
            alt=""
            className={`${styles.photo} ${slide.focus} ${i === page ? styles.photoActive : ''}`}
            fetchPriority={i === 0 ? 'high' : 'auto'}
          />
        </div>
      ))}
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
            className={styles.arrow}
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
