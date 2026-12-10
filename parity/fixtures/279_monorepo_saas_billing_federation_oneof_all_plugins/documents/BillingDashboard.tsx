import { gql } from 'graphql-tag';
export const GET_SUB = gql`
  query GetSubscriptionAccount($target: SubscriptionTarget!) {
    subscriptionAccount(target: $target) {
      id
      tier
      latestBillable {
        ...BillableSummary
      }
    }
  }
`;
