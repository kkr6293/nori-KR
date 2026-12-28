'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { useT } from '@/lib/i18n/client';
import { collectStamp } from './actions';
import { STAMP_LOCATION_CHECK } from './config';
import * as styles from './Stamp.css';

// 누르면 도장을 받는다. 위치 확인을 켜면 브라우저가 위치를 물어보고, 장소 근처일 때만 받는다.
export function StampButton({ contentId }: { contentId: number }) {
  const t = useT();
  const router = useRouter();
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const busy = locating || pending;

  const send = (here?: { latitude: number; longitude: number }) =>
    startTransition(async () => {
      const result = await collectStamp(contentId, here);
      if (result.ok) router.refresh();
      else setError(result.error);
    });

  const collect = () => {
    setError(null);
    if (!STAMP_LOCATION_CHECK) {
      send();
      return;
    }
    if (!navigator.geolocation) {
      setError(t('이 브라우저에서는 위치를 확인할 수 없습니다.'));
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        send({ latitude: coords.latitude, longitude: coords.longitude });
      },
      (failure) => {
        setLocating(false);
        setError(
          failure.code === failure.PERMISSION_DENIED
            ? t('위치 권한을 허용해야 도장을 받을 수 있습니다.')
            : t('위치를 확인하지 못했습니다. 다시 시도해 주세요.'),
        );
      },
      { enableHighAccuracy: true, timeout: 10_000 },
    );
  };

  return (
    <>
      <button
        type="button"
        className={styles.button}
        onClick={collect}
        disabled={busy}
      >
        {busy ? t('확인하는 중…') : t('방문 도장 받기')}
      </button>
      <p className={error ? styles.error : styles.hint} aria-live="polite">
        {(error && t(error)) ??
          (STAMP_LOCATION_CHECK
            ? t(
                '장소 500m 안에서 받을 수 있어요. 위치는 확인에만 쓰고 저장하지 않아요.',
              )
            : null)}
      </p>
    </>
  );
}
