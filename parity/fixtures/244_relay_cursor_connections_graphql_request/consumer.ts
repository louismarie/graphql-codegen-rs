import type { GraphQLClient } from 'graphql-request';
import { getSdk } from './sdk';

export async function nextPage(client: GraphQLClient, after?: string) {
  const sdk = getSdk(client);
  const res = await sdk.PaginateRepos({ first: 10, after });
  return {
    nextCursor: res.data.repositories.pageInfo.endCursor,
    count: res.data.repositories.edges.length,
    status: res.status,
  };
}
