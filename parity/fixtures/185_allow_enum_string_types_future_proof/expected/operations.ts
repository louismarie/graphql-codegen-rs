/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type OrderSearch = {
  readonly state?: OrderState | null | undefined;
  readonly states: ReadonlyArray<OrderState>;
};

export type OrderState =
  | 'CANCELLED'
  | 'DRAFT'
  | 'PAID'
  | 'SHIPPED'
  | '%future added value';

export type SearchOrdersQueryVariables = Exact<{
  search?: OrderSearch | null | undefined;
}>;


export type SearchOrdersQuery = { readonly orders: ReadonlyArray<{ readonly id: string, readonly state: OrderState, readonly history: ReadonlyArray<OrderState> }> };
