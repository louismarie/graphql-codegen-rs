import { graphql } from '../gql';
export const ClusterFrag = graphql(/* GraphQL */ `
  fragment GrandClusterCard on ServiceCluster {
    id
    name
    region
    tier
    monthlyCost
  }
`);
export const ListClusters = graphql(/* GraphQL */ `
  query ListGrandClusters($first: Int = 20) {
    clusters(first: $first) {
      totalCount
      pageInfo { hasNextPage endCursor }
      edges {
        cursor
        node {
          ...GrandClusterCard
          metrics(limit: 10) { id operationName staticCost measuredAt }
        }
      }
    }
  }
`);
