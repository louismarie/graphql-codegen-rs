import type * as Types from '../types';

import { type GraphQLClient, type RequestOptions } from 'graphql-request';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type PlanTier =
  | 'ENTERPRISE'
  | 'FREE'
  | 'PRO';

export type UpgradePlanInput = {
  organizationId: string | number;
  plan: PlanTier;
  seatLimit: number;
};

export type ChangePlanMutationVariables = Exact<{
  input: Types.UpgradePlanInput;
}>;


export type ChangePlanMutation = { upgradePlan: { id: string, plan: Types.PlanTier, seatLimit: number } };


export const ChangePlanDocument = `
    mutation ChangePlan($input: UpgradePlanInput!) {
  upgradePlan(input: $input) {
    id
    plan
    seatLimit
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    ChangePlan(variables: ChangePlanMutationVariables, requestHeaders?: GraphQLClientRequestHeaders, signal?: RequestInit['signal']): Promise<ChangePlanMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<ChangePlanMutation>({ document: ChangePlanDocument, variables, requestHeaders: { ...requestHeaders, ...wrappedRequestHeaders }, signal }), 'ChangePlan', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;
export const namedOperations = {
  Mutation: {
    ChangePlan: 'ChangePlan'
  }
}