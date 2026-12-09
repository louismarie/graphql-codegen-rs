export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  BigInt: { input: unknown; output: unknown; }
  DateTime: { input: unknown; output: unknown; }
  JSON: { input: unknown; output: unknown; }
  UUID: { input: unknown; output: unknown; }
};

export type Account = RecordNode & {
  __typename?: 'Account';
  contact?: Maybe<Contact>;
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<AccountNote>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: AccountState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type AccountNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type AccountConnection = {
  __typename?: 'AccountConnection';
  edges: Array<AccountEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type AccountEdge = {
  __typename?: 'AccountEdge';
  cursor: Scalars['String']['output'];
  node: Account;
};

export type AccountEvent = {
  __typename?: 'AccountEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<AccountState>;
  record: Account;
};

export type AccountFilter = {
  and?: InputMaybe<Array<AccountFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<AccountState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type AccountNote = {
  __typename?: 'AccountNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Account;
};

export type AccountSearchHit = Account | AccountNote;

export enum AccountState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Address = RecordNode & {
  __typename?: 'Address';
  customer?: Maybe<Customer>;
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<AddressNote>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: AddressState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type AddressNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type AddressConnection = {
  __typename?: 'AddressConnection';
  edges: Array<AddressEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type AddressEdge = {
  __typename?: 'AddressEdge';
  cursor: Scalars['String']['output'];
  node: Address;
};

export type AddressEvent = {
  __typename?: 'AddressEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<AddressState>;
  record: Address;
};

export type AddressFilter = {
  and?: InputMaybe<Array<AddressFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<AddressState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type AddressNote = {
  __typename?: 'AddressNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Address;
};

export type AddressSearchHit = Address | AddressNote;

export enum AddressState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Category = RecordNode & {
  __typename?: 'Category';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CategoryNote>;
  product?: Maybe<Product>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: CategoryState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CategoryNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CategoryConnection = {
  __typename?: 'CategoryConnection';
  edges: Array<CategoryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CategoryEdge = {
  __typename?: 'CategoryEdge';
  cursor: Scalars['String']['output'];
  node: Category;
};

export type CategoryEvent = {
  __typename?: 'CategoryEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CategoryState>;
  record: Category;
};

export type CategoryFilter = {
  and?: InputMaybe<Array<CategoryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CategoryState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CategoryNote = {
  __typename?: 'CategoryNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Category;
};

export type CategorySearchHit = Category | CategoryNote;

export enum CategoryState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Contact = RecordNode & {
  __typename?: 'Contact';
  customer?: Maybe<Customer>;
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ContactNote>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: ContactState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ContactNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ContactConnection = {
  __typename?: 'ContactConnection';
  edges: Array<ContactEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ContactEdge = {
  __typename?: 'ContactEdge';
  cursor: Scalars['String']['output'];
  node: Contact;
};

export type ContactEvent = {
  __typename?: 'ContactEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ContactState>;
  record: Contact;
};

export type ContactFilter = {
  and?: InputMaybe<Array<ContactFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ContactState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ContactNote = {
  __typename?: 'ContactNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Contact;
};

export type ContactSearchHit = Contact | ContactNote;

export enum ContactState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Coupon = RecordNode & {
  __typename?: 'Coupon';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CouponNote>;
  promotion?: Maybe<Promotion>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: CouponState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CouponNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CouponConnection = {
  __typename?: 'CouponConnection';
  edges: Array<CouponEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CouponEdge = {
  __typename?: 'CouponEdge';
  cursor: Scalars['String']['output'];
  node: Coupon;
};

export type CouponEvent = {
  __typename?: 'CouponEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CouponState>;
  record: Coupon;
};

export type CouponFilter = {
  and?: InputMaybe<Array<CouponFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CouponState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CouponNote = {
  __typename?: 'CouponNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Coupon;
};

export type CouponSearchHit = Coupon | CouponNote;

export enum CouponState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Customer = RecordNode & {
  __typename?: 'Customer';
  account?: Maybe<Account>;
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CustomerNote>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: CustomerState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CustomerNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CustomerConnection = {
  __typename?: 'CustomerConnection';
  edges: Array<CustomerEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CustomerEdge = {
  __typename?: 'CustomerEdge';
  cursor: Scalars['String']['output'];
  node: Customer;
};

export type CustomerEvent = {
  __typename?: 'CustomerEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CustomerState>;
  record: Customer;
};

export type CustomerFilter = {
  and?: InputMaybe<Array<CustomerFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CustomerState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CustomerNote = {
  __typename?: 'CustomerNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Customer;
};

export type CustomerSearchHit = Customer | CustomerNote;

export enum CustomerState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Delivery = RecordNode & {
  __typename?: 'Delivery';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<DeliveryNote>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  shipment?: Maybe<Shipment>;
  state: DeliveryState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type DeliveryNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DeliveryConnection = {
  __typename?: 'DeliveryConnection';
  edges: Array<DeliveryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DeliveryEdge = {
  __typename?: 'DeliveryEdge';
  cursor: Scalars['String']['output'];
  node: Delivery;
};

export type DeliveryEvent = {
  __typename?: 'DeliveryEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DeliveryState>;
  record: Delivery;
};

export type DeliveryFilter = {
  and?: InputMaybe<Array<DeliveryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DeliveryState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DeliveryNote = {
  __typename?: 'DeliveryNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Delivery;
};

export type DeliverySearchHit = Delivery | DeliveryNote;

export enum DeliveryState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Inventory = RecordNode & {
  __typename?: 'Inventory';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<InventoryNote>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: InventoryState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  warehouse?: Maybe<Warehouse>;
};


export type InventoryNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type InventoryConnection = {
  __typename?: 'InventoryConnection';
  edges: Array<InventoryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type InventoryEdge = {
  __typename?: 'InventoryEdge';
  cursor: Scalars['String']['output'];
  node: Inventory;
};

export type InventoryEvent = {
  __typename?: 'InventoryEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<InventoryState>;
  record: Inventory;
};

export type InventoryFilter = {
  and?: InputMaybe<Array<InventoryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<InventoryState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type InventoryNote = {
  __typename?: 'InventoryNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Inventory;
};

export type InventorySearchHit = Inventory | InventoryNote;

export enum InventoryState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Invoice = RecordNode & {
  __typename?: 'Invoice';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<InvoiceNote>;
  order?: Maybe<Order>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: InvoiceState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type InvoiceNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type InvoiceConnection = {
  __typename?: 'InvoiceConnection';
  edges: Array<InvoiceEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type InvoiceEdge = {
  __typename?: 'InvoiceEdge';
  cursor: Scalars['String']['output'];
  node: Invoice;
};

export type InvoiceEvent = {
  __typename?: 'InvoiceEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<InvoiceState>;
  record: Invoice;
};

export type InvoiceFilter = {
  and?: InputMaybe<Array<InvoiceFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<InvoiceState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type InvoiceNote = {
  __typename?: 'InvoiceNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Invoice;
};

export type InvoiceSearchHit = Invoice | InvoiceNote;

export enum InvoiceState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Mutation = {
  __typename?: 'Mutation';
  setAccountState: AccountEvent;
  setAddressState: AddressEvent;
  setCategoryState: CategoryEvent;
  setContactState: ContactEvent;
  setCouponState: CouponEvent;
  setCustomerState: CustomerEvent;
  setDeliveryState: DeliveryEvent;
  setInventoryState: InventoryEvent;
  setInvoiceState: InvoiceEvent;
  setNotificationState: NotificationEvent;
  setOrderLineState: OrderLineEvent;
  setOrderState: OrderEvent;
  setPaymentState: PaymentEvent;
  setProductState: ProductEvent;
  setPromotionState: PromotionEvent;
  setPurchaseOrderState: PurchaseOrderEvent;
  setRefundState: RefundEvent;
  setReturnState: ReturnEvent;
  setReviewState: ReviewEvent;
  setShipmentState: ShipmentEvent;
  setSupplierState: SupplierEvent;
  setSupportAgentState: SupportAgentEvent;
  setSupportTicketState: SupportTicketEvent;
  setWarehouseState: WarehouseEvent;
};


export type MutationSetAccountStateArgs = {
  id: Scalars['ID']['input'];
  state: AccountState;
};


export type MutationSetAddressStateArgs = {
  id: Scalars['ID']['input'];
  state: AddressState;
};


export type MutationSetCategoryStateArgs = {
  id: Scalars['ID']['input'];
  state: CategoryState;
};


export type MutationSetContactStateArgs = {
  id: Scalars['ID']['input'];
  state: ContactState;
};


export type MutationSetCouponStateArgs = {
  id: Scalars['ID']['input'];
  state: CouponState;
};


export type MutationSetCustomerStateArgs = {
  id: Scalars['ID']['input'];
  state: CustomerState;
};


export type MutationSetDeliveryStateArgs = {
  id: Scalars['ID']['input'];
  state: DeliveryState;
};


export type MutationSetInventoryStateArgs = {
  id: Scalars['ID']['input'];
  state: InventoryState;
};


export type MutationSetInvoiceStateArgs = {
  id: Scalars['ID']['input'];
  state: InvoiceState;
};


export type MutationSetNotificationStateArgs = {
  id: Scalars['ID']['input'];
  state: NotificationState;
};


export type MutationSetOrderLineStateArgs = {
  id: Scalars['ID']['input'];
  state: OrderLineState;
};


export type MutationSetOrderStateArgs = {
  id: Scalars['ID']['input'];
  state: OrderState;
};


export type MutationSetPaymentStateArgs = {
  id: Scalars['ID']['input'];
  state: PaymentState;
};


export type MutationSetProductStateArgs = {
  id: Scalars['ID']['input'];
  state: ProductState;
};


export type MutationSetPromotionStateArgs = {
  id: Scalars['ID']['input'];
  state: PromotionState;
};


export type MutationSetPurchaseOrderStateArgs = {
  id: Scalars['ID']['input'];
  state: PurchaseOrderState;
};


export type MutationSetRefundStateArgs = {
  id: Scalars['ID']['input'];
  state: RefundState;
};


export type MutationSetReturnStateArgs = {
  id: Scalars['ID']['input'];
  state: ReturnState;
};


export type MutationSetReviewStateArgs = {
  id: Scalars['ID']['input'];
  state: ReviewState;
};


export type MutationSetShipmentStateArgs = {
  id: Scalars['ID']['input'];
  state: ShipmentState;
};


export type MutationSetSupplierStateArgs = {
  id: Scalars['ID']['input'];
  state: SupplierState;
};


export type MutationSetSupportAgentStateArgs = {
  id: Scalars['ID']['input'];
  state: SupportAgentState;
};


export type MutationSetSupportTicketStateArgs = {
  id: Scalars['ID']['input'];
  state: SupportTicketState;
};


export type MutationSetWarehouseStateArgs = {
  id: Scalars['ID']['input'];
  state: WarehouseState;
};

export type Notification = RecordNode & {
  __typename?: 'Notification';
  customer?: Maybe<Customer>;
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<NotificationNote>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: NotificationState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type NotificationNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type NotificationConnection = {
  __typename?: 'NotificationConnection';
  edges: Array<NotificationEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type NotificationEdge = {
  __typename?: 'NotificationEdge';
  cursor: Scalars['String']['output'];
  node: Notification;
};

export type NotificationEvent = {
  __typename?: 'NotificationEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<NotificationState>;
  record: Notification;
};

export type NotificationFilter = {
  and?: InputMaybe<Array<NotificationFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<NotificationState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type NotificationNote = {
  __typename?: 'NotificationNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Notification;
};

export type NotificationSearchHit = Notification | NotificationNote;

export enum NotificationState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Order = RecordNode & {
  __typename?: 'Order';
  customer?: Maybe<Customer>;
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<OrderNote>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: OrderState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type OrderNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type OrderConnection = {
  __typename?: 'OrderConnection';
  edges: Array<OrderEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type OrderEdge = {
  __typename?: 'OrderEdge';
  cursor: Scalars['String']['output'];
  node: Order;
};

export type OrderEvent = {
  __typename?: 'OrderEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<OrderState>;
  record: Order;
};

export type OrderFilter = {
  and?: InputMaybe<Array<OrderFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<OrderState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type OrderLine = RecordNode & {
  __typename?: 'OrderLine';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<OrderLineNote>;
  product?: Maybe<Product>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: OrderLineState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type OrderLineNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type OrderLineConnection = {
  __typename?: 'OrderLineConnection';
  edges: Array<OrderLineEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type OrderLineEdge = {
  __typename?: 'OrderLineEdge';
  cursor: Scalars['String']['output'];
  node: OrderLine;
};

export type OrderLineEvent = {
  __typename?: 'OrderLineEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<OrderLineState>;
  record: OrderLine;
};

export type OrderLineFilter = {
  and?: InputMaybe<Array<OrderLineFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<OrderLineState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type OrderLineNote = {
  __typename?: 'OrderLineNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: OrderLine;
};

export type OrderLineSearchHit = OrderLine | OrderLineNote;

export enum OrderLineState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type OrderNote = {
  __typename?: 'OrderNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Order;
};

export type OrderSearchHit = Order | OrderNote;

export enum OrderState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Payment = RecordNode & {
  __typename?: 'Payment';
  id: Scalars['ID']['output'];
  invoice?: Maybe<Invoice>;
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<PaymentNote>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: PaymentState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PaymentNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PaymentConnection = {
  __typename?: 'PaymentConnection';
  edges: Array<PaymentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PaymentEdge = {
  __typename?: 'PaymentEdge';
  cursor: Scalars['String']['output'];
  node: Payment;
};

export type PaymentEvent = {
  __typename?: 'PaymentEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PaymentState>;
  record: Payment;
};

export type PaymentFilter = {
  and?: InputMaybe<Array<PaymentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PaymentState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PaymentNote = {
  __typename?: 'PaymentNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Payment;
};

export type PaymentSearchHit = Payment | PaymentNote;

export enum PaymentState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Product = RecordNode & {
  __typename?: 'Product';
  category?: Maybe<Category>;
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ProductNote>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: ProductState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ProductNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ProductConnection = {
  __typename?: 'ProductConnection';
  edges: Array<ProductEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ProductEdge = {
  __typename?: 'ProductEdge';
  cursor: Scalars['String']['output'];
  node: Product;
};

export type ProductEvent = {
  __typename?: 'ProductEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ProductState>;
  record: Product;
};

export type ProductFilter = {
  and?: InputMaybe<Array<ProductFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ProductState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ProductNote = {
  __typename?: 'ProductNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Product;
};

export type ProductSearchHit = Product | ProductNote;

export enum ProductState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Promotion = RecordNode & {
  __typename?: 'Promotion';
  category?: Maybe<Category>;
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<PromotionNote>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: PromotionState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PromotionNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PromotionConnection = {
  __typename?: 'PromotionConnection';
  edges: Array<PromotionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PromotionEdge = {
  __typename?: 'PromotionEdge';
  cursor: Scalars['String']['output'];
  node: Promotion;
};

export type PromotionEvent = {
  __typename?: 'PromotionEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PromotionState>;
  record: Promotion;
};

export type PromotionFilter = {
  and?: InputMaybe<Array<PromotionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PromotionState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PromotionNote = {
  __typename?: 'PromotionNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Promotion;
};

export type PromotionSearchHit = Promotion | PromotionNote;

export enum PromotionState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type PurchaseOrder = RecordNode & {
  __typename?: 'PurchaseOrder';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<PurchaseOrderNote>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: PurchaseOrderState;
  supplier?: Maybe<Supplier>;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PurchaseOrderNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PurchaseOrderConnection = {
  __typename?: 'PurchaseOrderConnection';
  edges: Array<PurchaseOrderEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PurchaseOrderEdge = {
  __typename?: 'PurchaseOrderEdge';
  cursor: Scalars['String']['output'];
  node: PurchaseOrder;
};

export type PurchaseOrderEvent = {
  __typename?: 'PurchaseOrderEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PurchaseOrderState>;
  record: PurchaseOrder;
};

export type PurchaseOrderFilter = {
  and?: InputMaybe<Array<PurchaseOrderFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PurchaseOrderState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PurchaseOrderNote = {
  __typename?: 'PurchaseOrderNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: PurchaseOrder;
};

export type PurchaseOrderSearchHit = PurchaseOrder | PurchaseOrderNote;

export enum PurchaseOrderState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Query = {
  __typename?: 'Query';
  accountPage: AccountConnection;
  addressPage: AddressConnection;
  categoryPage: CategoryConnection;
  contactPage: ContactConnection;
  couponPage: CouponConnection;
  customerPage: CustomerConnection;
  deliveryPage: DeliveryConnection;
  inventoryPage: InventoryConnection;
  invoicePage: InvoiceConnection;
  node?: Maybe<RecordNode>;
  notificationPage: NotificationConnection;
  orderLinePage: OrderLineConnection;
  orderPage: OrderConnection;
  paymentPage: PaymentConnection;
  productPage: ProductConnection;
  promotionPage: PromotionConnection;
  purchaseOrderPage: PurchaseOrderConnection;
  refundPage: RefundConnection;
  returnPage: ReturnConnection;
  reviewPage: ReviewConnection;
  searchAccount: Array<AccountSearchHit>;
  searchAddress: Array<AddressSearchHit>;
  searchCategory: Array<CategorySearchHit>;
  searchContact: Array<ContactSearchHit>;
  searchCoupon: Array<CouponSearchHit>;
  searchCustomer: Array<CustomerSearchHit>;
  searchDelivery: Array<DeliverySearchHit>;
  searchInventory: Array<InventorySearchHit>;
  searchInvoice: Array<InvoiceSearchHit>;
  searchNotification: Array<NotificationSearchHit>;
  searchOrder: Array<OrderSearchHit>;
  searchOrderLine: Array<OrderLineSearchHit>;
  searchPayment: Array<PaymentSearchHit>;
  searchProduct: Array<ProductSearchHit>;
  searchPromotion: Array<PromotionSearchHit>;
  searchPurchaseOrder: Array<PurchaseOrderSearchHit>;
  searchRefund: Array<RefundSearchHit>;
  searchReturn: Array<ReturnSearchHit>;
  searchReview: Array<ReviewSearchHit>;
  searchShipment: Array<ShipmentSearchHit>;
  searchSupplier: Array<SupplierSearchHit>;
  searchSupportAgent: Array<SupportAgentSearchHit>;
  searchSupportTicket: Array<SupportTicketSearchHit>;
  searchWarehouse: Array<WarehouseSearchHit>;
  shipmentPage: ShipmentConnection;
  supplierPage: SupplierConnection;
  supportAgentPage: SupportAgentConnection;
  supportTicketPage: SupportTicketConnection;
  warehousePage: WarehouseConnection;
};


export type QueryAccountPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AccountFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAddressPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AddressFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCategoryPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CategoryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryContactPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ContactFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCouponPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CouponFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCustomerPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CustomerFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDeliveryPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DeliveryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryInventoryPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<InventoryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryInvoicePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<InvoiceFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryNodeArgs = {
  id: Scalars['ID']['input'];
};


export type QueryNotificationPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<NotificationFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryOrderLinePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<OrderLineFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryOrderPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<OrderFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPaymentPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PaymentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryProductPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ProductFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPromotionPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PromotionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPurchaseOrderPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PurchaseOrderFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRefundPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RefundFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryReturnPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ReturnFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryReviewPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ReviewFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySearchAccountArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchAddressArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCategoryArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchContactArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCouponArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCustomerArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchDeliveryArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchInventoryArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchInvoiceArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchNotificationArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchOrderArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchOrderLineArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchPaymentArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchProductArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchPromotionArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchPurchaseOrderArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchRefundArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchReturnArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchReviewArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchShipmentArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchSupplierArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchSupportAgentArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchSupportTicketArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchWarehouseArgs = {
  text: Scalars['String']['input'];
};


export type QueryShipmentPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ShipmentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySupplierPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SupplierFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySupportAgentPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SupportAgentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySupportTicketPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SupportTicketFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWarehousePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WarehouseFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RecordNode = {
  id: Scalars['ID']['output'];
  publicId: Scalars['UUID']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type Refund = RecordNode & {
  __typename?: 'Refund';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<RefundNote>;
  payment?: Maybe<Payment>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: RefundState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type RefundNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RefundConnection = {
  __typename?: 'RefundConnection';
  edges: Array<RefundEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RefundEdge = {
  __typename?: 'RefundEdge';
  cursor: Scalars['String']['output'];
  node: Refund;
};

export type RefundEvent = {
  __typename?: 'RefundEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RefundState>;
  record: Refund;
};

export type RefundFilter = {
  and?: InputMaybe<Array<RefundFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RefundState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RefundNote = {
  __typename?: 'RefundNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Refund;
};

export type RefundSearchHit = Refund | RefundNote;

export enum RefundState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Return = RecordNode & {
  __typename?: 'Return';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ReturnNote>;
  orderLine?: Maybe<OrderLine>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: ReturnState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ReturnNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ReturnConnection = {
  __typename?: 'ReturnConnection';
  edges: Array<ReturnEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ReturnEdge = {
  __typename?: 'ReturnEdge';
  cursor: Scalars['String']['output'];
  node: Return;
};

export type ReturnEvent = {
  __typename?: 'ReturnEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ReturnState>;
  record: Return;
};

export type ReturnFilter = {
  and?: InputMaybe<Array<ReturnFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ReturnState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ReturnNote = {
  __typename?: 'ReturnNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Return;
};

export type ReturnSearchHit = Return | ReturnNote;

export enum ReturnState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Review = RecordNode & {
  __typename?: 'Review';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ReviewNote>;
  product?: Maybe<Product>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: ReviewState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ReviewNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ReviewConnection = {
  __typename?: 'ReviewConnection';
  edges: Array<ReviewEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ReviewEdge = {
  __typename?: 'ReviewEdge';
  cursor: Scalars['String']['output'];
  node: Review;
};

export type ReviewEvent = {
  __typename?: 'ReviewEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ReviewState>;
  record: Review;
};

export type ReviewFilter = {
  and?: InputMaybe<Array<ReviewFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ReviewState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ReviewNote = {
  __typename?: 'ReviewNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Review;
};

export type ReviewSearchHit = Review | ReviewNote;

export enum ReviewState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Shipment = RecordNode & {
  __typename?: 'Shipment';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ShipmentNote>;
  order?: Maybe<Order>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: ShipmentState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ShipmentNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ShipmentConnection = {
  __typename?: 'ShipmentConnection';
  edges: Array<ShipmentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ShipmentEdge = {
  __typename?: 'ShipmentEdge';
  cursor: Scalars['String']['output'];
  node: Shipment;
};

export type ShipmentEvent = {
  __typename?: 'ShipmentEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ShipmentState>;
  record: Shipment;
};

export type ShipmentFilter = {
  and?: InputMaybe<Array<ShipmentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ShipmentState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ShipmentNote = {
  __typename?: 'ShipmentNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Shipment;
};

export type ShipmentSearchHit = Shipment | ShipmentNote;

export enum ShipmentState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Subscription = {
  __typename?: 'Subscription';
  watchAccount: AccountEvent;
  watchAddress: AddressEvent;
  watchCategory: CategoryEvent;
  watchContact: ContactEvent;
  watchCoupon: CouponEvent;
  watchCustomer: CustomerEvent;
  watchDelivery: DeliveryEvent;
  watchInventory: InventoryEvent;
  watchInvoice: InvoiceEvent;
  watchNotification: NotificationEvent;
  watchOrder: OrderEvent;
  watchOrderLine: OrderLineEvent;
  watchPayment: PaymentEvent;
  watchProduct: ProductEvent;
  watchPromotion: PromotionEvent;
  watchPurchaseOrder: PurchaseOrderEvent;
  watchRefund: RefundEvent;
  watchReturn: ReturnEvent;
  watchReview: ReviewEvent;
  watchShipment: ShipmentEvent;
  watchSupplier: SupplierEvent;
  watchSupportAgent: SupportAgentEvent;
  watchSupportTicket: SupportTicketEvent;
  watchWarehouse: WarehouseEvent;
};


export type SubscriptionWatchAccountArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchAddressArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCategoryArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchContactArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCouponArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCustomerArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchDeliveryArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchInventoryArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchInvoiceArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchNotificationArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchOrderArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchOrderLineArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchPaymentArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchProductArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchPromotionArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchPurchaseOrderArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchRefundArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchReturnArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchReviewArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchShipmentArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchSupplierArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchSupportAgentArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchSupportTicketArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchWarehouseArgs = {
  ids: Array<Scalars['ID']['input']>;
};

export type Supplier = RecordNode & {
  __typename?: 'Supplier';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<SupplierNote>;
  product?: Maybe<Product>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: SupplierState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type SupplierNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SupplierConnection = {
  __typename?: 'SupplierConnection';
  edges: Array<SupplierEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SupplierEdge = {
  __typename?: 'SupplierEdge';
  cursor: Scalars['String']['output'];
  node: Supplier;
};

export type SupplierEvent = {
  __typename?: 'SupplierEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SupplierState>;
  record: Supplier;
};

export type SupplierFilter = {
  and?: InputMaybe<Array<SupplierFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SupplierState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SupplierNote = {
  __typename?: 'SupplierNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Supplier;
};

export type SupplierSearchHit = Supplier | SupplierNote;

export enum SupplierState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type SupportAgent = RecordNode & {
  __typename?: 'SupportAgent';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<SupportAgentNote>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: SupportAgentState;
  supportTicket?: Maybe<SupportTicket>;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type SupportAgentNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SupportAgentConnection = {
  __typename?: 'SupportAgentConnection';
  edges: Array<SupportAgentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SupportAgentEdge = {
  __typename?: 'SupportAgentEdge';
  cursor: Scalars['String']['output'];
  node: SupportAgent;
};

export type SupportAgentEvent = {
  __typename?: 'SupportAgentEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SupportAgentState>;
  record: SupportAgent;
};

export type SupportAgentFilter = {
  and?: InputMaybe<Array<SupportAgentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SupportAgentState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SupportAgentNote = {
  __typename?: 'SupportAgentNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: SupportAgent;
};

export type SupportAgentSearchHit = SupportAgent | SupportAgentNote;

export enum SupportAgentState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type SupportTicket = RecordNode & {
  __typename?: 'SupportTicket';
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<SupportTicketNote>;
  order?: Maybe<Order>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: SupportTicketState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type SupportTicketNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SupportTicketConnection = {
  __typename?: 'SupportTicketConnection';
  edges: Array<SupportTicketEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SupportTicketEdge = {
  __typename?: 'SupportTicketEdge';
  cursor: Scalars['String']['output'];
  node: SupportTicket;
};

export type SupportTicketEvent = {
  __typename?: 'SupportTicketEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SupportTicketState>;
  record: SupportTicket;
};

export type SupportTicketFilter = {
  and?: InputMaybe<Array<SupportTicketFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SupportTicketState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SupportTicketNote = {
  __typename?: 'SupportTicketNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: SupportTicket;
};

export type SupportTicketSearchHit = SupportTicket | SupportTicketNote;

export enum SupportTicketState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Warehouse = RecordNode & {
  __typename?: 'Warehouse';
  address?: Maybe<Address>;
  id: Scalars['ID']['output'];
  label: Scalars['String']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<WarehouseNote>;
  publicId: Scalars['UUID']['output'];
  revision: Scalars['BigInt']['output'];
  state: WarehouseState;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type WarehouseNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type WarehouseConnection = {
  __typename?: 'WarehouseConnection';
  edges: Array<WarehouseEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type WarehouseEdge = {
  __typename?: 'WarehouseEdge';
  cursor: Scalars['String']['output'];
  node: Warehouse;
};

export type WarehouseEvent = {
  __typename?: 'WarehouseEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<WarehouseState>;
  record: Warehouse;
};

export type WarehouseFilter = {
  and?: InputMaybe<Array<WarehouseFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<WarehouseState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type WarehouseNote = {
  __typename?: 'WarehouseNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Warehouse;
};

export type WarehouseSearchHit = Warehouse | WarehouseNote;

export enum WarehouseState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}
