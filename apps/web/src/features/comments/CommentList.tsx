'use client';

import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import type { CommentsQuery } from '@/gql/graphql';
import { useReturnTo } from '@/features/auth/LoginLink';
import { useT } from '@/lib/i18n/client';
import {
  editComment,
  loadMoreComments,
  removeComment,
  submitComment,
} from './actions';
import { CommentAvatar } from './CommentAvatar';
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
  const t = useT();
  const [items, setItems] = useState(initialItems);
  const [total, setTotal] = useState(initialTotal);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<number | null>(null);
  // 수정 중인 댓글(한 번에 하나)과 그 입력값
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editDraft, setEditDraft] = useState('');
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

  const startEdit = (comment: CommentData) => {
    setError(null);
    setEditingId(comment.id);
    setEditDraft(comment.body);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setError(null);
  };

  const saveEdit = (comment: CommentData) => {
    if (!editDraft.trim()) return;
    setError(null);
    startTransition(async () => {
      const result = await editComment(comment.id, editDraft);
      if (!result.ok) return setError(result.error);
      setItems((prev) =>
        prev.map((c) => (c.id === comment.id ? result.data : c)),
      );
      setEditingId(null);
    });
  };

  const remove = (id: number) => {
    if (!window.confirm('이 댓글을 삭제할까요?')) return;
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
      <h2 className={styles.title}>{t('댓글 ({n})', { n: total })}</h2>

      {items.length === 0 ? (
        <p className={styles.empty}>{t('아직 댓글이 없습니다.')}</p>
      ) : (
        <ul className={styles.list}>
          {items.map((comment) => (
            <li key={comment.id} className={styles.item}>
              <div className={styles.head}>
                <div className={styles.authorRow}>
                  <CommentAvatar
                    name={comment.author.displayName}
                    pictureUrl={comment.author.pictureUrl ?? null}
                  />
                  <span className={styles.author}>
                    {comment.author.displayName}
                  </span>
                </div>
                {(comment.canEdit || comment.canDelete) &&
                  editingId !== comment.id && (
                    <details className={styles.menu}>
                      <summary
                        className={styles.menuButton}
                        aria-label={t('댓글 옵션')}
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
                        {comment.canEdit && (
                          <button
                            type="button"
                            className={styles.editButton}
                            onClick={() => startEdit(comment)}
                          >
                            {t('수정')}
                          </button>
                        )}
                        {comment.canDelete && (
                          <button
                            type="button"
                            className={styles.deleteButton}
                            onClick={() => remove(comment.id)}
                            disabled={pending && deletingId === comment.id}
                          >
                            {t('삭제')}
                          </button>
                        )}
                      </div>
                    </details>
                  )}
              </div>
              {editingId === comment.id ? (
                <div className={styles.editBox}>
                  <textarea
                    className={styles.editTextarea}
                    value={editDraft}
                    onChange={(e) => setEditDraft(e.target.value)}
                    maxLength={MAX_LENGTH}
                    aria-label={t('내 댓글 수정')}
                    disabled={pending}
                    // oxlint-disable-next-line jsx-a11y/no-autofocus -- 수정을 시작한 직후 바로 입력할 수 있게 한다.
                    autoFocus
                  />
                  <div className={styles.editActions}>
                    <span className={styles.hint}>
                      {editDraft.length}/{MAX_LENGTH}
                    </span>
                    <div className={styles.editButtons}>
                      <button
                        type="button"
                        className={styles.cancel}
                        onClick={cancelEdit}
                        disabled={pending}
                      >
                        {t('취소')}
                      </button>
                      <button
                        type="button"
                        className={styles.submit}
                        onClick={() => saveEdit(comment)}
                        disabled={
                          pending ||
                          !editDraft.trim() ||
                          editDraft.trim() === comment.body
                        }
                      >
                        {t('저장')}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <p className={styles.body}>{comment.body}</p>
              )}
              <p className={styles.foot}>
                <time dateTime={comment.createdAt}>
                  {dateFormatter
                    .format(new Date(comment.createdAt))
                    .replaceAll('-', '.')}
                </time>
                {comment.edited && (
                  <span className={styles.edited}>{t('(수정됨)')}</span>
                )}
              </p>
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
            {pending ? t('불러오는 중…') : t('더 보기')}
            <span className={moreArrow} aria-hidden />
          </button>
        </div>
      )}
      {error && (
        <p className={styles.error} role="alert">
          {t(error)}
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
              ? t('팁을 나누거나 질문해 보세요…')
              : t('댓글을 남기려면 로그인하세요')
          }
          aria-label={t('댓글 작성')}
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
              {t('등록')}
            </button>
          </div>
        )}
      </form>
    </>
  );
}
