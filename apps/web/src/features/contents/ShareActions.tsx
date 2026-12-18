'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { HeartIcon, ShareIcon } from '@/components/icons';
import * as styles from './ShareActions.css';

const STORAGE_KEY = 'nori:favorites';
const listeners = new Set<() => void>();

function readFavorites(): number[] {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(raw) ? raw.filter((v) => Number.isInteger(v)) : [];
  } catch {
    return [];
  }
}

// localStorage 값을 문자열로 읽어 변화를 감지한다(서버 렌더링에서는 항상 "꺼짐").
function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener('storage', cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', cb);
  };
}

function toggleFavorite(id: number) {
  const cur = readFavorites();
  const next = cur.includes(id) ? cur.filter((v) => v !== id) : [...cur, id];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // 저장이 막힌 브라우저에서는 조용히 넘어간다.
  }
  for (const l of listeners) l();
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // 클립보드 API를 못 쓰는 환경(http 등)에서는 임시 입력칸으로 복사한다.
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

type Props = { contentId: number; path: string };

// 상세의 상태 뱃지 오른쪽 끝에 놓는 공유(링크 복사)·하트 버튼.
// 하트는 로그인 없이 이 브라우저에만 저장한다(localStorage).
export function ShareActions({ contentId, path }: Props) {
  const liked = useSyncExternalStore(
    subscribe,
    () => readFavorites().includes(contentId),
    () => false,
  );
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const show = (message: string) => {
    setToast(message);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2200);
  };

  const share = async () => {
    const ok = await copyText(`${window.location.origin}${path}`);
    show(ok ? 'Link copied' : 'Could not copy the link');
  };

  return (
    <>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.button}
          onClick={share}
          aria-label="Copy link"
        >
          <ShareIcon />
        </button>
        <button
          type="button"
          className={styles.button}
          onClick={() => toggleFavorite(contentId)}
          aria-pressed={liked}
          aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}
        >
          <HeartIcon filled={liked} />
        </button>
      </div>
      {toast && <output className={styles.toast}>{toast}</output>}
    </>
  );
}
