import {
  BadRequestException,
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { db } from '#prisma/db.js';
import type { Viewer } from '../auth/auth.service.js';
import type { Comment, CommentPage } from './comment.model.js';
import {
  canDeleteComment,
  canEditComment,
  clampCommentPaging,
  commentBodySchema,
  isEditedComment,
} from './comment-rules.js';
import { AuthService } from '../auth/auth.service.js';

type CommentRow = {
  id: number;
  userId: number;
  body: string;
  createdAt: Date;
  updatedAt: Date;
};

@Injectable()
export class CommentsService {
  constructor(@Inject(AuthService) private readonly auth: AuthService) {}

  // 비로그인도 조회할 수 있다. 비공개·없는 콘텐츠의 댓글은 빈 목록이다.
  async list(
    contentId: number,
    limit: number | null | undefined,
    offset: number | null | undefined,
    viewer: Viewer | null,
  ): Promise<CommentPage> {
    const paging = clampCommentPaging(limit, offset);
    if (!(await this.isPublicContent(contentId))) {
      return { items: [], totalCount: 0, hasMore: false };
    }

    const base = db.orm.public.Comment.where({ contentId });
    const [{ total }, rows] = await Promise.all([
      base.aggregate((a) => ({ total: a.count() })),
      base
        .include('user')
        .orderBy([(c) => c.createdAt.desc(), (c) => c.id.desc()])
        .limit(paging.limit)
        .offset(paging.offset)
        .all(),
    ]);

    const items = rows.map((row) =>
      this.toComment(
        row,
        {
          displayName: row.user?.displayName ?? '(deleted user)',
          pictureUrl: row.user?.pictureUrl ?? null,
        },
        viewer,
      ),
    );
    return {
      items,
      totalCount: total,
      hasMore: paging.offset + items.length < total,
    };
  }

  async create(
    contentId: number,
    rawBody: string,
    viewer: Viewer,
  ): Promise<Comment> {
    const parsed = commentBodySchema.safeParse(rawBody);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues[0]?.message);
    }
    if (!(await this.isPublicContent(contentId))) {
      throw new NotFoundException('콘텐츠를 찾을 수 없습니다.');
    }

    const row = await db.orm.public.Comment.create({
      contentId,
      userId: viewer.id,
      body: parsed.data,
    });
    return this.toComment(row, viewer, viewer);
  }

  // 본인 댓글만 고칠 수 있다. 내용이 그대로면 수정으로 치지 않는다("(edited)"가 붙지 않는다).
  async update(id: number, rawBody: string, viewer: Viewer): Promise<Comment> {
    const parsed = commentBodySchema.safeParse(rawBody);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues[0]?.message);
    }
    const comment = await db.orm.public.Comment.first({ id });
    if (!comment) throw new NotFoundException('댓글을 찾을 수 없습니다.');
    if (!canEditComment(comment, viewer)) {
      throw new ForbiddenException('이 댓글을 수정할 권한이 없습니다.');
    }
    if (comment.body === parsed.data) {
      return this.toComment(comment, viewer, viewer);
    }

    const updated = await db.orm.public.Comment.where({ id }).update({
      body: parsed.data,
      updatedAt: new Date(),
    });
    if (!updated) throw new NotFoundException('댓글을 찾을 수 없습니다.');
    return this.toComment(updated, viewer, viewer);
  }

  async remove(id: number, viewer: Viewer): Promise<boolean> {
    const comment = await db.orm.public.Comment.first({ id });
    if (!comment) throw new NotFoundException('댓글을 찾을 수 없습니다.');
    if (!canDeleteComment(comment, viewer)) {
      throw new ForbiddenException('이 댓글을 삭제할 권한이 없습니다.');
    }
    await db.orm.public.Comment.where({ id }).delete();
    return true;
  }

  private async isPublicContent(contentId: number): Promise<boolean> {
    const content = await db.orm.public.Content.first({ id: contentId });
    return Boolean(content?.isPublic);
  }

  private toComment(
    row: CommentRow,
    author: { displayName: string; pictureUrl: string | null },
    viewer: Viewer | null,
  ): Comment {
    return {
      id: row.id,
      body: row.body,
      createdAt: row.createdAt.toISOString(),
      author: {
        displayName: author.displayName,
        pictureUrl: author.pictureUrl,
      },
      canDelete: canDeleteComment(row, viewer),
      canEdit: canEditComment(row, viewer),
      edited: isEditedComment(row.createdAt, row.updatedAt),
    };
  }
}
