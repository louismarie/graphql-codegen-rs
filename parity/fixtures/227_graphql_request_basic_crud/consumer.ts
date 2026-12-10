import type { GraphQLClient } from 'graphql-request';
import { getSdk, type Sdk, type SdkFunctionWrapper } from './sdk';

export async function verify(client: GraphQLClient) {
  const wrapper: SdkFunctionWrapper = (action) => action({ 'x-test': '1' });
  const sdk: Sdk = getSdk(client, wrapper);
  const a = await sdk.GetAccount({ id: 'u1' });
  const list = await sdk.ListAccounts();
  const created = await sdk.CreateAccount({ input: { email: 'a@b.c', name: 'Ada', role: 'ADMIN' } });
  return { a, list, created };
}
