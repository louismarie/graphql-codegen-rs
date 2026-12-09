/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
export type AuditSeverity =
  | 'CRITICAL'
  | 'INFO'
  | 'WARNING';

export type BillingPlan =
  | 'ENTERPRISE'
  | 'GROWTH'
  | 'STARTER';

export type CarrierKind =
  | 'DHL'
  | 'FEDEX'
  | 'INTERNAL'
  | 'UPS';

export type CloudRegion =
  | 'AP_SOUTH'
  | 'EU_WEST'
  | 'US_EAST';

export type CreateOrderInput = {
  readonly currency?: CurrencyCode | null | undefined;
  readonly customerId: string | number;
  readonly lines: ReadonlyArray<CreateOrderLineInput>;
};

export type CreateOrderLineInput = {
  readonly productId: string | number;
  readonly quantity: number;
};

export type CreateProjectInput = {
  readonly budgetCents?: number | null | undefined;
  readonly code: string;
  readonly name: string;
  readonly workspaceId: string | number;
};

export type CreateWebhookInput = {
  readonly endpointUrl: string;
  readonly subscribedEvents: ReadonlyArray<WebhookEventType>;
  readonly workspaceId: string | number;
};

export type CurrencyCode =
  | 'EUR'
  | 'GBP'
  | 'JPY'
  | 'USD';

export type DateTime_Comparison_Exp = {
  readonly _eq?: string | null | undefined;
  readonly _gt?: string | null | undefined;
  readonly _gte?: string | null | undefined;
  readonly _lt?: string | null | undefined;
  readonly _lte?: string | null | undefined;
};

export type Int_Comparison_Exp = {
  readonly _eq?: number | null | undefined;
  readonly _gt?: number | null | undefined;
  readonly _gte?: number | null | undefined;
  readonly _is_null?: boolean | null | undefined;
  readonly _lt?: number | null | undefined;
  readonly _lte?: number | null | undefined;
};

export type InvoiceStatus =
  | 'OPEN'
  | 'OVERDUE'
  | 'PAID'
  | 'VOID';

export type MarkInvoicePaidInput = {
  readonly invoiceId: string | number;
  readonly paidAt: string;
  readonly reference?: string | null | undefined;
};

export type OrderStatus =
  | 'CANCELLED'
  | 'CONFIRMED'
  | 'FULFILLED'
  | 'PENDING';

export type ProductCategory =
  | 'HARDWARE'
  | 'SERVICE'
  | 'SOFTWARE'
  | 'SUBSCRIPTION';

export type ProjectStatus =
  | 'ACTIVE'
  | 'ARCHIVED'
  | 'DRAFT'
  | 'PAUSED';

export type ShipmentStatus =
  | 'DELIVERED'
  | 'IN_TRANSIT'
  | 'LABEL_CREATED'
  | 'OUT_FOR_DELIVERY';

export type String_Comparison_Exp = {
  readonly _eq?: string | null | undefined;
  readonly _ilike?: string | null | undefined;
  readonly _in?: ReadonlyArray<string> | null | undefined;
  readonly _is_null?: boolean | null | undefined;
  readonly _neq?: string | null | undefined;
};

export type Uuid_Comparison_Exp = {
  readonly _eq?: string | null | undefined;
  readonly _in?: ReadonlyArray<string> | null | undefined;
};

export type UpdateOrderStatusInput = {
  readonly note?: string | null | undefined;
  readonly orderId: string | number;
  readonly status: OrderStatus;
};

export type UserRole =
  | 'ADMIN'
  | 'MEMBER'
  | 'OWNER'
  | 'VIEWER';

export type WebhookEventType =
  | 'INVOICE_PAID'
  | 'ORDER_CREATED'
  | 'SHIPMENT_DELIVERED'
  | 'USER_INVITED';

export type Invoice_Bool_Exp = {
  readonly _and?: ReadonlyArray<Invoice_Bool_Exp> | null | undefined;
  readonly _not?: Invoice_Bool_Exp | null | undefined;
  readonly _or?: ReadonlyArray<Invoice_Bool_Exp> | null | undefined;
  readonly createdAt?: DateTime_Comparison_Exp | null | undefined;
  readonly id?: Uuid_Comparison_Exp | null | undefined;
  readonly invoiceNumber?: String_Comparison_Exp | null | undefined;
};

export type Invoice_Order_By = {
  readonly createdAt?: Order_By | null | undefined;
  readonly id?: Order_By | null | undefined;
  readonly invoiceNumber?: Order_By | null | undefined;
};

