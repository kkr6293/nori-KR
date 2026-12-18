'use client';

import { useState } from 'react';
import * as styles from './CommentSection.css';

type Props = { name: string; pictureUrl: string | null };

// 댓글 작성자 프로필 사진(원형). 사진이 없거나 불러오지 못하면 이름 첫 글자를 보여 준다.
export function CommentAvatar({ name, pictureUrl }: Props) {
  const [failed, setFailed] = useState(false);

  if (pictureUrl && !failed) {
    return (
      // oxlint-disable-next-line nextjs/no-img-element -- 외부(Google) 프로필 사진이라 next/image를 쓰지 않는다.
      <img
        className={styles.avatar}
        src={pictureUrl}
        alt=""
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <span className={styles.avatarFallback} aria-hidden="true">
      {name.trim().slice(0, 1).toUpperCase()}
    </span>
  );
}
