export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** Base64-encoded binary digest */
  Bytea: { input: string; output: string; }
  /** ISO-8601 UTC timestamp string */
  DateTime: { input: string; output: string; }
  /** Fixed-precision monetary decimal string */
  Decimal: { input: string; output: string; }
  /** Arbitrary JSON value */
  JSON: { input: Record<string, unknown>; output: Record<string, unknown>; }
  /** Absolute HTTP/HTTPS URL */
  URL: { input: string; output: string; }
  /** RFC-4122 universally unique identifier */
  UUID: { input: string; output: string; }
};

export type AuditLog = Node & Timestamped & {
  readonly __typename: 'AuditLog';
  readonly action: Scalars['String']['output'];
  readonly actor?: Maybe<User>;
  readonly createdAt: Scalars['DateTime']['output'];
  readonly id: Scalars['ID']['output'];
  readonly ipAddress?: Maybe<Scalars['String']['output']>;
  readonly payload?: Maybe<Scalars['JSON']['output']>;
  readonly resourceId: Scalars['UUID']['output'];
  readonly resourceType: Scalars['String']['output'];
  readonly severity: AuditSeverity;
  readonly updatedAt: Scalars['DateTime']['output'];
};

export type AuditLogConnection = {
  readonly __typename: 'AuditLogConnection';
  readonly edges: ReadonlyArray<AuditLogEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type AuditLogEdge = {
  readonly __typename: 'AuditLogEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: AuditLog;
};

export enum AuditSeverity {
  Critical = 'CRITICAL',
  Info = 'INFO',
  Warning = 'WARNING'
}

export type Auditable = {
  readonly createdAt: Scalars['DateTime']['output'];
  readonly createdById?: Maybe<Scalars['UUID']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly updatedAt: Scalars['DateTime']['output'];
};

export type BankTransferPayment = {
  readonly __typename: 'BankTransferPayment';
  readonly bankName: Scalars['String']['output'];
  readonly referenceCode: Scalars['String']['output'];
  readonly settledAt?: Maybe<Scalars['DateTime']['output']>;
};

export enum BillingPlan {
  Enterprise = 'ENTERPRISE',
  Growth = 'GROWTH',
  Starter = 'STARTER'
}

export type Boolean_Comparison_Exp = {
  readonly _eq?: InputMaybe<Scalars['Boolean']['input']>;
};

export enum CacheScope {
  Private = 'PRIVATE',
  Public = 'PUBLIC'
}

export type CardPayment = {
  readonly __typename: 'CardPayment';
  readonly brand: Scalars['String']['output'];
  readonly expMonth: Scalars['Int']['output'];
  readonly expYear: Scalars['Int']['output'];
  readonly last4: Scalars['String']['output'];
};

export enum CarrierKind {
  Dhl = 'DHL',
  Fedex = 'FEDEX',
  Internal = 'INTERNAL',
  Ups = 'UPS'
}

export enum CloudRegion {
  ApSouth = 'AP_SOUTH',
  EuWest = 'EU_WEST',
  UsEast = 'US_EAST'
}

export type CommentEvent = {
  readonly __typename: 'CommentEvent';
  readonly author: User;
  readonly body: Scalars['String']['output'];
  readonly createdAt: Scalars['DateTime']['output'];
  readonly id: Scalars['ID']['output'];
};

export type CreateOrderInput = {
  readonly currency?: InputMaybe<CurrencyCode>;
  readonly customerId: Scalars['ID']['input'];
  readonly lines: ReadonlyArray<CreateOrderLineInput>;
};

export type CreateOrderLineInput = {
  readonly productId: Scalars['ID']['input'];
  readonly quantity: Scalars['Int']['input'];
};

export type CreateProjectInput = {
  readonly budgetCents?: InputMaybe<Scalars['Int']['input']>;
  readonly code: Scalars['String']['input'];
  readonly name: Scalars['String']['input'];
  readonly workspaceId: Scalars['ID']['input'];
};

export type CreateWebhookInput = {
  readonly endpointUrl: Scalars['URL']['input'];
  readonly subscribedEvents: ReadonlyArray<WebhookEventType>;
  readonly workspaceId: Scalars['ID']['input'];
};

export type CreditBalancePayment = {
  readonly __typename: 'CreditBalancePayment';
  readonly accountId: Scalars['UUID']['output'];
  readonly remainingBalance: Scalars['Decimal']['output'];
};

export enum CurrencyCode {
  Eur = 'EUR',
  Gbp = 'GBP',
  Jpy = 'JPY',
  Usd = 'USD'
}

export type DateTime_Comparison_Exp = {
  readonly _eq?: InputMaybe<Scalars['DateTime']['input']>;
  readonly _gt?: InputMaybe<Scalars['DateTime']['input']>;
  readonly _gte?: InputMaybe<Scalars['DateTime']['input']>;
  readonly _lt?: InputMaybe<Scalars['DateTime']['input']>;
  readonly _lte?: InputMaybe<Scalars['DateTime']['input']>;
};

export type Int_Comparison_Exp = {
  readonly _eq?: InputMaybe<Scalars['Int']['input']>;
  readonly _gt?: InputMaybe<Scalars['Int']['input']>;
  readonly _gte?: InputMaybe<Scalars['Int']['input']>;
  readonly _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  readonly _lt?: InputMaybe<Scalars['Int']['input']>;
  readonly _lte?: InputMaybe<Scalars['Int']['input']>;
};

export type Invoice = Auditable & Node & Timestamped & {
  readonly __typename: 'Invoice';
  readonly createdAt: Scalars['DateTime']['output'];
  readonly createdById?: Maybe<Scalars['UUID']['output']>;
  readonly dueAt: Scalars['DateTime']['output'];
  readonly id: Scalars['ID']['output'];
  readonly invoiceNumber: Scalars['String']['output'];
  readonly organization: Organization;
  readonly paidAt?: Maybe<Scalars['DateTime']['output']>;
  readonly status: InvoiceStatus;
  readonly subtotal: Scalars['Decimal']['output'];
  readonly taxAmount: Scalars['Decimal']['output'];
  readonly updatedAt: Scalars['DateTime']['output'];
};

export type InvoiceConnection = {
  readonly __typename: 'InvoiceConnection';
  readonly edges: ReadonlyArray<InvoiceEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type InvoiceEdge = {
  readonly __typename: 'InvoiceEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Invoice;
};

export enum InvoiceStatus {
  Open = 'OPEN',
  Overdue = 'OVERDUE',
  Paid = 'PAID',
  Void = 'VOID'
}

export type MarkInvoicePaidInput = {
  readonly invoiceId: Scalars['ID']['input'];
  readonly paidAt: Scalars['DateTime']['input'];
  readonly reference?: InputMaybe<Scalars['String']['input']>;
};

export type Mutation = {
  readonly __typename: 'Mutation';
  readonly createOrder: Order;
  readonly createProject: Project;
  readonly createWebhook: Webhook;
  readonly deleteWebhook: Scalars['Boolean']['output'];
  readonly markInvoicePaid: Invoice;
  readonly updateOrderStatus: Order;
};


export type MutationCreateOrderArgs = {
  input: CreateOrderInput;
};


export type MutationCreateProjectArgs = {
  input: CreateProjectInput;
};


export type MutationCreateWebhookArgs = {
  input: CreateWebhookInput;
};


export type MutationDeleteWebhookArgs = {
  id: Scalars['ID']['input'];
};


export type MutationMarkInvoicePaidArgs = {
  input: MarkInvoicePaidInput;
};


export type MutationUpdateOrderStatusArgs = {
  input: UpdateOrderStatusInput;
};

export type Node = {
  readonly id: Scalars['ID']['output'];
};

export type Order = Auditable & Node & Timestamped & {
  readonly __typename: 'Order';
  readonly createdAt: Scalars['DateTime']['output'];
  readonly createdById?: Maybe<Scalars['UUID']['output']>;
  readonly currency: CurrencyCode;
  readonly customer: User;
  readonly id: Scalars['ID']['output'];
  readonly itemCount: Scalars['Int']['output'];
  readonly lines: ReadonlyArray<OrderLine>;
  readonly orderNumber: Scalars['String']['output'];
  readonly paymentMethod: PaymentMethod;
  readonly status: OrderStatus;
  readonly totalAmount: Scalars['Decimal']['output'];
  readonly updatedAt: Scalars['DateTime']['output'];
};

export type OrderConnection = {
  readonly __typename: 'OrderConnection';
  readonly edges: ReadonlyArray<OrderEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type OrderEdge = {
  readonly __typename: 'OrderEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Order;
};

export type OrderLine = {
  readonly __typename: 'OrderLine';
  readonly checksum?: Maybe<Scalars['Bytea']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly product: Product;
  readonly quantity: Scalars['Int']['output'];
  readonly unitPrice: Scalars['Decimal']['output'];
};

export enum OrderStatus {
  Cancelled = 'CANCELLED',
  Confirmed = 'CONFIRMED',
  Fulfilled = 'FULFILLED',
  Pending = 'PENDING'
}

export type Organization = Node & Searchable & Timestamped & {
  readonly __typename: 'Organization';
  readonly activeSeats: Scalars['Int']['output'];
  readonly createdAt: Scalars['DateTime']['output'];
  readonly displayName: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly metadata?: Maybe<Scalars['JSON']['output']>;
  readonly plan: BillingPlan;
  readonly searchRank: Scalars['Float']['output'];
  readonly seatLimit: Scalars['Int']['output'];
  readonly slug: Scalars['String']['output'];
  readonly updatedAt: Scalars['DateTime']['output'];
  readonly websiteUrl?: Maybe<Scalars['URL']['output']>;
};

export type OrganizationConnection = {
  readonly __typename: 'OrganizationConnection';
  readonly edges: ReadonlyArray<OrganizationEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type OrganizationEdge = {
  readonly __typename: 'OrganizationEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Organization;
};

export type PageInfo = {
  readonly __typename: 'PageInfo';
  readonly endCursor?: Maybe<Scalars['String']['output']>;
  readonly hasNextPage: Scalars['Boolean']['output'];
  readonly hasPreviousPage: Scalars['Boolean']['output'];
  readonly startCursor?: Maybe<Scalars['String']['output']>;
};

export type PaymentMethod = BankTransferPayment | CardPayment | CreditBalancePayment;

export type Product = Node & Searchable & Timestamped & {
  readonly __typename: 'Product';
  readonly attributes?: Maybe<Scalars['JSON']['output']>;
  readonly category: ProductCategory;
  readonly createdAt: Scalars['DateTime']['output'];
  readonly id: Scalars['ID']['output'];
  readonly searchRank: Scalars['Float']['output'];
  readonly sku: Scalars['String']['output'];
  readonly stockCount: Scalars['Int']['output'];
  readonly title: Scalars['String']['output'];
  readonly unitPrice: Scalars['Decimal']['output'];
  readonly updatedAt: Scalars['DateTime']['output'];
};

export enum ProductCategory {
  Hardware = 'HARDWARE',
  Service = 'SERVICE',
  Software = 'SOFTWARE',
  Subscription = 'SUBSCRIPTION'
}

export type ProductConnection = {
  readonly __typename: 'ProductConnection';
  readonly edges: ReadonlyArray<ProductEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ProductEdge = {
  readonly __typename: 'ProductEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Product;
};

export type Project = Auditable & Node & Searchable & Timestamped & {
  readonly __typename: 'Project';
  readonly budgetCents: Scalars['Int']['output'];
  readonly code: Scalars['String']['output'];
  readonly createdAt: Scalars['DateTime']['output'];
  readonly createdById?: Maybe<Scalars['UUID']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly lead?: Maybe<User>;
  readonly name: Scalars['String']['output'];
  readonly searchRank: Scalars['Float']['output'];
  readonly spentCents: Scalars['Int']['output'];
  readonly status: ProjectStatus;
  readonly updatedAt: Scalars['DateTime']['output'];
  readonly workspace: Workspace;
};

export type ProjectConnection = {
  readonly __typename: 'ProjectConnection';
  readonly edges: ReadonlyArray<ProjectEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ProjectEdge = {
  readonly __typename: 'ProjectEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Project;
};

export enum ProjectStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Draft = 'DRAFT',
  Paused = 'PAUSED'
}

export type Query = {
  readonly __typename: 'Query';
  readonly auditLog?: Maybe<AuditLog>;
  readonly auditLogs: AuditLogConnection;
  readonly auditLogs_aggregate: AuditLog_Aggregate;
  readonly invoice?: Maybe<Invoice>;
  readonly invoices: InvoiceConnection;
  readonly invoices_aggregate: Invoice_Aggregate;
  readonly node?: Maybe<Node>;
  readonly order?: Maybe<Order>;
  readonly orders: OrderConnection;
  readonly orders_aggregate: Order_Aggregate;
  readonly organization?: Maybe<Organization>;
  readonly organizations: OrganizationConnection;
  readonly organizations_aggregate: Organization_Aggregate;
  readonly product?: Maybe<Product>;
  readonly products: ProductConnection;
  readonly products_aggregate: Product_Aggregate;
  readonly project?: Maybe<Project>;
  readonly projects: ProjectConnection;
  readonly projects_aggregate: Project_Aggregate;
  readonly search: ReadonlyArray<SearchResult>;
  readonly shipment?: Maybe<Shipment>;
  readonly shipments: ShipmentConnection;
  readonly shipments_aggregate: Shipment_Aggregate;
  readonly timeline: ReadonlyArray<TimelineEvent>;
  readonly user?: Maybe<User>;
  readonly users: UserConnection;
  readonly users_aggregate: User_Aggregate;
  readonly webhook?: Maybe<Webhook>;
  readonly webhooks: WebhookConnection;
  readonly webhooks_aggregate: Webhook_Aggregate;
  readonly workspace?: Maybe<Workspace>;
  readonly workspaces: WorkspaceConnection;
  readonly workspaces_aggregate: Workspace_Aggregate;
};


export type QueryAuditLogArgs = {
  id: Scalars['ID']['input'];
};


export type QueryAuditLogsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<ReadonlyArray<AuditLog_Order_By>>;
  where?: InputMaybe<AuditLog_Bool_Exp>;
};


export type QueryAuditLogs_AggregateArgs = {
  where?: InputMaybe<AuditLog_Bool_Exp>;
};


export type QueryInvoiceArgs = {
  id: Scalars['ID']['input'];
};


export type QueryInvoicesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<ReadonlyArray<Invoice_Order_By>>;
  where?: InputMaybe<Invoice_Bool_Exp>;
};


export type QueryInvoices_AggregateArgs = {
  where?: InputMaybe<Invoice_Bool_Exp>;
};


export type QueryNodeArgs = {
  id: Scalars['ID']['input'];
};


export type QueryOrderArgs = {
  id: Scalars['ID']['input'];
};


export type QueryOrdersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<ReadonlyArray<Order_Order_By>>;
  where?: InputMaybe<Order_Bool_Exp>;
};


export type QueryOrders_AggregateArgs = {
  where?: InputMaybe<Order_Bool_Exp>;
};


export type QueryOrganizationArgs = {
  id: Scalars['ID']['input'];
};


export type QueryOrganizationsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<ReadonlyArray<Organization_Order_By>>;
  where?: InputMaybe<Organization_Bool_Exp>;
};


export type QueryOrganizations_AggregateArgs = {
  where?: InputMaybe<Organization_Bool_Exp>;
};


export type QueryProductArgs = {
  id: Scalars['ID']['input'];
};


export type QueryProductsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<ReadonlyArray<Product_Order_By>>;
  where?: InputMaybe<Product_Bool_Exp>;
};