export type Order_Bool_Exp = {
  readonly _and?: ReadonlyArray<Order_Bool_Exp> | null | undefined;
  readonly _not?: Order_Bool_Exp | null | undefined;
  readonly _or?: ReadonlyArray<Order_Bool_Exp> | null | undefined;
  readonly createdAt?: DateTime_Comparison_Exp | null | undefined;
  readonly id?: Uuid_Comparison_Exp | null | undefined;
  readonly itemCount?: Int_Comparison_Exp | null | undefined;
  readonly orderNumber?: String_Comparison_Exp | null | undefined;
};

export type Order_By =
  | 'asc'
  | 'asc_nulls_first'
  | 'asc_nulls_last'
  | 'desc'
  | 'desc_nulls_first'
  | 'desc_nulls_last';

export type Order_Order_By = {
  readonly createdAt?: Order_By | null | undefined;
  readonly id?: Order_By | null | undefined;
  readonly itemCount?: Order_By | null | undefined;
  readonly orderNumber?: Order_By | null | undefined;
};

export type Product_Bool_Exp = {
  readonly _and?: ReadonlyArray<Product_Bool_Exp> | null | undefined;
  readonly _not?: Product_Bool_Exp | null | undefined;
  readonly _or?: ReadonlyArray<Product_Bool_Exp> | null | undefined;
  readonly createdAt?: DateTime_Comparison_Exp | null | undefined;
  readonly id?: Uuid_Comparison_Exp | null | undefined;
  readonly sku?: String_Comparison_Exp | null | undefined;
  readonly stockCount?: Int_Comparison_Exp | null | undefined;
  readonly title?: String_Comparison_Exp | null | undefined;
};

export type Product_Order_By = {
  readonly createdAt?: Order_By | null | undefined;
  readonly id?: Order_By | null | undefined;
  readonly sku?: Order_By | null | undefined;
  readonly stockCount?: Order_By | null | undefined;
  readonly title?: Order_By | null | undefined;
};

export type Project_Bool_Exp = {
  readonly _and?: ReadonlyArray<Project_Bool_Exp> | null | undefined;
  readonly _not?: Project_Bool_Exp | null | undefined;
  readonly _or?: ReadonlyArray<Project_Bool_Exp> | null | undefined;
  readonly budgetCents?: Int_Comparison_Exp | null | undefined;
  readonly code?: String_Comparison_Exp | null | undefined;
  readonly createdAt?: DateTime_Comparison_Exp | null | undefined;
  readonly id?: Uuid_Comparison_Exp | null | undefined;
  readonly name?: String_Comparison_Exp | null | undefined;
  readonly spentCents?: Int_Comparison_Exp | null | undefined;
};

export type Project_Order_By = {
  readonly budgetCents?: Order_By | null | undefined;
  readonly code?: Order_By | null | undefined;
  readonly createdAt?: Order_By | null | undefined;
  readonly id?: Order_By | null | undefined;
  readonly name?: Order_By | null | undefined;
  readonly spentCents?: Order_By | null | undefined;
};

export type Shipment_Bool_Exp = {
  readonly _and?: ReadonlyArray<Shipment_Bool_Exp> | null | undefined;
  readonly _not?: Shipment_Bool_Exp | null | undefined;
  readonly _or?: ReadonlyArray<Shipment_Bool_Exp> | null | undefined;
  readonly createdAt?: DateTime_Comparison_Exp | null | undefined;
  readonly id?: Uuid_Comparison_Exp | null | undefined;
  readonly trackingCode?: String_Comparison_Exp | null | undefined;
  readonly weightGrams?: Int_Comparison_Exp | null | undefined;
};

export type Shipment_Order_By = {
  readonly createdAt?: Order_By | null | undefined;
  readonly id?: Order_By | null | undefined;
  readonly trackingCode?: Order_By | null | undefined;
  readonly weightGrams?: Order_By | null | undefined;
};

export type User_Bool_Exp = {
  readonly _and?: ReadonlyArray<User_Bool_Exp> | null | undefined;
  readonly _not?: User_Bool_Exp | null | undefined;
  readonly _or?: ReadonlyArray<User_Bool_Exp> | null | undefined;
  readonly createdAt?: DateTime_Comparison_Exp | null | undefined;
  readonly email?: String_Comparison_Exp | null | undefined;
  readonly fullName?: String_Comparison_Exp | null | undefined;
  readonly id?: Uuid_Comparison_Exp | null | undefined;
  readonly loginCount?: Int_Comparison_Exp | null | undefined;
};

