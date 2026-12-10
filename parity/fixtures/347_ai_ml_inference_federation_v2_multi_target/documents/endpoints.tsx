import { graphql } from '../gql';
export const EpFrag = graphql(/* GraphQL */ `fragment EndpointInfo on InferenceEndpoint { id region modelName state tokensProcessed updatedAt }`);
export const ListEp = graphql(/* GraphQL */ `
  query ListInferenceEndpoints($first: Int = 20) {
    endpoints(first: $first) {
      totalCount
      pageInfo { hasNextPage endCursor }
      edges { cursor node { ...EndpointInfo config } }
    }
  }
`);
