'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeftIcon } from '@/components/icons';
import * as styles from './BackButton.css';

type Props = { listPath: string; label: string };

// 이미지 왼쪽 위의 뒤로 가기 아이콘. 같은 사이트의 목록에서 들어왔으면 바로 전 화면(검색·필터·"Show more"로
// 늘린 상태 포함)으로 돌아가고, 주소로 바로 들어왔으면 목록 첫 화면으로 간다.
export function BackButton({ listPath, label }: Props) {
  const router = useRouter();

  const back = () => {
    const cameFromHere =
      document.referrer !== '' &&
      new URL(document.referrer).origin === window.location.origin &&
      window.history.length > 1;
    if (cameFromHere) router.back();
    else router.push(listPath);
  };

  return (
    <button
      type="button"
      className={styles.button}
      onClick={back}
      aria-label={label}
    >
      <ArrowLeftIcon />
    </button>
  );
}
