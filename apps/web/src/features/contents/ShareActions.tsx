'use client';

import { useEffect, useRef, useState } from 'react';
import { HeartIcon, ShareIcon } from '@/components/icons';
import { useT } from '@/lib/i18n/client';
import { toggleFavorite, useFavorites } from './favorites';
import * as styles from './ShareActions.css';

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
  const t = useT();
  const liked = useFavorites().includes(contentId);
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
    show(ok ? t('링크를 복사했습니다') : t('링크를 복사하지 못했습니다'));
  };

  return (
    <>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.button}
          onClick={share}
          aria-label={t('링크 복사')}
        >
          <ShareIcon />
        </button>
        <button
          type="button"
          className={styles.button}
          onClick={() => toggleFavorite(contentId)}
          aria-pressed={liked}
          aria-label={liked ? t('저장 해제') : t('저장하기')}
        >
          <HeartIcon filled={liked} />
        </button>
      </div>
      {toast && <output className={styles.toast}>{toast}</output>}
    </>
  );
}
