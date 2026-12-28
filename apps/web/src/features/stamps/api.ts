import { graphqlClient } from '@/lib/graphql';
import { viewerHeaders } from '@/lib/viewer';
import { MyStampsDocument } from './queries';

export async function fetchMyStamps(contentId?: number) {
  const data = await graphqlClient.request(
    MyStampsDocument,
    { contentId: contentId ?? null },
    await viewerHeaders(),
  );
  return data.myStamps;
}
