'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons';
import * as styles from './Hero.css';

export type HeroSlide = {
  id: number;
  href: string;
  title: string;
  kicker: string;
  meta: string | null;
  imageUrl: string;
};

const pad = (n: number) => String(n).padStart(2, '0');

// 전체 폭 이미지 배너. 오른쪽 아래 버튼으로 슬라이드를 넘긴다.
// 자동으로 넘어가지 않는다(움직임을 멈출 수 없는 배너는 접근성에 불리하다).
export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const go = (step: number) =>
    setIndex((i) => (i + step + slides.length) % slides.length);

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
            {/* 이미지 호스트가 확정되지 않아 next/image 대신 기본 img를 쓴다. */}
            {/* oxlint-disable-next-line nextjs/no-img-element */}
            <img
              src={slide.imageUrl}
              alt=""
              className={styles.backdrop}
              loading={i === 0 ? 'eager' : 'lazy'}
            />
            <div className={styles.shade} />
            <div className={styles.posterBox}>
              {/* oxlint-disable-next-line nextjs/no-img-element */}
              <img
                src={slide.imageUrl}
                alt={slide.title}
                className={styles.poster}
                loading={i === 0 ? 'eager' : 'lazy'}
              />
            </div>
            <div className={styles.text}>
              <p className={styles.kicker}>{slide.kicker}</p>
              <h2 className={styles.title}>{slide.title}</h2>
              {slide.meta && <p className={styles.meta}>{slide.meta}</p>}
              <Link href={slide.href} className={styles.cta}>
                View details
              </Link>
            </div>
          </div>
        );
      })}

      {slides.length > 1 && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => go(-1)}
            aria-label="Previous slide"
          >
            <ChevronLeftIcon />
          </button>
          <span className={styles.counter} aria-live="polite">
            {pad(index + 1)} / {pad(slides.length)}
          </span>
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
    </section>
  );
}