export type QueryProducts_AggregateArgs = {
  where?: InputMaybe<Product_Bool_Exp>;
};


export type QueryProjectArgs = {
  id: Scalars['ID']['input'];
};


export type QueryProjectsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<ReadonlyArray<Project_Order_By>>;
  where?: InputMaybe<Project_Bool_Exp>;
};


export type QueryProjects_AggregateArgs = {
  where?: InputMaybe<Project_Bool_Exp>;
};


export type QuerySearchArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  query: Scalars['String']['input'];
};


export type QueryShipmentArgs = {
  id: Scalars['ID']['input'];
};


export type QueryShipmentsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<ReadonlyArray<Shipment_Order_By>>;
  where?: InputMaybe<Shipment_Bool_Exp>;
};


export type QueryShipments_AggregateArgs = {
  where?: InputMaybe<Shipment_Bool_Exp>;
};


export type QueryTimelineArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  projectId: Scalars['ID']['input'];
};


export type QueryUserArgs = {
  id: Scalars['ID']['input'];
};


export type QueryUsersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<ReadonlyArray<User_Order_By>>;
  where?: InputMaybe<User_Bool_Exp>;
};


export type QueryUsers_AggregateArgs = {
  where?: InputMaybe<User_Bool_Exp>;
};


export type QueryWebhookArgs = {
  id: Scalars['ID']['input'];
};