export type User_Order_By = {
  readonly createdAt?: Order_By | null | undefined;
  readonly email?: Order_By | null | undefined;
  readonly fullName?: Order_By | null | undefined;
  readonly id?: Order_By | null | undefined;
  readonly loginCount?: Order_By | null | undefined;
};

export type Webhook_Bool_Exp = {
  readonly _and?: ReadonlyArray<Webhook_Bool_Exp> | null | undefined;
  readonly _not?: Webhook_Bool_Exp | null | undefined;
  readonly _or?: ReadonlyArray<Webhook_Bool_Exp> | null | undefined;
  readonly createdAt?: DateTime_Comparison_Exp | null | undefined;
  readonly failureCount?: Int_Comparison_Exp | null | undefined;
  readonly id?: Uuid_Comparison_Exp | null | undefined;
  readonly secretFingerprint?: String_Comparison_Exp | null | undefined;
};

export type Workspace_Bool_Exp = {
  readonly _and?: ReadonlyArray<Workspace_Bool_Exp> | null | undefined;
  readonly _not?: Workspace_Bool_Exp | null | undefined;
  readonly _or?: ReadonlyArray<Workspace_Bool_Exp> | null | undefined;
  readonly createdAt?: DateTime_Comparison_Exp | null | undefined;
  readonly id?: Uuid_Comparison_Exp | null | undefined;
  readonly key?: String_Comparison_Exp | null | undefined;
  readonly memberCount?: Int_Comparison_Exp | null | undefined;
  readonly storageMb?: Int_Comparison_Exp | null | undefined;
  readonly title?: String_Comparison_Exp | null | undefined;
};

export type Workspace_Order_By = {
  readonly createdAt?: Order_By | null | undefined;
  readonly id?: Order_By | null | undefined;
  readonly key?: Order_By | null | undefined;
  readonly memberCount?: Order_By | null | undefined;
  readonly storageMb?: Order_By | null | undefined;
  readonly title?: Order_By | null | undefined;
};

export type PageInfoFieldsFragment = { readonly __typename: 'PageInfo', readonly hasNextPage: boolean, readonly hasPreviousPage: boolean, readonly startCursor: string | null, readonly endCursor: string | null };

type AuditStamp_Invoice_Fragment = { readonly __typename: 'Invoice', readonly id: string, readonly createdAt: string, readonly updatedAt: string, readonly createdById: string | null };

type AuditStamp_Order_Fragment = { readonly __typename: 'Order', readonly id: string, readonly createdAt: string, readonly updatedAt: string, readonly createdById: string | null };

type AuditStamp_Project_Fragment = { readonly __typename: 'Project', readonly id: string, readonly createdAt: string, readonly updatedAt: string, readonly createdById: string | null };

type AuditStamp_Webhook_Fragment = { readonly __typename: 'Webhook', readonly id: string, readonly createdAt: string, readonly updatedAt: string, readonly createdById: string | null };

type AuditStamp_Workspace_Fragment = { readonly __typename: 'Workspace', readonly id: string, readonly createdAt: string, readonly updatedAt: string, readonly createdById: string | null };

export type AuditStampFragment =
  | AuditStamp_Invoice_Fragment
  | AuditStamp_Order_Fragment
  | AuditStamp_Project_Fragment
  | AuditStamp_Webhook_Fragment
  | AuditStamp_Workspace_Fragment
;

export type UserBadgeFragment = { readonly __typename: 'User', readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null };

export type OrganizationSummaryFragment = { readonly __typename: 'Organization', readonly id: string, readonly slug: string, readonly displayName: string, readonly plan: BillingPlan, readonly seatLimit: number, readonly activeSeats: number };

export type ProductSummaryFragment = { readonly __typename: 'Product', readonly id: string, readonly sku: string, readonly title: string, readonly unitPrice: string, readonly stockCount: number, readonly category: ProductCategory };

type PaymentDetails_BankTransferPayment_Fragment = { readonly __typename: 'BankTransferPayment', readonly bankName: string, readonly referenceCode: string, readonly settledAt: string | null };

type PaymentDetails_CardPayment_Fragment = { readonly __typename: 'CardPayment', readonly brand: string, readonly last4: string, readonly expMonth: number, readonly expYear: number };

type PaymentDetails_CreditBalancePayment_Fragment = { readonly __typename: 'CreditBalancePayment', readonly accountId: string, readonly remainingBalance: string };

