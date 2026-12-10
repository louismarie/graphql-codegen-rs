import type { GraphQLClient } from 'graphql-request';
import { getSdk } from './sdk';

export async function verify(client: GraphQLClient) {
  const sdk = getSdk(client);
  const r = await sdk.GetAccount({ id: 'u1' });
  const dt: Date | undefined = r.data.account?.createdAt;
  return { dt, status: r.status };
}
