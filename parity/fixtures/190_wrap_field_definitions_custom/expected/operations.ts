/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type RepoFilter = {
  name?: string | null | undefined;
  tag?: TagKind | null | undefined;
};

export type TagKind =
  | 'LANG'
  | 'TOPIC';

export type RepoDetailsQueryVariables = Exact<{
  id: string | number;
  filter?: RepoFilter | null | undefined;
}>;


export type RepoDetailsQuery = { repo: { id: string, name: string, description: string | null, tags: Array<TagKind> } | null };
