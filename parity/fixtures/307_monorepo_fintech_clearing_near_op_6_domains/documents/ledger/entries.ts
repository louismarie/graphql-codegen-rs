import gql from 'graphql-tag';

export const LEDGER_Q = gql`
  query ListLedgerEntries($accountId: ID!) {
    ledgerEntries(accountId: $accountId) {
      ...LedgerRow
    }
  }
`;
