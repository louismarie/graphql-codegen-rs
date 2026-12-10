/* eslint-disable */
import { GraphQLClient, type RequestOptions } from 'graphql-request';
import { gql } from 'graphql-request';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
type AccountRole =
  | 'ADMIN'
  | 'EDITOR'
  | 'VIEWER';

type CreateAccountInput = {
  email: string;
  name: string;
  role?: AccountRole | null | undefined;
};

type AccountCore = { id: string, name: string, role: AccountRole };

type GetAccountVariables = Exact<{
  id: string;
}>;


type GetAccountData = { account: { email: string, createdAt: string, id: string, name: string, role: AccountRole } | null };

type ListAccountsVariables = Exact<{
  role?: AccountRole | null | undefined;
  limit?: number | null | undefined;
}>;


type ListAccountsData = { accounts: Array<{ id: string, name: string, role: AccountRole }> };

type CreateAccountVariables = Exact<{
  input: CreateAccountInput;
}>;


type CreateAccountData = { createAccount: { email: string, createdAt: string, id: string, name: string, role: AccountRole } };

type OnAccountUpdatedVariables = Exact<{
  id: string;
}>;


type OnAccountUpdatedData = { accountUpdated: { id: string, name: string, role: AccountRole } };

export const Frag_AccountCore = gql`
    fragment AccountCore on Account {
  id
  name
  role
}
    `;
 const Doc_GetAccount_Gql = gql`
    query GetAccount($id: UUID!) {
  account(id: $id) {
    ...AccountCore
    email
    createdAt
  }
}
    ${Frag_AccountCore}`;
 const Doc_ListAccounts_Gql = gql`
    query ListAccounts($role: AccountRole, $limit: Int = 20) {
  accounts(role: $role, limit: $limit) {
    ...AccountCore
  }
}
    ${Frag_AccountCore}`;
 const Doc_CreateAccount_Gql = gql`
    mutation CreateAccount($input: CreateAccountInput!) {
  createAccount(input: $input) {
    ...AccountCore
    email
    createdAt
  }
}
    ${Frag_AccountCore}`;
 const Doc_OnAccountUpdated_Gql = gql`
    subscription OnAccountUpdated($id: UUID!) {
  accountUpdated(id: $id) {
    ...AccountCore
  }
}
    ${Frag_AccountCore}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    GetAccount(variables: GetAccountVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GetAccountData> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetAccountData>({ document: Doc_GetAccount_Gql, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GetAccount', 'query', variables);
    },
    ListAccounts(variables?: ListAccountsVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ListAccountsData> {
      return withWrapper((wrappedRequestHeaders) => client.request<ListAccountsData>({ document: Doc_ListAccounts_Gql, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ListAccounts', 'query', variables);
    },
    CreateAccount(variables: CreateAccountVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<CreateAccountData> {
      return withWrapper((wrappedRequestHeaders) => client.request<CreateAccountData>({ document: Doc_CreateAccount_Gql, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'CreateAccount', 'mutation', variables);
    },
    OnAccountUpdated(variables: OnAccountUpdatedVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<OnAccountUpdatedData> {
      return withWrapper((wrappedRequestHeaders) => client.request<OnAccountUpdatedData>({ document: Doc_OnAccountUpdated_Gql, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'OnAccountUpdated', 'subscription', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;
/* end of graphql-request sdk */