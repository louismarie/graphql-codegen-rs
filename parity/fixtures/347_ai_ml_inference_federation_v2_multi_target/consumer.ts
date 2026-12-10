import type { StrictTypedTypePolicies } from './apollo-helpers';
import { MlPlatformOps } from './named-operations';
import { MlFragEndpointInfoDoc, MlListInferenceEndpointsDoc, MlScaleMlEndpointDoc, MlRecentMlTracesDoc, MlStreamMlTracesDoc } from './document-nodes';
import { graphql, unmask } from './gql';
import type { Resolvers } from './resolvers';
import possibleTypes from './possibleTypes';
export const policies: StrictTypedTypePolicies = {
  ComputeResource: { keyFields: ['id'] },
  EndpointConnection: { keyFields: false },
  EndpointEdge: { keyFields: ['cursor'] },
  InferenceEndpoint: { keyFields: ['id'] },
  PageInfo: { keyFields: false },
  TraceEvent: { keyFields: ['id'] },
};
export const out = { MlPlatformOps, docs: [MlFragEndpointInfoDoc, MlListInferenceEndpointsDoc, MlScaleMlEndpointDoc, MlRecentMlTracesDoc, MlStreamMlTracesDoc], graphql, unmask, possibleTypes };
export type MlResolvers = Resolvers;
