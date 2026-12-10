import { gql } from '@apollo/client';
export const P16FragGrandClusterCardDoc = /*#__PURE__*/ gql`
    fragment GrandClusterCard on ServiceCluster {
  id
  name
  region
  tier
  monthlyCost
}
    `;
export const P16LoadPlatformFeedDoc = /*#__PURE__*/ gql`
    query LoadPlatformFeed($limit: Int = 10) {
  platformFeed(limit: $limit) {
    __typename
    ... on ServiceCluster {
      ...GrandClusterCard
    }
    ... on IncidentNotice {
      id
      summary
      createdAt
    }
  }
}
    ${P16FragGrandClusterCardDoc}`;
export const P16ListGrandClustersDoc = /*#__PURE__*/ gql`
    query ListGrandClusters($first: Int = 20) {
  clusters(first: $first) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...GrandClusterCard
        metrics(limit: 10) {
          id
          operationName
          staticCost
          measuredAt
        }
      }
    }
  }
}
    ${P16FragGrandClusterCardDoc}`;
export const P16WatchGrandCostEventsDoc = /*#__PURE__*/ gql`
    subscription WatchGrandCostEvents($clusterId: ID!) {
  clusterCostEvents(clusterId: $clusterId) {
    id
    operationName
    staticCost
    measuredAt
  }
}
    `;
export const P16AllocateClusterQuotaDoc = /*#__PURE__*/ gql`
    mutation AllocateClusterQuota($clusterId: ID!, $allocation: QuotaAllocationInput!) {
  updateClusterQuota(clusterId: $clusterId, allocation: $allocation) {
    ...GrandClusterCard
  }
}
    ${P16FragGrandClusterCardDoc}`;