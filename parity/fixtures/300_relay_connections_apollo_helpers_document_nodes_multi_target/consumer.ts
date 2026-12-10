import type { TypedTypePolicies } from './apollo-helpers';
import { ListReposGql, RepoFieldsFrag } from './document-nodes';
import { RelayOps } from './named-operations';
import { graphql, unmaskFragment } from './gql';
import type { Resolvers } from './resolvers';

export const policies: TypedTypePolicies = {
  Repository: { keyFields: ['id'] },
  RepositoryConnection: { keyFields: false },
  RepositoryEdge: { keyFields: ['cursor'] },
  PageInfo: { keyFields: false },
};
export const opName: 'ListRepos' = RelayOps.Query.ListRepos;
export const checks = [ListReposGql, RepoFieldsFrag, graphql, unmaskFragment] as const;
export type CheckResolvers = Resolvers;
