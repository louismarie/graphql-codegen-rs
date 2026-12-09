import type { Resolvers } from './resolvers';
import type { UserRow } from './models';

export const resolvers: Resolvers = {
  Query: {
    user: (_parent, { id }, ctx) => ctx.loadUser(id),
    summary: async (_parent, _args, ctx) => {
      const user: UserRow | null = await ctx.loadUser('u1');
      return { topBuyer: user, featuredOrder: null };
    },
  },
  User: {
    id: parent => parent.user_id,
    fullName: parent => `${parent.first_name} ${parent.last_name}`,
    orders: (parent, _args, ctx) => ctx.loadOrdersForUser(parent.user_id),
  },
  Order: {
    id: parent => parent.order_id,
    totalAmount: parent => parent.total_cents / 100,
    buyer: async (parent, _args, ctx) => {
      const user = await ctx.loadUser(parent.buyer_id);
      if (!user) throw new Error('missing buyer');
      return user;
    },
  },
};
