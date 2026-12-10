import type { ExecutionResult } from 'graphql';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type RepoFieldsFragment = { id: string, name: string, createdAt: Date };

export type ListReposQueryVariables = Exact<{
  first: number;
  after?: string | null | undefined;
}>;


export type ListReposQuery = { repositories: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { id: string, name: string, createdAt: Date } }> } };

export const RepoFieldsFragmentDoc = `
    fragment RepoFields on Repository {
  id
  name
  createdAt
}
    `;
export const ListReposDocument = `
    query ListRepos($first: Int!, $after: String) {
  repositories(first: $first, after: $after) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...RepoFields
      }
    }
  }
}
    fragment RepoFields on Repository {
  id
  name
  createdAt
}`;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    ListRepos(variables: ListReposQueryVariables, options?: C): Promise<ExecutionResult<ListReposQuery, E>> {
      return requester<ListReposQuery, ListReposQueryVariables>(ListReposDocument, variables, options) as Promise<ExecutionResult<ListReposQuery, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;