import { graphql } from '../gql';
export const QuotaDoc = graphql(/* GraphQL */ `
  mutation AllocateClusterQuota($clusterId: ID!, $allocation: QuotaAllocationInput!) {
    updateClusterQuota(clusterId: $clusterId, allocation: $allocation) { ...GrandClusterCard }
  }
`);
