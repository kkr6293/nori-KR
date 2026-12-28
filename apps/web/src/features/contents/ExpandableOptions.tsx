'use client';

import { useState, type ReactNode } from 'react';
import { useT } from '@/lib/i18n/client';
import * as styles from './FilterLayout.css';

type Props = {
  // 처음부터 보이는 선택지와, "Show more"를 눌러야 보이는 선택지
  visible: ReactNode[];
  hidden: ReactNode[];
  // 숨겨진 선택지 중에 이미 고른 것이 있으면 처음부터 펼쳐 둔다.
  hasSelectedHidden: boolean;
};

export function ExpandableOptions({
  visible,
  hidden,
  hasSelectedHidden,
}: Props) {
  const t = useT();
  const [open, setOpen] = useState(hasSelectedHidden);

  return (
    <>
      <ul className={styles.options}>
        {visible}
        {open && hidden}
      </ul>
      {hidden.length > 0 && (
        <button
          type="button"
          className={styles.moreButton}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? t('접기') : t('더 보기')}
          <span
            className={open ? styles.moreArrowOpen : styles.moreArrow}
            aria-hidden
          />
        </button>
      )}
    </>
  );
}
