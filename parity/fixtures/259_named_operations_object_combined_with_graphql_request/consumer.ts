import type { GraphQLClient } from 'graphql-request';
import { getSdk, namedOperations } from './named-operations';

export async function run(client: GraphQLClient) {
  const sdk = getSdk(client);
  const op: 'GetAccount' = namedOperations.Query.GetAccount;
  const mut: 'DepositFunds' = namedOperations.Mutation.DepositFunds;
  const res = await sdk.GetAccount({ id: 'acc_1' });
  return { op, mut, res };
}
