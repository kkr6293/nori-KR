'use client';

import { HeartIcon } from '@/components/icons';
import { useT } from '@/lib/i18n/client';
import { toggleFavorite, useFavorites } from './favorites';
import * as styles from './SaveHeart.css';

// 사진 위의 하트(위치는 className으로). 상세의 하트와 같은 저장 목록(이 브라우저)을 쓴다.
export function SaveHeart({
  contentId,
  title,
  className,
}: {
  contentId: number;
  title: string;
  className: string;
}) {
  const t = useT();
  const saved = useFavorites().includes(contentId);
  return (
    <button
      type="button"
      className={`${styles.heart} ${className}`}
      onClick={() => toggleFavorite(contentId)}
      aria-pressed={saved}
      aria-label={t('{title} 저장', { title })}
    >
      <HeartIcon filled={saved} />
    </button>
  );
}
