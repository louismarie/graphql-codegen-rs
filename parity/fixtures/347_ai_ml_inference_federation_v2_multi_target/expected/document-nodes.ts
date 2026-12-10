import { gql } from '@apollo/client';
export const MlFragEndpointInfoDoc = /*#__PURE__*/ gql`
    fragment EndpointInfo on InferenceEndpoint {
  id
  region
  modelName
  state
  tokensProcessed
  updatedAt
}
    `;
export const MlScaleMlEndpointDoc = /*#__PURE__*/ gql`
    mutation ScaleMlEndpoint($target: ModelTargetInput!, $minReplicas: Int!) {
  scaleEndpoint(target: $target, minReplicas: $minReplicas) {
    ...EndpointInfo
  }
}
    ${MlFragEndpointInfoDoc}`;
export const MlListInferenceEndpointsDoc = /*#__PURE__*/ gql`
    query ListInferenceEndpoints($first: Int = 20) {
  endpoints(first: $first) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...EndpointInfo
        config
      }
    }
  }
}
    ${MlFragEndpointInfoDoc}`;
export const MlRecentMlTracesDoc = /*#__PURE__*/ gql`
    query RecentMlTraces($endpointId: ID!, $limit: Int = 25) {
  recentTraces(endpointId: $endpointId, limit: $limit) {
    id
    latencyMs
    tokenCount
    recordedAt
  }
}
    `;
export const MlStreamMlTracesDoc = /*#__PURE__*/ gql`
    subscription StreamMlTraces($endpointId: ID!) {
  traceStream(endpointId: $endpointId) {
    id
    latencyMs
    tokenCount
  }
}
    `;