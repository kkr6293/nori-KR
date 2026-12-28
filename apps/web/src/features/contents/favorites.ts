'use client';

import { useMemo, useSyncExternalStore } from 'react';

// 하트(찜)는 로그인 없이 이 브라우저에만 저장한다(localStorage). 상세의 하트 버튼과 마이페이지가 같이 쓴다.
const STORAGE_KEY = 'nori:favorites';
const listeners = new Set<() => void>();

function readRaw(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? '[]';
  } catch {
    return '[]';
  }
}

function parse(raw: string): number[] {
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value)
      ? value.filter((v): v is number => Number.isInteger(v))
      : [];
  } catch {
    return [];
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener('storage', cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', cb);
  };
}

export function toggleFavorite(id: number) {
  const cur = parse(readRaw());
  const next = cur.includes(id) ? cur.filter((v) => v !== id) : [...cur, id];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // 저장이 막힌 브라우저에서는 조용히 넘어간다.
  }
  for (const l of listeners) l();
}

// 저장한 콘텐츠 ID 목록. 서버 렌더링에서는 항상 비어 있다.
export function useFavorites(): number[] {
  const raw = useSyncExternalStore(subscribe, readRaw, () => '[]');
  return useMemo(() => parse(raw), [raw]);
}
