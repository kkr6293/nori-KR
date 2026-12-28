'use client';

import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons';
import { useT } from '@/lib/i18n/client';
import * as styles from './CardCarousel.css';

// 가로로 넘기는 줄의 상태: 양 끝에 닿았는지(edge)와 한 화면씩 넘기기(move).
export function useCarousel() {
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const update = () =>
      setEdge({
        start: el.scrollLeft <= 1,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
      });
    update();
    el.addEventListener('scroll', update, { passive: true });
    // 처음 잴 때 아직 화면이 덜 그려졌을 수 있어, 줄이나 카드 크기가 바뀔 때마다 다시 잰다.
    const observer = new ResizeObserver(update);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => {
      el.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  const move = (step: number) => {
    const el = list.current;
    el?.scrollBy({ left: step * el.clientWidth, behavior: 'smooth' });
  };
  return { list, edge, move };
}

// 카드를 한 줄로 놓고 양쪽 < > 버튼으로 한 화면씩 넘긴다(손으로 밀어도 된다).
// 넘길 것이 없는 쪽 버튼은 흐리게 두고, 모두 한 화면에 들어오면 버튼을 숨긴다.
export function CardCarousel({
  children,
  itemLabel = '카드',
}: {
  children: ReactNode;
  // 버튼 이름("이전 장소" 등)에 쓰는 말
  itemLabel?: string;
}) {
  const t = useT();
  const { list, edge, move } = useCarousel();
  const scrollable = !(edge.start && edge.end);

  return (
    <div className={styles.carousel}>
      {scrollable && (
        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowPrev}`}
          onClick={() => move(-1)}
          disabled={edge.start}
          aria-label={t(`이전 ${itemLabel}`)}
        >
          <ChevronLeftIcon />
        </button>
      )}
      <ul className={styles.row} ref={list}>
        {Children.map(children, (child) => (
          <li className={styles.item}>{child}</li>
        ))}
      </ul>
      {scrollable && (
        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowNext}`}
          onClick={() => move(1)}
          disabled={edge.end}
          aria-label={t(`다음 ${itemLabel}`)}
        >
          <ChevronRightIcon />
        </button>
      )}
    </div>
  );
}
