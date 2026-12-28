import { graphqlClient } from '@/lib/graphql';
import { viewerHeaders } from '@/lib/viewer';
import { MyCommentsDocument } from './queries';

export async function fetchMyComments() {
  const data = await graphqlClient.request(
    MyCommentsDocument,
    undefined,
    await viewerHeaders(),
  );
  return data.myComments;
}
