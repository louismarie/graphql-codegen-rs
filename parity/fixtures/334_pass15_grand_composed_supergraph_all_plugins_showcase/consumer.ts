import type { StrictTypedTypePolicies } from './apollo-helpers';
import {
  SgFragWorkspaceCardDoc,
  SgLoadWorkspaceDoc,
  SgListWorkspacesDoc,
  SgApplyWorkspaceCreditDoc,
  SgWatchWorkspaceEventsDoc,
} from './document-nodes';
import { Pass15SupergraphOps } from './named-operations';
import { graphql, unmask } from './gql';
import type { Resolvers } from './resolvers';
import possibleTypes from './possibleTypes';

export const policies: StrictTypedTypePolicies = {
  AuditEvent: { keyFields: ['id'] },
  Node: { keyFields: ['id'] },
  PageInfo: { keyFields: false },
  Project: { keyFields: ['id'] },
  Workspace: { keyFields: ['id'] },
  WorkspaceConnection: { keyFields: false },
  WorkspaceEdge: { keyFields: ['cursor'] },
};

export const showcase = {
  ops: Pass15SupergraphOps,
  docs: [
    SgFragWorkspaceCardDoc,
    SgLoadWorkspaceDoc,
    SgListWorkspacesDoc,
    SgApplyWorkspaceCreditDoc,
    SgWatchWorkspaceEventsDoc,
  ],
  gql: graphql,
  unmask,
  possibleTypes: possibleTypes.possibleTypes,
};
export type Pass15Resolvers = Resolvers;
