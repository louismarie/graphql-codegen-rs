/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type SearchMarketplaceQueryVariables = Exact<{
  text: string;
}>;


export type SearchMarketplaceQuery = { search: Array<
    | { __typename: 'Listing', id: string, title: string, seller: { displayName: string } }
    | { __typename: 'Seller', id: string, displayName: string }
  > };
