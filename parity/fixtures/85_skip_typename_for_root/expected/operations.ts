/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type GetMeQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMeQuery = { version: string, me: { __typename: 'User', id: string, name: string } | null };

export type GetMeWithExplicitRootTypenameQueryVariables = Exact<{ [key: string]: never; }>;


export type GetMeWithExplicitRootTypenameQuery = { __typename: 'Query', me: { __typename: 'User', id: string } | null };

export type RenameMeMutationVariables = Exact<{
  name: string;
}>;


export type RenameMeMutation = { rename: { __typename: 'User', id: string, name: string } };

export type OnUserUpdatedSubscriptionVariables = Exact<{ [key: string]: never; }>;


export type OnUserUpdatedSubscription = { userUpdated: { __typename: 'User', id: string } };