export type QueryWebhooksArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<ReadonlyArray<Webhook_Order_By>>;
  where?: InputMaybe<Webhook_Bool_Exp>;
};


export type QueryWebhooks_AggregateArgs = {
  where?: InputMaybe<Webhook_Bool_Exp>;
};


export type QueryWorkspaceArgs = {
  id: Scalars['ID']['input'];
};


export type QueryWorkspacesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  order_by?: InputMaybe<ReadonlyArray<Workspace_Order_By>>;
  where?: InputMaybe<Workspace_Bool_Exp>;
};


export type QueryWorkspaces_AggregateArgs = {
  where?: InputMaybe<Workspace_Bool_Exp>;
};

export type SearchResult = Organization | Product | Project | User;

export type Searchable = {
  readonly id: Scalars['ID']['output'];
  readonly searchRank: Scalars['Float']['output'];
};

export type Shipment = Node & Timestamped & {
  readonly __typename: 'Shipment';
  readonly carrier: CarrierKind;
  readonly createdAt: Scalars['DateTime']['output'];
  readonly estimatedArrival?: Maybe<Scalars['DateTime']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly order: Order;
  readonly status: ShipmentStatus;
  readonly trackingCode: Scalars['String']['output'];
  readonly updatedAt: Scalars['DateTime']['output'];
  readonly weightGrams: Scalars['Int']['output'];
};

