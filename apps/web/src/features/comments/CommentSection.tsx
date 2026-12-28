import { fetchMe } from '@/features/auth/api';
import { getT } from '@/lib/i18n/server';
import { fetchComments } from './api';
import { CommentList } from './CommentList';
import * as styles from './CommentSection.css';

// 상세 페이지의 댓글 영역. 첫 페이지는 서버에서 받아 오고 이후 동작은 클라이언트에서 처리한다.
export async function CommentSection({ contentId }: { contentId: number }) {
  const t = await getT();
  let page;
  try {
    page = await fetchComments(contentId);
  } catch {
    return (
      <section className={styles.section}>
        <p className={styles.empty} role="alert">
          {t('댓글을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.')}
        </p>
      </section>
    );
  }

  // 로그인·로그아웃·탈퇴로 회원이 바뀌면 목록을 새로 만든다(작성자 전용 삭제 버튼, 탈퇴한 회원의 댓글 반영).
  const me = await fetchMe();

  return (
    <section className={styles.section}>
      <CommentList
        key={me?.id ?? 'visitor'}
        contentId={contentId}
        initialItems={page.items}
        initialTotal={page.totalCount}
        initialHasMore={page.hasMore}
        canPost={me !== null}
      />
    </section>
  );
}