export type PaymentDetailsFragment =
  | PaymentDetails_BankTransferPayment_Fragment
  | PaymentDetails_CardPayment_Fragment
  | PaymentDetails_CreditBalancePayment_Fragment
;

type TimelineItemFields_CommentEvent_Fragment = { readonly __typename: 'CommentEvent', readonly id: string, readonly body: string, readonly createdAt: string, readonly author: { readonly __typename: 'User', readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null } };

type TimelineItemFields_StatusTransitionEvent_Fragment = { readonly __typename: 'StatusTransitionEvent', readonly id: string, readonly fromStatus: string, readonly toStatus: string, readonly createdAt: string, readonly actor: { readonly __typename: 'User', readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null } | null };

type TimelineItemFields_SystemNoticeEvent_Fragment = { readonly __typename: 'SystemNoticeEvent', readonly id: string, readonly code: string, readonly severity: AuditSeverity, readonly createdAt: string };

export type TimelineItemFieldsFragment =
  | TimelineItemFields_CommentEvent_Fragment
  | TimelineItemFields_StatusTransitionEvent_Fragment
  | TimelineItemFields_SystemNoticeEvent_Fragment
;

type SearchHitFields_Organization_Fragment = { readonly __typename: 'Organization', readonly searchRank: number, readonly id: string, readonly slug: string, readonly displayName: string, readonly plan: BillingPlan, readonly seatLimit: number, readonly activeSeats: number };

type SearchHitFields_Product_Fragment = { readonly __typename: 'Product', readonly searchRank: number, readonly id: string, readonly sku: string, readonly title: string, readonly unitPrice: string, readonly stockCount: number, readonly category: ProductCategory };

type SearchHitFields_Project_Fragment = { readonly __typename: 'Project', readonly id: string, readonly code: string, readonly name: string, readonly status: ProjectStatus, readonly searchRank: number };

type SearchHitFields_User_Fragment = { readonly __typename: 'User', readonly searchRank: number, readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null };

export type SearchHitFieldsFragment =
  | SearchHitFields_Organization_Fragment
  | SearchHitFields_Product_Fragment
  | SearchHitFields_Project_Fragment
  | SearchHitFields_User_Fragment
;

export type GetOrganizationOverviewQueryVariables = Exact<{
  id: string | number;
}>;


export type GetOrganizationOverviewQuery = { readonly organization: { readonly __typename: 'Organization', readonly websiteUrl: string | null, readonly metadata: Record<string, unknown> | null, readonly createdAt: string, readonly id: string, readonly slug: string, readonly displayName: string, readonly plan: BillingPlan, readonly seatLimit: number, readonly activeSeats: number } | null };

export type ListWorkspacesQueryVariables = Exact<{
  where?: Workspace_Bool_Exp | null | undefined;
  orderBy?: ReadonlyArray<Workspace_Order_By> | null | undefined;
  first?: number | null | undefined;
  after?: string | null | undefined;
}>;


export type ListWorkspacesQuery = { readonly workspaces: { readonly __typename: 'WorkspaceConnection', readonly totalCount: number, readonly pageInfo: { readonly __typename: 'PageInfo', readonly hasNextPage: boolean, readonly hasPreviousPage: boolean, readonly startCursor: string | null, readonly endCursor: string | null }, readonly edges: ReadonlyArray<{ readonly __typename: 'WorkspaceEdge', readonly cursor: string, readonly node: { readonly __typename: 'Workspace', readonly key: string, readonly title: string, readonly region: CloudRegion, readonly memberCount: number, readonly storageMb: number, readonly id: string, readonly createdAt: string, readonly updatedAt: string, readonly createdById: string | null } }> } };

export type AggregateWorkspacesQueryVariables = Exact<{
  where?: Workspace_Bool_Exp | null | undefined;
}>;


export type AggregateWorkspacesQuery = { readonly workspaces_aggregate: { readonly __typename: 'workspace_aggregate', readonly aggregate: { readonly __typename: 'workspace_aggregate_fields', readonly count: number, readonly sum: { readonly __typename: 'workspace_sum_fields', readonly memberCount: number | null, readonly storageMb: number | null } | null, readonly avg: { readonly __typename: 'workspace_avg_fields', readonly memberCount: number | null } | null } | null } };

export type InspectNodeQueryVariables = Exact<{
  id: string | number;
}>;


