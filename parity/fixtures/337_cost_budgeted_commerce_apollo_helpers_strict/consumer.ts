import type { StrictTypedTypePolicies } from './apollo-helpers';
export const cachePolicies: StrictTypedTypePolicies = {
  BundleHit: { keyFields: ['id'] },
  DeepAnalyticsHit: { keyFields: ['id'] },
  Node: { keyFields: ['id'] },
  PageInfo: { keyFields: false },
  Product: { keyFields: ['id'] },
  ProductConnection: { keyFields: false },
  ProductEdge: { keyFields: ['cursor'] },
  Review: { keyFields: ['id'] },
};
