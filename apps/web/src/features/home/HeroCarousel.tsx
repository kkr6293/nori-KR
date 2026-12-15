'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons';
import { HeroCopy } from './HeroCopy';
import * as styles from './Hero.css';

export type HeroSlide = {
  id: number;
  href: string;
  title: string;
  status: string;
  meta: string | null;
  imageUrl: string;
};

const pad = (n: number) => String(n).padStart(2, '0');

// 전체 화면 배너. 문구는 고정이고, 진행 중인 행사 포스터만 바뀐다.
// 왼쪽 아래 버튼으로 넘기며 자동으로 넘어가지 않는다(멈출 수 없는 움직임은 접근성에 불리하다).
export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const go = (step: number) =>
    setIndex((i) => (i + step + slides.length) % slides.length);
  const current = slides[index]!;

  return (
    <section
      className={styles.hero}
      aria-roledescription="carousel"
      aria-label="Featured events"
    >
      {slides.map((slide, i) => {
        const active = i === index;
        return (
          <div
            key={slide.id}
            className={`${styles.slide} ${active ? styles.slideActive : ''}`}
            // WAI-ARIA 캐러셀 패턴: 슬라이드는 role="group" + roledescription. 대체할 시맨틱 태그가 없다.
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={!active}
            inert={!active}
          >
            <Link
              href={slide.href}
              className={styles.posterLink}
              aria-label={slide.title}
            >
              {/* 이미지 호스트가 확정되지 않아 next/image 대신 기본 img를 쓴다. */}
              {/* oxlint-disable-next-line nextjs/no-img-element */}
              <img
                src={slide.imageUrl}
                alt=""
                className={styles.poster}
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            </Link>
          </div>
        );
      })}

      <Link href={current.href} className={styles.eventCard}>
        <span className={styles.eventCardStatus}>{current.status}</span>
        <span className={styles.eventCardTitle}>{current.title}</span>
        {current.meta && (
          <span className={styles.eventCardMeta}>{current.meta}</span>
        )}
      </Link>

      <HeroCopy>
        {slides.length > 1 && (
          <div className={styles.pager}>
            <span className={styles.counter} aria-live="polite">
              {pad(index + 1)} / {pad(slides.length)}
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
        )}
      </HeroCopy>
    </section>
  );
}