export type InspectNodeQuery = { readonly node:
    | { readonly __typename: 'AuditLog', readonly id: string }
    | { readonly __typename: 'Invoice', readonly invoiceNumber: string, readonly subtotal: string, readonly id: string, readonly invoiceStatus: InvoiceStatus }
    | { readonly __typename: 'Order', readonly id: string }
    | { readonly __typename: 'Organization', readonly id: string }
    | { readonly __typename: 'Product', readonly id: string }
    | { readonly __typename: 'Project', readonly code: string, readonly name: string, readonly id: string, readonly projectStatus: ProjectStatus }
    | { readonly __typename: 'Shipment', readonly id: string }
    | { readonly __typename: 'User', readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null }
    | { readonly __typename: 'Webhook', readonly id: string }
    | { readonly __typename: 'Workspace', readonly id: string }
   | null };

export type CreateEnterpriseProjectMutationVariables = Exact<{
  input: CreateProjectInput;
}>;


export type CreateEnterpriseProjectMutation = { readonly createProject: { readonly __typename: 'Project', readonly code: string, readonly name: string, readonly status: ProjectStatus, readonly budgetCents: number, readonly id: string, readonly createdAt: string, readonly updatedAt: string, readonly createdById: string | null, readonly workspace: { readonly __typename: 'Workspace', readonly id: string, readonly key: string } } };

export type DeleteEnterpriseWebhookMutationVariables = Exact<{
  id: string | number;
}>;


export type DeleteEnterpriseWebhookMutation = { readonly deleteWebhook: boolean };

export type WatchAuditLogsSubscriptionVariables = Exact<{
  severity?: AuditSeverity | null | undefined;
}>;


export type WatchAuditLogsSubscription = { readonly auditLogStream: { readonly __typename: 'AuditLog', readonly id: string, readonly action: string, readonly resourceType: string, readonly resourceId: string, readonly severity: AuditSeverity, readonly payload: Record<string, unknown> | null, readonly createdAt: string, readonly actor: { readonly __typename: 'User', readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null } | null } };

export type ListInvoicesQueryVariables = Exact<{
  where?: Invoice_Bool_Exp | null | undefined;
  orderBy?: ReadonlyArray<Invoice_Order_By> | null | undefined;
  first?: number | null | undefined;
}>;


export type ListInvoicesQuery = { readonly invoices: { readonly __typename: 'InvoiceConnection', readonly totalCount: number, readonly pageInfo: { readonly __typename: 'PageInfo', readonly hasNextPage: boolean, readonly hasPreviousPage: boolean, readonly startCursor: string | null, readonly endCursor: string | null }, readonly edges: ReadonlyArray<{ readonly __typename: 'InvoiceEdge', readonly cursor: string, readonly node: { readonly __typename: 'Invoice', readonly invoiceNumber: string, readonly status: InvoiceStatus, readonly subtotal: string, readonly taxAmount: string, readonly dueAt: string, readonly paidAt: string | null, readonly id: string, readonly createdAt: string, readonly updatedAt: string, readonly createdById: string | null, readonly organization: { readonly __typename: 'Organization', readonly id: string, readonly slug: string, readonly displayName: string, readonly plan: BillingPlan, readonly seatLimit: number, readonly activeSeats: number } } }> } };

export type GetInvoiceQueryVariables = Exact<{
  id: string | number;
}>;


export type GetInvoiceQuery = { readonly invoice: { readonly __typename: 'Invoice', readonly invoiceNumber: string, readonly status: InvoiceStatus, readonly subtotal: string, readonly taxAmount: string, readonly dueAt: string, readonly paidAt: string | null, readonly id: string, readonly createdAt: string, readonly updatedAt: string, readonly createdById: string | null } | null };

export type MarkInvoicePaidMutationVariables = Exact<{
  input: MarkInvoicePaidInput;
}>;


export type MarkInvoicePaidMutation = { readonly markInvoicePaid: { readonly __typename: 'Invoice', readonly id: string, readonly invoiceNumber: string, readonly status: InvoiceStatus, readonly paidAt: string | null } };

export type ListOrdersQueryVariables = Exact<{
  where?: Order_Bool_Exp | null | undefined;
  orderBy?: ReadonlyArray<Order_Order_By> | null | undefined;
  first?: number | null | undefined;
}>;


