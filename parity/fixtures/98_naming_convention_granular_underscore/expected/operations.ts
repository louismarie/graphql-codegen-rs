/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type OrderState =
  | 'completed_v2'
  | 'in_progress'
  | 'ready_for_pickup';

export type GetOrderItemsQueryVariables = Exact<{
  state?: OrderState | null | undefined;
}>;


export type GetOrderItemsQuery = { order_items: Array<{ id: string, state: OrderState }> };
