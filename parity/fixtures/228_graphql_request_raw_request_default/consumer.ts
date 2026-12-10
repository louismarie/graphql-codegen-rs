import type { GraphQLClient } from 'graphql-request';
import { getSdk } from './sdk';

export async function verify(client: GraphQLClient) {
  const sdk = getSdk(client);
  const res = await sdk.GetAccount({ id: 'u1' }, { Authorization: 'Bearer tok' });
  const status: number = res.status;
  const email: string | undefined = res.data.account?.email;
  return { status, email, headers: res.headers, ext: res.extensions };
}
