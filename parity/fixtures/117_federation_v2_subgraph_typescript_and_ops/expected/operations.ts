/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ResolveSubgraphEntitiesQueryVariables = Exact<{
  representations: Array<unknown> | unknown;
}>;


export type ResolveSubgraphEntitiesQuery = { _service: { sdl: string | null }, _entities: Array<
    | { __typename: 'Account', id: string }
    | { __typename: 'Product', id: string, sku: string, name: string, price: number, shippingEstimate: number }
    | { __typename: 'Review', id: string, rating: number, authorHandle: string }
   | null>, product: { id: string, name: string, reviews: Array<{ id: string, rating: number }> } | null };
