import type { GraphQLClient } from 'graphql-request';
import { getSdk } from './users/get-user.generated';

export async function run(client: GraphQLClient) {
  const sdk = getSdk(client);
  const res = await sdk.GetUser({ id: 'u_1' });
  return res.user?.email ?? null;
}
