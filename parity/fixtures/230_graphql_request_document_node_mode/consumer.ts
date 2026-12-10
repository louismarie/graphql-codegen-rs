import type { GraphQLClient } from 'graphql-request';
import { getSdk, FindAccountDocument } from './sdk';

export async function verify(client: GraphQLClient) {
  const sdk = getSdk(client);
  const r = await sdk.FindAccount({ id: '1' });
  return { kind: FindAccountDocument.kind, name: r.account?.name };
}
