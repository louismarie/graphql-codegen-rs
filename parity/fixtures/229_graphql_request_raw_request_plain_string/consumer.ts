import type { GraphQLClient } from 'graphql-request';
import { getSdk } from './sdk';

export async function verify(client: GraphQLClient) {
  const sdk = getSdk(client);
  const res = await sdk.ListAccounts();
  const ext: unknown = res.extensions;
  return { count: res.data.accounts.length, ext };
}
