/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type ShippingTier =
  | 'economy_ground'
  | 'next_day'
  | 'same_day';

export type ListShippingQuotesQueryVariables = Exact<{
  tier?: ShippingTier | null | undefined;
}>;


export type ListShippingQuotesQuery = { shipping_quotes: Array<{ id: string, tier: ShippingTier }> };
