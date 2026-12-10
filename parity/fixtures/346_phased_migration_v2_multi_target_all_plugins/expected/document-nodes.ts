import { gql } from '@apollo/client';
export const MigFragAccSummaryDoc = /*#__PURE__*/ gql`
    fragment AccSummary on WorkspaceAccount {
  id
  slug
  tier
  createdAt
}
    `;
export const MigUpdateMigratedBillingDoc = /*#__PURE__*/ gql`
    mutation UpdateMigratedBilling($accountId: UUID!, $input: UpdateBillingInput!) {
  updateBilling(accountId: $accountId, input: $input) {
    ...AccSummary
  }
}
    ${MigFragAccSummaryDoc}`;
export const MigGetMigratedAccountDoc = /*#__PURE__*/ gql`
    query GetMigratedAccount($lookup: AccountLookupInput!) {
  account(lookup: $lookup) {
    ...AccSummary
    members(first: 25) {
      id
      displayName
      role
    }
  }
}
    ${MigFragAccSummaryDoc}`;
export const MigWatchMigratedAccountDoc = /*#__PURE__*/ gql`
    subscription WatchMigratedAccount($accountId: UUID!) {
  accountUpdated(accountId: $accountId) {
    ...AccSummary
  }
}
    ${MigFragAccSummaryDoc}`;