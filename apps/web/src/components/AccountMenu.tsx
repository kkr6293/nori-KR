'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import { useSearchParams } from 'next/navigation';
import { deleteMyAccount, logout } from '@/features/auth/actions';
import { LoginLink, PUBLIC_PROFILE_NOTICE } from '@/features/auth/LoginLink';
import { buttonPrimary, buttonSecondary } from './ui.css';
import { UserIcon } from './icons';
import * as header from './Header.css';
import * as styles from './AccountMenu.css';

export type AccountMe = { displayName: string; pictureUrl: string | null };

// 헤더 오른쪽 계정 메뉴. 비로그인이면 Google 로그인, 로그인했으면 로그아웃·탈퇴(AUTH-01, 03, 04).
export function AccountMenu({ me }: { me: AccountMe | null }) {
  const loginResult = useSearchParams().get('login');
  const [open, setOpen] = useState(loginResult !== null);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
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
    setConfirming(false);
    setError(null);
  };

  const onLogout = () =>
    startTransition(async () => {
      await logout();
      close();
    });

  const onDelete = () =>
    startTransition(async () => {
      const result = await deleteMyAccount();
      if (!result.ok) return setError(result.error);
      close();
    });

  return (
    <div className={styles.wrap} ref={wrapRef}>
      <button
        type="button"
        className={header.iconButton}
        aria-label={me ? 'Account menu' : 'Log in'}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
      >
        {me ? (
          me.pictureUrl ? (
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
          )
        ) : (
          <UserIcon />
        )}
      </button>

      {open && (
        <section className={styles.panel} aria-label="Account">
          {me ? (
            <>
              <div className={styles.profile}>
                <span className={styles.name}>{me.displayName}</span>
              </div>
              {confirming ? (
                <>
                  <p className={styles.notice}>
                    This permanently deletes your account, your personal
                    information and all of your comments. This cannot be undone.
                  </p>
                  {error && (
                    <p className={styles.error} role="alert">
                      {error}
                    </p>
                  )}
                  <div className={styles.confirmRow}>
                    <button
                      type="button"
                      className={`${buttonSecondary} ${styles.grow}`}
                      onClick={() => {
                        setConfirming(false);
                        setError(null);
                      }}
                      disabled={pending}
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      className={`${buttonPrimary} ${styles.grow}`}
                      onClick={onDelete}
                      disabled={pending}
                    >
                      Delete
                    </button>
                  </div>
                </>
              ) : (
                <div className={styles.actions}>
                  <button
                    type="button"
                    className={buttonSecondary}
                    onClick={onLogout}
                    disabled={pending}
                  >
                    Log out
                  </button>
                  <button
                    type="button"
                    className={`${buttonSecondary} ${styles.danger}`}
                    onClick={() => setConfirming(true)}
                    disabled={pending}
                  >
                    Delete account
                  </button>
                </div>
              )}
            </>
          ) : (
            <>
              <h2 className={styles.panelTitle}>Log in to Nori</h2>
              {loginResult === 'failed' && (
                <p className={styles.error} role="alert">
                  Login failed. Please try again.
                </p>
              )}
              {loginResult === 'unavailable' && (
                <p className={styles.error} role="alert">
                  Login is not available right now.
                </p>
              )}
              <LoginLink className={buttonPrimary}>
                Continue with Google
              </LoginLink>
              <p className={styles.notice}>{PUBLIC_PROFILE_NOTICE}</p>
            </>
          )}
        </section>
      )}
    </div>
  );
}
