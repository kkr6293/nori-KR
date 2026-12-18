'use server';

import { fetchMe } from '@/features/auth/api';
import {
  createComment,
  deleteComment,
  errorMessage,
  fetchComments,
  updateComment,
} from './api';

type Result<T> = { ok: true; data: T } | { ok: false; error: string };

const isId = (n: unknown): n is number =>
  typeof n === 'number' && Number.isInteger(n) && n > 0 && n < 2 ** 31;

// Server Action은 누구나 호출할 수 있으므로 입력값을 다시 검증한다.
// 권한(로그인·작성자·관리자)은 API가 최종 판단한다.
export async function loadMoreComments(
  contentId: number,
  offset: number,
): Promise<Result<Awaited<ReturnType<typeof fetchComments>>>> {
  if (!isId(contentId) || !Number.isInteger(offset) || offset < 0) {
    return { ok: false, error: 'Invalid request.' };
  }
  try {
    return { ok: true, data: await fetchComments(contentId, offset) };
  } catch (e) {
    return { ok: false, error: errorMessage(e) };
  }
}

export async function submitComment(
  contentId: number,
  body: string,
): Promise<Result<Awaited<ReturnType<typeof createComment>>>> {
  if (!isId(contentId) || typeof body !== 'string') {
    return { ok: false, error: 'Invalid request.' };
  }
  if (!(await fetchMe()))
    return { ok: false, error: 'Please log in to comment.' };
  try {
    return { ok: true, data: await createComment(contentId, body) };
  } catch (e) {
    return { ok: false, error: errorMessage(e) };
  }
}

export async function editComment(
  id: number,
  body: string,
): Promise<Result<Awaited<ReturnType<typeof updateComment>>>> {
  if (!isId(id) || typeof body !== 'string') {
    return { ok: false, error: 'Invalid request.' };
  }
  try {
    return { ok: true, data: await updateComment(id, body) };
  } catch (e) {
    return { ok: false, error: errorMessage(e) };
  }
}

export async function removeComment(id: number): Promise<Result<null>> {
  if (!isId(id)) return { ok: false, error: 'Invalid request.' };
  try {
    await deleteComment(id);
    return { ok: true, data: null };
  } catch (e) {
    return { ok: false, error: errorMessage(e) };
  }
}
