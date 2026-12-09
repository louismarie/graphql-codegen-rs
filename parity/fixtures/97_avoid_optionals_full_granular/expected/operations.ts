/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type FilterInput = {
  limit?: number | null;
  query?: string | null;
  requiredTag: string;
};

export type ListItemsQueryVariables = Exact<{
  filter: FilterInput | null;
  limit?: number | null;
  cursor: string | null;
}>;


export type ListItemsQuery = { items: Array<{ id: string, note: string | null | undefined, blob: unknown }> };
