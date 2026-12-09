/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** Lifecycle of a fulfillment request. */
export type Status =
  /** Ready to be picked. */
  | 'ACTIVE'
  /** Items are being picked. */
  | 'IN_PROGRESS'
  /** Retained for older shipment records. */
  | 'SENT'
  | 'SHIPPED';

export type FulfillmentQueueQueryVariables = Exact<{
  status?: Status | null | undefined;
  first?: number | null | undefined;
}>;


export type FulfillmentQueueQuery = { fulfillments: Array<{ reference: string, status: Status }> };
