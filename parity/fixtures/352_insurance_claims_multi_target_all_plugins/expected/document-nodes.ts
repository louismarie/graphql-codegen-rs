import { gql } from '@apollo/client';
export const InsFragClaimSummaryDoc = /*#__PURE__*/ gql`
    fragment ClaimSummary on Claim {
  id
  claimNumber
  state
  claimedAmount
  filedAt
}
    `;
export const InsExecuteSettlementDoc = /*#__PURE__*/ gql`
    mutation ExecuteSettlement($claimId: ID!, $amount: Money!, $method: SettlementMethodInput!) {
  settleClaim(claimId: $claimId, amount: $amount, method: $method) {
    ...ClaimSummary
  }
}
    ${InsFragClaimSummaryDoc}`;
export const InsListClaimsPageDoc = /*#__PURE__*/ gql`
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
    ${InsFragClaimSummaryDoc}`;
export const InsWatchClaimStateDoc = /*#__PURE__*/ gql`
    subscription WatchClaimState($claimId: ID!) {
  claimStateChanged(claimId: $claimId) {
    ...ClaimSummary
  }
}
    ${InsFragClaimSummaryDoc}`;