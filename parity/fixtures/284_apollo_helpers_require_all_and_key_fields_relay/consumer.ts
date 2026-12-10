import type { StrictTypedTypePolicies, TypedTypePolicies } from './apollo-helpers';

const strictPolicies: StrictTypedTypePolicies = {
  Node: { keyFields: ['id'] },
  PageInfo: { keyFields: false },
  Product: { keyFields: ['id', 'sku'] },
  ProductConnection: { keyFields: false },
  ProductEdge: { keyFields: ['cursor'] },
  Query: {
    keyFields: false,
    fields: {
      products: {
        keyArgs: false,
        merge(existing = { edges: [] }, incoming) {
          return {
            ...incoming,
            edges: [...(existing.edges ?? []), ...(incoming.edges ?? [])],
          };
        },
      },
    },
  },
};

export const cachePolicies: TypedTypePolicies = strictPolicies;
