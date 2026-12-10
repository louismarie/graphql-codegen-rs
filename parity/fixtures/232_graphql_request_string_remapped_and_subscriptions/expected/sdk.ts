import { GraphQLClient, type RequestOptions } from 'graphql-request';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AccountRole =
  | 'ADMIN'
  | 'EDITOR'
  | 'VIEWER';

export type CreateAccountInput = {
  email: string;
  name: string;
  role?: AccountRole | null | undefined;
};

export type AccountCoreFragment = { id: string, name: string, role: AccountRole };

export type GetAccountQueryVariables = Exact<{
  id: string;
}>;


export type GetAccountQuery = { account: { email: string, createdAt: string, id: string, name: string, role: AccountRole } | null };

export type ListAccountsQueryVariables = Exact<{
  role?: AccountRole | null | undefined;
  limit?: number | null | undefined;
}>;


export type ListAccountsQuery = { accounts: Array<{ id: string, name: string, role: AccountRole }> };

export type CreateAccountMutationVariables = Exact<{
  input: CreateAccountInput;
}>;


export type CreateAccountMutation = { createAccount: { email: string, createdAt: string, id: string, name: string, role: AccountRole } };

export type OnAccountUpdatedSubscriptionVariables = Exact<{
  id: string;
}>;


export type OnAccountUpdatedSubscription = { accountUpdated: { id: string, name: string, role: AccountRole } };

export const AccountCoreFragmentDoc = `
    fragment AccountCore on Account {
  id
  name
  role
}
    `;
export const GetAccountDocument = `
    query GetAccount($id: UUID!) {
  account(id: $id) {
    ...AccountCore
    email
    createdAt
  }
}
    fragment AccountCore on Account {
  id
  name
  role
}`;
export const ListAccountsDocument = `
    query ListAccounts($role: AccountRole, $limit: Int = 20) {
  accounts(role: $role, limit: $limit) {
    ...AccountCore
  }
}
    fragment AccountCore on Account {
  id
  name
  role
}`;
export const CreateAccountDocument = `
    mutation CreateAccount($input: CreateAccountInput!) {
  createAccount(input: $input) {
    ...AccountCore
    email
    createdAt
  }
}
    fragment AccountCore on Account {
  id
  name
  role
}`;
export const OnAccountUpdatedDocument = `
    subscription OnAccountUpdated($id: UUID!) {
  accountUpdated(id: $id) {
    ...AccountCore
  }
}
    fragment AccountCore on Account {
  id
  name
  role
}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    GetAccount(variables: GetAccountQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GetAccountQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetAccountQuery>({ document: GetAccountDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GetAccount', 'query', variables);
    },
    ListAccounts(variables?: ListAccountsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ListAccountsQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<ListAccountsQuery>({ document: ListAccountsDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ListAccounts', 'query', variables);
    },
    CreateAccount(variables: CreateAccountMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateAccountMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateAccountMutation>({ document: CreateAccountDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateAccount', 'mutation', variables);
    },
    OnAccountUpdated(variables: OnAccountUpdatedSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<OnAccountUpdatedSubscription> {
      return withWrapper((wrappedRequestHeaders) => client.request<OnAccountUpdatedSubscription>({ document: OnAccountUpdatedDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'OnAccountUpdated', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;