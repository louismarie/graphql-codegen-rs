import type { GraphQLClient } from 'graphql-request';
import { getSdk } from './sdk';

export async function verify(client: GraphQLClient) {
  const sdk = getSdk(client);
  const res = await sdk.GetFeed();
  return res.feed.map((e) => e.__typename);
}
