import type { StrictTypedTypePolicies } from './apollo-helpers';
import { Pass16GrandOps } from './named-operations';
import {
  P16FragGrandClusterCardDoc,
  P16ListGrandClustersDoc,
  P16LoadPlatformFeedDoc,
  P16AllocateClusterQuotaDoc,
  P16WatchGrandCostEventsDoc,
} from './document-nodes';
import { graphql, unmask } from './gql';
import type { Resolvers } from './resolvers';
import possibleTypes from './possibleTypes';

export const policies: StrictTypedTypePolicies = {
  ClusterConnection: { keyFields: false },
  ClusterEdge: { keyFields: ['cursor'] },
  CostMetric: { keyFields: ['id'] },
  IncidentNotice: { keyFields: ['id'] },
  PageInfo: { keyFields: false },
  PlatformNode: { keyFields: ['id'] },
  ServiceCluster: { keyFields: ['id'] },
};

export const grandShowcase = {
  ops: Pass16GrandOps,
  docs: [
    P16FragGrandClusterCardDoc,
    P16ListGrandClustersDoc,
    P16LoadPlatformFeedDoc,
    P16AllocateClusterQuotaDoc,
    P16WatchGrandCostEventsDoc,
  ],
  graphql,
  unmask,
  possibleTypes: possibleTypes.possibleTypes,
};
export type Pass16Resolvers = Resolvers;
