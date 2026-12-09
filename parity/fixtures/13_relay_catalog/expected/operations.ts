/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ProductCardFragment = { id: string, name: string, priceCents: number };

export type BrowseCatalogQueryVariables = Exact<{
  first?: number | null | undefined;
  cursor?: string | null | undefined;
  selected: string | number;
}>;


export type BrowseCatalogQuery = { products: { edges: Array<{ cursor: string, node: { id: string, name: string, priceCents: number } }>, pageInfo: { endCursor: string | null, hasNextPage: boolean } }, node: { __typename: 'CatalogProduct', id: string, name: string, priceCents: number } | null };
