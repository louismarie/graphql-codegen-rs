import type { GraphQLClient } from 'graphql-request';
import { getSdk } from './sdk';

export async function runPayout(client: GraphQLClient) {
  const sdk = getSdk(client);
  const res = await sdk.InitiatePayout({
    amount: '125.50',
    destination: { iban: 'FR7630006000011234567890189' },
  });
  const ext: unknown = res.extensions;
  return { id: res.data.initiatePayout.id, ext };
}
