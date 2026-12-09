/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type OrderLineDetailQueryVariables = Exact<{
  id: string | number;
}>;


export type OrderLineDetailQuery = { line: { id: string, default: boolean, type: string, item: { sku: string, class: string | null, delete: boolean } } | null };
