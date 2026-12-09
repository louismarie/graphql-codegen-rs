import type { Resolvers, Message } from './resolvers';

async function* singleMessageStream(channelId: string): AsyncGenerator<{ messageAdded: Message }> {
  yield {
    messageAdded: { id: 'm1', channelId, body: 'hello' },
  };
}

export const resolvers: Resolvers = {
  Query: {
    recentMessages: () => [],
  },
  Subscription: {
    messageAdded: {
      subscribe: (_parent, args) => singleMessageStream(args.channelId),
      resolve: (payload: { messageAdded: Message }) => payload.messageAdded,
    },
    typingChanged: {
      subscribe: async function* (_parent, args) {
        yield {
          typingChanged: {
            channelId: args.channelId ?? 'general',
            userId: 'u1',
            isTyping: true,
          },
        };
      },
    },
  },
};
