import type { StrictTypedTypePolicies } from './apollo-helpers';
import { PhasedMigrationOps } from './named-operations';
import { MigFragAccSummaryDoc, MigGetMigratedAccountDoc, MigUpdateMigratedBillingDoc, MigWatchMigratedAccountDoc } from './document-nodes';
import { graphql, unmask } from './gql';
import type { Resolvers } from './resolvers';
import possibleTypes from './possibleTypes';
export const policies: StrictTypedTypePolicies = {
  Entity: { keyFields: ['id'] },
  Member: { keyFields: ['id'] },
  WorkspaceAccount: { keyFields: ['id'] },
};
export const out = { PhasedMigrationOps, docs: [MigFragAccSummaryDoc, MigGetMigratedAccountDoc, MigUpdateMigratedBillingDoc, MigWatchMigratedAccountDoc], graphql, unmask, possibleTypes };
export type MResolvers = Resolvers;
