/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Filter = {
  readonly matrix?: ReadonlyArray<ReadonlyArray<number> | null | undefined> | null | undefined;
  readonly tags?: ReadonlyArray<Tag> | null | undefined;
};

export type Tag =
  | 'ALPHA'
  | 'BETA';

export type SearchItemsQueryVariables = Exact<{
  ids: ReadonlyArray<string | number>;
  tags?: ReadonlyArray<Tag | null | undefined> | null | undefined;
  matrix?: ReadonlyArray<ReadonlyArray<string> | null | undefined> | null | undefined;
  filter?: Filter | null | undefined;
}>;


export type SearchItemsQuery = { readonly search: ReadonlyArray<string> };
