import { GraphQLClient } from 'graphql-request';

export const GRAPHQL_ENDPOINT =
  process.env.NEXT_PUBLIC_GRAPHQL_URL ?? 'http://localhost:4000/api/graphql';

export const graphqlClient = new GraphQLClient(GRAPHQL_ENDPOINT);
