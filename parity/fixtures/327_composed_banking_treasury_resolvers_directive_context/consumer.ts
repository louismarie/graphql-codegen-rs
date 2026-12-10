import type { Resolvers } from './resolvers';

export const bankResolvers: Resolvers = {
  BankAccount: {
    balance: (parent, _args, ctx) => {
      const _id: string = ctx.bankerId;
      void _id;
      return parent.balanceStr;
    },
  },
};
