import type * as Types from '../types';

import type { UserFieldsFragment } from '../shared/user.generated';
import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import gql from 'graphql-tag';
import { UserFieldsFragmentDoc } from '../shared/user.generated';
import { UserEmailFragmentDoc } from '../shared/email.generated';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetUserQueryVariables = Exact<{
  id: string | number;
}>;


export type GetUserQuery = { user: UserFieldsFragment | null };

export type UpdateUserEmailMutationVariables = Exact<{
  id: string | number;
  email: string;
}>;


export type UpdateUserEmailMutation = { updateEmail: UserFieldsFragment };


export const GetUserDocument = gql`
    query GetUser($id: ID!) {
  user(id: $id) {
    ...UserFields
  }
}
    ${UserFieldsFragmentDoc}
${UserEmailFragmentDoc}`;
export const UpdateUserEmailDocument = gql`
    mutation UpdateUserEmail($id: ID!, $email: String!) {
  updateEmail(id: $id, email: $email) {
    ...UserFields
  }
}
    ${UserFieldsFragmentDoc}
${UserEmailFragmentDoc}`;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    GetUser(variables: GetUserQueryVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<GetUserQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetUserQuery>({ document: GetUserDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'GetUser', 'query', variables);
    },
    UpdateUserEmail(variables: UpdateUserEmailMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<UpdateUserEmailMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<UpdateUserEmailMutation>({ document: UpdateUserEmailDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'UpdateUserEmail', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;