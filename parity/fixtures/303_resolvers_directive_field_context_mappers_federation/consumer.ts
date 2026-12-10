import type { Resolvers } from './resolvers';

export const resolvers: Resolvers = {
  Query: {
    account: (_parent, args, ctx) => ({
      id: args.id,
      handle: ctx.userId,
      secretHash: 'redacted',
    }),
    principal: (_parent, args) => ({
      __typename: 'Bot',
      id: args.id,
      webhookUrl: 'https://example.test/hook',
    }),
  },
  Account: {
    __resolveReference: ref => ({
      id: ref.id,
      handle: 'ref',
      secretHash: 'redacted',
    }),
    secretAudit: (parent, _args, ctx) => parent.secretHash + ':' + ctx.auditReason,
  },
};
