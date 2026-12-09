import type { Resolvers, Product } from './resolvers';

export const resolvers: Resolvers = {
  Query: {
    product: (_parent, { id }) => ({
      id,
      sku: 'SKU-1',
      name: 'Widget',
      weightGrams: 500,
      shippingEstimate: 10,
      reviews: [],
    }),
  },
  Product: {
    __resolveReference: ref => {
      if ('id' in ref) {
        const p: Product = {
          id: ref.id,
          sku: 'SKU-1',
          name: 'Widget',
          weightGrams: 500,
          shippingEstimate: 10,
          reviews: [],
        };
        return p;
      }
      return {
        id: '1',
        sku: ref.sku,
        name: 'Widget',
        weightGrams: 500,
        shippingEstimate: 10,
        reviews: [],
      };
    },
    shippingEstimate: parent => {
      if ('weightGrams' in parent && typeof parent.weightGrams === 'number') {
        return parent.weightGrams * 2;
      }
      return 0;
    },
  },
  Review: {
    __resolveReference: ref => ({
      id: ref.id,
      rating: 5,
      authorName: 'Alice',
    }),
    authorName: parent => ('authorName' in parent ? parent.authorName : 'Unknown'),
  },
};
