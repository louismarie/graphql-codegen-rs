import type { Resolvers } from './resolvers';

export const resolvers: Resolvers = {
  Query: {
    product: (_p, args) => ({ sku: args.sku, title: 'Demo', weightGrams: 500 }),
  },
  Mutation: {
    reserveStock: (_p, args, ctx) => {
      const _tok: string = ctx.warehouseToken;
      void _tok;
      return { sku: args.input.sku, title: 'Demo', weightGrams: 500 };
    },
  },
};
