/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type MessageSummaryFragment = { __typename: 'Message', id: string, body: string, sender: { __typename: 'ChatUser', handle: string } };

export type LoadMessagesQueryVariables = Exact<{
  roomId: string | number;
}>;


export type LoadMessagesQuery = { __typename: 'Query', messages: Array<{ __typename: 'Message', id: string, body: string, sender: { __typename: 'ChatUser', handle: string } }> };

export type SendMessageMutationVariables = Exact<{
  roomId: string | number;
  body: string;
}>;


export type SendMessageMutation = { __typename: 'Mutation', postMessage: { __typename: 'Message', id: string, body: string, sender: { __typename: 'ChatUser', handle: string } } };

export type WatchMessagesSubscriptionVariables = Exact<{
  roomId: string | number;
}>;


export type WatchMessagesSubscription = { __typename: 'Subscription', messagePosted: { __typename: 'Message', id: string, body: string, sender: { __typename: 'ChatUser', handle: string } } };
