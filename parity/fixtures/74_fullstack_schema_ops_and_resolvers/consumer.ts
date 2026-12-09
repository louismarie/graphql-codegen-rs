import type { TypedDocumentNode } from '@graphql-typed-document-node/core';
import { WorkspaceRole, type Resolvers } from './resolvers';
import {
  GetWorkspaceDocument,
  InviteMemberDocument,
  type GetWorkspaceQuery,
  type GetWorkspaceQueryVariables,
  type InviteMemberMutation,
  type InviteMemberMutationVariables,
} from './operations';
import possibleTypes, { type PossibleTypesResultData } from './possibleTypes';

// Backend server resolver implementation check
export const serverResolvers: Resolvers = {
  Node: {
    __resolveType: parent => ('slug' in parent ? 'Workspace' : 'Member'),
  },
  ActivityTarget: {
    __resolveType: parent => ('slug' in parent ? 'Workspace' : 'Member'),
  },
  Query: {
    workspace: (_parent, { slug }, ctx) => ({
      id: `${ctx.tenantId}:${slug}`,
      slug,
      createdAt: '2026-12-09T00:00:00Z',
    }),
    recentTargets: () => [],
  },
  Mutation: {
    inviteMember: (_parent, { input }) => ({
      id: 'm1',
      email: input.email,
      role: input.role ?? WorkspaceRole.Member,
    }),
  },
};

// Frontend TypedDocumentNode + Apollo possibleTypes cache check
export const queryDoc: TypedDocumentNode<GetWorkspaceQuery, GetWorkspaceQueryVariables> =
  GetWorkspaceDocument;
export const mutationDoc: TypedDocumentNode<InviteMemberMutation, InviteMemberMutationVariables> =
  InviteMemberDocument;
export const apolloPossibleTypes: PossibleTypesResultData = possibleTypes;
