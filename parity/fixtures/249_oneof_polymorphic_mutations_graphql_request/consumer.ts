import type { GraphQLClient } from 'graphql-request';
import { getSdk } from './sdk';

export async function checkout(client: GraphQLClient) {
  const sdk = getSdk(client);
  const cust = await sdk.FindCustomer({ by: { email: 'grace@example.com' } });
  const receipt = await sdk.ChargeCustomer({
    customer: { id: 'c1' },
    method: { wallet: { provider: 'apple', accountHandle: '@grace' } },
    amountCents: 4900,
    currency: 'EUR',
  });
  return { cust, receipt };
}
