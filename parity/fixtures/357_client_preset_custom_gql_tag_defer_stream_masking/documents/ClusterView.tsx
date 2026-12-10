import { gqlDoc } from '../gql';
export const ClusterCardFrag = gqlDoc(/* GraphQL */ `
  fragment ClusterCard on ServiceCluster {
    id
    name
    region
    tier
    monthlyCost
  }
`);
export const LoadClusterDefer = gqlDoc(/* GraphQL */ `
  query LoadClusterIncremental($id: ID!) {
    cluster(id: $id) {
      ...ClusterCard
      ... on ServiceCluster @defer(label: "metrics") {
        metrics(limit: 10) @stream(initialCount: 2) {
          id
          operationName
          staticCost
          measuredAt
        }
      }
    }
  }
`);
