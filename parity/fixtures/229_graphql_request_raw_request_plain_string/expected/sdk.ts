import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError } from 'graphql'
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
    GetAccount(variables: GetAccountQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: GetAccountQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<GetAccountQuery>(GetAccountDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetAccount', 'query', variables);
    },
    ListAccounts(variables?: ListAccountsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: ListAccountsQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<ListAccountsQuery>(ListAccountsDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'ListAccounts', 'query', variables);
    },
    CreateAccount(variables: CreateAccountMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: CreateAccountMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<CreateAccountMutation>(CreateAccountDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'CreateAccount', 'mutation', variables);
    },
    OnAccountUpdated(variables: OnAccountUpdatedSubscriptionVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: OnAccountUpdatedSubscription; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<OnAccountUpdatedSubscription>(OnAccountUpdatedDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'OnAccountUpdated', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;