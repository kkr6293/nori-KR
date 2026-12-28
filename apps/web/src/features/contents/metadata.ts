import { contentPath } from '@/lib/content-path';
import type { Metadata } from 'next';
import { cacheLife } from 'next/cache';
import type { ContentCategory } from '@/gql/graphql';
import { createT, type Lang } from '@/lib/i18n/core';
import { fetchContent } from './api';
import { pickText } from './format';

const DESCRIPTION_LENGTH = 160;

// 검색 결과·공유 미리보기에 쓸 짧은 소개: 줄바꿈을 공백으로 바꾸고 160자 안에서 문장 끝이나 단어 끝에서 자른다.
export function toDescription(text: string | null | undefined): string | null {
  const flat = text?.replace(/\s+/g, ' ').trim();
  if (!flat) return null;
  if (flat.length <= DESCRIPTION_LENGTH) return flat;
  const cut = flat.slice(0, DESCRIPTION_LENGTH);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf(' '));
  return `${cut.slice(0, stop > 60 ? stop : DESCRIPTION_LENGTH).replace(/[,.;:]$/, '')}…`;
}

// 상세 화면의 제목·소개·대표 이미지. 외부 데이터라 잠시 기억해 둔다(요청마다 API를 또 부르지 않게).
// 없는 ID·다른 카테고리·사라진(비공개) 콘텐츠는 검색에 올리지 않는다(noindex).
export async function contentMetadata(
  category: ContentCategory,
  rawId: string,
  lang: Lang,
): Promise<Metadata> {
  'use cache';
  cacheLife('minutes');

  const hidden: Metadata = {
    title: createT(lang)('제공되지 않음'),
    robots: { index: false, follow: false },
  };
  if (!/^\d{1,9}$/.test(rawId)) return hidden;

  let content;
  try {
    content = await fetchContent(Number(rawId));
  } catch {
    return hidden;
  }
  if (!content || content.category !== category) return hidden;

  const title = pickText(content.titleEn, content.titleKo, lang) ?? 'Nori';
  const description =
    toDescription(pickText(content.overviewEn, content.overviewKo, lang)) ??
    undefined;
  const images = content.imageUrl ? [content.imageUrl] : undefined;
  const path = contentPath(category, content.id);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, images, url: path },
    twitter: { title, description, images },
  };
}
