/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AccountFilter = {
  and?: Array<AccountFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<AccountState> | null | undefined;
  updatedAfter?: unknown;
};

export type AccountState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type AddressFilter = {
  and?: Array<AddressFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<AddressState> | null | undefined;
  updatedAfter?: unknown;
};

export type AddressState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CategoryFilter = {
  and?: Array<CategoryFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CategoryState> | null | undefined;
  updatedAfter?: unknown;
};

export type CategoryState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ContactFilter = {
  and?: Array<ContactFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ContactState> | null | undefined;
  updatedAfter?: unknown;
};

export type ContactState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CouponFilter = {
  and?: Array<CouponFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CouponState> | null | undefined;
  updatedAfter?: unknown;
};

export type CouponState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CustomerFilter = {
  and?: Array<CustomerFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<CustomerState> | null | undefined;
  updatedAfter?: unknown;
};

export type CustomerState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type DeliveryFilter = {
  and?: Array<DeliveryFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<DeliveryState> | null | undefined;
  updatedAfter?: unknown;
};

export type DeliveryState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type InventoryFilter = {
  and?: Array<InventoryFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<InventoryState> | null | undefined;
  updatedAfter?: unknown;
};

export type InventoryState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type InvoiceFilter = {
  and?: Array<InvoiceFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<InvoiceState> | null | undefined;
  updatedAfter?: unknown;
};

export type InvoiceState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type NotificationFilter = {
  and?: Array<NotificationFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<NotificationState> | null | undefined;
  updatedAfter?: unknown;
};

export type NotificationState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type OrderFilter = {
  and?: Array<OrderFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<OrderState> | null | undefined;
  updatedAfter?: unknown;
};

export type OrderLineFilter = {
  and?: Array<OrderLineFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<OrderLineState> | null | undefined;
  updatedAfter?: unknown;
};

export type OrderLineState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type OrderState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type PaymentFilter = {
  and?: Array<PaymentFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PaymentState> | null | undefined;
  updatedAfter?: unknown;
};

export type PaymentState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ProductFilter = {
  and?: Array<ProductFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ProductState> | null | undefined;
  updatedAfter?: unknown;
};

export type ProductState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type PromotionFilter = {
  and?: Array<PromotionFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PromotionState> | null | undefined;
  updatedAfter?: unknown;
};

export type PromotionState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type PurchaseOrderFilter = {
  and?: Array<PurchaseOrderFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<PurchaseOrderState> | null | undefined;
  updatedAfter?: unknown;
};

export type PurchaseOrderState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type RefundFilter = {
  and?: Array<RefundFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<RefundState> | null | undefined;
  updatedAfter?: unknown;
};

export type RefundState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ReturnFilter = {
  and?: Array<ReturnFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ReturnState> | null | undefined;
  updatedAfter?: unknown;
};

export type ReturnState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ReviewFilter = {
  and?: Array<ReviewFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ReviewState> | null | undefined;
  updatedAfter?: unknown;
};

export type ReviewState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type ShipmentFilter = {
  and?: Array<ShipmentFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<ShipmentState> | null | undefined;
  updatedAfter?: unknown;
};

export type ShipmentState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type SupplierFilter = {
  and?: Array<SupplierFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SupplierState> | null | undefined;
  updatedAfter?: unknown;
};

export type SupplierState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type SupportAgentFilter = {
  and?: Array<SupportAgentFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SupportAgentState> | null | undefined;
  updatedAfter?: unknown;
};

export type SupportAgentState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type SupportTicketFilter = {
  and?: Array<SupportTicketFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<SupportTicketState> | null | undefined;
  updatedAfter?: unknown;
};

export type SupportTicketState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type WarehouseFilter = {
  and?: Array<WarehouseFilter> | null | undefined;
  ids?: Array<string | number> | null | undefined;
  states?: Array<WarehouseState> | null | undefined;
  updatedAfter?: unknown;
};

export type WarehouseState =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'PENDING';

