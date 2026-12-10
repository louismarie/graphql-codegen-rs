import type { DocumentNode, ExecutionResult } from 'graphql';
import gql from 'graphql-tag';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetViewerQueryVariables = Exact<{ [key: string]: never; }>;


export type GetViewerQuery = { viewer: { id: string, email: string, active: boolean } | null };

export type FindUserQueryVariables = Exact<{
  id: string | number;
}>;


export type FindUserQuery = { user: { id: string, email: string } | null };

export type DeactivateMutationVariables = Exact<{
  id: string | number;
}>;


export type DeactivateMutation = { deactivateUser: boolean };


export const GetViewerDocument = gql`
    query GetViewer {
  viewer {
    id
    email
    active
  }
}
    `;
export const FindUserDocument = gql`
    query FindUser($id: ID!) {
  user(id: $id) {
    id
    email
  }
}
    `;
export const DeactivateDocument = gql`
    mutation Deactivate($id: ID!) {
  deactivateUser(id: $id)
}
    `;
export type Requester<C = {}, E = unknown> = <R, V>(doc: DocumentNode, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    GetViewer(variables?: GetViewerQueryVariables, options?: C): Promise<ExecutionResult<GetViewerQuery, E>> {
      return requester<GetViewerQuery, GetViewerQueryVariables>(GetViewerDocument, variables, options) as Promise<ExecutionResult<GetViewerQuery, E>>;
    },
    FindUser(variables: FindUserQueryVariables, options?: C): Promise<ExecutionResult<FindUserQuery, E>> {
      return requester<FindUserQuery, FindUserQueryVariables>(FindUserDocument, variables, options) as Promise<ExecutionResult<FindUserQuery, E>>;
    },
    Deactivate(variables: DeactivateMutationVariables, options?: C): Promise<ExecutionResult<DeactivateMutation, E>> {
      return requester<DeactivateMutation, DeactivateMutationVariables>(DeactivateDocument, variables, options) as Promise<ExecutionResult<DeactivateMutation, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;