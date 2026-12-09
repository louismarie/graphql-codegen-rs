/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ProfileHeaderFragment = { id: string, handle: string } & { ' $fragmentName'?: 'ProfileHeaderFragment' };

export type ProfileExtraFragment = { bio: string | null, avatarUrl: string | null } & { ' $fragmentName'?: 'ProfileExtraFragment' };

export type GetProfileQueryVariables = Exact<{
  id: string | number;
  withExtra: boolean;
}>;


export type GetProfileQuery = { profile: { ' $fragmentRefs'?: { 'ProfileHeaderFragment': ProfileHeaderFragment } } & { ' $fragmentRefs'?: { 'ProfileExtraFragment': ProfileExtraFragment } } | null };
