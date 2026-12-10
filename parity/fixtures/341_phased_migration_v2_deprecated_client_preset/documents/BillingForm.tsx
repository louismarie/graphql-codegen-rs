import { gql } from '../gql';
export const UpdateBillingDoc = gql(/* GraphQL */ `
  mutation SaveBillingV2($accountId: UUID!, $input: UpdateBillingInput!) {
    updateBilling(accountId: $accountId, input: $input) { id slug tier }
  }
`);
