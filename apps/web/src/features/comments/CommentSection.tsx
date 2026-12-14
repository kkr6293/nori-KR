import { hasViewer } from '@/lib/viewer';
import { fetchComments } from './api';
import { CommentList } from './CommentList';
import * as styles from './CommentSection.css';

// 상세 페이지의 댓글 영역. 첫 페이지는 서버에서 받아 오고 이후 동작은 클라이언트에서 처리한다.
export async function CommentSection({ contentId }: { contentId: number }) {
  let page;
  try {
    page = await fetchComments(contentId);
  } catch {
    return (
      <section className={styles.section}>
        <p className={styles.empty} role="alert">
          Could not load comments. Please try again in a moment.
        </p>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <CommentList
        contentId={contentId}
        initialItems={page.items}
        initialTotal={page.totalCount}
        initialHasMore={page.hasMore}
        canPost={hasViewer()}
      />
    </section>
  );
}
