import { type GraphQLClient, type RequestOptions } from 'graphql-request';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Effect =
  | 'ALLOW'
  | 'DENY';

type PrincipalDetails_HumanUser_Fragment = { email: string, id: string, name: string };

type PrincipalDetails_ServiceAccount_Fragment = { clientId: string, rotatedAt: string, id: string, name: string };

export type PrincipalDetailsFragment =
  | PrincipalDetails_HumanUser_Fragment
  | PrincipalDetails_ServiceAccount_Fragment
;

export type ListBindingsQueryVariables = Exact<{
  first: number;
  after?: string | null | undefined;
}>;


export type ListBindingsQuery = { bindings: { pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { id: string, effect: Effect, principal:
          | { email: string, id: string, name: string }
          | { clientId: string, rotatedAt: string, id: string, name: string }
         } }> } };

export type RevokeBindingMutationVariables = Exact<{
  id: string | number;
}>;


export type RevokeBindingMutation = { revokeBinding: boolean };

export const PrincipalDetailsFragmentDoc = `
    fragment PrincipalDetails on Principal {
  id
  name
  ... on HumanUser {
    email
  }
  ... on ServiceAccount {
    clientId
    rotatedAt
  }
}
    `;
export const ListBindingsDocument = `
    query ListBindings($first: Int!, $after: String) {
  bindings(first: $first, after: $after) {
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        id
        effect
        principal {
          ...PrincipalDetails
        }
      }
    }
  }
}
    fragment PrincipalDetails on Principal {
  id
  name
  ... on HumanUser {
    email
  }
  ... on ServiceAccount {
    clientId
    rotatedAt
  }
}`;
export const RevokeBindingDocument = `
    mutation RevokeBinding($id: ID!) {
  revokeBinding(id: $id)
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    ListBindings(variables: ListBindingsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ListBindingsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ListBindingsQuery>({ document: ListBindingsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ListBindings', 'query', variables);
    },
    RevokeBinding(variables: RevokeBindingMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<RevokeBindingMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<RevokeBindingMutation>({ document: RevokeBindingDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'RevokeBinding', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;