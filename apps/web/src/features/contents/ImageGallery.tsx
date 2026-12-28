'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons';
import { useT } from '@/lib/i18n/client';
import * as styles from './ImageGallery.css';

export type GalleryImage = { url: string; kogl: number | null };

type Props = { images: GalleryImage[]; title: string };

// 공공누리(KOGL) 유형별 이용 조건. 제3유형은 변경할 수 없으므로 이미지를 자르지 않고 전체를 보여 준다.
const KOGL_TERMS: Record<number, string> = {
  1: '출처표시',
  2: '출처표시, 상업적 이용 금지',
  3: '출처표시, 변경 금지',
  4: '출처표시, 상업적 이용 금지, 변경 금지',
};

// 이미지 아래 출처 표시: 한국관광공사 제공, 공공누리 유형을 알면 함께 적는다.
function Credit({
  kogl,
  dark = false,
}: {
  kogl: number | null;
  dark?: boolean;
}) {
  const t = useT();
  return (
    <p className={dark ? styles.creditDark : styles.credit}>
      {t('사진: 한국관광공사')}
      {kogl !== null && KOGL_TERMS[kogl] && (
        <>
          {' · '}
          <span
            title={t('공공누리 제{n}유형: {terms}', {
              n: kogl,
              terms: t(KOGL_TERMS[kogl]),
            })}
          >
            {t('공공누리 {n}유형', { n: kogl })}
          </span>
        </>
      )}
    </p>
  );
}

const SWIPE_MIN = 40; // 이 정도(px) 이상 옆으로 밀면 넘긴다.

// 손가락(또는 마우스)으로 옆으로 밀어 넘기기. 세로 스크롤은 그대로 둔다(CSS touch-action: pan-y).
// 밀고 난 뒤 이어서 들어오는 클릭은 "크게 보기"로 처리되지 않게 막는다.
function useSwipe(go: (step: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  return {
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      start.current = { x: e.clientX, y: e.clientY };
      swiped.current = false;
    },
    onPointerUp: (e: PointerEvent<HTMLElement>) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.5) {
        swiped.current = true;
        go(dx < 0 ? 1 : -1);
      }
    },
    onPointerCancel: () => {
      start.current = null;
    },
    // 밀기 직후의 클릭이면 true(한 번만 막는다).
    wasSwipe: () => {
      const v = swiped.current;
      swiped.current = false;
      return v;
    },
  };
}

// 밝은 회색 칸 안에 이미지 전체를 작게 보여 주고, 아래 작은 이미지로 바꿔 볼 수 있다.
// 큰 이미지를 누르면 검은 배경 전체 화면으로 크게 본다(닫기 버튼·바깥 클릭·Esc, 좌우 화살표 키).
export function ImageGallery({ images, title }: Props) {
  const t = useT();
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

  const swipe = useSwipe(go);

  if (count === 0) {
    return (
      <div className={styles.stage}>
        <div className={styles.empty}>{t('이미지 없음')}</div>
      </div>
    );
  }

  const thumbs = (variant: 'light' | 'dark') => (
    <ul className={styles.thumbs}>
      {images.map(({ url: src }, i) => (
        <li key={`${i}-${src}`}>
          <button
            type="button"
            className={variant === 'light' ? styles.thumb : styles.thumbDark}
            onClick={() => setIndex(i)}
            aria-label={t('{n}번 이미지 보기', { n: i + 1 })}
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
          onPointerDown={swipe.onPointerDown}
          onPointerUp={swipe.onPointerUp}
          onPointerCancel={swipe.onPointerCancel}
          onClick={() => {
            if (!swipe.wasSwipe()) setZoomed(true);
          }}
          aria-label={t('크게 보기')}
        >
          {/* oxlint-disable-next-line nextjs/no-img-element */}
          <img
            src={images[index]!.url}
            alt={t('{title} ({count}장 중 {n}번째)', {
              title,
              count,
              n: index + 1,
            })}
            className={styles.image}
          />
        </button>
        {/* PC에서만 보이는 이미지 위 좌우 화살표(모바일은 옆으로 밀어서 넘긴다). */}
        {count > 1 && (
          <>
            <button
              type="button"
              className={`${styles.sideArrow} ${styles.sideArrowLeft}`}
              onClick={() => go(-1)}
              aria-label={t('이전 이미지')}
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              className={`${styles.sideArrow} ${styles.sideArrowRight}`}
              onClick={() => go(1)}
              aria-label={t('다음 이미지')}
            >
              <ChevronRightIcon />
            </button>
          </>
        )}
        {count > 1 && (
          <span className={styles.counter} aria-hidden>
            <span className={styles.counterCurrent}>{index + 1}</span> / {count}
          </span>
        )}
      </div>

      <Credit kogl={images[index]!.kogl} />

      {count > 1 && (
        <div className={styles.strip}>
          <button
            type="button"
            className={styles.arrow}
            onClick={() => go(-1)}
            aria-label={t('이전 이미지')}
          >
            <ChevronLeftIcon />
          </button>
          {thumbs('light')}
          <button
            type="button"
            className={styles.arrow}
            onClick={() => go(1)}
            aria-label={t('다음 이미지')}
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
            aria-label={t('{title} 이미지', { title })}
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
              aria-label={t('닫기')}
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
              <div
                className={styles.lightboxRow}
                onPointerDown={swipe.onPointerDown}
                onPointerUp={swipe.onPointerUp}
                onPointerCancel={swipe.onPointerCancel}
              >
                {count > 1 && (
                  <button
                    type="button"
                    className={styles.bigArrow}
                    onClick={() => go(-1)}
                    aria-label={t('이전 이미지')}
                  >
                    <ChevronLeftIcon />
                  </button>
                )}
                {/* oxlint-disable-next-line nextjs/no-img-element */}
                <img
                  src={images[index]!.url}
                  alt={t('{title} ({count}장 중 {n}번째)', {
                    title,
                    count,
                    n: index + 1,
                  })}
                  className={styles.bigImage}
                  draggable={false}
                />
                {count > 1 && (
                  <button
                    type="button"
                    className={styles.bigArrow}
                    onClick={() => go(1)}
                    aria-label={t('다음 이미지')}
                  >
                    <ChevronRightIcon />
                  </button>
                )}
              </div>
              <Credit kogl={images[index]!.kogl} dark />
              {count > 1 && thumbs('dark')}
            </div>
          </dialog>,
          document.body,
        )}
    </div>
  );
}