export type ShipmentConnection = {
  readonly __typename: 'ShipmentConnection';
  readonly edges: ReadonlyArray<ShipmentEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type ShipmentEdge = {
  readonly __typename: 'ShipmentEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Shipment;
};

export enum ShipmentStatus {
  Delivered = 'DELIVERED',
  InTransit = 'IN_TRANSIT',
  LabelCreated = 'LABEL_CREATED',
  OutForDelivery = 'OUT_FOR_DELIVERY'
}

export type StatusTransitionEvent = {
  readonly __typename: 'StatusTransitionEvent';
  readonly actor?: Maybe<User>;
  readonly createdAt: Scalars['DateTime']['output'];
  readonly fromStatus: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly toStatus: Scalars['String']['output'];
};

export type String_Comparison_Exp = {
  readonly _eq?: InputMaybe<Scalars['String']['input']>;
  readonly _ilike?: InputMaybe<Scalars['String']['input']>;
  readonly _in?: InputMaybe<ReadonlyArray<Scalars['String']['input']>>;
  readonly _is_null?: InputMaybe<Scalars['Boolean']['input']>;
  readonly _neq?: InputMaybe<Scalars['String']['input']>;
};

export type Subscription = {
  readonly __typename: 'Subscription';
  readonly auditLogStream: AuditLog;
  readonly orderStatusChanged: Order;
  readonly shipmentTracked: Shipment;
  readonly timelineEventAdded: TimelineEvent;
};


export type SubscriptionAuditLogStreamArgs = {
  severity?: InputMaybe<AuditSeverity>;
};


export type SubscriptionOrderStatusChangedArgs = {
  orderId?: InputMaybe<Scalars['ID']['input']>;
};


export type SubscriptionShipmentTrackedArgs = {
  trackingCode: Scalars['String']['input'];
};


export type SubscriptionTimelineEventAddedArgs = {
  projectId: Scalars['ID']['input'];
};

export type SystemNoticeEvent = {
  readonly __typename: 'SystemNoticeEvent';
  readonly code: Scalars['String']['output'];
  readonly createdAt: Scalars['DateTime']['output'];
  readonly id: Scalars['ID']['output'];
  readonly severity: AuditSeverity;
};

export type TimelineEvent = CommentEvent | StatusTransitionEvent | SystemNoticeEvent;

export type Timestamped = {
  readonly createdAt: Scalars['DateTime']['output'];
  readonly updatedAt: Scalars['DateTime']['output'];
};

export type Uuid_Comparison_Exp = {
  readonly _eq?: InputMaybe<Scalars['UUID']['input']>;
  readonly _in?: InputMaybe<ReadonlyArray<Scalars['UUID']['input']>>;
};

export type UpdateOrderStatusInput = {
  readonly note?: InputMaybe<Scalars['String']['input']>;
  readonly orderId: Scalars['ID']['input'];
  readonly status: OrderStatus;
};

export type User = Node & Searchable & Timestamped & {
  readonly __typename: 'User';
  readonly active: Scalars['Boolean']['output'];
  readonly avatarUrl?: Maybe<Scalars['URL']['output']>;
  readonly createdAt: Scalars['DateTime']['output'];
  readonly email: Scalars['String']['output'];
  readonly fullName: Scalars['String']['output'];
  readonly id: Scalars['ID']['output'];
  readonly loginCount: Scalars['Int']['output'];
  readonly organization: Organization;
  readonly role: UserRole;
  readonly searchRank: Scalars['Float']['output'];
  readonly updatedAt: Scalars['DateTime']['output'];
};

export type UserConnection = {
  readonly __typename: 'UserConnection';
  readonly edges: ReadonlyArray<UserEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type UserEdge = {
  readonly __typename: 'UserEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: User;
};

export enum UserRole {
  Admin = 'ADMIN',
  Member = 'MEMBER',
  Owner = 'OWNER',
  Viewer = 'VIEWER'
}

export type Webhook = Auditable & Node & Timestamped & {
  readonly __typename: 'Webhook';
  readonly createdAt: Scalars['DateTime']['output'];
  readonly createdById?: Maybe<Scalars['UUID']['output']>;
  readonly enabled: Scalars['Boolean']['output'];
  readonly endpointUrl: Scalars['URL']['output'];
  readonly failureCount: Scalars['Int']['output'];
  readonly id: Scalars['ID']['output'];
  readonly secretFingerprint: Scalars['String']['output'];
  readonly subscribedEvents: ReadonlyArray<WebhookEventType>;
  readonly updatedAt: Scalars['DateTime']['output'];
  readonly workspace: Workspace;
};

export type WebhookConnection = {
  readonly __typename: 'WebhookConnection';
  readonly edges: ReadonlyArray<WebhookEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type WebhookEdge = {
  readonly __typename: 'WebhookEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Webhook;
};

export enum WebhookEventType {
  InvoicePaid = 'INVOICE_PAID',
  OrderCreated = 'ORDER_CREATED',
  ShipmentDelivered = 'SHIPMENT_DELIVERED',
  UserInvited = 'USER_INVITED'
}

export type Workspace = Auditable & Node & Timestamped & {
  readonly __typename: 'Workspace';
  readonly createdAt: Scalars['DateTime']['output'];
  readonly createdById?: Maybe<Scalars['UUID']['output']>;
  readonly id: Scalars['ID']['output'];
  readonly key: Scalars['String']['output'];
  readonly memberCount: Scalars['Int']['output'];
  readonly organization: Organization;
  readonly region: CloudRegion;
  readonly storageMb: Scalars['Float']['output'];
  readonly title: Scalars['String']['output'];
  readonly updatedAt: Scalars['DateTime']['output'];
};

export type WorkspaceConnection = {
  readonly __typename: 'WorkspaceConnection';
  readonly edges: ReadonlyArray<WorkspaceEdge>;
  readonly pageInfo: PageInfo;
  readonly totalCount: Scalars['Int']['output'];
};

export type WorkspaceEdge = {
  readonly __typename: 'WorkspaceEdge';
  readonly cursor: Scalars['String']['output'];
  readonly node: Workspace;
};

export type AuditLog_Aggregate = {
  readonly __typename: 'auditLog_aggregate';
  readonly aggregate?: Maybe<AuditLog_Aggregate_Fields>;
  readonly nodes: ReadonlyArray<AuditLog>;
};

export type AuditLog_Aggregate_Fields = {
  readonly __typename: 'auditLog_aggregate_fields';
  readonly count: Scalars['Int']['output'];
};

export type AuditLog_Bool_Exp = {
  readonly _and?: InputMaybe<ReadonlyArray<AuditLog_Bool_Exp>>;
  readonly _not?: InputMaybe<AuditLog_Bool_Exp>;
  readonly _or?: InputMaybe<ReadonlyArray<AuditLog_Bool_Exp>>;
  readonly action?: InputMaybe<String_Comparison_Exp>;
  readonly createdAt?: InputMaybe<DateTime_Comparison_Exp>;
  readonly id?: InputMaybe<Uuid_Comparison_Exp>;
  readonly resourceType?: InputMaybe<String_Comparison_Exp>;
};

export type AuditLog_Order_By = {
  readonly action?: InputMaybe<Order_By>;
  readonly createdAt?: InputMaybe<Order_By>;
  readonly id?: InputMaybe<Order_By>;
  readonly resourceType?: InputMaybe<Order_By>;
};

export type Invoice_Aggregate = {
  readonly __typename: 'invoice_aggregate';
  readonly aggregate?: Maybe<Invoice_Aggregate_Fields>;
  readonly nodes: ReadonlyArray<Invoice>;
};

export type Invoice_Aggregate_Fields = {
  readonly __typename: 'invoice_aggregate_fields';
  readonly count: Scalars['Int']['output'];
};

export type Invoice_Bool_Exp = {
  readonly _and?: InputMaybe<ReadonlyArray<Invoice_Bool_Exp>>;
  readonly _not?: InputMaybe<Invoice_Bool_Exp>;
  readonly _or?: InputMaybe<ReadonlyArray<Invoice_Bool_Exp>>;
  readonly createdAt?: InputMaybe<DateTime_Comparison_Exp>;
  readonly id?: InputMaybe<Uuid_Comparison_Exp>;
  readonly invoiceNumber?: InputMaybe<String_Comparison_Exp>;
};

export type Invoice_Order_By = {
  readonly createdAt?: InputMaybe<Order_By>;
  readonly id?: InputMaybe<Order_By>;
  readonly invoiceNumber?: InputMaybe<Order_By>;
};

export type Order_Aggregate = {
  readonly __typename: 'order_aggregate';
  readonly aggregate?: Maybe<Order_Aggregate_Fields>;
  readonly nodes: ReadonlyArray<Order>;
};

export type Order_Aggregate_Fields = {
  readonly __typename: 'order_aggregate_fields';
  readonly avg?: Maybe<Order_Avg_Fields>;
  readonly count: Scalars['Int']['output'];
  readonly sum?: Maybe<Order_Sum_Fields>;
};

export type Order_Avg_Fields = {
  readonly __typename: 'order_avg_fields';
  readonly itemCount?: Maybe<Scalars['Float']['output']>;
};

export type Order_Bool_Exp = {
  readonly _and?: InputMaybe<ReadonlyArray<Order_Bool_Exp>>;
  readonly _not?: InputMaybe<Order_Bool_Exp>;
  readonly _or?: InputMaybe<ReadonlyArray<Order_Bool_Exp>>;
  readonly createdAt?: InputMaybe<DateTime_Comparison_Exp>;
  readonly id?: InputMaybe<Uuid_Comparison_Exp>;
  readonly itemCount?: InputMaybe<Int_Comparison_Exp>;
  readonly orderNumber?: InputMaybe<String_Comparison_Exp>;
};

export enum Order_By {
  Asc = 'asc',
  AscNullsFirst = 'asc_nulls_first',
  AscNullsLast = 'asc_nulls_last',
  Desc = 'desc',
  DescNullsFirst = 'desc_nulls_first',
  DescNullsLast = 'desc_nulls_last'
}

export type Order_Order_By = {
  readonly createdAt?: InputMaybe<Order_By>;
  readonly id?: InputMaybe<Order_By>;
  readonly itemCount?: InputMaybe<Order_By>;
  readonly orderNumber?: InputMaybe<Order_By>;
};

export type Order_Sum_Fields = {
  readonly __typename: 'order_sum_fields';
  readonly itemCount?: Maybe<Scalars['Float']['output']>;
};

export type Organization_Aggregate = {
  readonly __typename: 'organization_aggregate';
  readonly aggregate?: Maybe<Organization_Aggregate_Fields>;
  readonly nodes: ReadonlyArray<Organization>;
};

export type Organization_Aggregate_Fields = {
  readonly __typename: 'organization_aggregate_fields';
  readonly avg?: Maybe<Organization_Avg_Fields>;
  readonly count: Scalars['Int']['output'];
  readonly sum?: Maybe<Organization_Sum_Fields>;
};

export type Organization_Avg_Fields = {
  readonly __typename: 'organization_avg_fields';
  readonly activeSeats?: Maybe<Scalars['Float']['output']>;
  readonly seatLimit?: Maybe<Scalars['Float']['output']>;
};

export type Organization_Bool_Exp = {
  readonly _and?: InputMaybe<ReadonlyArray<Organization_Bool_Exp>>;
  readonly _not?: InputMaybe<Organization_Bool_Exp>;
  readonly _or?: InputMaybe<ReadonlyArray<Organization_Bool_Exp>>;
  readonly activeSeats?: InputMaybe<Int_Comparison_Exp>;
  readonly createdAt?: InputMaybe<DateTime_Comparison_Exp>;
  readonly displayName?: InputMaybe<String_Comparison_Exp>;
  readonly id?: InputMaybe<Uuid_Comparison_Exp>;
  readonly seatLimit?: InputMaybe<Int_Comparison_Exp>;
  readonly slug?: InputMaybe<String_Comparison_Exp>;
};

export type Organization_Order_By = {
  readonly activeSeats?: InputMaybe<Order_By>;
  readonly createdAt?: InputMaybe<Order_By>;
  readonly displayName?: InputMaybe<Order_By>;
  readonly id?: InputMaybe<Order_By>;
  readonly seatLimit?: InputMaybe<Order_By>;
  readonly slug?: InputMaybe<Order_By>;
};

export type Organization_Sum_Fields = {
  readonly __typename: 'organization_sum_fields';
  readonly activeSeats?: Maybe<Scalars['Float']['output']>;
  readonly seatLimit?: Maybe<Scalars['Float']['output']>;
};

export type Product_Aggregate = {
  readonly __typename: 'product_aggregate';
  readonly aggregate?: Maybe<Product_Aggregate_Fields>;
  readonly nodes: ReadonlyArray<Product>;
};

export type Product_Aggregate_Fields = {
  readonly __typename: 'product_aggregate_fields';
  readonly avg?: Maybe<Product_Avg_Fields>;
  readonly count: Scalars['Int']['output'];
  readonly sum?: Maybe<Product_Sum_Fields>;
};

export type Product_Avg_Fields = {
  readonly __typename: 'product_avg_fields';
  readonly stockCount?: Maybe<Scalars['Float']['output']>;
};

export type Product_Bool_Exp = {
  readonly _and?: InputMaybe<ReadonlyArray<Product_Bool_Exp>>;
  readonly _not?: InputMaybe<Product_Bool_Exp>;
  readonly _or?: InputMaybe<ReadonlyArray<Product_Bool_Exp>>;
  readonly createdAt?: InputMaybe<DateTime_Comparison_Exp>;
  readonly id?: InputMaybe<Uuid_Comparison_Exp>;
  readonly sku?: InputMaybe<String_Comparison_Exp>;
  readonly stockCount?: InputMaybe<Int_Comparison_Exp>;
  readonly title?: InputMaybe<String_Comparison_Exp>;
};

export type Product_Order_By = {
  readonly createdAt?: InputMaybe<Order_By>;
  readonly id?: InputMaybe<Order_By>;
  readonly sku?: InputMaybe<Order_By>;
  readonly stockCount?: InputMaybe<Order_By>;
  readonly title?: InputMaybe<Order_By>;
};

export type Product_Sum_Fields = {
  readonly __typename: 'product_sum_fields';
  readonly stockCount?: Maybe<Scalars['Float']['output']>;
};

export type Project_Aggregate = {
  readonly __typename: 'project_aggregate';
  readonly aggregate?: Maybe<Project_Aggregate_Fields>;
  readonly nodes: ReadonlyArray<Project>;
};

export type Project_Aggregate_Fields = {
  readonly __typename: 'project_aggregate_fields';
  readonly avg?: Maybe<Project_Avg_Fields>;
  readonly count: Scalars['Int']['output'];
  readonly sum?: Maybe<Project_Sum_Fields>;
};

export type Project_Avg_Fields = {
  readonly __typename: 'project_avg_fields';
  readonly budgetCents?: Maybe<Scalars['Float']['output']>;
  readonly spentCents?: Maybe<Scalars['Float']['output']>;
};

export type Project_Bool_Exp = {
  readonly _and?: InputMaybe<ReadonlyArray<Project_Bool_Exp>>;
  readonly _not?: InputMaybe<Project_Bool_Exp>;
  readonly _or?: InputMaybe<ReadonlyArray<Project_Bool_Exp>>;
  readonly budgetCents?: InputMaybe<Int_Comparison_Exp>;
  readonly code?: InputMaybe<String_Comparison_Exp>;
  readonly createdAt?: InputMaybe<DateTime_Comparison_Exp>;
  readonly id?: InputMaybe<Uuid_Comparison_Exp>;
  readonly name?: InputMaybe<String_Comparison_Exp>;
  readonly spentCents?: InputMaybe<Int_Comparison_Exp>;
};

export type Project_Order_By = {
  readonly budgetCents?: InputMaybe<Order_By>;
  readonly code?: InputMaybe<Order_By>;
  readonly createdAt?: InputMaybe<Order_By>;
  readonly id?: InputMaybe<Order_By>;
  readonly name?: InputMaybe<Order_By>;
  readonly spentCents?: InputMaybe<Order_By>;
};

export type Project_Sum_Fields = {
  readonly __typename: 'project_sum_fields';
  readonly budgetCents?: Maybe<Scalars['Float']['output']>;
  readonly spentCents?: Maybe<Scalars['Float']['output']>;
};

export type Shipment_Aggregate = {
  readonly __typename: 'shipment_aggregate';
  readonly aggregate?: Maybe<Shipment_Aggregate_Fields>;
  readonly nodes: ReadonlyArray<Shipment>;
};

export type Shipment_Aggregate_Fields = {
  readonly __typename: 'shipment_aggregate_fields';
  readonly avg?: Maybe<Shipment_Avg_Fields>;
  readonly count: Scalars['Int']['output'];
  readonly sum?: Maybe<Shipment_Sum_Fields>;
};

export type Shipment_Avg_Fields = {
  readonly __typename: 'shipment_avg_fields';
  readonly weightGrams?: Maybe<Scalars['Float']['output']>;
};

export type Shipment_Bool_Exp = {
  readonly _and?: InputMaybe<ReadonlyArray<Shipment_Bool_Exp>>;
  readonly _not?: InputMaybe<Shipment_Bool_Exp>;
  readonly _or?: InputMaybe<ReadonlyArray<Shipment_Bool_Exp>>;
  readonly createdAt?: InputMaybe<DateTime_Comparison_Exp>;
  readonly id?: InputMaybe<Uuid_Comparison_Exp>;
  readonly trackingCode?: InputMaybe<String_Comparison_Exp>;
  readonly weightGrams?: InputMaybe<Int_Comparison_Exp>;
};

export type Shipment_Order_By = {
  readonly createdAt?: InputMaybe<Order_By>;
  readonly id?: InputMaybe<Order_By>;
  readonly trackingCode?: InputMaybe<Order_By>;
  readonly weightGrams?: InputMaybe<Order_By>;
};

export type Shipment_Sum_Fields = {
  readonly __typename: 'shipment_sum_fields';
  readonly weightGrams?: Maybe<Scalars['Float']['output']>;
};

export type User_Aggregate = {
  readonly __typename: 'user_aggregate';
  readonly aggregate?: Maybe<User_Aggregate_Fields>;
  readonly nodes: ReadonlyArray<User>;
};

export type User_Aggregate_Fields = {
  readonly __typename: 'user_aggregate_fields';
  readonly avg?: Maybe<User_Avg_Fields>;
  readonly count: Scalars['Int']['output'];
  readonly sum?: Maybe<User_Sum_Fields>;
};

export type User_Avg_Fields = {
  readonly __typename: 'user_avg_fields';
  readonly loginCount?: Maybe<Scalars['Float']['output']>;
};

export type User_Bool_Exp = {
  readonly _and?: InputMaybe<ReadonlyArray<User_Bool_Exp>>;
  readonly _not?: InputMaybe<User_Bool_Exp>;
  readonly _or?: InputMaybe<ReadonlyArray<User_Bool_Exp>>;
  readonly createdAt?: InputMaybe<DateTime_Comparison_Exp>;
  readonly email?: InputMaybe<String_Comparison_Exp>;
  readonly fullName?: InputMaybe<String_Comparison_Exp>;
  readonly id?: InputMaybe<Uuid_Comparison_Exp>;
  readonly loginCount?: InputMaybe<Int_Comparison_Exp>;
};

export type User_Order_By = {
  readonly createdAt?: InputMaybe<Order_By>;
  readonly email?: InputMaybe<Order_By>;
  readonly fullName?: InputMaybe<Order_By>;
  readonly id?: InputMaybe<Order_By>;
  readonly loginCount?: InputMaybe<Order_By>;
};

export type User_Sum_Fields = {
  readonly __typename: 'user_sum_fields';
  readonly loginCount?: Maybe<Scalars['Float']['output']>;
};

export type Webhook_Aggregate = {
  readonly __typename: 'webhook_aggregate';
  readonly aggregate?: Maybe<Webhook_Aggregate_Fields>;
  readonly nodes: ReadonlyArray<Webhook>;
};

export type Webhook_Aggregate_Fields = {
  readonly __typename: 'webhook_aggregate_fields';
  readonly avg?: Maybe<Webhook_Avg_Fields>;
  readonly count: Scalars['Int']['output'];
  readonly sum?: Maybe<Webhook_Sum_Fields>;
};

export type Webhook_Avg_Fields = {
  readonly __typename: 'webhook_avg_fields';
  readonly failureCount?: Maybe<Scalars['Float']['output']>;
};

export type Webhook_Bool_Exp = {
  readonly _and?: InputMaybe<ReadonlyArray<Webhook_Bool_Exp>>;
  readonly _not?: InputMaybe<Webhook_Bool_Exp>;
  readonly _or?: InputMaybe<ReadonlyArray<Webhook_Bool_Exp>>;
  readonly createdAt?: InputMaybe<DateTime_Comparison_Exp>;
  readonly failureCount?: InputMaybe<Int_Comparison_Exp>;
  readonly id?: InputMaybe<Uuid_Comparison_Exp>;
  readonly secretFingerprint?: InputMaybe<String_Comparison_Exp>;
};

export type Webhook_Order_By = {
  readonly createdAt?: InputMaybe<Order_By>;
  readonly failureCount?: InputMaybe<Order_By>;
  readonly id?: InputMaybe<Order_By>;
  readonly secretFingerprint?: InputMaybe<Order_By>;
};

export type Webhook_Sum_Fields = {
  readonly __typename: 'webhook_sum_fields';
  readonly failureCount?: Maybe<Scalars['Float']['output']>;
};

export type Workspace_Aggregate = {
  readonly __typename: 'workspace_aggregate';
  readonly aggregate?: Maybe<Workspace_Aggregate_Fields>;
  readonly nodes: ReadonlyArray<Workspace>;
};

export type Workspace_Aggregate_Fields = {
  readonly __typename: 'workspace_aggregate_fields';
  readonly avg?: Maybe<Workspace_Avg_Fields>;
  readonly count: Scalars['Int']['output'];
  readonly sum?: Maybe<Workspace_Sum_Fields>;
};

export type Workspace_Avg_Fields = {
  readonly __typename: 'workspace_avg_fields';
  readonly memberCount?: Maybe<Scalars['Float']['output']>;
  readonly storageMb?: Maybe<Scalars['Float']['output']>;
};

export type Workspace_Bool_Exp = {
  readonly _and?: InputMaybe<ReadonlyArray<Workspace_Bool_Exp>>;
  readonly _not?: InputMaybe<Workspace_Bool_Exp>;
  readonly _or?: InputMaybe<ReadonlyArray<Workspace_Bool_Exp>>;
  readonly createdAt?: InputMaybe<DateTime_Comparison_Exp>;
  readonly id?: InputMaybe<Uuid_Comparison_Exp>;
  readonly key?: InputMaybe<String_Comparison_Exp>;
  readonly memberCount?: InputMaybe<Int_Comparison_Exp>;
  readonly storageMb?: InputMaybe<Int_Comparison_Exp>;
  readonly title?: InputMaybe<String_Comparison_Exp>;
};

export type Workspace_Order_By = {
  readonly createdAt?: InputMaybe<Order_By>;
  readonly id?: InputMaybe<Order_By>;
  readonly key?: InputMaybe<Order_By>;
  readonly memberCount?: InputMaybe<Order_By>;
  readonly storageMb?: InputMaybe<Order_By>;
  readonly title?: InputMaybe<Order_By>;
};

export type Workspace_Sum_Fields = {
  readonly __typename: 'workspace_sum_fields';
  readonly memberCount?: Maybe<Scalars['Float']['output']>;
  readonly storageMb?: Maybe<Scalars['Float']['output']>;
};
