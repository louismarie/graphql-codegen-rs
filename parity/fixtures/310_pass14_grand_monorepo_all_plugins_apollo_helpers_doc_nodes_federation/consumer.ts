import type { StrictTypedTypePolicies } from './apollo-helpers';
import {
  FragOrgCardNode,
  GqlLoadOrganizationNode,
  GqlListOrganizationsNode,
  GqlCreditOrgNode,
  GqlWatchOrgAuditNode,
} from './document-nodes';
import { Pass14Operations } from './named-operations';
import { graphql, unmask } from './gql';
import type { Resolvers } from './resolvers';
import possibleTypes from './possibleTypes';

export const policies: StrictTypedTypePolicies = {
  AuditEvent: { keyFields: ['id'] },
  Node: { keyFields: ['id'] },
  Organization: { keyFields: ['id'] },
  OrganizationConnection: { keyFields: false },
  OrganizationEdge: { keyFields: ['cursor'] },
  PageInfo: { keyFields: false },
};

export const showcase = {
  ops: Pass14Operations,
  docs: [
    FragOrgCardNode,
    GqlLoadOrganizationNode,
    GqlListOrganizationsNode,
    GqlCreditOrgNode,
    GqlWatchOrgAuditNode,
  ],
  gql: graphql,
  unmask,
  possibleTypes: possibleTypes.possibleTypes,
};
export type GrandResolvers = Resolvers;
