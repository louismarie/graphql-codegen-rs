/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type CustomerTier =
  | 'PLUS'
  | 'STANDARD'
  | 'VIP';

export type ReserveStockInput = {
  quantity: number;
  sku: string;
};

export type CustomerCoreFragment = { id: string, displayName: string, tier: CustomerTier };

export type FetchCustomerQueryVariables = Exact<{
  id: string | number;
}>;


export type FetchCustomerQuery = { customer: { id: string, displayName: string, tier: CustomerTier, reviews: Array<{ id: string, rating: number }> } | null };

export type ReserveItemMutationVariables = Exact<{
  input: ReserveStockInput;
}>;


export type ReserveItemMutation = { reserveStock: { sku: string, availableQty: number } };

export const ShopNamedOps = {
  Query: {
    FetchCustomer: 'FetchCustomer' as const
  },
  Mutation: {
    ReserveItem: 'ReserveItem' as const
  },
  Fragment: {
    CustomerCore: 'CustomerCore' as const
  }
}