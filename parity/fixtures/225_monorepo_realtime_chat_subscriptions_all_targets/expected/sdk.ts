/* realtime chat monorepo */
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type PresenceStatus =
  | 'AWAY'
  | 'OFFLINE'
  | 'ONLINE';

export type LiveMessagesQueryVariables = Exact<{
  roomId: string | number;
  limit?: number | null | undefined;
}>;


export type LiveMessagesQuery = { recentMessages: Array<{ id: string, text: string, author:
      | { __typename: 'BotUser', version: string, id: string, displayName: string }
      | { __typename: 'HumanUser', status: PresenceStatus, id: string, displayName: string }
     }> };

export type SendChatMessageMutationVariables = Exact<{
  roomId: string | number;
  text: string;
}>;


export type SendChatMessageMutation = { sendMessage: { id: string, roomId: string, text: string, author:
      | { __typename: 'BotUser', version: string, id: string, displayName: string }
      | { __typename: 'HumanUser', status: PresenceStatus, id: string, displayName: string }
     } };

export type OnChatMessageSubscriptionVariables = Exact<{
  roomId: string | number;
}>;


export type OnChatMessageSubscription = { messageAdded: { id: string, roomId: string, text: string, author:
      | { __typename: 'BotUser', version: string, id: string, displayName: string }
      | { __typename: 'HumanUser', status: PresenceStatus, id: string, displayName: string }
     } };

type ParticipantSummary_BotUser_Fragment = { __typename: 'BotUser', version: string, id: string, displayName: string };

type ParticipantSummary_HumanUser_Fragment = { __typename: 'HumanUser', status: PresenceStatus, id: string, displayName: string };

export type ParticipantSummaryFragment =
  | ParticipantSummary_BotUser_Fragment
  | ParticipantSummary_HumanUser_Fragment
;

export const ParticipantSummaryFragmentDoc = `
    fragment ParticipantSummary on Participant {
  __typename
  id
  displayName
  ... on HumanUser {
    status
  }
  ... on BotUser {
    version
  }
}
    `;
export const LiveMessagesDocument = `
    query LiveMessages($roomId: ID!, $limit: Int = 50) @live {
  recentMessages(roomId: $roomId, limit: $limit) {
    id
    text
    author {
      ...ParticipantSummary
    }
  }
}
    fragment ParticipantSummary on Participant {
  __typename
  id
  displayName
  ... on HumanUser {
    status
  }
  ... on BotUser {
    version
  }
}`;
export const SendChatMessageDocument = `
    mutation SendChatMessage($roomId: ID!, $text: String!) {
  sendMessage(roomId: $roomId, text: $text) {
    id
    roomId
    text
    author {
      ...ParticipantSummary
    }
  }
}
    fragment ParticipantSummary on Participant {
  __typename
  id
  displayName
  ... on HumanUser {
    status
  }
  ... on BotUser {
    version
  }
}`;
export const OnChatMessageDocument = `
    subscription OnChatMessage($roomId: ID!) {
  messageAdded(roomId: $roomId) {
    id
    roomId
    text
    author {
      ...ParticipantSummary
    }
  }
}
    fragment ParticipantSummary on Participant {
  __typename
  id
  displayName
  ... on HumanUser {
    status
  }
  ... on BotUser {
    version
  }
}`;
export type Requester<C = {}> = <R, V>(doc: string, vars?: V, options?: C) => Promise<R> | AsyncIterable<R>
export function getSdk<C>(requester: Requester<C>) {
  return {
    LiveMessages(variables: LiveMessagesQueryVariables, options?: C): AsyncIterable<LiveMessagesQuery> {
      return requester<LiveMessagesQuery, LiveMessagesQueryVariables>(LiveMessagesDocument, variables, options) as AsyncIterable<LiveMessagesQuery>;
    },
    SendChatMessage(variables: SendChatMessageMutationVariables, options?: C): Promise<SendChatMessageMutation> {
      return requester<SendChatMessageMutation, SendChatMessageMutationVariables>(SendChatMessageDocument, variables, options) as Promise<SendChatMessageMutation>;
    },
    OnChatMessage(variables: OnChatMessageSubscriptionVariables, options?: C): AsyncIterable<OnChatMessageSubscription> {
      return requester<OnChatMessageSubscription, OnChatMessageSubscriptionVariables>(OnChatMessageDocument, variables, options) as AsyncIterable<OnChatMessageSubscription>;
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;