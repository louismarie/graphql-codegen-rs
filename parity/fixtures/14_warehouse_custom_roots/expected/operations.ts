/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type StockAdjustment = {
  delta: number;
  sku: string;
  warehouseId: string | number;
};

export type WarehouseStockQueryVariables = Exact<{
  sku: string;
  warehouseId: string | number;
}>;


export type WarehouseStockQuery = { stock: { onHand: number, warehouse: { name: string } } | null };

export type AdjustStockMutationVariables = Exact<{
  input: StockAdjustment;
}>;


export type AdjustStockMutation = { adjustStock: { sku: string, onHand: number } };
