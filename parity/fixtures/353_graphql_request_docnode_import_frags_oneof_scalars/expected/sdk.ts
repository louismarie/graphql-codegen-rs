import { type GraphQLClient, type RequestOptions } from 'graphql-request';
import { GraphQLError, print } from 'graphql'
import type { DocumentNode } from 'graphql';
type GraphQLClientRequestHeaders = RequestOptions['requestHeaders'];
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ClaimState =
  | 'APPROVED'
  | 'DENIED'
  | 'OPEN'
  | 'SETTLED'
  | 'UNDER_REVIEW';

export type SettlementMethodInput =
  {   achRoutingNumber: string; checkMailingZip?: never; wireReference?: never; }
  |  { achRoutingNumber?: never;   checkMailingZip: string; wireReference?: never; }
  |  { achRoutingNumber?: never; checkMailingZip?: never;   wireReference: string; };

export type AutoFieldsFragment = { id: string, policyNumber: string, vin: string };

export type PropFieldsFragment = { id: string, policyNumber: string, parcelId: string };

export type GetClaimDetailsQueryVariables = Exact<{
  id: string | number;
}>;


export type GetClaimDetailsQuery = { claim: { id: string, claimNumber: string, state: ClaimState, claimedAmount: number, filedAt: Date, policy:
      | { __typename: 'AutoPolicy', id: string, policyNumber: string, vin: string }
      | { __typename: 'PropertyPolicy', id: string, policyNumber: string, parcelId: string }
     } | null };

export type PayClaimMutationVariables = Exact<{
  claimId: string | number;
  amount: number;
  method: SettlementMethodInput;
}>;


export type PayClaimMutation = { settleClaim: { id: string, state: ClaimState } };

export const AutoFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AutoFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AutoPolicy"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"policyNumber"}},{"kind":"Field","name":{"kind":"Name","value":"vin"}}]}}]} as unknown as DocumentNode;
export const PropFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PropFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PropertyPolicy"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"policyNumber"}},{"kind":"Field","name":{"kind":"Name","value":"parcelId"}}]}}]} as unknown as DocumentNode;
export const GetClaimDetailsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"GetClaimDetails"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"claim"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"claimNumber"}},{"kind":"Field","name":{"kind":"Name","value":"state"}},{"kind":"Field","name":{"kind":"Name","value":"claimedAmount"}},{"kind":"Field","name":{"kind":"Name","value":"filedAt"}},{"kind":"Field","name":{"kind":"Name","value":"policy"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"__typename"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"AutoFields"}},{"kind":"FragmentSpread","name":{"kind":"Name","value":"PropFields"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"AutoFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"AutoPolicy"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"policyNumber"}},{"kind":"Field","name":{"kind":"Name","value":"vin"}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"PropFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"PropertyPolicy"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"policyNumber"}},{"kind":"Field","name":{"kind":"Name","value":"parcelId"}}]}}]} as unknown as DocumentNode;
export const PayClaimDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"PayClaim"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"claimId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"amount"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"Money"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"method"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SettlementMethodInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"settleClaim"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"claimId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"claimId"}}},{"kind":"Argument","name":{"kind":"Name","value":"amount"},"value":{"kind":"Variable","name":{"kind":"Name","value":"amount"}}},{"kind":"Argument","name":{"kind":"Name","value":"method"},"value":{"kind":"Variable","name":{"kind":"Name","value":"method"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"state"}}]}}]}}]} as unknown as DocumentNode;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string, variables?: any) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType, _variables) => action();
const GetClaimDetailsDocumentString = print(GetClaimDetailsDocument);
const PayClaimDocumentString = print(PayClaimDocument);
export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    GetClaimDetails(variables: GetClaimDetailsQueryVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: GetClaimDetailsQuery; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<GetClaimDetailsQuery>(GetClaimDetailsDocumentString, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetClaimDetails', 'query', variables);
    },
    PayClaim(variables: PayClaimMutationVariables, requestHeaders?: GraphQLClientRequestHeaders): Promise<{ data: PayClaimMutation; errors?: GraphQLError[]; extensions?: unknown; headers: Headers; status: number; }> {
        return withWrapper((wrappedRequestHeaders) => client.rawRequest<PayClaimMutation>(PayClaimDocumentString, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'PayClaim', 'mutation', variables);
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;