export type ListOrdersQuery = { readonly orders: { readonly __typename: 'OrderConnection', readonly totalCount: number, readonly pageInfo: { readonly __typename: 'PageInfo', readonly hasNextPage: boolean, readonly hasPreviousPage: boolean, readonly startCursor: string | null, readonly endCursor: string | null }, readonly edges: ReadonlyArray<{ readonly __typename: 'OrderEdge', readonly cursor: string, readonly node: { readonly __typename: 'Order', readonly orderNumber: string, readonly status: OrderStatus, readonly totalAmount: string, readonly itemCount: number, readonly currency: CurrencyCode, readonly id: string, readonly createdAt: string, readonly updatedAt: string, readonly createdById: string | null, readonly customer: { readonly __typename: 'User', readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null }, readonly paymentMethod:
          | { readonly __typename: 'BankTransferPayment', readonly bankName: string, readonly referenceCode: string, readonly settledAt: string | null }
          | { readonly __typename: 'CardPayment', readonly brand: string, readonly last4: string, readonly expMonth: number, readonly expYear: number }
          | { readonly __typename: 'CreditBalancePayment', readonly accountId: string, readonly remainingBalance: string }
        , readonly lines: ReadonlyArray<{ readonly __typename: 'OrderLine', readonly id: string, readonly quantity: number, readonly unitPrice: string, readonly checksum: string | null, readonly product: { readonly __typename: 'Product', readonly id: string, readonly sku: string, readonly title: string, readonly unitPrice: string, readonly stockCount: number, readonly category: ProductCategory } }> } }> } };

export type CreateOrderMutationVariables = Exact<{
  input: CreateOrderInput;
}>;


export type CreateOrderMutation = { readonly createOrder: { readonly __typename: 'Order', readonly id: string, readonly orderNumber: string, readonly status: OrderStatus, readonly totalAmount: string, readonly paymentMethod:
      | { readonly __typename: 'BankTransferPayment', readonly bankName: string, readonly referenceCode: string, readonly settledAt: string | null }
      | { readonly __typename: 'CardPayment', readonly brand: string, readonly last4: string, readonly expMonth: number, readonly expYear: number }
      | { readonly __typename: 'CreditBalancePayment', readonly accountId: string, readonly remainingBalance: string }
     } };

export type UpdateOrderStatusMutationVariables = Exact<{
  input: UpdateOrderStatusInput;
}>;


export type UpdateOrderStatusMutation = { readonly updateOrderStatus: { readonly __typename: 'Order', readonly id: string, readonly orderNumber: string, readonly status: OrderStatus, readonly updatedAt: string } };

export type OnOrderStatusChangedSubscriptionVariables = Exact<{
  orderId?: string | number | null | undefined;
}>;


export type OnOrderStatusChangedSubscription = { readonly orderStatusChanged: { readonly __typename: 'Order', readonly id: string, readonly orderNumber: string, readonly status: OrderStatus, readonly updatedAt: string } };

export type ProjectRowFragment = { readonly __typename: 'Project', readonly code: string, readonly name: string, readonly status: ProjectStatus, readonly budgetCents: number, readonly spentCents: number, readonly id: string, readonly createdAt: string, readonly updatedAt: string, readonly createdById: string | null, readonly lead: { readonly __typename: 'User', readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null } | null };

export type GlobalSearchQueryVariables = Exact<{
  query: string;
  limit?: number | null | undefined;
}>;


export type GlobalSearchQuery = { readonly search: ReadonlyArray<
    | { readonly __typename: 'Organization', readonly searchRank: number, readonly id: string, readonly slug: string, readonly displayName: string, readonly plan: BillingPlan, readonly seatLimit: number, readonly activeSeats: number }
    | { readonly __typename: 'Product', readonly searchRank: number, readonly id: string, readonly sku: string, readonly title: string, readonly unitPrice: string, readonly stockCount: number, readonly category: ProductCategory }
    | { readonly __typename: 'Project', readonly id: string, readonly code: string, readonly name: string, readonly status: ProjectStatus, readonly searchRank: number }
    | { readonly __typename: 'User', readonly searchRank: number, readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null }
  > };

export type ListProductsQueryVariables = Exact<{
  where?: Product_Bool_Exp | null | undefined;
  orderBy?: ReadonlyArray<Product_Order_By> | null | undefined;
  first?: number | null | undefined;
}>;


export type ListProductsQuery = { readonly products: { readonly __typename: 'ProductConnection', readonly totalCount: number, readonly pageInfo: { readonly __typename: 'PageInfo', readonly hasNextPage: boolean, readonly hasPreviousPage: boolean, readonly startCursor: string | null, readonly endCursor: string | null }, readonly edges: ReadonlyArray<{ readonly __typename: 'ProductEdge', readonly cursor: string, readonly node: { readonly __typename: 'Product', readonly attributes: Record<string, unknown> | null, readonly id: string, readonly sku: string, readonly title: string, readonly unitPrice: string, readonly stockCount: number, readonly category: ProductCategory } }> } };

