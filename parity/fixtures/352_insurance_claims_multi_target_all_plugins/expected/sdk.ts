import type { ExecutionResult } from 'graphql';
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

export type ExecuteSettlementMutationVariables = Exact<{
  claimId: string | number;
  amount: number;
  method: SettlementMethodInput;
}>;


export type ExecuteSettlementMutation = { settleClaim: { id: string, claimNumber: string, state: ClaimState, claimedAmount: number, filedAt: Date } };

export type ClaimSummaryFragment = { id: string, claimNumber: string, state: ClaimState, claimedAmount: number, filedAt: Date };

export type ListClaimsPageQueryVariables = Exact<{
  first?: number | null | undefined;
}>;


export type ListClaimsPageQuery = { claims: { totalCount: number, pageInfo: { hasNextPage: boolean, endCursor: string | null }, edges: Array<{ cursor: string, node: { id: string, claimNumber: string, state: ClaimState, claimedAmount: number, filedAt: Date, policy:
          | { __typename: 'AutoPolicy', id: string, policyNumber: string, vin: string }
          | { __typename: 'PropertyPolicy', id: string, policyNumber: string, parcelId: string }
         } }> } };

export type WatchClaimStateSubscriptionVariables = Exact<{
  claimId: string | number;
}>;


export type WatchClaimStateSubscription = { claimStateChanged: { id: string, claimNumber: string, state: ClaimState, claimedAmount: number, filedAt: Date } };

export const ClaimSummaryFragmentDoc = `
    fragment ClaimSummary on Claim {
  id
  claimNumber
  state
  claimedAmount
  filedAt
}
    `;
export const ExecuteSettlementDocument = `
    mutation ExecuteSettlement($claimId: ID!, $amount: Money!, $method: SettlementMethodInput!) {
  settleClaim(claimId: $claimId, amount: $amount, method: $method) {
    ...ClaimSummary
  }
}
    fragment ClaimSummary on Claim {
  id
  claimNumber
  state
  claimedAmount
  filedAt
}`;
export const ListClaimsPageDocument = `
    query ListClaimsPage($first: Int = 25) {
  claims(first: $first) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...ClaimSummary
        policy {
          __typename
          ... on AutoPolicy {
            id
            policyNumber
            vin
          }
          ... on PropertyPolicy {
            id
            policyNumber
            parcelId
          }
        }
      }
    }
  }
}
    fragment ClaimSummary on Claim {
  id
  claimNumber
  state
  claimedAmount
  filedAt
}`;
export const WatchClaimStateDocument = `
    subscription WatchClaimState($claimId: ID!) {
  claimStateChanged(claimId: $claimId) {
    ...ClaimSummary
  }
}
    fragment ClaimSummary on Claim {
  id
  claimNumber
  state
  claimedAmount
  filedAt
}`;
export type Requester<C = {}, E = unknown> = <R, V>(doc: string, vars?: V, options?: C) => Promise<ExecutionResult<R, E>> | AsyncIterable<ExecutionResult<R, E>>
export function getSdk<C, E>(requester: Requester<C, E>) {
  return {
    ExecuteSettlement(variables: ExecuteSettlementMutationVariables, options?: C): Promise<ExecutionResult<ExecuteSettlementMutation, E>> {
      return requester<ExecuteSettlementMutation, ExecuteSettlementMutationVariables>(ExecuteSettlementDocument, variables, options) as Promise<ExecutionResult<ExecuteSettlementMutation, E>>;
    },
    ListClaimsPage(variables?: ListClaimsPageQueryVariables, options?: C): Promise<ExecutionResult<ListClaimsPageQuery, E>> {
      return requester<ListClaimsPageQuery, ListClaimsPageQueryVariables>(ListClaimsPageDocument, variables, options) as Promise<ExecutionResult<ListClaimsPageQuery, E>>;
    },
    WatchClaimState(variables: WatchClaimStateSubscriptionVariables, options?: C): AsyncIterable<ExecutionResult<WatchClaimStateSubscription, E>> {
      return requester<WatchClaimStateSubscription, WatchClaimStateSubscriptionVariables>(WatchClaimStateDocument, variables, options) as AsyncIterable<ExecutionResult<WatchClaimStateSubscription, E>>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;