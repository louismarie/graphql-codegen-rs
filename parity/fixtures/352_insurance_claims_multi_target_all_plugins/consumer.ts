import type { StrictTypedTypePolicies } from './apollo-helpers';
import { InsuranceClaimsOps } from './named-operations';
import { InsFragClaimSummaryDoc, InsListClaimsPageDoc, InsExecuteSettlementDoc, InsWatchClaimStateDoc } from './document-nodes';
import { graphql, unmask } from './gql';
import type { Resolvers } from './resolvers';
import possibleTypes from './possibleTypes';
export const policies: StrictTypedTypePolicies = {
  AutoPolicy: { keyFields: ['id'] },
  Claim: { keyFields: ['id'] },
  ClaimConnection: { keyFields: false },
  ClaimEdge: { keyFields: ['cursor'] },
  PageInfo: { keyFields: false },
  PolicyDocument: { keyFields: ['id'] },
  PropertyPolicy: { keyFields: ['id'] },
};
export const out = { InsuranceClaimsOps, docs: [InsFragClaimSummaryDoc, InsListClaimsPageDoc, InsExecuteSettlementDoc, InsWatchClaimStateDoc], graphql, unmask, possibleTypes };
export type IResolvers = Resolvers;
