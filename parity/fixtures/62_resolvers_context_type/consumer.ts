import type { Resolvers } from './resolvers';

export const resolvers: Resolvers = {
  Query: {
    project: async (_parent, { id }, ctx) => {
      return ctx.db.findProject(id);
    },
    requestEcho: (_parent, _args, ctx) => {
      const reqId: string = ctx.requestId;
      return reqId;
    },
  },
  Mutation: {
    archiveProject: async (_parent, { id }, ctx) => {
      if (!ctx.currentUserId) return null;
      const existing = await ctx.db.findProject(id);
      return existing ? { ...existing, archived: true } : null;
    },
  },
};
