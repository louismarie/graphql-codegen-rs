import type { GraphQLClient } from 'graphql-request';
import { getSdk, ListAccountsDocument } from './sdk';

export async function verify(client: GraphQLClient) {
  const docStr: string = ListAccountsDocument;
  const sdk = getSdk(client);
  const res = await sdk.ListAccounts();
  return { docStr, count: res.accounts.length };
}