export type ProductsAggregateQueryVariables = Exact<{
  where?: Product_Bool_Exp | null | undefined;
}>;


export type ProductsAggregateQuery = { readonly products_aggregate: { readonly __typename: 'product_aggregate', readonly aggregate: { readonly __typename: 'product_aggregate_fields', readonly count: number, readonly sum: { readonly __typename: 'product_sum_fields', readonly stockCount: number | null } | null, readonly avg: { readonly __typename: 'product_avg_fields', readonly stockCount: number | null } | null } | null, readonly nodes: ReadonlyArray<{ readonly __typename: 'Product', readonly id: string, readonly sku: string, readonly title: string, readonly unitPrice: string, readonly stockCount: number, readonly category: ProductCategory }> } };

export type ListProjectsQueryVariables = Exact<{
  where?: Project_Bool_Exp | null | undefined;
  orderBy?: ReadonlyArray<Project_Order_By> | null | undefined;
  first?: number | null | undefined;
}>;


export type ListProjectsQuery = { readonly projects: { readonly __typename: 'ProjectConnection', readonly totalCount: number, readonly pageInfo: { readonly __typename: 'PageInfo', readonly hasNextPage: boolean, readonly hasPreviousPage: boolean, readonly startCursor: string | null, readonly endCursor: string | null }, readonly edges: ReadonlyArray<{ readonly __typename: 'ProjectEdge', readonly cursor: string, readonly node: { readonly __typename: 'Project', readonly code: string, readonly name: string, readonly status: ProjectStatus, readonly budgetCents: number, readonly spentCents: number, readonly id: string, readonly createdAt: string, readonly updatedAt: string, readonly createdById: string | null, readonly lead: { readonly __typename: 'User', readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null } | null } }> } };

export type ProjectsAggregateQueryVariables = Exact<{
  where?: Project_Bool_Exp | null | undefined;
}>;


export type ProjectsAggregateQuery = { readonly projects_aggregate: { readonly __typename: 'project_aggregate', readonly aggregate: { readonly __typename: 'project_aggregate_fields', readonly count: number, readonly sum: { readonly __typename: 'project_sum_fields', readonly budgetCents: number | null, readonly spentCents: number | null } | null, readonly avg: { readonly __typename: 'project_avg_fields', readonly budgetCents: number | null } | null } | null } };

export type GetProjectTimelineQueryVariables = Exact<{
  projectId: string | number;
  limit?: number | null | undefined;
}>;


export type GetProjectTimelineQuery = { readonly timeline: ReadonlyArray<
    | { readonly __typename: 'CommentEvent', readonly id: string, readonly body: string, readonly createdAt: string, readonly author: { readonly __typename: 'User', readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null } }
    | { readonly __typename: 'StatusTransitionEvent', readonly id: string, readonly fromStatus: string, readonly toStatus: string, readonly createdAt: string, readonly actor: { readonly __typename: 'User', readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null } | null }
    | { readonly __typename: 'SystemNoticeEvent', readonly id: string, readonly code: string, readonly severity: AuditSeverity, readonly createdAt: string }
  > };

export type OnTimelineEventSubscriptionVariables = Exact<{
  projectId: string | number;
}>;


export type OnTimelineEventSubscription = { readonly timelineEventAdded:
    | { readonly __typename: 'CommentEvent', readonly id: string, readonly body: string, readonly createdAt: string, readonly author: { readonly __typename: 'User', readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null } }
    | { readonly __typename: 'StatusTransitionEvent', readonly id: string, readonly fromStatus: string, readonly toStatus: string, readonly createdAt: string, readonly actor: { readonly __typename: 'User', readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null } | null }
    | { readonly __typename: 'SystemNoticeEvent', readonly id: string, readonly code: string, readonly severity: AuditSeverity, readonly createdAt: string }
   };

export type ShipmentCardFragment = { readonly __typename: 'Shipment', readonly id: string, readonly trackingCode: string, readonly carrier: CarrierKind, readonly status: ShipmentStatus, readonly weightGrams: number, readonly estimatedArrival: string | null };

export type ListUsersQueryVariables = Exact<{
  where?: User_Bool_Exp | null | undefined;
  orderBy?: ReadonlyArray<User_Order_By> | null | undefined;
  first?: number | null | undefined;
  withOrg: boolean;
}>;