export type CustomerSummaryFragment = { id: string, publicId: unknown, label: string, state: CustomerState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type AccountSummaryFragment = { id: string, publicId: unknown, label: string, state: AccountState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type ContactSummaryFragment = { id: string, publicId: unknown, label: string, state: ContactState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type AddressSummaryFragment = { id: string, publicId: unknown, label: string, state: AddressState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type ProductSummaryFragment = { id: string, publicId: unknown, label: string, state: ProductState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type CategorySummaryFragment = { id: string, publicId: unknown, label: string, state: CategoryState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type InventorySummaryFragment = { id: string, publicId: unknown, label: string, state: InventoryState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type WarehouseSummaryFragment = { id: string, publicId: unknown, label: string, state: WarehouseState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type SupplierSummaryFragment = { id: string, publicId: unknown, label: string, state: SupplierState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type PurchaseOrderSummaryFragment = { id: string, publicId: unknown, label: string, state: PurchaseOrderState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type OrderSummaryFragment = { id: string, publicId: unknown, label: string, state: OrderState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type OrderLineSummaryFragment = { id: string, publicId: unknown, label: string, state: OrderLineState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type ShipmentSummaryFragment = { id: string, publicId: unknown, label: string, state: ShipmentState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type DeliverySummaryFragment = { id: string, publicId: unknown, label: string, state: DeliveryState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type InvoiceSummaryFragment = { id: string, publicId: unknown, label: string, state: InvoiceState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type PaymentSummaryFragment = { id: string, publicId: unknown, label: string, state: PaymentState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type RefundSummaryFragment = { id: string, publicId: unknown, label: string, state: RefundState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type ReturnSummaryFragment = { id: string, publicId: unknown, label: string, state: ReturnState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type PromotionSummaryFragment = { id: string, publicId: unknown, label: string, state: PromotionState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type CouponSummaryFragment = { id: string, publicId: unknown, label: string, state: CouponState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type SupportTicketSummaryFragment = { id: string, publicId: unknown, label: string, state: SupportTicketState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type SupportAgentSummaryFragment = { id: string, publicId: unknown, label: string, state: SupportAgentState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type ReviewSummaryFragment = { id: string, publicId: unknown, label: string, state: ReviewState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type NotificationSummaryFragment = { id: string, publicId: unknown, label: string, state: NotificationState, updatedAt: unknown, revision: unknown, tags: Array<string> };

export type BrowseCustomerQueryVariables = Exact<{
  filter?: CustomerFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseCustomerQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: CustomerState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Customer', id: string, publicId: unknown, label: string, state: CustomerState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'CustomerNote', body: string, subject: { id: string } }
  > };

export type SetCustomerStateMutationVariables = Exact<{
  id: string | number;
  state: CustomerState;
}>;


export type SetCustomerStateMutation = { change: { occurredAt: unknown, previousState: CustomerState | null, record: { id: string, publicId: unknown, label: string, state: CustomerState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type WatchCustomerSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchCustomerSubscription = { watchCustomer: { occurredAt: unknown, record: { id: string, publicId: unknown, label: string, state: CustomerState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type BrowseAccountQueryVariables = Exact<{
  filter?: AccountFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseAccountQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: AccountState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Account', id: string, publicId: unknown, label: string, state: AccountState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'AccountNote', body: string, subject: { id: string } }
  > };

export type BrowseContactQueryVariables = Exact<{
  filter?: ContactFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseContactQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: ContactState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Contact', id: string, publicId: unknown, label: string, state: ContactState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'ContactNote', body: string, subject: { id: string } }
  > };

export type BrowseAddressQueryVariables = Exact<{
  filter?: AddressFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseAddressQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: AddressState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Address', id: string, publicId: unknown, label: string, state: AddressState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'AddressNote', body: string, subject: { id: string } }
  > };

export type BrowseProductQueryVariables = Exact<{
  filter?: ProductFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseProductQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: ProductState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Product', id: string, publicId: unknown, label: string, state: ProductState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'ProductNote', body: string, subject: { id: string } }
  > };

export type SetProductStateMutationVariables = Exact<{
  id: string | number;
  state: ProductState;
}>;


export type SetProductStateMutation = { change: { occurredAt: unknown, previousState: ProductState | null, record: { id: string, publicId: unknown, label: string, state: ProductState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type WatchProductSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchProductSubscription = { watchProduct: { occurredAt: unknown, record: { id: string, publicId: unknown, label: string, state: ProductState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type BrowseCategoryQueryVariables = Exact<{
  filter?: CategoryFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseCategoryQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: CategoryState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Category', id: string, publicId: unknown, label: string, state: CategoryState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'CategoryNote', body: string, subject: { id: string } }
  > };

export type BrowseInventoryQueryVariables = Exact<{
  filter?: InventoryFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseInventoryQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: InventoryState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Inventory', id: string, publicId: unknown, label: string, state: InventoryState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'InventoryNote', body: string, subject: { id: string } }
  > };

export type SetInventoryStateMutationVariables = Exact<{
  id: string | number;
  state: InventoryState;
}>;


export type SetInventoryStateMutation = { change: { occurredAt: unknown, previousState: InventoryState | null, record: { id: string, publicId: unknown, label: string, state: InventoryState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type WatchInventorySubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchInventorySubscription = { watchInventory: { occurredAt: unknown, record: { id: string, publicId: unknown, label: string, state: InventoryState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type BrowseWarehouseQueryVariables = Exact<{
  filter?: WarehouseFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseWarehouseQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: WarehouseState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Warehouse', id: string, publicId: unknown, label: string, state: WarehouseState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'WarehouseNote', body: string, subject: { id: string } }
  > };

export type BrowseSupplierQueryVariables = Exact<{
  filter?: SupplierFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseSupplierQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: SupplierState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Supplier', id: string, publicId: unknown, label: string, state: SupplierState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'SupplierNote', body: string, subject: { id: string } }
  > };

export type BrowsePurchaseOrderQueryVariables = Exact<{
  filter?: PurchaseOrderFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowsePurchaseOrderQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: PurchaseOrderState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'PurchaseOrder', id: string, publicId: unknown, label: string, state: PurchaseOrderState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'PurchaseOrderNote', body: string, subject: { id: string } }
  > };

export type BrowseOrderQueryVariables = Exact<{
  filter?: OrderFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseOrderQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: OrderState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Order', id: string, publicId: unknown, label: string, state: OrderState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'OrderNote', body: string, subject: { id: string } }
  > };

export type SetOrderStateMutationVariables = Exact<{
  id: string | number;
  state: OrderState;
}>;


export type SetOrderStateMutation = { change: { occurredAt: unknown, previousState: OrderState | null, record: { id: string, publicId: unknown, label: string, state: OrderState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type WatchOrderSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchOrderSubscription = { watchOrder: { occurredAt: unknown, record: { id: string, publicId: unknown, label: string, state: OrderState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type BrowseOrderLineQueryVariables = Exact<{
  filter?: OrderLineFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseOrderLineQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: OrderLineState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'OrderLine', id: string, publicId: unknown, label: string, state: OrderLineState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'OrderLineNote', body: string, subject: { id: string } }
  > };

export type BrowseShipmentQueryVariables = Exact<{
  filter?: ShipmentFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseShipmentQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: ShipmentState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Shipment', id: string, publicId: unknown, label: string, state: ShipmentState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'ShipmentNote', body: string, subject: { id: string } }
  > };

export type SetShipmentStateMutationVariables = Exact<{
  id: string | number;
  state: ShipmentState;
}>;


export type SetShipmentStateMutation = { change: { occurredAt: unknown, previousState: ShipmentState | null, record: { id: string, publicId: unknown, label: string, state: ShipmentState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type WatchShipmentSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchShipmentSubscription = { watchShipment: { occurredAt: unknown, record: { id: string, publicId: unknown, label: string, state: ShipmentState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type BrowseDeliveryQueryVariables = Exact<{
  filter?: DeliveryFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseDeliveryQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: DeliveryState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Delivery', id: string, publicId: unknown, label: string, state: DeliveryState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'DeliveryNote', body: string, subject: { id: string } }
  > };

export type BrowseInvoiceQueryVariables = Exact<{
  filter?: InvoiceFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseInvoiceQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: InvoiceState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Invoice', id: string, publicId: unknown, label: string, state: InvoiceState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'InvoiceNote', body: string, subject: { id: string } }
  > };

export type BrowsePaymentQueryVariables = Exact<{
  filter?: PaymentFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowsePaymentQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: PaymentState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Payment', id: string, publicId: unknown, label: string, state: PaymentState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'PaymentNote', body: string, subject: { id: string } }
  > };

export type SetPaymentStateMutationVariables = Exact<{
  id: string | number;
  state: PaymentState;
}>;


export type SetPaymentStateMutation = { change: { occurredAt: unknown, previousState: PaymentState | null, record: { id: string, publicId: unknown, label: string, state: PaymentState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type WatchPaymentSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchPaymentSubscription = { watchPayment: { occurredAt: unknown, record: { id: string, publicId: unknown, label: string, state: PaymentState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type BrowseRefundQueryVariables = Exact<{
  filter?: RefundFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseRefundQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: RefundState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Refund', id: string, publicId: unknown, label: string, state: RefundState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'RefundNote', body: string, subject: { id: string } }
  > };

export type BrowseReturnQueryVariables = Exact<{
  filter?: ReturnFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseReturnQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: ReturnState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Return', id: string, publicId: unknown, label: string, state: ReturnState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'ReturnNote', body: string, subject: { id: string } }
  > };

export type SetReturnStateMutationVariables = Exact<{
  id: string | number;
  state: ReturnState;
}>;


export type SetReturnStateMutation = { change: { occurredAt: unknown, previousState: ReturnState | null, record: { id: string, publicId: unknown, label: string, state: ReturnState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type WatchReturnSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchReturnSubscription = { watchReturn: { occurredAt: unknown, record: { id: string, publicId: unknown, label: string, state: ReturnState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type BrowsePromotionQueryVariables = Exact<{
  filter?: PromotionFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowsePromotionQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: PromotionState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Promotion', id: string, publicId: unknown, label: string, state: PromotionState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'PromotionNote', body: string, subject: { id: string } }
  > };

export type BrowseCouponQueryVariables = Exact<{
  filter?: CouponFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseCouponQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: CouponState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Coupon', id: string, publicId: unknown, label: string, state: CouponState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'CouponNote', body: string, subject: { id: string } }
  > };

export type BrowseSupportTicketQueryVariables = Exact<{
  filter?: SupportTicketFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseSupportTicketQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: SupportTicketState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'SupportTicket', id: string, publicId: unknown, label: string, state: SupportTicketState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'SupportTicketNote', body: string, subject: { id: string } }
  > };

export type SetSupportTicketStateMutationVariables = Exact<{
  id: string | number;
  state: SupportTicketState;
}>;


export type SetSupportTicketStateMutation = { change: { occurredAt: unknown, previousState: SupportTicketState | null, record: { id: string, publicId: unknown, label: string, state: SupportTicketState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type WatchSupportTicketSubscriptionVariables = Exact<{
  ids: Array<string | number> | string | number;
}>;


export type WatchSupportTicketSubscription = { watchSupportTicket: { occurredAt: unknown, record: { id: string, publicId: unknown, label: string, state: SupportTicketState, updatedAt: unknown, revision: unknown, tags: Array<string> } } };

export type BrowseSupportAgentQueryVariables = Exact<{
  filter?: SupportAgentFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseSupportAgentQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: SupportAgentState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'SupportAgent', id: string, publicId: unknown, label: string, state: SupportAgentState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'SupportAgentNote', body: string, subject: { id: string } }
  > };

export type BrowseReviewQueryVariables = Exact<{
  filter?: ReviewFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseReviewQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: ReviewState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Review', id: string, publicId: unknown, label: string, state: ReviewState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'ReviewNote', body: string, subject: { id: string } }
  > };

export type BrowseNotificationQueryVariables = Exact<{
  filter?: NotificationFilter | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
  text: string;
}>;


export type BrowseNotificationQuery = { page: { nextCursor: string | null, edges: Array<{ cursor: string, node: { id: string, publicId: unknown, label: string, state: NotificationState, updatedAt: unknown, revision: unknown, tags: Array<string>, recentNotes: Array<{ body: string, createdAt: unknown }>, related: { id: string, label: string } | null } }> }, hits: Array<
    | { __typename: 'Notification', id: string, publicId: unknown, label: string, state: NotificationState, updatedAt: unknown, revision: unknown, tags: Array<string> }
    | { __typename: 'NotificationNote', body: string, subject: { id: string } }
  > };
