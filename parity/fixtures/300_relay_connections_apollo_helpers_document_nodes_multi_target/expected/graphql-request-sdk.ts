import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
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

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    ListRepos(variables: ListReposQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ListReposQuery; errors?: GraphQLError[]; extensions?: any; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ListReposQuery>(ListReposDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ListRepos', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;