export type ListUsersQuery = { readonly users: { readonly __typename: 'UserConnection', readonly totalCount: number, readonly pageInfo: { readonly __typename: 'PageInfo', readonly hasNextPage: boolean, readonly hasPreviousPage: boolean, readonly startCursor: string | null, readonly endCursor: string | null }, readonly edges: ReadonlyArray<{ readonly __typename: 'UserEdge', readonly cursor: string, readonly node: { readonly __typename: 'User', readonly active: boolean, readonly loginCount: number, readonly id: string, readonly email: string, readonly fullName: string, readonly role: UserRole, readonly avatarUrl: string | null, readonly organization?: { readonly __typename: 'Organization', readonly id: string, readonly slug: string, readonly displayName: string, readonly plan: BillingPlan, readonly seatLimit: number, readonly activeSeats: number } } }> } };

export type UsersAggregateQueryVariables = Exact<{
  where?: User_Bool_Exp | null | undefined;
}>;


export type UsersAggregateQuery = { readonly users_aggregate: { readonly __typename: 'user_aggregate', readonly aggregate: { readonly __typename: 'user_aggregate_fields', readonly count: number, readonly sum: { readonly __typename: 'user_sum_fields', readonly loginCount: number | null } | null } | null } };

export type ListShipmentsQueryVariables = Exact<{
  where?: Shipment_Bool_Exp | null | undefined;
  orderBy?: ReadonlyArray<Shipment_Order_By> | null | undefined;
  first?: number | null | undefined;
}>;


export type ListShipmentsQuery = { readonly shipments: { readonly __typename: 'ShipmentConnection', readonly totalCount: number, readonly pageInfo: { readonly __typename: 'PageInfo', readonly hasNextPage: boolean, readonly hasPreviousPage: boolean, readonly startCursor: string | null, readonly endCursor: string | null }, readonly edges: ReadonlyArray<{ readonly __typename: 'ShipmentEdge', readonly cursor: string, readonly node: { readonly __typename: 'Shipment', readonly id: string, readonly trackingCode: string, readonly carrier: CarrierKind, readonly status: ShipmentStatus, readonly weightGrams: number, readonly estimatedArrival: string | null, readonly order: { readonly __typename: 'Order', readonly id: string, readonly orderNumber: string, readonly status: OrderStatus } } }> } };

export type ShipmentsAggregateQueryVariables = Exact<{
  where?: Shipment_Bool_Exp | null | undefined;
}>;


export type ShipmentsAggregateQuery = { readonly shipments_aggregate: { readonly __typename: 'shipment_aggregate', readonly aggregate: { readonly __typename: 'shipment_aggregate_fields', readonly count: number, readonly sum: { readonly __typename: 'shipment_sum_fields', readonly weightGrams: number | null } | null, readonly avg: { readonly __typename: 'shipment_avg_fields', readonly weightGrams: number | null } | null } | null } };

export type ListWebhooksQueryVariables = Exact<{
  where?: Webhook_Bool_Exp | null | undefined;
  first?: number | null | undefined;
}>;


export type ListWebhooksQuery = { readonly webhooks: { readonly __typename: 'WebhookConnection', readonly totalCount: number, readonly edges: ReadonlyArray<{ readonly __typename: 'WebhookEdge', readonly cursor: string, readonly node: { readonly __typename: 'Webhook', readonly endpointUrl: string, readonly enabled: boolean, readonly failureCount: number, readonly subscribedEvents: ReadonlyArray<WebhookEventType>, readonly id: string, readonly createdAt: string, readonly updatedAt: string, readonly createdById: string | null } }> } };

export type CreateEnterpriseWebhookMutationVariables = Exact<{
  input: CreateWebhookInput;
}>;


export type CreateEnterpriseWebhookMutation = { readonly createWebhook: { readonly __typename: 'Webhook', readonly endpointUrl: string, readonly enabled: boolean, readonly subscribedEvents: ReadonlyArray<WebhookEventType>, readonly id: string, readonly createdAt: string, readonly updatedAt: string, readonly createdById: string | null } };

export type OnShipmentTrackedSubscriptionVariables = Exact<{
  trackingCode: string;
}>;


export type OnShipmentTrackedSubscription = { readonly shipmentTracked: { readonly __typename: 'Shipment', readonly id: string, readonly trackingCode: string, readonly carrier: CarrierKind, readonly status: ShipmentStatus, readonly weightGrams: number, readonly estimatedArrival: string | null } };
