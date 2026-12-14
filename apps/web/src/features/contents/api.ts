import { graphqlClient } from '@/lib/graphql';
import type { ContentCategory, EventStatus } from '@/gql/graphql';
import { ContentDocument, ContentsDocument } from './queries';

export const PAGE_SIZE = 12;

export type ContentsParams = {
  category: ContentCategory;
  q?: string | undefined;
  status?: EventStatus | undefined;
  offset?: number | undefined;
};

export async function fetchContents({
  category,
  q,
  status,
  offset = 0,
}: ContentsParams) {
  const data = await graphqlClient.request(ContentsDocument, {
    category,
    q: q || null,
    status: status ?? null,
    limit: PAGE_SIZE,
    offset,
  });
  return data.contents;
}

export async function fetchContent(id: number) {
  const data = await graphqlClient.request(ContentDocument, { id });
  return data.content;
}
