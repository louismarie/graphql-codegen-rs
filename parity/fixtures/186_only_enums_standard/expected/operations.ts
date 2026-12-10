/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type Currency =
  | 'EUR'
  | 'GBP'
  | 'USD';

export type GetInvoiceQueryVariables = Exact<{
  id: string | number;
}>;


export type GetInvoiceQuery = { invoice: { id: string, currency: Currency } | null };
