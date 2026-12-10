import type { GraphQLClient } from 'graphql-request';
import { getSdk } from './sdk';

export async function upgrade(client: GraphQLClient) {
  const sdk = getSdk(client);
  return sdk.UpgradeOrgPlan({ input: { organizationId: 'org_1', plan: 'ENTERPRISE' as never, seatLimit: 500 } });
}
