/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type StockChange = {
  reason?: StockChangeReason;
  sku: string;
  units: number;
};

export type StockChangeReason =
  | 'COUNTED'
  | 'DAMAGED'
  | 'RECEIVED';

export type ApplyStockChangesMutationVariables = Exact<{
  changes: Array<StockChange> | StockChange;
}>;


export type ApplyStockChangesMutation = { results: Array<
    | { __typename: 'AppliedStockChange', sku: string, available: number }
    | { __typename: 'RejectedStockChange', sku: string, message: string }
  > };
