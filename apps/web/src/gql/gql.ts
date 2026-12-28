/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query Me {\n    me {\n      id\n      displayName\n      pictureUrl\n      isAdmin\n      renewedToken\n    }\n  }\n": typeof types.MeDocument,
    "\n  mutation LoginWithGoogle($code: String!, $redirectUri: String!) {\n    loginWithGoogle(code: $code, redirectUri: $redirectUri) {\n      token\n    }\n  }\n": typeof types.LoginWithGoogleDocument,
    "\n  mutation DeleteAccount {\n    deleteAccount\n  }\n": typeof types.DeleteAccountDocument,
    "\n  query Comments($contentId: Int!, $limit: Int, $offset: Int) {\n    comments(contentId: $contentId, limit: $limit, offset: $offset) {\n      totalCount\n      hasMore\n      items {\n        id\n        body\n        createdAt\n        canDelete\n        canEdit\n        edited\n        author {\n          displayName\n          pictureUrl\n        }\n      }\n    }\n  }\n": typeof types.CommentsDocument,
    "\n  mutation CreateComment($contentId: Int!, $body: String!) {\n    createComment(contentId: $contentId, body: $body) {\n      id\n      body\n      createdAt\n      canDelete\n      canEdit\n      edited\n      author {\n        displayName\n        pictureUrl\n      }\n    }\n  }\n": typeof types.CreateCommentDocument,
    "\n  mutation DeleteComment($id: Int!) {\n    deleteComment(id: $id)\n  }\n": typeof types.DeleteCommentDocument,
    "\n  mutation UpdateComment($id: Int!, $body: String!) {\n    updateComment(id: $id, body: $body) {\n      id\n      body\n      createdAt\n      canDelete\n      canEdit\n      edited\n      author {\n        displayName\n        pictureUrl\n      }\n    }\n  }\n": typeof types.UpdateCommentDocument,
    "\n  query RecentComments($limit: Int) {\n    recentComments(limit: $limit) {\n      id\n      body\n      contentId\n      contentCategory\n      contentTitleKo\n      contentTitleEn\n      author {\n        displayName\n        pictureUrl\n      }\n    }\n  }\n": typeof types.RecentCommentsDocument,
    "\n  query Contents(\n    $category: ContentCategory!\n    $q: String\n    $status: EventStatus\n    $regions: [String!]\n    $from: String\n    $to: String\n    $limit: Int\n    $offset: Int\n  ) {\n    contents(\n      category: $category\n      q: $q\n      status: $status\n      regions: $regions\n      from: $from\n      to: $to\n      limit: $limit\n      offset: $offset\n    ) {\n      totalCount\n      hasMore\n      items {\n        id\n        category\n        titleKo\n        titleEn\n        regionKo\n        regionEn\n        addressKo\n        addressEn\n        imageUrl\n        startDate\n        endDate\n        status\n      }\n    }\n  }\n": typeof types.ContentsDocument,
    "\n  query Content($id: Int!) {\n    content(id: $id) {\n      id\n      category\n      titleKo\n      titleEn\n      overviewKo\n      overviewEn\n      addressKo\n      addressEn\n      homepage\n      useTimeKo\n      useFeeKo\n      restDateKo\n      regionKo\n      regionEn\n      imageUrl\n      latitude\n      longitude\n      startDate\n      endDate\n      status\n    }\n  }\n": typeof types.ContentDocument,
    "\n  query ContentImages($id: Int!) {\n    contentImages(id: $id) {\n      url\n      kogl\n    }\n  }\n": typeof types.ContentImagesDocument,
    "\n  query ContentRemoved($id: Int!, $category: ContentCategory!) {\n    contentRemoved(id: $id, category: $category)\n  }\n": typeof types.ContentRemovedDocument,
    "\n  query RegionCounts(\n    $category: ContentCategory!\n    $q: String\n    $status: EventStatus\n    $from: String\n    $to: String\n  ) {\n    contentRegionCounts(\n      category: $category\n      q: $q\n      status: $status\n      from: $from\n      to: $to\n    ) {\n      region\n      count\n    }\n  }\n": typeof types.RegionCountsDocument,
    "\n  query NearbyContents($id: Int!) {\n    nearbyContents(id: $id, limit: 12) {\n      distanceKm\n      content {\n        id\n        category\n        titleKo\n        titleEn\n        regionKo\n        regionEn\n        addressKo\n        addressEn\n        imageUrl\n        startDate\n        endDate\n        status\n      }\n    }\n  }\n": typeof types.NearbyContentsDocument,
    "\n  query OngoingEventSpots($limit: Int, $offset: Int) {\n    contents(category: EVENT, status: ONGOING, limit: $limit, offset: $offset) {\n      hasMore\n      items {\n        id\n        titleKo\n        titleEn\n        regionKo\n        latitude\n        longitude\n      }\n    }\n  }\n": typeof types.OngoingEventSpotsDocument,
    "\n  query MyComments {\n    myComments {\n      totalCount\n      items {\n        id\n        body\n        createdAt\n        contentId\n        contentCategory\n        contentTitleKo\n        contentTitleEn\n      }\n    }\n  }\n": typeof types.MyCommentsDocument,
    "\n  query MyStamps($contentId: Int) {\n    myStamps(contentId: $contentId) {\n      contentId\n      category\n      titleKo\n      titleEn\n      regionKo\n      isPublic\n      createdAt\n    }\n  }\n": typeof types.MyStampsDocument,
    "\n  mutation CollectStamp($contentId: Int!, $latitude: Float, $longitude: Float) {\n    collectStamp(\n      contentId: $contentId\n      latitude: $latitude\n      longitude: $longitude\n    ) {\n      contentId\n    }\n  }\n": typeof types.CollectStampDocument,
    "\n  query Health {\n    health\n  }\n": typeof types.HealthDocument,
};
const documents: Documents = {
    "\n  query Me {\n    me {\n      id\n      displayName\n      pictureUrl\n      isAdmin\n      renewedToken\n    }\n  }\n": types.MeDocument,
    "\n  mutation LoginWithGoogle($code: String!, $redirectUri: String!) {\n    loginWithGoogle(code: $code, redirectUri: $redirectUri) {\n      token\n    }\n  }\n": types.LoginWithGoogleDocument,
    "\n  mutation DeleteAccount {\n    deleteAccount\n  }\n": types.DeleteAccountDocument,
    "\n  query Comments($contentId: Int!, $limit: Int, $offset: Int) {\n    comments(contentId: $contentId, limit: $limit, offset: $offset) {\n      totalCount\n      hasMore\n      items {\n        id\n        body\n        createdAt\n        canDelete\n        canEdit\n        edited\n        author {\n          displayName\n          pictureUrl\n        }\n      }\n    }\n  }\n": types.CommentsDocument,
    "\n  mutation CreateComment($contentId: Int!, $body: String!) {\n    createComment(contentId: $contentId, body: $body) {\n      id\n      body\n      createdAt\n      canDelete\n      canEdit\n      edited\n      author {\n        displayName\n        pictureUrl\n      }\n    }\n  }\n": types.CreateCommentDocument,
    "\n  mutation DeleteComment($id: Int!) {\n    deleteComment(id: $id)\n  }\n": types.DeleteCommentDocument,
    "\n  mutation UpdateComment($id: Int!, $body: String!) {\n    updateComment(id: $id, body: $body) {\n      id\n      body\n      createdAt\n      canDelete\n      canEdit\n      edited\n      author {\n        displayName\n        pictureUrl\n      }\n    }\n  }\n": types.UpdateCommentDocument,
    "\n  query RecentComments($limit: Int) {\n    recentComments(limit: $limit) {\n      id\n      body\n      contentId\n      contentCategory\n      contentTitleKo\n      contentTitleEn\n      author {\n        displayName\n        pictureUrl\n      }\n    }\n  }\n": types.RecentCommentsDocument,
    "\n  query Contents(\n    $category: ContentCategory!\n    $q: String\n    $status: EventStatus\n    $regions: [String!]\n    $from: String\n    $to: String\n    $limit: Int\n    $offset: Int\n  ) {\n    contents(\n      category: $category\n      q: $q\n      status: $status\n      regions: $regions\n      from: $from\n      to: $to\n      limit: $limit\n      offset: $offset\n    ) {\n      totalCount\n      hasMore\n      items {\n        id\n        category\n        titleKo\n        titleEn\n        regionKo\n        regionEn\n        addressKo\n        addressEn\n        imageUrl\n        startDate\n        endDate\n        status\n      }\n    }\n  }\n": types.ContentsDocument,
    "\n  query Content($id: Int!) {\n    content(id: $id) {\n      id\n      category\n      titleKo\n      titleEn\n      overviewKo\n      overviewEn\n      addressKo\n      addressEn\n      homepage\n      useTimeKo\n      useFeeKo\n      restDateKo\n      regionKo\n      regionEn\n      imageUrl\n      latitude\n      longitude\n      startDate\n      endDate\n      status\n    }\n  }\n": types.ContentDocument,
    "\n  query ContentImages($id: Int!) {\n    contentImages(id: $id) {\n      url\n      kogl\n    }\n  }\n": types.ContentImagesDocument,
    "\n  query ContentRemoved($id: Int!, $category: ContentCategory!) {\n    contentRemoved(id: $id, category: $category)\n  }\n": types.ContentRemovedDocument,
    "\n  query RegionCounts(\n    $category: ContentCategory!\n    $q: String\n    $status: EventStatus\n    $from: String\n    $to: String\n  ) {\n    contentRegionCounts(\n      category: $category\n      q: $q\n      status: $status\n      from: $from\n      to: $to\n    ) {\n      region\n      count\n    }\n  }\n": types.RegionCountsDocument,
    "\n  query NearbyContents($id: Int!) {\n    nearbyContents(id: $id, limit: 12) {\n      distanceKm\n      content {\n        id\n        category\n        titleKo\n        titleEn\n        regionKo\n        regionEn\n        addressKo\n        addressEn\n        imageUrl\n        startDate\n        endDate\n        status\n      }\n    }\n  }\n": types.NearbyContentsDocument,
    "\n  query OngoingEventSpots($limit: Int, $offset: Int) {\n    contents(category: EVENT, status: ONGOING, limit: $limit, offset: $offset) {\n      hasMore\n      items {\n        id\n        titleKo\n        titleEn\n        regionKo\n        latitude\n        longitude\n      }\n    }\n  }\n": types.OngoingEventSpotsDocument,
    "\n  query MyComments {\n    myComments {\n      totalCount\n      items {\n        id\n        body\n        createdAt\n        contentId\n        contentCategory\n        contentTitleKo\n        contentTitleEn\n      }\n    }\n  }\n": types.MyCommentsDocument,
    "\n  query MyStamps($contentId: Int) {\n    myStamps(contentId: $contentId) {\n      contentId\n      category\n      titleKo\n      titleEn\n      regionKo\n      isPublic\n      createdAt\n    }\n  }\n": types.MyStampsDocument,
    "\n  mutation CollectStamp($contentId: Int!, $latitude: Float, $longitude: Float) {\n    collectStamp(\n      contentId: $contentId\n      latitude: $latitude\n      longitude: $longitude\n    ) {\n      contentId\n    }\n  }\n": types.CollectStampDocument,
    "\n  query Health {\n    health\n  }\n": types.HealthDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Me {\n    me {\n      id\n      displayName\n      pictureUrl\n      isAdmin\n      renewedToken\n    }\n  }\n"): (typeof documents)["\n  query Me {\n    me {\n      id\n      displayName\n      pictureUrl\n      isAdmin\n      renewedToken\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation LoginWithGoogle($code: String!, $redirectUri: String!) {\n    loginWithGoogle(code: $code, redirectUri: $redirectUri) {\n      token\n    }\n  }\n"): (typeof documents)["\n  mutation LoginWithGoogle($code: String!, $redirectUri: String!) {\n    loginWithGoogle(code: $code, redirectUri: $redirectUri) {\n      token\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteAccount {\n    deleteAccount\n  }\n"): (typeof documents)["\n  mutation DeleteAccount {\n    deleteAccount\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Comments($contentId: Int!, $limit: Int, $offset: Int) {\n    comments(contentId: $contentId, limit: $limit, offset: $offset) {\n      totalCount\n      hasMore\n      items {\n        id\n        body\n        createdAt\n        canDelete\n        canEdit\n        edited\n        author {\n          displayName\n          pictureUrl\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query Comments($contentId: Int!, $limit: Int, $offset: Int) {\n    comments(contentId: $contentId, limit: $limit, offset: $offset) {\n      totalCount\n      hasMore\n      items {\n        id\n        body\n        createdAt\n        canDelete\n        canEdit\n        edited\n        author {\n          displayName\n          pictureUrl\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreateComment($contentId: Int!, $body: String!) {\n    createComment(contentId: $contentId, body: $body) {\n      id\n      body\n      createdAt\n      canDelete\n      canEdit\n      edited\n      author {\n        displayName\n        pictureUrl\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation CreateComment($contentId: Int!, $body: String!) {\n    createComment(contentId: $contentId, body: $body) {\n      id\n      body\n      createdAt\n      canDelete\n      canEdit\n      edited\n      author {\n        displayName\n        pictureUrl\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation DeleteComment($id: Int!) {\n    deleteComment(id: $id)\n  }\n"): (typeof documents)["\n  mutation DeleteComment($id: Int!) {\n    deleteComment(id: $id)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation UpdateComment($id: Int!, $body: String!) {\n    updateComment(id: $id, body: $body) {\n      id\n      body\n      createdAt\n      canDelete\n      canEdit\n      edited\n      author {\n        displayName\n        pictureUrl\n      }\n    }\n  }\n"): (typeof documents)["\n  mutation UpdateComment($id: Int!, $body: String!) {\n    updateComment(id: $id, body: $body) {\n      id\n      body\n      createdAt\n      canDelete\n      canEdit\n      edited\n      author {\n        displayName\n        pictureUrl\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query RecentComments($limit: Int) {\n    recentComments(limit: $limit) {\n      id\n      body\n      contentId\n      contentCategory\n      contentTitleKo\n      contentTitleEn\n      author {\n        displayName\n        pictureUrl\n      }\n    }\n  }\n"): (typeof documents)["\n  query RecentComments($limit: Int) {\n    recentComments(limit: $limit) {\n      id\n      body\n      contentId\n      contentCategory\n      contentTitleKo\n      contentTitleEn\n      author {\n        displayName\n        pictureUrl\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Contents(\n    $category: ContentCategory!\n    $q: String\n    $status: EventStatus\n    $regions: [String!]\n    $from: String\n    $to: String\n    $limit: Int\n    $offset: Int\n  ) {\n    contents(\n      category: $category\n      q: $q\n      status: $status\n      regions: $regions\n      from: $from\n      to: $to\n      limit: $limit\n      offset: $offset\n    ) {\n      totalCount\n      hasMore\n      items {\n        id\n        category\n        titleKo\n        titleEn\n        regionKo\n        regionEn\n        addressKo\n        addressEn\n        imageUrl\n        startDate\n        endDate\n        status\n      }\n    }\n  }\n"): (typeof documents)["\n  query Contents(\n    $category: ContentCategory!\n    $q: String\n    $status: EventStatus\n    $regions: [String!]\n    $from: String\n    $to: String\n    $limit: Int\n    $offset: Int\n  ) {\n    contents(\n      category: $category\n      q: $q\n      status: $status\n      regions: $regions\n      from: $from\n      to: $to\n      limit: $limit\n      offset: $offset\n    ) {\n      totalCount\n      hasMore\n      items {\n        id\n        category\n        titleKo\n        titleEn\n        regionKo\n        regionEn\n        addressKo\n        addressEn\n        imageUrl\n        startDate\n        endDate\n        status\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Content($id: Int!) {\n    content(id: $id) {\n      id\n      category\n      titleKo\n      titleEn\n      overviewKo\n      overviewEn\n      addressKo\n      addressEn\n      homepage\n      useTimeKo\n      useFeeKo\n      restDateKo\n      regionKo\n      regionEn\n      imageUrl\n      latitude\n      longitude\n      startDate\n      endDate\n      status\n    }\n  }\n"): (typeof documents)["\n  query Content($id: Int!) {\n    content(id: $id) {\n      id\n      category\n      titleKo\n      titleEn\n      overviewKo\n      overviewEn\n      addressKo\n      addressEn\n      homepage\n      useTimeKo\n      useFeeKo\n      restDateKo\n      regionKo\n      regionEn\n      imageUrl\n      latitude\n      longitude\n      startDate\n      endDate\n      status\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ContentImages($id: Int!) {\n    contentImages(id: $id) {\n      url\n      kogl\n    }\n  }\n"): (typeof documents)["\n  query ContentImages($id: Int!) {\n    contentImages(id: $id) {\n      url\n      kogl\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ContentRemoved($id: Int!, $category: ContentCategory!) {\n    contentRemoved(id: $id, category: $category)\n  }\n"): (typeof documents)["\n  query ContentRemoved($id: Int!, $category: ContentCategory!) {\n    contentRemoved(id: $id, category: $category)\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query RegionCounts(\n    $category: ContentCategory!\n    $q: String\n    $status: EventStatus\n    $from: String\n    $to: String\n  ) {\n    contentRegionCounts(\n      category: $category\n      q: $q\n      status: $status\n      from: $from\n      to: $to\n    ) {\n      region\n      count\n    }\n  }\n"): (typeof documents)["\n  query RegionCounts(\n    $category: ContentCategory!\n    $q: String\n    $status: EventStatus\n    $from: String\n    $to: String\n  ) {\n    contentRegionCounts(\n      category: $category\n      q: $q\n      status: $status\n      from: $from\n      to: $to\n    ) {\n      region\n      count\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query NearbyContents($id: Int!) {\n    nearbyContents(id: $id, limit: 12) {\n      distanceKm\n      content {\n        id\n        category\n        titleKo\n        titleEn\n        regionKo\n        regionEn\n        addressKo\n        addressEn\n        imageUrl\n        startDate\n        endDate\n        status\n      }\n    }\n  }\n"): (typeof documents)["\n  query NearbyContents($id: Int!) {\n    nearbyContents(id: $id, limit: 12) {\n      distanceKm\n      content {\n        id\n        category\n        titleKo\n        titleEn\n        regionKo\n        regionEn\n        addressKo\n        addressEn\n        imageUrl\n        startDate\n        endDate\n        status\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query OngoingEventSpots($limit: Int, $offset: Int) {\n    contents(category: EVENT, status: ONGOING, limit: $limit, offset: $offset) {\n      hasMore\n      items {\n        id\n        titleKo\n        titleEn\n        regionKo\n        latitude\n        longitude\n      }\n    }\n  }\n"): (typeof documents)["\n  query OngoingEventSpots($limit: Int, $offset: Int) {\n    contents(category: EVENT, status: ONGOING, limit: $limit, offset: $offset) {\n      hasMore\n      items {\n        id\n        titleKo\n        titleEn\n        regionKo\n        latitude\n        longitude\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query MyComments {\n    myComments {\n      totalCount\n      items {\n        id\n        body\n        createdAt\n        contentId\n        contentCategory\n        contentTitleKo\n        contentTitleEn\n      }\n    }\n  }\n"): (typeof documents)["\n  query MyComments {\n    myComments {\n      totalCount\n      items {\n        id\n        body\n        createdAt\n        contentId\n        contentCategory\n        contentTitleKo\n        contentTitleEn\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query MyStamps($contentId: Int) {\n    myStamps(contentId: $contentId) {\n      contentId\n      category\n      titleKo\n      titleEn\n      regionKo\n      isPublic\n      createdAt\n    }\n  }\n"): (typeof documents)["\n  query MyStamps($contentId: Int) {\n    myStamps(contentId: $contentId) {\n      contentId\n      category\n      titleKo\n      titleEn\n      regionKo\n      isPublic\n      createdAt\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CollectStamp($contentId: Int!, $latitude: Float, $longitude: Float) {\n    collectStamp(\n      contentId: $contentId\n      latitude: $latitude\n      longitude: $longitude\n    ) {\n      contentId\n    }\n  }\n"): (typeof documents)["\n  mutation CollectStamp($contentId: Int!, $latitude: Float, $longitude: Float) {\n    collectStamp(\n      contentId: $contentId\n      latitude: $latitude\n      longitude: $longitude\n    ) {\n      contentId\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query Health {\n    health\n  }\n"): (typeof documents)["\n  query Health {\n    health\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;