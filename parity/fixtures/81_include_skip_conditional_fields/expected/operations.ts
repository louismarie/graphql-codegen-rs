/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type UserExtraFragment = { name: string, bio: string | null };

export type ConditionalFieldsQueryVariables = Exact<{
  inc: boolean;
  sk: boolean;
}>;


export type ConditionalFieldsQuery = { user: { __typename?: 'User', id: string, name?: string, bio?: string | null, kind: 'User', aliasedName?: string, profile?: { avatar: string }, friend?: { avatar?: string, tagline?: string | null } | null } & { bio?: string | null, aliasedBio?: string | null, profile?: { tagline: string | null } } & { name?: string, kind2: 'User' } & { name?: string, bio?: string | null }, node: { id: string } & { name?: string } | null };
