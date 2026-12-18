'use client';

import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons';
import * as styles from './ImageGallery.css';

type Props = { images: string[]; title: string };

// 밝은 회색 칸 안에 이미지 전체를 작게 보여 주고, 아래 작은 이미지로 바꿔 볼 수 있다.
// 큰 이미지를 누르면 검은 배경 전체 화면으로 크게 본다(닫기 버튼·바깥 클릭·Esc, 좌우 화살표 키).
export function ImageGallery({ images, title }: Props) {
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const count = images.length;
  const go = useCallback(
    (step: number) => setIndex((i) => (i + step + count) % count),
    [count],
  );

  // 전체 화면에서는 키보드로 닫고 넘길 수 있고, 뒤의 화면은 스크롤되지 않는다.
  useEffect(() => {
    if (!zoomed) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setZoomed(false);
      if (event.key === 'ArrowLeft') go(-1);
      if (event.key === 'ArrowRight') go(1);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [zoomed, go]);

  if (count === 0) {
    return (
      <div className={styles.stage}>
        <div className={styles.empty}>No image</div>
      </div>
    );
  }

  const thumbs = (variant: 'light' | 'dark') => (
    <ul className={styles.thumbs}>
      {images.map((src, i) => (
        <li key={`${i}-${src}`}>
          <button
            type="button"
            className={variant === 'light' ? styles.thumb : styles.thumbDark}
            onClick={() => setIndex(i)}
            aria-label={`Show image ${i + 1}`}
            aria-current={i === index}
          >
            {/* 이미지 호스트가 확정되지 않아 next/image 대신 기본 img를 쓴다. */}
            {/* oxlint-disable-next-line nextjs/no-img-element */}
            <img src={src} alt="" className={styles.thumbImage} />
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <div className={styles.stage}>
        <button
          type="button"
          className={styles.stageButton}
          onClick={() => setZoomed(true)}
          aria-label="View larger image"
        >
          {/* oxlint-disable-next-line nextjs/no-img-element */}
          <img
            src={images[index]}
            alt={`${title} (${index + 1} of ${count})`}
            className={styles.image}
          />
        </button>
        {count > 1 && (
          <span className={styles.counter} aria-hidden>
            <span className={styles.counterCurrent}>{index + 1}</span> / {count}
          </span>
        )}
      </div>

      {count > 1 && (
        <div className={styles.strip}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => go(-1)}
            aria-label="Previous image"
          >
            <ChevronLeftIcon />
          </button>
          {thumbs('light')}
          <button
            type="button"
            className={styles.arrow}
            onClick={() => go(1)}
            aria-label="Next image"
          >
            <ChevronRightIcon />
          </button>
        </div>
      )}

      {zoomed &&
        // 위에 붙는 헤더와 고정된 이미지 칸보다 위에 보이도록 화면 맨 바깥(body)에 그린다.
        createPortal(
          <dialog
            open
            className={styles.lightbox}
            aria-label={`${title} images`}
          >
            {/* 바깥 검은 곳을 누르면 닫힌다(키보드는 Esc·닫기 버튼). */}
            <div
              className={styles.backdrop}
              onClick={() => setZoomed(false)}
              aria-hidden
            />
            <button
              type="button"
              className={styles.close}
              onClick={() => setZoomed(false)}
              aria-label="Close"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
                <path
                  d="m5 5 14 14M19 5 5 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <div className={styles.lightboxBody}>
              <div className={styles.lightboxRow}>
                {count > 1 && (
                  <button
                    type="button"
                    className={styles.bigArrow}
                    onClick={() => go(-1)}
                    aria-label="Previous image"
                  >
                    <ChevronLeftIcon />
                  </button>
                )}
                {/* oxlint-disable-next-line nextjs/no-img-element */}
                <img
                  src={images[index]}
                  alt={`${title} (${index + 1} of ${count})`}
                  className={styles.bigImage}
                />
                {count > 1 && (
                  <button
                    type="button"
                    className={styles.bigArrow}
                    onClick={() => go(1)}
                    aria-label="Next image"
                  >
                    <ChevronRightIcon />
                  </button>
                )}
              </div>
              {count > 1 && thumbs('dark')}
            </div>
          </dialog>,
          document.body,
        )}
    </div>
  );
}
