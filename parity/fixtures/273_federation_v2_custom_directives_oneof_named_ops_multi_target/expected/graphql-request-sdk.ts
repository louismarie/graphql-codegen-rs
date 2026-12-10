import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError, print } from 'graphql'
import gql from 'graphql-tag';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AccountLookupInput =
  {   byEmail: string; byId?: never; }
  |  { byEmail?: never;   byId: string | number; };

export type AccountPublicFragment = { id: string, email: string, createdAt: string };

export type FindAccountQueryVariables = Exact<{
  lookup: AccountLookupInput;
}>;


export type FindAccountQuery = { account: { id: string, email: string, createdAt: string } | null };

export const AccountPublicFragmentDoc = gql`
    fragment AccountPublic on Account {
  id
  email
  createdAt
}
    `;
export const FindAccountDocument = gql`
    query FindAccount($lookup: AccountLookupInput!) {
  account(lookup: $lookup) {
    ...AccountPublic
  }
}
    ${AccountPublicFragmentDoc}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();
const FindAccountDocumentString = print(FindAccountDocument);
export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    FindAccount(variables: FindAccountQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: FindAccountQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<FindAccountQuery>(FindAccountDocumentString, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'FindAccount', 'query', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;