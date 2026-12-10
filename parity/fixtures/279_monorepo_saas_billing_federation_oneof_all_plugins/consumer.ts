import type { GraphQLClient } from 'graphql-request';
import { BillingOperations } from './named-operations';
import { getSdk as getReqSdk } from './graphql-request-sdk';
import { getSdk as getGenSdk, type Requester } from './sdk';
import type { Resolvers } from './resolvers';

const q: 'GetSubscriptionAccount' = BillingOperations.Query.GetSubscriptionAccount;
const m: 'UpgradePlan' = BillingOperations.Mutation.UpgradePlan;
const s: 'OnInvoiceIssued' = BillingOperations.Subscription.OnInvoiceIssued;
const f: 'BillableSummary' = BillingOperations.Fragment.BillableSummary;

export const wire = (client: GraphQLClient, req: Requester, resolvers: Resolvers) => ({
  q,
  m,
  s,
  f,
  reqSdk: getReqSdk(client),
  genSdk: getGenSdk(req),
  resolvers,
});
