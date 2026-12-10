import type { GraphQLClient } from 'graphql-request';
import { getSdk } from './sdk';

export async function runSearch(client: GraphQLClient) {
  const sdk = getSdk(client);
  const res = await sdk.SearchShop({ q: 'shoes' });
  const ext: unknown = res.extensions;
  return { count: res.data.searchCatalog.length, ext };
}
