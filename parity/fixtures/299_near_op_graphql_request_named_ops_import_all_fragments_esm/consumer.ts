import type { GraphQLClient } from 'graphql-request';
import { getSdk, namedOperations } from './billing/invoices.generated';

export function buildBillingClient(client: GraphQLClient) {
  const sdk = getSdk(client);
  return {
    fetchOp: namedOperations.Query.FetchInvoice,
    voidOp: namedOperations.Mutation.VoidInvoice,
    sdk,
  };
}
