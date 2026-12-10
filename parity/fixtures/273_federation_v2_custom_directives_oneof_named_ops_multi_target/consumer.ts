import type { GraphQLClient } from 'graphql-request';
import { FederationOps } from './named-operations';
import { getSdk } from './graphql-request-sdk';
import type { Resolvers } from './resolvers';

const qName: 'FindAccount' = FederationOps.Query.FindAccount;
export const resolvers: Resolvers = {
  Account: {
    __resolveReference(ref) {
      return {
        id: ref.id,
        email: 'a@example.com',
        internalFlag: false,
        legacyTier: null,
        createdAt: '2026-01-01T00:00:00Z',
      };
    },
  },
};

export async function run(client: GraphQLClient) {
  const sdk = getSdk(client);
  return { qName, res: await sdk.FindAccount({ lookup: { byEmail: 'a@example.com' } }) };
}
