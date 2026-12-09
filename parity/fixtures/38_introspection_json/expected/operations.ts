/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type InvoiceFilter = {
  limit?: number;
  search?: string | null | undefined;
  state?: InvoiceState | null | undefined;
};

/** Lifecycle state of an invoice */
export type InvoiceState =
  | 'CANCELED'
  | 'PAID'
  /** Waiting for payment */
  | 'PENDING'
  | 'VOIDED';

export type LookupKey =
  {   byId: string | number; byRef?: never; }
  |  { byId?: never;   byRef: string; };

export type ListInvoicesQueryVariables = Exact<{
  filter?: InvoiceFilter | null | undefined;
  key: LookupKey;
}>;


export type ListInvoicesQuery = { invoice: { id: string, amountCents: number, state: InvoiceState, metadata: Record<string, unknown> | null } | null, invoices: Array<{ id: string, createdAt: string, state: InvoiceState }>, documents: Array<
    | { __typename: 'CreditNote', id: string, reason: string }
    | { __typename: 'Invoice', id: string, amountCents: number }
  > };

export type PayInvoiceMutationVariables = Exact<{
  id: string | number;
}>;


export type PayInvoiceMutation = { markPaid: { id: string, state: InvoiceState } };
