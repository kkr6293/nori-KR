'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useTransition } from 'react';
import { logout } from '@/features/auth/actions';
import { LoginLink } from '@/features/auth/LoginLink';
import { useT } from '@/lib/i18n/client';
import { buttonSecondary } from './ui.css';
import { UserIcon } from './icons';
import * as header from './Header.css';
import * as styles from './AccountMenu.css';

export type AccountMe = { displayName: string; pictureUrl: string | null };

// 헤더 오른쪽 계정 메뉴. 비로그인이면 로그인 화면으로 가는 아이콘, 로그인했으면 로그아웃 메뉴(AUTH-03, 탈퇴 버튼은 2026-12-18에 화면에서 뺌).
export function AccountMenu({ me }: { me: AccountMe | null }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();
  const wrapRef = useRef<HTMLDivElement>(null);

  // 바깥을 누르거나 Esc를 누르면 닫는다.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
  };

  const onLogout = () =>
    startTransition(async () => {
      await logout();
      close();
    });

  if (!me) {
    return (
      <LoginLink className={header.iconButton} aria-label={t('로그인')}>
        <UserIcon />
      </LoginLink>
    );
  }

  return (
    <div className={styles.wrap} ref={wrapRef}>
      <button
        type="button"
        className={header.iconButton}
        aria-label={t('계정 메뉴')}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
      >
        {me.pictureUrl ? (
          // oxlint-disable-next-line nextjs/no-img-element -- 외부(Google) 프로필 사진이라 next/image를 쓰지 않는다.
          <img
            className={styles.avatar}
            src={me.pictureUrl}
            alt=""
            referrerPolicy="no-referrer"
          />
        ) : (
          <span className={styles.avatarFallback} aria-hidden="true">
            {me.displayName.slice(0, 1).toUpperCase()}
          </span>
        )}
      </button>

      {open && (
        <section className={styles.panel} aria-label={t('계정')}>
          {me ? (
            <>
              <div className={styles.profile}>
                <span className={styles.name}>{me.displayName}</span>
              </div>
              <div className={styles.actions}>
                <Link
                  href="/mypage"
                  className={buttonSecondary}
                  onClick={close}
                >
                  {t('마이페이지')}
                </Link>
                <button
                  type="button"
                  className={buttonSecondary}
                  onClick={onLogout}
                  disabled={pending}
                >
                  {t('로그아웃')}
                </button>
              </div>
            </>
          ) : null}
        </section>
      )}
    </div>
  );
}
