import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type PageCursorsFragment = { hasNextPage: boolean, endCursor: string | null };

export type PaginateReposQueryVariables = Exact<{
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type PaginateReposQuery = { repositories: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { id: string, nameWithOwner: string, stars: number } }> } };

export type StarRepoMutationVariables = Exact<{
  repositoryId: string | number;
}>;


export type StarRepoMutation = { starRepository: { id: string, stars: number } };

export const PageCursorsFragmentDoc = `
    fragment PageCursors on PageInfo {
  hasNextPage
  endCursor
}
    `;
export const PaginateReposDocument = `
    query PaginateRepos($first: Int = 20, $after: String) {
  repositories(first: $first, after: $after) {
    totalCount
    pageInfo {
      ...PageCursors
    }
    edges {
      cursor
      node {
        id
        nameWithOwner
        stars
      }
    }
  }
}
    fragment PageCursors on PageInfo {
  hasNextPage
  endCursor
}`;
export const StarRepoDocument = `
    mutation StarRepo($repositoryId: ID!) {
  starRepository(repositoryId: $repositoryId) {
    id
    stars
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    PaginateRepos(variables?: PaginateReposQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: PaginateReposQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<PaginateReposQuery>(PaginateReposDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'PaginateRepos', 'query', variables);
    },
    StarRepo(variables: StarRepoMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: StarRepoMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<StarRepoMutation>(StarRepoDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'StarRepo', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;