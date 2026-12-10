import { graphql } from '../gql';
export const ClaimFrag = graphql(/* GraphQL */ `fragment ClaimSummary on Claim { id claimNumber state claimedAmount filedAt }`);
export const ListClaims = graphql(/* GraphQL */ `
  query ListClaimsPage($first: Int = 25) {
    claims(first: $first) {
      totalCount
      pageInfo { hasNextPage endCursor }
      edges {
        cursor
        node {
          ...ClaimSummary
          policy {
            __typename
            ... on AutoPolicy { id policyNumber vin }
            ... on PropertyPolicy { id policyNumber parcelId }
          }
        }
      }
    }
  }
`);
