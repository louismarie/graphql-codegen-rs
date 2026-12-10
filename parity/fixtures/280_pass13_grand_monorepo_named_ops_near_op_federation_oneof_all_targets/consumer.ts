import type { GraphQLClient } from 'graphql-request';
import { GrandOperations } from './named-operations';
import { getSdk as getReqSdk } from './graphql-request-sdk';
import { getSdk as getGenSdk, type Requester } from './sdk';
import type { Resolvers } from './resolvers';
import { unmask } from './gql/fragment-masking';

const q1: 'FindTenant' = GrandOperations.Query.FindTenant;
const q2: 'ListTenants' = GrandOperations.Query.ListTenants;
const m1: 'UpdateTenantBudget' = GrandOperations.Mutation.UpdateTenantBudget;
const s1: 'WatchTenant' = GrandOperations.Subscription.WatchTenant;
const f1: 'TenantCard' = GrandOperations.Fragment.TenantCard;

export const grandCheck = (client: GraphQLClient, req: Requester, resolvers: Resolvers) => ({
  ops: [q1, q2, m1, s1, f1] as const,
  reqSdk: getReqSdk(client),
  genSdk: getGenSdk(req),
  resolvers,
  unmask,
});
