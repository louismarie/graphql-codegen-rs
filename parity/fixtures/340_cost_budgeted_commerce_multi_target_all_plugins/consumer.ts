import type { StrictTypedTypePolicies } from './apollo-helpers';
import { CostCommerceOps } from './named-operations';
import { CcFragProdCardDoc, CcListCostProductsDoc, CcSearchCostCatalogDoc, CcPlaceCostOrderDoc, CcWatchCostPriceDoc } from './document-nodes';
import { graphql, unmask } from './gql';
import type { Resolvers } from './resolvers';
import possibleTypes from './possibleTypes';
export const policies: StrictTypedTypePolicies = {
  BundleHit: { keyFields: ['id'] },
  DeepAnalyticsHit: { keyFields: ['id'] },
  Node: { keyFields: ['id'] },
  PageInfo: { keyFields: false },
  Product: { keyFields: ['id'] },
  ProductConnection: { keyFields: false },
  ProductEdge: { keyFields: ['cursor'] },
  Review: { keyFields: ['id'] },
};
export const bundle = { CostCommerceOps, docs: [CcFragProdCardDoc, CcListCostProductsDoc, CcSearchCostCatalogDoc, CcPlaceCostOrderDoc, CcWatchCostPriceDoc], graphql, unmask, possibleTypes };
export type CResolvers = Resolvers;
