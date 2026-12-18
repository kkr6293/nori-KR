'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import type { CommentsQuery } from '@/gql/graphql';
import { useReturnTo } from '@/features/auth/LoginLink';
import { loadMoreComments, removeComment, submitComment } from './actions';
import * as styles from './CommentSection.css';
import {
  button as moreButton,
  footer as moreFooter,
} from '@/features/contents/ContentList.css';
import { moreArrow } from '@/features/contents/FilterLayout.css';

type CommentData = CommentsQuery['comments']['items'][number];

const MAX_LENGTH = 500;

// 서버와 브라우저가 같은 결과를 내도록 시간대를 고정한다.
const dateFormatter = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  timeZone: 'Asia/Seoul',
});

type Props = {
  contentId: number;
  initialItems: CommentData[];
  initialTotal: number;
  initialHasMore: boolean;
  canPost: boolean;
};

export function CommentList({
  contentId,
  initialItems,
  initialTotal,
  initialHasMore,
  canPost,
}: Props) {
  const [items, setItems] = useState(initialItems);
  const [total, setTotal] = useState(initialTotal);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const router = useRouter();
  const returnTo = useReturnTo();
  // 로그인하지 않았으면 입력칸을 누르는 순간 로그인 화면으로 보낸다(로그인 뒤 이 화면으로 돌아온다).
  const goToLogin = () =>
    router.push(`/login?returnTo=${encodeURIComponent(returnTo)}`);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) return;
    setError(null);
    startTransition(async () => {
      const result = await submitComment(contentId, draft);
      if (!result.ok) return setError(result.error);
      setItems((prev) => [result.data, ...prev]);
      setTotal((n) => n + 1);
      setDraft('');
    });
  };

  const remove = (id: number) => {
    if (!window.confirm('Delete this comment?')) return;
    setError(null);
    setDeletingId(id);
    startTransition(async () => {
      const result = await removeComment(id);
      setDeletingId(null);
      if (!result.ok) return setError(result.error);
      setItems((prev) => prev.filter((c) => c.id !== id));
      setTotal((n) => Math.max(n - 1, 0));
    });
  };

  const loadMore = () => {
    setError(null);
    startTransition(async () => {
      const result = await loadMoreComments(contentId, items.length);
      if (!result.ok) return setError(result.error);
      setItems((prev) => [...prev, ...result.data.items]);
      setHasMore(result.data.hasMore);
    });
  };

  return (
    <>
      <h2 className={styles.title}>Comments ({total})</h2>

      {items.length === 0 ? (
        <p className={styles.empty}>No comments yet.</p>
      ) : (
        <ul className={styles.list}>
          {items.map((comment) => (
            <li key={comment.id} className={styles.item}>
              <div className={styles.head}>
                <span className={styles.author}>
                  {comment.author.displayName}
                </span>
                {comment.canDelete && (
                  <details className={styles.menu}>
                    <summary
                      className={styles.menuButton}
                      aria-label="Comment options"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        aria-hidden
                      >
                        <circle cx="5" cy="12" r="1.8" fill="currentColor" />
                        <circle cx="12" cy="12" r="1.8" fill="currentColor" />
                        <circle cx="19" cy="12" r="1.8" fill="currentColor" />
                      </svg>
                    </summary>
                    <div className={styles.menuPanel}>
                      <button
                        type="button"
                        className={styles.deleteButton}
                        onClick={() => remove(comment.id)}
                        disabled={pending && deletingId === comment.id}
                      >
                        Delete
                      </button>
                    </div>
                  </details>
                )}
              </div>
              <p className={styles.body}>{comment.body}</p>
              <time className={styles.foot} dateTime={comment.createdAt}>
                {dateFormatter
                  .format(new Date(comment.createdAt))
                  .replaceAll('-', '.')}
              </time>
            </li>
          ))}
        </ul>
      )}

      {hasMore && (
        <div className={moreFooter}>
          <button
            type="button"
            className={moreButton}
            onClick={loadMore}
            disabled={pending}
          >
            {pending ? 'Loading…' : 'Show more'}
            <span className={moreArrow} aria-hidden />
          </button>
        </div>
      )}
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <form className={styles.form} onSubmit={submit}>
        <textarea
          className={styles.textarea}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          maxLength={MAX_LENGTH}
          placeholder={
            canPost
              ? 'Share a tip or ask a question…'
              : 'Log in to leave a comment'
          }
          aria-label="Write a comment"
          readOnly={!canPost}
          disabled={pending}
          onFocus={canPost ? undefined : goToLogin}
          onClick={canPost ? undefined : goToLogin}
        />
        {canPost && (
          <div className={styles.formFooter}>
            <span className={styles.hint}>
              {draft.length}/{MAX_LENGTH}
            </span>
            <button
              type="submit"
              className={styles.submit}
              disabled={pending || !draft.trim()}
            >
              Post
            </button>
          </div>
        )}
      </form>
    </>
  );
}
