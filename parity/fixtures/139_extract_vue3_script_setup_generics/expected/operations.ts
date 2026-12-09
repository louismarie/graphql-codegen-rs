/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ItemFieldsFragment = { id: string, label: string };

export type VueGenericListItemsQueryVariables = Exact<{ [key: string]: never; }>;


export type VueGenericListItemsQuery = { items: Array<{ score: number, id: string, label: string }> };

export type VueGenericGetItemQueryVariables = Exact<{
  id: string | number;
}>;


export type VueGenericGetItemQuery = { item: { id: string, label: string } | null };
