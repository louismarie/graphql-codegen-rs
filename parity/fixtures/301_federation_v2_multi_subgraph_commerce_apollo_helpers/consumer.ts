import type { StrictTypedTypePolicies } from './apollo-helpers';
import { CatalogDetail, FeedReviews } from './document-nodes';
import { namedOperations } from './named-operations';
import type { Resolvers } from './resolvers';

export const policies: StrictTypedTypePolicies = {
  Product: { keyFields: ['sku'] },
  Review: { keyFields: ['id'] },
  Sellable: { keyFields: ['sku'] },
};
export const ops = [
  namedOperations.Query.CatalogDetail,
  CatalogDetail.kind,
  FeedReviews.kind,
] as const;
export type CommerceResolvers = Resolvers;
