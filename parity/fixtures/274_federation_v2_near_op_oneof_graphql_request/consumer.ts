import type { GraphQLClient } from 'graphql-request';
import type { Resolvers } from './types';
import { getSdk, namedOperations } from './warehouses/__generated__/WarehousePanel.generated';

export const whResolvers: Resolvers = {
  Warehouse: {
    __resolveReference: ref => ({ id: ref.id, code: 'EU-WEST', updatedAt: '2026-01-01T00:00:00Z' }),
  },
};

export async function run(client: GraphQLClient) {
  const op: 'FindWarehouse' = namedOperations.Query.FindWarehouse;
  const sdk = getSdk(client);
  return { op, data: await sdk.FindWarehouse({ lookup: { byCode: 'EU-WEST' } }) };
}
