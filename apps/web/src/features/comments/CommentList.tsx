'use client';

import { useState, useTransition } from 'react';
import type { CommentsQuery } from '@/gql/graphql';
import { LoginLink } from '@/features/auth/LoginLink';
import { PUBLIC_PROFILE_NOTICE } from '@/features/auth/public-notice';
import { loadMoreComments, removeComment, submitComment } from './actions';
import * as styles from './CommentSection.css';

type CommentData = CommentsQuery['comments']['items'][number];

const MAX_LENGTH = 500;

// 서버와 브라우저가 같은 결과를 내도록 시간대를 고정한다.
const dateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeStyle: 'short',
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
          disabled={!canPost || pending}
        />
        <div className={styles.formFooter}>
          <span className={styles.hint}>
            {canPost ? (
              `${draft.length}/${MAX_LENGTH}`
            ) : (
              <>
                Only logged-in members can comment.{' '}
                <LoginLink className={styles.loginLink}>
                  Log in with Google
                </LoginLink>
                <span className={styles.loginNotice}>
                  {PUBLIC_PROFILE_NOTICE}
                </span>
              </>
            )}
          </span>
          <button
            type="submit"
            className={styles.submit}
            disabled={!canPost || pending || !draft.trim()}
          >
            Post
          </button>
        </div>
      </form>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      {items.length === 0 ? (
        <p className={styles.empty}>No comments yet.</p>
      ) : (
        <ul className={styles.list}>
          {items.map((comment) => (
            <li key={comment.id} className={styles.item}>
              <div className={styles.avatar} aria-hidden>
                {comment.author.pictureUrl ? (
                  // oxlint-disable-next-line nextjs/no-img-element
                  <img
                    src={comment.author.pictureUrl}
                    alt=""
                    className={styles.avatarImage}
                  />
                ) : (
                  comment.author.displayName.slice(0, 1).toUpperCase()
                )}
              </div>
              <div className={styles.content}>
                <div className={styles.meta}>
                  <span className={styles.author}>
                    {comment.author.displayName}
                  </span>
                  <time className={styles.date} dateTime={comment.createdAt}>
                    {dateFormatter.format(new Date(comment.createdAt))}
                  </time>
                  {comment.canDelete && (
                    <button
                      type="button"
                      className={styles.deleteButton}
                      onClick={() => remove(comment.id)}
                      disabled={pending && deletingId === comment.id}
                    >
                      Delete
                    </button>
                  )}
                </div>
                <p className={styles.body}>{comment.body}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {hasMore && (
        <button
          type="button"
          className={styles.more}
          onClick={loadMore}
          disabled={pending}
        >
          {pending ? 'Loading…' : 'Show more comments'}
        </button>
      )}
    </>
  );
}
