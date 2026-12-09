export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: string; output: string; }
  Decimal: { input: string; output: string; }
  JSON: { input: Record<string, unknown>; output: Record<string, unknown>; }
  UUID: { input: string; output: string; }
};

export type ApprovalChain = AuditableRecord & {
  __typename?: 'ApprovalChain';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  ledgerAccount?: Maybe<LedgerAccount>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ApprovalChainNote>;
  publicId: Scalars['UUID']['output'];
  status: ApprovalChainStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ApprovalChainNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ApprovalChainConnection = {
  __typename?: 'ApprovalChainConnection';
  edges: Array<ApprovalChainEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ApprovalChainEdge = {
  __typename?: 'ApprovalChainEdge';
  cursor: Scalars['String']['output'];
  node: ApprovalChain;
};

export type ApprovalChainEvent = {
  __typename?: 'ApprovalChainEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ApprovalChainStatus>;
  record: ApprovalChain;
};

export type ApprovalChainFilter = {
  and?: InputMaybe<Array<ApprovalChainFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ApprovalChainStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ApprovalChainNote = {
  __typename?: 'ApprovalChainNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ApprovalChain;
};

export type ApprovalChainSearchHit = ApprovalChain | ApprovalChainNote;

export enum ApprovalChainStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type AuditTrail = AuditableRecord & {
  __typename?: 'AuditTrail';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  customerAccount?: Maybe<CustomerAccount>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<AuditTrailNote>;
  publicId: Scalars['UUID']['output'];
  status: AuditTrailStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type AuditTrailNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type AuditTrailConnection = {
  __typename?: 'AuditTrailConnection';
  edges: Array<AuditTrailEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type AuditTrailEdge = {
  __typename?: 'AuditTrailEdge';
  cursor: Scalars['String']['output'];
  node: AuditTrail;
};

export type AuditTrailEvent = {
  __typename?: 'AuditTrailEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<AuditTrailStatus>;
  record: AuditTrail;
};

export type AuditTrailFilter = {
  and?: InputMaybe<Array<AuditTrailFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<AuditTrailStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type AuditTrailNote = {
  __typename?: 'AuditTrailNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: AuditTrail;
};

export type AuditTrailSearchHit = AuditTrail | AuditTrailNote;

export enum AuditTrailStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type AuditableRecord = {
  id: Scalars['ID']['output'];
  publicId: Scalars['UUID']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type BankAccount = AuditableRecord & {
  __typename?: 'BankAccount';
  amount: Scalars['Decimal']['output'];
  bankStatement?: Maybe<BankStatement>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<BankAccountNote>;
  publicId: Scalars['UUID']['output'];
  status: BankAccountStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type BankAccountNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BankAccountConnection = {
  __typename?: 'BankAccountConnection';
  edges: Array<BankAccountEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BankAccountEdge = {
  __typename?: 'BankAccountEdge';
  cursor: Scalars['String']['output'];
  node: BankAccount;
};

export type BankAccountEvent = {
  __typename?: 'BankAccountEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<BankAccountStatus>;
  record: BankAccount;
};

export type BankAccountFilter = {
  and?: InputMaybe<Array<BankAccountFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<BankAccountStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BankAccountNote = {
  __typename?: 'BankAccountNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: BankAccount;
};

export type BankAccountSearchHit = BankAccount | BankAccountNote;

export enum BankAccountStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type BankStatement = AuditableRecord & {
  __typename?: 'BankStatement';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<BankStatementNote>;
  publicId: Scalars['UUID']['output'];
  reconciliation?: Maybe<Reconciliation>;
  status: BankStatementStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type BankStatementNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BankStatementConnection = {
  __typename?: 'BankStatementConnection';
  edges: Array<BankStatementEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BankStatementEdge = {
  __typename?: 'BankStatementEdge';
  cursor: Scalars['String']['output'];
  node: BankStatement;
};

export type BankStatementEvent = {
  __typename?: 'BankStatementEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<BankStatementStatus>;
  record: BankStatement;
};

export type BankStatementFilter = {
  and?: InputMaybe<Array<BankStatementFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<BankStatementStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BankStatementNote = {
  __typename?: 'BankStatementNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: BankStatement;
};

export type BankStatementSearchHit = BankStatement | BankStatementNote;

export enum BankStatementStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type BarcodeRecord = AuditableRecord & {
  __typename?: 'BarcodeRecord';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<BarcodeRecordNote>;
  publicId: Scalars['UUID']['output'];
  status: BarcodeRecordStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  warehouse?: Maybe<Warehouse>;
};


export type BarcodeRecordNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BarcodeRecordConnection = {
  __typename?: 'BarcodeRecordConnection';
  edges: Array<BarcodeRecordEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BarcodeRecordEdge = {
  __typename?: 'BarcodeRecordEdge';
  cursor: Scalars['String']['output'];
  node: BarcodeRecord;
};

export type BarcodeRecordEvent = {
  __typename?: 'BarcodeRecordEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<BarcodeRecordStatus>;
  record: BarcodeRecord;
};

export type BarcodeRecordFilter = {
  and?: InputMaybe<Array<BarcodeRecordFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<BarcodeRecordStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BarcodeRecordNote = {
  __typename?: 'BarcodeRecordNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: BarcodeRecord;
};

export type BarcodeRecordSearchHit = BarcodeRecord | BarcodeRecordNote;

export enum BarcodeRecordStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type BenefitPlan = AuditableRecord & {
  __typename?: 'BenefitPlan';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  expenseClaim?: Maybe<ExpenseClaim>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<BenefitPlanNote>;
  publicId: Scalars['UUID']['output'];
  status: BenefitPlanStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type BenefitPlanNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BenefitPlanConnection = {
  __typename?: 'BenefitPlanConnection';
  edges: Array<BenefitPlanEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BenefitPlanEdge = {
  __typename?: 'BenefitPlanEdge';
  cursor: Scalars['String']['output'];
  node: BenefitPlan;
};

export type BenefitPlanEvent = {
  __typename?: 'BenefitPlanEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<BenefitPlanStatus>;
  record: BenefitPlan;
};

export type BenefitPlanFilter = {
  and?: InputMaybe<Array<BenefitPlanFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<BenefitPlanStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BenefitPlanNote = {
  __typename?: 'BenefitPlanNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: BenefitPlan;
};

export type BenefitPlanSearchHit = BenefitPlan | BenefitPlanNote;

export enum BenefitPlanStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type BillOfMaterials = AuditableRecord & {
  __typename?: 'BillOfMaterials';
  amount: Scalars['Decimal']['output'];
  bomComponent?: Maybe<BomComponent>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<BillOfMaterialsNote>;
  publicId: Scalars['UUID']['output'];
  status: BillOfMaterialsStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type BillOfMaterialsNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BillOfMaterialsConnection = {
  __typename?: 'BillOfMaterialsConnection';
  edges: Array<BillOfMaterialsEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BillOfMaterialsEdge = {
  __typename?: 'BillOfMaterialsEdge';
  cursor: Scalars['String']['output'];
  node: BillOfMaterials;
};

export type BillOfMaterialsEvent = {
  __typename?: 'BillOfMaterialsEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<BillOfMaterialsStatus>;
  record: BillOfMaterials;
};

export type BillOfMaterialsFilter = {
  and?: InputMaybe<Array<BillOfMaterialsFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<BillOfMaterialsStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BillOfMaterialsNote = {
  __typename?: 'BillOfMaterialsNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: BillOfMaterials;
};

export type BillOfMaterialsSearchHit = BillOfMaterials | BillOfMaterialsNote;

export enum BillOfMaterialsStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type BillingSchedule = AuditableRecord & {
  __typename?: 'BillingSchedule';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  invoice?: Maybe<Invoice>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<BillingScheduleNote>;
  publicId: Scalars['UUID']['output'];
  status: BillingScheduleStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type BillingScheduleNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BillingScheduleConnection = {
  __typename?: 'BillingScheduleConnection';
  edges: Array<BillingScheduleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BillingScheduleEdge = {
  __typename?: 'BillingScheduleEdge';
  cursor: Scalars['String']['output'];
  node: BillingSchedule;
};

export type BillingScheduleEvent = {
  __typename?: 'BillingScheduleEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<BillingScheduleStatus>;
  record: BillingSchedule;
};

export type BillingScheduleFilter = {
  and?: InputMaybe<Array<BillingScheduleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<BillingScheduleStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BillingScheduleNote = {
  __typename?: 'BillingScheduleNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: BillingSchedule;
};

export type BillingScheduleSearchHit = BillingSchedule | BillingScheduleNote;

export enum BillingScheduleStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type BomComponent = AuditableRecord & {
  __typename?: 'BomComponent';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<BomComponentNote>;
  publicId: Scalars['UUID']['output'];
  status: BomComponentStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  workCenter?: Maybe<WorkCenter>;
};


export type BomComponentNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BomComponentConnection = {
  __typename?: 'BomComponentConnection';
  edges: Array<BomComponentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BomComponentEdge = {
  __typename?: 'BomComponentEdge';
  cursor: Scalars['String']['output'];
  node: BomComponent;
};

export type BomComponentEvent = {
  __typename?: 'BomComponentEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<BomComponentStatus>;
  record: BomComponent;
};

export type BomComponentFilter = {
  and?: InputMaybe<Array<BomComponentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<BomComponentStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BomComponentNote = {
  __typename?: 'BomComponentNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: BomComponent;
};

export type BomComponentSearchHit = BomComponent | BomComponentNote;

export enum BomComponentStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type BudgetAllocation = AuditableRecord & {
  __typename?: 'BudgetAllocation';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  forecastModel?: Maybe<ForecastModel>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<BudgetAllocationNote>;
  publicId: Scalars['UUID']['output'];
  status: BudgetAllocationStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type BudgetAllocationNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BudgetAllocationConnection = {
  __typename?: 'BudgetAllocationConnection';
  edges: Array<BudgetAllocationEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BudgetAllocationEdge = {
  __typename?: 'BudgetAllocationEdge';
  cursor: Scalars['String']['output'];
  node: BudgetAllocation;
};

export type BudgetAllocationEvent = {
  __typename?: 'BudgetAllocationEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<BudgetAllocationStatus>;
  record: BudgetAllocation;
};

export type BudgetAllocationFilter = {
  and?: InputMaybe<Array<BudgetAllocationFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<BudgetAllocationStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BudgetAllocationNote = {
  __typename?: 'BudgetAllocationNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: BudgetAllocation;
};

export type BudgetAllocationSearchHit = BudgetAllocation | BudgetAllocationNote;

export enum BudgetAllocationStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type BudgetPlan = AuditableRecord & {
  __typename?: 'BudgetPlan';
  amount: Scalars['Decimal']['output'];
  budgetAllocation?: Maybe<BudgetAllocation>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<BudgetPlanNote>;
  publicId: Scalars['UUID']['output'];
  status: BudgetPlanStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type BudgetPlanNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BudgetPlanConnection = {
  __typename?: 'BudgetPlanConnection';
  edges: Array<BudgetPlanEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BudgetPlanEdge = {
  __typename?: 'BudgetPlanEdge';
  cursor: Scalars['String']['output'];
  node: BudgetPlan;
};

export type BudgetPlanEvent = {
  __typename?: 'BudgetPlanEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<BudgetPlanStatus>;
  record: BudgetPlan;
};

export type BudgetPlanFilter = {
  and?: InputMaybe<Array<BudgetPlanFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<BudgetPlanStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BudgetPlanNote = {
  __typename?: 'BudgetPlanNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: BudgetPlan;
};

export type BudgetPlanSearchHit = BudgetPlan | BudgetPlanNote;

export enum BudgetPlanStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type BusinessUnit = AuditableRecord & {
  __typename?: 'BusinessUnit';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<BusinessUnitNote>;
  publicId: Scalars['UUID']['output'];
  status: BusinessUnitStatus;
  subsidiary?: Maybe<Subsidiary>;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type BusinessUnitNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BusinessUnitConnection = {
  __typename?: 'BusinessUnitConnection';
  edges: Array<BusinessUnitEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BusinessUnitEdge = {
  __typename?: 'BusinessUnitEdge';
  cursor: Scalars['String']['output'];
  node: BusinessUnit;
};

export type BusinessUnitEvent = {
  __typename?: 'BusinessUnitEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<BusinessUnitStatus>;
  record: BusinessUnit;
};

export type BusinessUnitFilter = {
  and?: InputMaybe<Array<BusinessUnitFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<BusinessUnitStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BusinessUnitNote = {
  __typename?: 'BusinessUnitNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: BusinessUnit;
};

export type BusinessUnitSearchHit = BusinessUnit | BusinessUnitNote;

export enum BusinessUnitStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type CalibrationLog = AuditableRecord & {
  __typename?: 'CalibrationLog';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  complianceCert?: Maybe<ComplianceCert>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CalibrationLogNote>;
  publicId: Scalars['UUID']['output'];
  status: CalibrationLogStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CalibrationLogNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CalibrationLogConnection = {
  __typename?: 'CalibrationLogConnection';
  edges: Array<CalibrationLogEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CalibrationLogEdge = {
  __typename?: 'CalibrationLogEdge';
  cursor: Scalars['String']['output'];
  node: CalibrationLog;
};

export type CalibrationLogEvent = {
  __typename?: 'CalibrationLogEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<CalibrationLogStatus>;
  record: CalibrationLog;
};

export type CalibrationLogFilter = {
  and?: InputMaybe<Array<CalibrationLogFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<CalibrationLogStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CalibrationLogNote = {
  __typename?: 'CalibrationLogNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: CalibrationLog;
};

export type CalibrationLogSearchHit = CalibrationLog | CalibrationLogNote;

export enum CalibrationLogStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Carrier = AuditableRecord & {
  __typename?: 'Carrier';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CarrierNote>;
  publicId: Scalars['UUID']['output'];
  shippingRate?: Maybe<ShippingRate>;
  status: CarrierStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CarrierNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CarrierConnection = {
  __typename?: 'CarrierConnection';
  edges: Array<CarrierEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CarrierEdge = {
  __typename?: 'CarrierEdge';
  cursor: Scalars['String']['output'];
  node: Carrier;
};

export type CarrierEvent = {
  __typename?: 'CarrierEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<CarrierStatus>;
  record: Carrier;
};

export type CarrierFilter = {
  and?: InputMaybe<Array<CarrierFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<CarrierStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CarrierNote = {
  __typename?: 'CarrierNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Carrier;
};

export type CarrierSearchHit = Carrier | CarrierNote;

export enum CarrierStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type CashFlowItem = AuditableRecord & {
  __typename?: 'CashFlowItem';
  amount: Scalars['Decimal']['output'];
  bankAccount?: Maybe<BankAccount>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CashFlowItemNote>;
  publicId: Scalars['UUID']['output'];
  status: CashFlowItemStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CashFlowItemNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CashFlowItemConnection = {
  __typename?: 'CashFlowItemConnection';
  edges: Array<CashFlowItemEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CashFlowItemEdge = {
  __typename?: 'CashFlowItemEdge';
  cursor: Scalars['String']['output'];
  node: CashFlowItem;
};

export type CashFlowItemEvent = {
  __typename?: 'CashFlowItemEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<CashFlowItemStatus>;
  record: CashFlowItem;
};

export type CashFlowItemFilter = {
  and?: InputMaybe<Array<CashFlowItemFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<CashFlowItemStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CashFlowItemNote = {
  __typename?: 'CashFlowItemNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: CashFlowItem;
};

export type CashFlowItemSearchHit = CashFlowItem | CashFlowItemNote;

export enum CashFlowItemStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type CommissionRule = AuditableRecord & {
  __typename?: 'CommissionRule';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CommissionRuleNote>;
  publicId: Scalars['UUID']['output'];
  salesTerritory?: Maybe<SalesTerritory>;
  status: CommissionRuleStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CommissionRuleNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CommissionRuleConnection = {
  __typename?: 'CommissionRuleConnection';
  edges: Array<CommissionRuleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CommissionRuleEdge = {
  __typename?: 'CommissionRuleEdge';
  cursor: Scalars['String']['output'];
  node: CommissionRule;
};

export type CommissionRuleEvent = {
  __typename?: 'CommissionRuleEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<CommissionRuleStatus>;
  record: CommissionRule;
};

export type CommissionRuleFilter = {
  and?: InputMaybe<Array<CommissionRuleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<CommissionRuleStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CommissionRuleNote = {
  __typename?: 'CommissionRuleNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: CommissionRule;
};

export type CommissionRuleSearchHit = CommissionRule | CommissionRuleNote;

export enum CommissionRuleStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ComplianceCert = AuditableRecord & {
  __typename?: 'ComplianceCert';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  maintenancePlan?: Maybe<MaintenancePlan>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ComplianceCertNote>;
  publicId: Scalars['UUID']['output'];
  status: ComplianceCertStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ComplianceCertNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ComplianceCertConnection = {
  __typename?: 'ComplianceCertConnection';
  edges: Array<ComplianceCertEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ComplianceCertEdge = {
  __typename?: 'ComplianceCertEdge';
  cursor: Scalars['String']['output'];
  node: ComplianceCert;
};

export type ComplianceCertEvent = {
  __typename?: 'ComplianceCertEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ComplianceCertStatus>;
  record: ComplianceCert;
};

export type ComplianceCertFilter = {
  and?: InputMaybe<Array<ComplianceCertFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ComplianceCertStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ComplianceCertNote = {
  __typename?: 'ComplianceCertNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ComplianceCert;
};

export type ComplianceCertSearchHit = ComplianceCert | ComplianceCertNote;

export enum ComplianceCertStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Contractor = AuditableRecord & {
  __typename?: 'Contractor';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ContractorNote>;
  publicId: Scalars['UUID']['output'];
  status: ContractorStatus;
  tags: Array<Scalars['String']['output']>;
  team?: Maybe<Team>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ContractorNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ContractorConnection = {
  __typename?: 'ContractorConnection';
  edges: Array<ContractorEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ContractorEdge = {
  __typename?: 'ContractorEdge';
  cursor: Scalars['String']['output'];
  node: Contractor;
};

export type ContractorEvent = {
  __typename?: 'ContractorEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ContractorStatus>;
  record: Contractor;
};

export type ContractorFilter = {
  and?: InputMaybe<Array<ContractorFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ContractorStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ContractorNote = {
  __typename?: 'ContractorNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Contractor;
};

export type ContractorSearchHit = Contractor | ContractorNote;

export enum ContractorStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type CorrectiveAction = AuditableRecord & {
  __typename?: 'CorrectiveAction';
  amount: Scalars['Decimal']['output'];
  calibrationLog?: Maybe<CalibrationLog>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CorrectiveActionNote>;
  publicId: Scalars['UUID']['output'];
  status: CorrectiveActionStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CorrectiveActionNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CorrectiveActionConnection = {
  __typename?: 'CorrectiveActionConnection';
  edges: Array<CorrectiveActionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CorrectiveActionEdge = {
  __typename?: 'CorrectiveActionEdge';
  cursor: Scalars['String']['output'];
  node: CorrectiveAction;
};

export type CorrectiveActionEvent = {
  __typename?: 'CorrectiveActionEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<CorrectiveActionStatus>;
  record: CorrectiveAction;
};

export type CorrectiveActionFilter = {
  and?: InputMaybe<Array<CorrectiveActionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<CorrectiveActionStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CorrectiveActionNote = {
  __typename?: 'CorrectiveActionNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: CorrectiveAction;
};

export type CorrectiveActionSearchHit = CorrectiveAction | CorrectiveActionNote;

export enum CorrectiveActionStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type CostCenter = AuditableRecord & {
  __typename?: 'CostCenter';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CostCenterNote>;
  profitCenter?: Maybe<ProfitCenter>;
  publicId: Scalars['UUID']['output'];
  status: CostCenterStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CostCenterNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CostCenterConnection = {
  __typename?: 'CostCenterConnection';
  edges: Array<CostCenterEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CostCenterEdge = {
  __typename?: 'CostCenterEdge';
  cursor: Scalars['String']['output'];
  node: CostCenter;
};

export type CostCenterEvent = {
  __typename?: 'CostCenterEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<CostCenterStatus>;
  record: CostCenter;
};

export type CostCenterFilter = {
  and?: InputMaybe<Array<CostCenterFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<CostCenterStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CostCenterNote = {
  __typename?: 'CostCenterNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: CostCenter;
};

export type CostCenterSearchHit = CostCenter | CostCenterNote;

export enum CostCenterStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type CreditLimit = AuditableRecord & {
  __typename?: 'CreditLimit';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CreditLimitNote>;
  priceList?: Maybe<PriceList>;
  publicId: Scalars['UUID']['output'];
  status: CreditLimitStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CreditLimitNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CreditLimitConnection = {
  __typename?: 'CreditLimitConnection';
  edges: Array<CreditLimitEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CreditLimitEdge = {
  __typename?: 'CreditLimitEdge';
  cursor: Scalars['String']['output'];
  node: CreditLimit;
};

export type CreditLimitEvent = {
  __typename?: 'CreditLimitEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<CreditLimitStatus>;
  record: CreditLimit;
};

export type CreditLimitFilter = {
  and?: InputMaybe<Array<CreditLimitFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<CreditLimitStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CreditLimitNote = {
  __typename?: 'CreditLimitNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: CreditLimit;
};

export type CreditLimitSearchHit = CreditLimit | CreditLimitNote;

export enum CreditLimitStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type CreditMemo = AuditableRecord & {
  __typename?: 'CreditMemo';
  amount: Scalars['Decimal']['output'];
  billingSchedule?: Maybe<BillingSchedule>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CreditMemoNote>;
  publicId: Scalars['UUID']['output'];
  status: CreditMemoStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CreditMemoNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CreditMemoConnection = {
  __typename?: 'CreditMemoConnection';
  edges: Array<CreditMemoEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CreditMemoEdge = {
  __typename?: 'CreditMemoEdge';
  cursor: Scalars['String']['output'];
  node: CreditMemo;
};

export type CreditMemoEvent = {
  __typename?: 'CreditMemoEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<CreditMemoStatus>;
  record: CreditMemo;
};

export type CreditMemoFilter = {
  and?: InputMaybe<Array<CreditMemoFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<CreditMemoStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CreditMemoNote = {
  __typename?: 'CreditMemoNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: CreditMemo;
};

export type CreditMemoSearchHit = CreditMemo | CreditMemoNote;

export enum CreditMemoStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type CurrencyRate = AuditableRecord & {
  __typename?: 'CurrencyRate';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  fixedAsset?: Maybe<FixedAsset>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CurrencyRateNote>;
  publicId: Scalars['UUID']['output'];
  status: CurrencyRateStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CurrencyRateNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CurrencyRateConnection = {
  __typename?: 'CurrencyRateConnection';
  edges: Array<CurrencyRateEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CurrencyRateEdge = {
  __typename?: 'CurrencyRateEdge';
  cursor: Scalars['String']['output'];
  node: CurrencyRate;
};

export type CurrencyRateEvent = {
  __typename?: 'CurrencyRateEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<CurrencyRateStatus>;
  record: CurrencyRate;
};

export type CurrencyRateFilter = {
  and?: InputMaybe<Array<CurrencyRateFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<CurrencyRateStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CurrencyRateNote = {
  __typename?: 'CurrencyRateNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: CurrencyRate;
};

export type CurrencyRateSearchHit = CurrencyRate | CurrencyRateNote;

export enum CurrencyRateStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type CustomerAccount = AuditableRecord & {
  __typename?: 'CustomerAccount';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  customerContact?: Maybe<CustomerContact>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CustomerAccountNote>;
  publicId: Scalars['UUID']['output'];
  status: CustomerAccountStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CustomerAccountNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CustomerAccountConnection = {
  __typename?: 'CustomerAccountConnection';
  edges: Array<CustomerAccountEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CustomerAccountEdge = {
  __typename?: 'CustomerAccountEdge';
  cursor: Scalars['String']['output'];
  node: CustomerAccount;
};

export type CustomerAccountEvent = {
  __typename?: 'CustomerAccountEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<CustomerAccountStatus>;
  record: CustomerAccount;
};

export type CustomerAccountFilter = {
  and?: InputMaybe<Array<CustomerAccountFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<CustomerAccountStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CustomerAccountNote = {
  __typename?: 'CustomerAccountNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: CustomerAccount;
};

export type CustomerAccountSearchHit = CustomerAccount | CustomerAccountNote;

export enum CustomerAccountStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type CustomerAddress = AuditableRecord & {
  __typename?: 'CustomerAddress';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  creditLimit?: Maybe<CreditLimit>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CustomerAddressNote>;
  publicId: Scalars['UUID']['output'];
  status: CustomerAddressStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CustomerAddressNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CustomerAddressConnection = {
  __typename?: 'CustomerAddressConnection';
  edges: Array<CustomerAddressEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CustomerAddressEdge = {
  __typename?: 'CustomerAddressEdge';
  cursor: Scalars['String']['output'];
  node: CustomerAddress;
};

export type CustomerAddressEvent = {
  __typename?: 'CustomerAddressEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<CustomerAddressStatus>;
  record: CustomerAddress;
};

export type CustomerAddressFilter = {
  and?: InputMaybe<Array<CustomerAddressFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<CustomerAddressStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CustomerAddressNote = {
  __typename?: 'CustomerAddressNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: CustomerAddress;
};

export type CustomerAddressSearchHit = CustomerAddress | CustomerAddressNote;

export enum CustomerAddressStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type CustomerContact = AuditableRecord & {
  __typename?: 'CustomerContact';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  customerAddress?: Maybe<CustomerAddress>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CustomerContactNote>;
  publicId: Scalars['UUID']['output'];
  status: CustomerContactStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CustomerContactNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CustomerContactConnection = {
  __typename?: 'CustomerContactConnection';
  edges: Array<CustomerContactEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CustomerContactEdge = {
  __typename?: 'CustomerContactEdge';
  cursor: Scalars['String']['output'];
  node: CustomerContact;
};

export type CustomerContactEvent = {
  __typename?: 'CustomerContactEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<CustomerContactStatus>;
  record: CustomerContact;
};

export type CustomerContactFilter = {
  and?: InputMaybe<Array<CustomerContactFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<CustomerContactStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CustomerContactNote = {
  __typename?: 'CustomerContactNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: CustomerContact;
};

export type CustomerContactSearchHit = CustomerContact | CustomerContactNote;

export enum CustomerContactStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type CustomsDeclaration = AuditableRecord & {
  __typename?: 'CustomsDeclaration';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CustomsDeclarationNote>;
  publicId: Scalars['UUID']['output'];
  status: CustomsDeclarationStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  warehouseTransfer?: Maybe<WarehouseTransfer>;
};


export type CustomsDeclarationNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CustomsDeclarationConnection = {
  __typename?: 'CustomsDeclarationConnection';
  edges: Array<CustomsDeclarationEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CustomsDeclarationEdge = {
  __typename?: 'CustomsDeclarationEdge';
  cursor: Scalars['String']['output'];
  node: CustomsDeclaration;
};

export type CustomsDeclarationEvent = {
  __typename?: 'CustomsDeclarationEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<CustomsDeclarationStatus>;
  record: CustomsDeclaration;
};

export type CustomsDeclarationFilter = {
  and?: InputMaybe<Array<CustomsDeclarationFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<CustomsDeclarationStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CustomsDeclarationNote = {
  __typename?: 'CustomsDeclarationNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: CustomsDeclaration;
};

export type CustomsDeclarationSearchHit = CustomsDeclaration | CustomsDeclarationNote;

export enum CustomsDeclarationStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type CycleCount = AuditableRecord & {
  __typename?: 'CycleCount';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<CycleCountNote>;
  publicId: Scalars['UUID']['output'];
  status: CycleCountStatus;
  stockAdjustment?: Maybe<StockAdjustment>;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CycleCountNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CycleCountConnection = {
  __typename?: 'CycleCountConnection';
  edges: Array<CycleCountEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CycleCountEdge = {
  __typename?: 'CycleCountEdge';
  cursor: Scalars['String']['output'];
  node: CycleCount;
};

export type CycleCountEvent = {
  __typename?: 'CycleCountEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<CycleCountStatus>;
  record: CycleCount;
};

export type CycleCountFilter = {
  and?: InputMaybe<Array<CycleCountFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<CycleCountStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CycleCountNote = {
  __typename?: 'CycleCountNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: CycleCount;
};

export type CycleCountSearchHit = CycleCount | CycleCountNote;

export enum CycleCountStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type DebitMemo = AuditableRecord & {
  __typename?: 'DebitMemo';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  itemMaster?: Maybe<ItemMaster>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<DebitMemoNote>;
  publicId: Scalars['UUID']['output'];
  status: DebitMemoStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type DebitMemoNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DebitMemoConnection = {
  __typename?: 'DebitMemoConnection';
  edges: Array<DebitMemoEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DebitMemoEdge = {
  __typename?: 'DebitMemoEdge';
  cursor: Scalars['String']['output'];
  node: DebitMemo;
};

export type DebitMemoEvent = {
  __typename?: 'DebitMemoEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<DebitMemoStatus>;
  record: DebitMemo;
};

export type DebitMemoFilter = {
  and?: InputMaybe<Array<DebitMemoFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<DebitMemoStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DebitMemoNote = {
  __typename?: 'DebitMemoNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: DebitMemo;
};

export type DebitMemoSearchHit = DebitMemo | DebitMemoNote;

export enum DebitMemoStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type DeliveryRoute = AuditableRecord & {
  __typename?: 'DeliveryRoute';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  fleetVehicle?: Maybe<FleetVehicle>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<DeliveryRouteNote>;
  publicId: Scalars['UUID']['output'];
  status: DeliveryRouteStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type DeliveryRouteNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DeliveryRouteConnection = {
  __typename?: 'DeliveryRouteConnection';
  edges: Array<DeliveryRouteEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DeliveryRouteEdge = {
  __typename?: 'DeliveryRouteEdge';
  cursor: Scalars['String']['output'];
  node: DeliveryRoute;
};

export type DeliveryRouteEvent = {
  __typename?: 'DeliveryRouteEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<DeliveryRouteStatus>;
  record: DeliveryRoute;
};

export type DeliveryRouteFilter = {
  and?: InputMaybe<Array<DeliveryRouteFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<DeliveryRouteStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DeliveryRouteNote = {
  __typename?: 'DeliveryRouteNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: DeliveryRoute;
};

export type DeliveryRouteSearchHit = DeliveryRoute | DeliveryRouteNote;

export enum DeliveryRouteStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Department = AuditableRecord & {
  __typename?: 'Department';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  employee?: Maybe<Employee>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<DepartmentNote>;
  publicId: Scalars['UUID']['output'];
  status: DepartmentStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type DepartmentNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DepartmentConnection = {
  __typename?: 'DepartmentConnection';
  edges: Array<DepartmentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DepartmentEdge = {
  __typename?: 'DepartmentEdge';
  cursor: Scalars['String']['output'];
  node: Department;
};

export type DepartmentEvent = {
  __typename?: 'DepartmentEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<DepartmentStatus>;
  record: Department;
};

export type DepartmentFilter = {
  and?: InputMaybe<Array<DepartmentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<DepartmentStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DepartmentNote = {
  __typename?: 'DepartmentNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Department;
};

export type DepartmentSearchHit = Department | DepartmentNote;

export enum DepartmentStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type DepreciationRule = AuditableRecord & {
  __typename?: 'DepreciationRule';
  amount: Scalars['Decimal']['output'];
  auditTrail?: Maybe<AuditTrail>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<DepreciationRuleNote>;
  publicId: Scalars['UUID']['output'];
  status: DepreciationRuleStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type DepreciationRuleNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DepreciationRuleConnection = {
  __typename?: 'DepreciationRuleConnection';
  edges: Array<DepreciationRuleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DepreciationRuleEdge = {
  __typename?: 'DepreciationRuleEdge';
  cursor: Scalars['String']['output'];
  node: DepreciationRule;
};

export type DepreciationRuleEvent = {
  __typename?: 'DepreciationRuleEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<DepreciationRuleStatus>;
  record: DepreciationRule;
};

export type DepreciationRuleFilter = {
  and?: InputMaybe<Array<DepreciationRuleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<DepreciationRuleStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DepreciationRuleNote = {
  __typename?: 'DepreciationRuleNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: DepreciationRule;
};

export type DepreciationRuleSearchHit = DepreciationRule | DepreciationRuleNote;

export enum DepreciationRuleStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type DiscountRule = AuditableRecord & {
  __typename?: 'DiscountRule';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<DiscountRuleNote>;
  publicId: Scalars['UUID']['output'];
  quote?: Maybe<Quote>;
  status: DiscountRuleStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type DiscountRuleNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DiscountRuleConnection = {
  __typename?: 'DiscountRuleConnection';
  edges: Array<DiscountRuleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DiscountRuleEdge = {
  __typename?: 'DiscountRuleEdge';
  cursor: Scalars['String']['output'];
  node: DiscountRule;
};

export type DiscountRuleEvent = {
  __typename?: 'DiscountRuleEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<DiscountRuleStatus>;
  record: DiscountRule;
};

export type DiscountRuleFilter = {
  and?: InputMaybe<Array<DiscountRuleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<DiscountRuleStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DiscountRuleNote = {
  __typename?: 'DiscountRuleNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: DiscountRule;
};

export type DiscountRuleSearchHit = DiscountRule | DiscountRuleNote;

export enum DiscountRuleStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type DriverLog = AuditableRecord & {
  __typename?: 'DriverLog';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  customsDeclaration?: Maybe<CustomsDeclaration>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<DriverLogNote>;
  publicId: Scalars['UUID']['output'];
  status: DriverLogStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type DriverLogNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DriverLogConnection = {
  __typename?: 'DriverLogConnection';
  edges: Array<DriverLogEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DriverLogEdge = {
  __typename?: 'DriverLogEdge';
  cursor: Scalars['String']['output'];
  node: DriverLog;
};

export type DriverLogEvent = {
  __typename?: 'DriverLogEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<DriverLogStatus>;
  record: DriverLog;
};

export type DriverLogFilter = {
  and?: InputMaybe<Array<DriverLogFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<DriverLogStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DriverLogNote = {
  __typename?: 'DriverLogNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: DriverLog;
};

export type DriverLogSearchHit = DriverLog | DriverLogNote;

export enum DriverLogStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type DunningNotice = AuditableRecord & {
  __typename?: 'DunningNotice';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<DunningNoticeNote>;
  publicId: Scalars['UUID']['output'];
  status: DunningNoticeStatus;
  subscriptionPlan?: Maybe<SubscriptionPlan>;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type DunningNoticeNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DunningNoticeConnection = {
  __typename?: 'DunningNoticeConnection';
  edges: Array<DunningNoticeEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DunningNoticeEdge = {
  __typename?: 'DunningNoticeEdge';
  cursor: Scalars['String']['output'];
  node: DunningNotice;
};

export type DunningNoticeEvent = {
  __typename?: 'DunningNoticeEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<DunningNoticeStatus>;
  record: DunningNotice;
};

export type DunningNoticeFilter = {
  and?: InputMaybe<Array<DunningNoticeFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<DunningNoticeStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DunningNoticeNote = {
  __typename?: 'DunningNoticeNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: DunningNotice;
};

export type DunningNoticeSearchHit = DunningNotice | DunningNoticeNote;

export enum DunningNoticeStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Employee = AuditableRecord & {
  __typename?: 'Employee';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  contractor?: Maybe<Contractor>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<EmployeeNote>;
  publicId: Scalars['UUID']['output'];
  status: EmployeeStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type EmployeeNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type EmployeeConnection = {
  __typename?: 'EmployeeConnection';
  edges: Array<EmployeeEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type EmployeeEdge = {
  __typename?: 'EmployeeEdge';
  cursor: Scalars['String']['output'];
  node: Employee;
};

export type EmployeeEvent = {
  __typename?: 'EmployeeEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<EmployeeStatus>;
  record: Employee;
};

export type EmployeeFilter = {
  and?: InputMaybe<Array<EmployeeFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<EmployeeStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type EmployeeNote = {
  __typename?: 'EmployeeNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Employee;
};

export type EmployeeSearchHit = Employee | EmployeeNote;

export enum EmployeeStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type EquipmentMeter = AuditableRecord & {
  __typename?: 'EquipmentMeter';
  amount: Scalars['Decimal']['output'];
  carrier?: Maybe<Carrier>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<EquipmentMeterNote>;
  publicId: Scalars['UUID']['output'];
  status: EquipmentMeterStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type EquipmentMeterNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type EquipmentMeterConnection = {
  __typename?: 'EquipmentMeterConnection';
  edges: Array<EquipmentMeterEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type EquipmentMeterEdge = {
  __typename?: 'EquipmentMeterEdge';
  cursor: Scalars['String']['output'];
  node: EquipmentMeter;
};

export type EquipmentMeterEvent = {
  __typename?: 'EquipmentMeterEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<EquipmentMeterStatus>;
  record: EquipmentMeter;
};

export type EquipmentMeterFilter = {
  and?: InputMaybe<Array<EquipmentMeterFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<EquipmentMeterStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type EquipmentMeterNote = {
  __typename?: 'EquipmentMeterNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: EquipmentMeter;
};

export type EquipmentMeterSearchHit = EquipmentMeter | EquipmentMeterNote;

export enum EquipmentMeterStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ExpenseClaim = AuditableRecord & {
  __typename?: 'ExpenseClaim';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  expensePolicy?: Maybe<ExpensePolicy>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ExpenseClaimNote>;
  publicId: Scalars['UUID']['output'];
  status: ExpenseClaimStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ExpenseClaimNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ExpenseClaimConnection = {
  __typename?: 'ExpenseClaimConnection';
  edges: Array<ExpenseClaimEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ExpenseClaimEdge = {
  __typename?: 'ExpenseClaimEdge';
  cursor: Scalars['String']['output'];
  node: ExpenseClaim;
};

export type ExpenseClaimEvent = {
  __typename?: 'ExpenseClaimEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ExpenseClaimStatus>;
  record: ExpenseClaim;
};

export type ExpenseClaimFilter = {
  and?: InputMaybe<Array<ExpenseClaimFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ExpenseClaimStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ExpenseClaimNote = {
  __typename?: 'ExpenseClaimNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ExpenseClaim;
};

export type ExpenseClaimSearchHit = ExpenseClaim | ExpenseClaimNote;

export enum ExpenseClaimStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ExpensePolicy = AuditableRecord & {
  __typename?: 'ExpensePolicy';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ExpensePolicyNote>;
  publicId: Scalars['UUID']['output'];
  status: ExpensePolicyStatus;
  tags: Array<Scalars['String']['output']>;
  travelRequest?: Maybe<TravelRequest>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ExpensePolicyNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ExpensePolicyConnection = {
  __typename?: 'ExpensePolicyConnection';
  edges: Array<ExpensePolicyEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ExpensePolicyEdge = {
  __typename?: 'ExpensePolicyEdge';
  cursor: Scalars['String']['output'];
  node: ExpensePolicy;
};

export type ExpensePolicyEvent = {
  __typename?: 'ExpensePolicyEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ExpensePolicyStatus>;
  record: ExpensePolicy;
};

export type ExpensePolicyFilter = {
  and?: InputMaybe<Array<ExpensePolicyFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ExpensePolicyStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ExpensePolicyNote = {
  __typename?: 'ExpensePolicyNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ExpensePolicy;
};

export type ExpensePolicySearchHit = ExpensePolicy | ExpensePolicyNote;

export enum ExpensePolicyStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ExpiryAlert = AuditableRecord & {
  __typename?: 'ExpiryAlert';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ExpiryAlertNote>;
  publicId: Scalars['UUID']['output'];
  reorderPolicy?: Maybe<ReorderPolicy>;
  status: ExpiryAlertStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ExpiryAlertNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ExpiryAlertConnection = {
  __typename?: 'ExpiryAlertConnection';
  edges: Array<ExpiryAlertEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ExpiryAlertEdge = {
  __typename?: 'ExpiryAlertEdge';
  cursor: Scalars['String']['output'];
  node: ExpiryAlert;
};

export type ExpiryAlertEvent = {
  __typename?: 'ExpiryAlertEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ExpiryAlertStatus>;
  record: ExpiryAlert;
};

export type ExpiryAlertFilter = {
  and?: InputMaybe<Array<ExpiryAlertFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ExpiryAlertStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ExpiryAlertNote = {
  __typename?: 'ExpiryAlertNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ExpiryAlert;
};

export type ExpiryAlertSearchHit = ExpiryAlert | ExpiryAlertNote;

export enum ExpiryAlertStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type FiscalPeriod = AuditableRecord & {
  __typename?: 'FiscalPeriod';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<FiscalPeriodNote>;
  publicId: Scalars['UUID']['output'];
  status: FiscalPeriodStatus;
  tags: Array<Scalars['String']['output']>;
  trialBalance?: Maybe<TrialBalance>;
  updatedAt: Scalars['DateTime']['output'];
};


export type FiscalPeriodNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FiscalPeriodConnection = {
  __typename?: 'FiscalPeriodConnection';
  edges: Array<FiscalPeriodEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FiscalPeriodEdge = {
  __typename?: 'FiscalPeriodEdge';
  cursor: Scalars['String']['output'];
  node: FiscalPeriod;
};

export type FiscalPeriodEvent = {
  __typename?: 'FiscalPeriodEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<FiscalPeriodStatus>;
  record: FiscalPeriod;
};

export type FiscalPeriodFilter = {
  and?: InputMaybe<Array<FiscalPeriodFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<FiscalPeriodStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FiscalPeriodNote = {
  __typename?: 'FiscalPeriodNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: FiscalPeriod;
};

export type FiscalPeriodSearchHit = FiscalPeriod | FiscalPeriodNote;

export enum FiscalPeriodStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type FixedAsset = AuditableRecord & {
  __typename?: 'FixedAsset';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  depreciationRule?: Maybe<DepreciationRule>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<FixedAssetNote>;
  publicId: Scalars['UUID']['output'];
  status: FixedAssetStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type FixedAssetNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FixedAssetConnection = {
  __typename?: 'FixedAssetConnection';
  edges: Array<FixedAssetEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FixedAssetEdge = {
  __typename?: 'FixedAssetEdge';
  cursor: Scalars['String']['output'];
  node: FixedAsset;
};

export type FixedAssetEvent = {
  __typename?: 'FixedAssetEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<FixedAssetStatus>;
  record: FixedAsset;
};

export type FixedAssetFilter = {
  and?: InputMaybe<Array<FixedAssetFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<FixedAssetStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FixedAssetNote = {
  __typename?: 'FixedAssetNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: FixedAsset;
};

export type FixedAssetSearchHit = FixedAsset | FixedAssetNote;

export enum FixedAssetStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type FleetVehicle = AuditableRecord & {
  __typename?: 'FleetVehicle';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  driverLog?: Maybe<DriverLog>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<FleetVehicleNote>;
  publicId: Scalars['UUID']['output'];
  status: FleetVehicleStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type FleetVehicleNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FleetVehicleConnection = {
  __typename?: 'FleetVehicleConnection';
  edges: Array<FleetVehicleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FleetVehicleEdge = {
  __typename?: 'FleetVehicleEdge';
  cursor: Scalars['String']['output'];
  node: FleetVehicle;
};

export type FleetVehicleEvent = {
  __typename?: 'FleetVehicleEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<FleetVehicleStatus>;
  record: FleetVehicle;
};

export type FleetVehicleFilter = {
  and?: InputMaybe<Array<FleetVehicleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<FleetVehicleStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FleetVehicleNote = {
  __typename?: 'FleetVehicleNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: FleetVehicle;
};

export type FleetVehicleSearchHit = FleetVehicle | FleetVehicleNote;

export enum FleetVehicleStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ForecastModel = AuditableRecord & {
  __typename?: 'ForecastModel';
  amount: Scalars['Decimal']['output'];
  cashFlowItem?: Maybe<CashFlowItem>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ForecastModelNote>;
  publicId: Scalars['UUID']['output'];
  status: ForecastModelStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ForecastModelNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ForecastModelConnection = {
  __typename?: 'ForecastModelConnection';
  edges: Array<ForecastModelEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ForecastModelEdge = {
  __typename?: 'ForecastModelEdge';
  cursor: Scalars['String']['output'];
  node: ForecastModel;
};

export type ForecastModelEvent = {
  __typename?: 'ForecastModelEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ForecastModelStatus>;
  record: ForecastModel;
};

export type ForecastModelFilter = {
  and?: InputMaybe<Array<ForecastModelFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ForecastModelStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ForecastModelNote = {
  __typename?: 'ForecastModelNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ForecastModel;
};

export type ForecastModelSearchHit = ForecastModel | ForecastModelNote;

export enum ForecastModelStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type GoodsReceipt = AuditableRecord & {
  __typename?: 'GoodsReceipt';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<GoodsReceiptNote>;
  publicId: Scalars['UUID']['output'];
  status: GoodsReceiptStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  vendorBill?: Maybe<VendorBill>;
};


export type GoodsReceiptNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type GoodsReceiptConnection = {
  __typename?: 'GoodsReceiptConnection';
  edges: Array<GoodsReceiptEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type GoodsReceiptEdge = {
  __typename?: 'GoodsReceiptEdge';
  cursor: Scalars['String']['output'];
  node: GoodsReceipt;
};

export type GoodsReceiptEvent = {
  __typename?: 'GoodsReceiptEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<GoodsReceiptStatus>;
  record: GoodsReceipt;
};

export type GoodsReceiptFilter = {
  and?: InputMaybe<Array<GoodsReceiptFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<GoodsReceiptStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type GoodsReceiptNote = {
  __typename?: 'GoodsReceiptNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: GoodsReceipt;
};

export type GoodsReceiptSearchHit = GoodsReceipt | GoodsReceiptNote;

export enum GoodsReceiptStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type InspectionCheck = AuditableRecord & {
  __typename?: 'InspectionCheck';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  nonConformance?: Maybe<NonConformance>;
  notes: Array<InspectionCheckNote>;
  publicId: Scalars['UUID']['output'];
  status: InspectionCheckStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type InspectionCheckNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type InspectionCheckConnection = {
  __typename?: 'InspectionCheckConnection';
  edges: Array<InspectionCheckEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type InspectionCheckEdge = {
  __typename?: 'InspectionCheckEdge';
  cursor: Scalars['String']['output'];
  node: InspectionCheck;
};

export type InspectionCheckEvent = {
  __typename?: 'InspectionCheckEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<InspectionCheckStatus>;
  record: InspectionCheck;
};

export type InspectionCheckFilter = {
  and?: InputMaybe<Array<InspectionCheckFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<InspectionCheckStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type InspectionCheckNote = {
  __typename?: 'InspectionCheckNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: InspectionCheck;
};

export type InspectionCheckSearchHit = InspectionCheck | InspectionCheckNote;

export enum InspectionCheckStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type InventoryBalance = AuditableRecord & {
  __typename?: 'InventoryBalance';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<InventoryBalanceNote>;
  publicId: Scalars['UUID']['output'];
  status: InventoryBalanceStatus;
  stockMovement?: Maybe<StockMovement>;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type InventoryBalanceNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type InventoryBalanceConnection = {
  __typename?: 'InventoryBalanceConnection';
  edges: Array<InventoryBalanceEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type InventoryBalanceEdge = {
  __typename?: 'InventoryBalanceEdge';
  cursor: Scalars['String']['output'];
  node: InventoryBalance;
};

export type InventoryBalanceEvent = {
  __typename?: 'InventoryBalanceEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<InventoryBalanceStatus>;
  record: InventoryBalance;
};

export type InventoryBalanceFilter = {
  and?: InputMaybe<Array<InventoryBalanceFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<InventoryBalanceStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type InventoryBalanceNote = {
  __typename?: 'InventoryBalanceNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: InventoryBalance;
};

export type InventoryBalanceSearchHit = InventoryBalance | InventoryBalanceNote;

export enum InventoryBalanceStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Invoice = AuditableRecord & {
  __typename?: 'Invoice';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  invoiceLine?: Maybe<InvoiceLine>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<InvoiceNote>;
  publicId: Scalars['UUID']['output'];
  status: InvoiceStatus;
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
  previousStatus?: Maybe<InvoiceStatus>;
  record: Invoice;
};

export type InvoiceFilter = {
  and?: InputMaybe<Array<InvoiceFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<InvoiceStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type InvoiceLine = AuditableRecord & {
  __typename?: 'InvoiceLine';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<InvoiceLineNote>;
  paymentReceipt?: Maybe<PaymentReceipt>;
  publicId: Scalars['UUID']['output'];
  status: InvoiceLineStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type InvoiceLineNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type InvoiceLineConnection = {
  __typename?: 'InvoiceLineConnection';
  edges: Array<InvoiceLineEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type InvoiceLineEdge = {
  __typename?: 'InvoiceLineEdge';
  cursor: Scalars['String']['output'];
  node: InvoiceLine;
};

export type InvoiceLineEvent = {
  __typename?: 'InvoiceLineEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<InvoiceLineStatus>;
  record: InvoiceLine;
};

export type InvoiceLineFilter = {
  and?: InputMaybe<Array<InvoiceLineFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<InvoiceLineStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type InvoiceLineNote = {
  __typename?: 'InvoiceLineNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: InvoiceLine;
};

export type InvoiceLineSearchHit = InvoiceLine | InvoiceLineNote;

export enum InvoiceLineStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type InvoiceNote = {
  __typename?: 'InvoiceNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Invoice;
};

export type InvoiceSearchHit = Invoice | InvoiceNote;

export enum InvoiceStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ItemAttribute = AuditableRecord & {
  __typename?: 'ItemAttribute';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ItemAttributeNote>;
  publicId: Scalars['UUID']['output'];
  status: ItemAttributeStatus;
  tags: Array<Scalars['String']['output']>;
  unitOfMeasure?: Maybe<UnitOfMeasure>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ItemAttributeNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ItemAttributeConnection = {
  __typename?: 'ItemAttributeConnection';
  edges: Array<ItemAttributeEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ItemAttributeEdge = {
  __typename?: 'ItemAttributeEdge';
  cursor: Scalars['String']['output'];
  node: ItemAttribute;
};

export type ItemAttributeEvent = {
  __typename?: 'ItemAttributeEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ItemAttributeStatus>;
  record: ItemAttribute;
};

export type ItemAttributeFilter = {
  and?: InputMaybe<Array<ItemAttributeFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ItemAttributeStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ItemAttributeNote = {
  __typename?: 'ItemAttributeNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ItemAttribute;
};

export type ItemAttributeSearchHit = ItemAttribute | ItemAttributeNote;

export enum ItemAttributeStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ItemCategory = AuditableRecord & {
  __typename?: 'ItemCategory';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  itemAttribute?: Maybe<ItemAttribute>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ItemCategoryNote>;
  publicId: Scalars['UUID']['output'];
  status: ItemCategoryStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ItemCategoryNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ItemCategoryConnection = {
  __typename?: 'ItemCategoryConnection';
  edges: Array<ItemCategoryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ItemCategoryEdge = {
  __typename?: 'ItemCategoryEdge';
  cursor: Scalars['String']['output'];
  node: ItemCategory;
};

export type ItemCategoryEvent = {
  __typename?: 'ItemCategoryEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ItemCategoryStatus>;
  record: ItemCategory;
};

export type ItemCategoryFilter = {
  and?: InputMaybe<Array<ItemCategoryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ItemCategoryStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ItemCategoryNote = {
  __typename?: 'ItemCategoryNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ItemCategory;
};

export type ItemCategorySearchHit = ItemCategory | ItemCategoryNote;

export enum ItemCategoryStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ItemMaster = AuditableRecord & {
  __typename?: 'ItemMaster';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  itemVariant?: Maybe<ItemVariant>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ItemMasterNote>;
  publicId: Scalars['UUID']['output'];
  status: ItemMasterStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ItemMasterNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ItemMasterConnection = {
  __typename?: 'ItemMasterConnection';
  edges: Array<ItemMasterEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ItemMasterEdge = {
  __typename?: 'ItemMasterEdge';
  cursor: Scalars['String']['output'];
  node: ItemMaster;
};

export type ItemMasterEvent = {
  __typename?: 'ItemMasterEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ItemMasterStatus>;
  record: ItemMaster;
};

export type ItemMasterFilter = {
  and?: InputMaybe<Array<ItemMasterFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ItemMasterStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ItemMasterNote = {
  __typename?: 'ItemMasterNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ItemMaster;
};

export type ItemMasterSearchHit = ItemMaster | ItemMasterNote;

export enum ItemMasterStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ItemVariant = AuditableRecord & {
  __typename?: 'ItemVariant';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  itemCategory?: Maybe<ItemCategory>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ItemVariantNote>;
  publicId: Scalars['UUID']['output'];
  status: ItemVariantStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ItemVariantNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ItemVariantConnection = {
  __typename?: 'ItemVariantConnection';
  edges: Array<ItemVariantEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ItemVariantEdge = {
  __typename?: 'ItemVariantEdge';
  cursor: Scalars['String']['output'];
  node: ItemVariant;
};

export type ItemVariantEvent = {
  __typename?: 'ItemVariantEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ItemVariantStatus>;
  record: ItemVariant;
};

export type ItemVariantFilter = {
  and?: InputMaybe<Array<ItemVariantFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ItemVariantStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ItemVariantNote = {
  __typename?: 'ItemVariantNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ItemVariant;
};

export type ItemVariantSearchHit = ItemVariant | ItemVariantNote;

export enum ItemVariantStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type JournalEntry = AuditableRecord & {
  __typename?: 'JournalEntry';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  journalLine?: Maybe<JournalLine>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<JournalEntryNote>;
  publicId: Scalars['UUID']['output'];
  status: JournalEntryStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type JournalEntryNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type JournalEntryConnection = {
  __typename?: 'JournalEntryConnection';
  edges: Array<JournalEntryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type JournalEntryEdge = {
  __typename?: 'JournalEntryEdge';
  cursor: Scalars['String']['output'];
  node: JournalEntry;
};

export type JournalEntryEvent = {
  __typename?: 'JournalEntryEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<JournalEntryStatus>;
  record: JournalEntry;
};

export type JournalEntryFilter = {
  and?: InputMaybe<Array<JournalEntryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<JournalEntryStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type JournalEntryNote = {
  __typename?: 'JournalEntryNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: JournalEntry;
};

export type JournalEntrySearchHit = JournalEntry | JournalEntryNote;

export enum JournalEntryStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type JournalLine = AuditableRecord & {
  __typename?: 'JournalLine';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  fiscalPeriod?: Maybe<FiscalPeriod>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<JournalLineNote>;
  publicId: Scalars['UUID']['output'];
  status: JournalLineStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type JournalLineNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type JournalLineConnection = {
  __typename?: 'JournalLineConnection';
  edges: Array<JournalLineEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type JournalLineEdge = {
  __typename?: 'JournalLineEdge';
  cursor: Scalars['String']['output'];
  node: JournalLine;
};

export type JournalLineEvent = {
  __typename?: 'JournalLineEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<JournalLineStatus>;
  record: JournalLine;
};

export type JournalLineFilter = {
  and?: InputMaybe<Array<JournalLineFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<JournalLineStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type JournalLineNote = {
  __typename?: 'JournalLineNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: JournalLine;
};

export type JournalLineSearchHit = JournalLine | JournalLineNote;

export enum JournalLineStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type KpiSnapshot = AuditableRecord & {
  __typename?: 'KpiSnapshot';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<KpiSnapshotNote>;
  organization?: Maybe<Organization>;
  publicId: Scalars['UUID']['output'];
  status: KpiSnapshotStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type KpiSnapshotNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type KpiSnapshotConnection = {
  __typename?: 'KpiSnapshotConnection';
  edges: Array<KpiSnapshotEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type KpiSnapshotEdge = {
  __typename?: 'KpiSnapshotEdge';
  cursor: Scalars['String']['output'];
  node: KpiSnapshot;
};

export type KpiSnapshotEvent = {
  __typename?: 'KpiSnapshotEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<KpiSnapshotStatus>;
  record: KpiSnapshot;
};

export type KpiSnapshotFilter = {
  and?: InputMaybe<Array<KpiSnapshotFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<KpiSnapshotStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type KpiSnapshotNote = {
  __typename?: 'KpiSnapshotNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: KpiSnapshot;
};

export type KpiSnapshotSearchHit = KpiSnapshot | KpiSnapshotNote;

export enum KpiSnapshotStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type LedgerAccount = AuditableRecord & {
  __typename?: 'LedgerAccount';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  journalEntry?: Maybe<JournalEntry>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<LedgerAccountNote>;
  publicId: Scalars['UUID']['output'];
  status: LedgerAccountStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type LedgerAccountNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type LedgerAccountConnection = {
  __typename?: 'LedgerAccountConnection';
  edges: Array<LedgerAccountEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type LedgerAccountEdge = {
  __typename?: 'LedgerAccountEdge';
  cursor: Scalars['String']['output'];
  node: LedgerAccount;
};

export type LedgerAccountEvent = {
  __typename?: 'LedgerAccountEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<LedgerAccountStatus>;
  record: LedgerAccount;
};

export type LedgerAccountFilter = {
  and?: InputMaybe<Array<LedgerAccountFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<LedgerAccountStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type LedgerAccountNote = {
  __typename?: 'LedgerAccountNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: LedgerAccount;
};

export type LedgerAccountSearchHit = LedgerAccount | LedgerAccountNote;

export enum LedgerAccountStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type LotBatch = AuditableRecord & {
  __typename?: 'LotBatch';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<LotBatchNote>;
  publicId: Scalars['UUID']['output'];
  serialNumber?: Maybe<SerialNumber>;
  status: LotBatchStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type LotBatchNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type LotBatchConnection = {
  __typename?: 'LotBatchConnection';
  edges: Array<LotBatchEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type LotBatchEdge = {
  __typename?: 'LotBatchEdge';
  cursor: Scalars['String']['output'];
  node: LotBatch;
};

export type LotBatchEvent = {
  __typename?: 'LotBatchEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<LotBatchStatus>;
  record: LotBatch;
};

export type LotBatchFilter = {
  and?: InputMaybe<Array<LotBatchFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<LotBatchStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type LotBatchNote = {
  __typename?: 'LotBatchNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: LotBatch;
};

export type LotBatchSearchHit = LotBatch | LotBatchNote;

export enum LotBatchStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type MachineAsset = AuditableRecord & {
  __typename?: 'MachineAsset';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<MachineAssetNote>;
  publicId: Scalars['UUID']['output'];
  routingStep?: Maybe<RoutingStep>;
  status: MachineAssetStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type MachineAssetNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type MachineAssetConnection = {
  __typename?: 'MachineAssetConnection';
  edges: Array<MachineAssetEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type MachineAssetEdge = {
  __typename?: 'MachineAssetEdge';
  cursor: Scalars['String']['output'];
  node: MachineAsset;
};

export type MachineAssetEvent = {
  __typename?: 'MachineAssetEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<MachineAssetStatus>;
  record: MachineAsset;
};

export type MachineAssetFilter = {
  and?: InputMaybe<Array<MachineAssetFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<MachineAssetStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type MachineAssetNote = {
  __typename?: 'MachineAssetNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: MachineAsset;
};

export type MachineAssetSearchHit = MachineAsset | MachineAssetNote;

export enum MachineAssetStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type MaintenancePlan = AuditableRecord & {
  __typename?: 'MaintenancePlan';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  maintenanceTicket?: Maybe<MaintenanceTicket>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<MaintenancePlanNote>;
  publicId: Scalars['UUID']['output'];
  status: MaintenancePlanStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type MaintenancePlanNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type MaintenancePlanConnection = {
  __typename?: 'MaintenancePlanConnection';
  edges: Array<MaintenancePlanEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type MaintenancePlanEdge = {
  __typename?: 'MaintenancePlanEdge';
  cursor: Scalars['String']['output'];
  node: MaintenancePlan;
};

export type MaintenancePlanEvent = {
  __typename?: 'MaintenancePlanEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<MaintenancePlanStatus>;
  record: MaintenancePlan;
};

export type MaintenancePlanFilter = {
  and?: InputMaybe<Array<MaintenancePlanFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<MaintenancePlanStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type MaintenancePlanNote = {
  __typename?: 'MaintenancePlanNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: MaintenancePlan;
};

export type MaintenancePlanSearchHit = MaintenancePlan | MaintenancePlanNote;

export enum MaintenancePlanStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type MaintenanceTicket = AuditableRecord & {
  __typename?: 'MaintenanceTicket';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<MaintenanceTicketNote>;
  publicId: Scalars['UUID']['output'];
  sparePart?: Maybe<SparePart>;
  status: MaintenanceTicketStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type MaintenanceTicketNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type MaintenanceTicketConnection = {
  __typename?: 'MaintenanceTicketConnection';
  edges: Array<MaintenanceTicketEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type MaintenanceTicketEdge = {
  __typename?: 'MaintenanceTicketEdge';
  cursor: Scalars['String']['output'];
  node: MaintenanceTicket;
};

export type MaintenanceTicketEvent = {
  __typename?: 'MaintenanceTicketEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<MaintenanceTicketStatus>;
  record: MaintenanceTicket;
};

export type MaintenanceTicketFilter = {
  and?: InputMaybe<Array<MaintenanceTicketFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<MaintenanceTicketStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type MaintenanceTicketNote = {
  __typename?: 'MaintenanceTicketNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: MaintenanceTicket;
};

export type MaintenanceTicketSearchHit = MaintenanceTicket | MaintenanceTicketNote;

export enum MaintenanceTicketStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type MaterialIssue = AuditableRecord & {
  __typename?: 'MaterialIssue';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<MaterialIssueNote>;
  publicId: Scalars['UUID']['output'];
  shopFloorLog?: Maybe<ShopFloorLog>;
  status: MaterialIssueStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type MaterialIssueNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type MaterialIssueConnection = {
  __typename?: 'MaterialIssueConnection';
  edges: Array<MaterialIssueEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type MaterialIssueEdge = {
  __typename?: 'MaterialIssueEdge';
  cursor: Scalars['String']['output'];
  node: MaterialIssue;
};

export type MaterialIssueEvent = {
  __typename?: 'MaterialIssueEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<MaterialIssueStatus>;
  record: MaterialIssue;
};

export type MaterialIssueFilter = {
  and?: InputMaybe<Array<MaterialIssueFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<MaterialIssueStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type MaterialIssueNote = {
  __typename?: 'MaterialIssueNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: MaterialIssue;
};

export type MaterialIssueSearchHit = MaterialIssue | MaterialIssueNote;

export enum MaterialIssueStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Mutation = {
  __typename?: 'Mutation';
  setApprovalChainStatus: ApprovalChainEvent;
  setAuditTrailStatus: AuditTrailEvent;
  setBankAccountStatus: BankAccountEvent;
  setBankStatementStatus: BankStatementEvent;
  setBarcodeRecordStatus: BarcodeRecordEvent;
  setBenefitPlanStatus: BenefitPlanEvent;
  setBillOfMaterialsStatus: BillOfMaterialsEvent;
  setBillingScheduleStatus: BillingScheduleEvent;
  setBomComponentStatus: BomComponentEvent;
  setBudgetAllocationStatus: BudgetAllocationEvent;
  setBudgetPlanStatus: BudgetPlanEvent;
  setBusinessUnitStatus: BusinessUnitEvent;
  setCalibrationLogStatus: CalibrationLogEvent;
  setCarrierStatus: CarrierEvent;
  setCashFlowItemStatus: CashFlowItemEvent;
  setCommissionRuleStatus: CommissionRuleEvent;
  setComplianceCertStatus: ComplianceCertEvent;
  setContractorStatus: ContractorEvent;
  setCorrectiveActionStatus: CorrectiveActionEvent;
  setCostCenterStatus: CostCenterEvent;
  setCreditLimitStatus: CreditLimitEvent;
  setCreditMemoStatus: CreditMemoEvent;
  setCurrencyRateStatus: CurrencyRateEvent;
  setCustomerAccountStatus: CustomerAccountEvent;
  setCustomerAddressStatus: CustomerAddressEvent;
  setCustomerContactStatus: CustomerContactEvent;
  setCustomsDeclarationStatus: CustomsDeclarationEvent;
  setCycleCountStatus: CycleCountEvent;
  setDebitMemoStatus: DebitMemoEvent;
  setDeliveryRouteStatus: DeliveryRouteEvent;
  setDepartmentStatus: DepartmentEvent;
  setDepreciationRuleStatus: DepreciationRuleEvent;
  setDiscountRuleStatus: DiscountRuleEvent;
  setDriverLogStatus: DriverLogEvent;
  setDunningNoticeStatus: DunningNoticeEvent;
  setEmployeeStatus: EmployeeEvent;
  setEquipmentMeterStatus: EquipmentMeterEvent;
  setExpenseClaimStatus: ExpenseClaimEvent;
  setExpensePolicyStatus: ExpensePolicyEvent;
  setExpiryAlertStatus: ExpiryAlertEvent;
  setFiscalPeriodStatus: FiscalPeriodEvent;
  setFixedAssetStatus: FixedAssetEvent;
  setFleetVehicleStatus: FleetVehicleEvent;
  setForecastModelStatus: ForecastModelEvent;
  setGoodsReceiptStatus: GoodsReceiptEvent;
  setInspectionCheckStatus: InspectionCheckEvent;
  setInventoryBalanceStatus: InventoryBalanceEvent;
  setInvoiceLineStatus: InvoiceLineEvent;
  setInvoiceStatus: InvoiceEvent;
  setItemAttributeStatus: ItemAttributeEvent;
  setItemCategoryStatus: ItemCategoryEvent;
  setItemMasterStatus: ItemMasterEvent;
  setItemVariantStatus: ItemVariantEvent;
  setJournalEntryStatus: JournalEntryEvent;
  setJournalLineStatus: JournalLineEvent;
  setKpiSnapshotStatus: KpiSnapshotEvent;
  setLedgerAccountStatus: LedgerAccountEvent;
  setLotBatchStatus: LotBatchEvent;
  setMachineAssetStatus: MachineAssetEvent;
  setMaintenancePlanStatus: MaintenancePlanEvent;
  setMaintenanceTicketStatus: MaintenanceTicketEvent;
  setMaterialIssueStatus: MaterialIssueEvent;
  setNonConformanceStatus: NonConformanceEvent;
  setOrganizationStatus: OrganizationEvent;
  setPackSlipStatus: PackSlipEvent;
  setPayStubStatus: PayStubEvent;
  setPaymentAllocationStatus: PaymentAllocationEvent;
  setPaymentReceiptStatus: PaymentReceiptEvent;
  setPayrollRunStatus: PayrollRunEvent;
  setPickWaveStatus: PickWaveEvent;
  setPriceListStatus: PriceListEvent;
  setProductionPlanStatus: ProductionPlanEvent;
  setProfitCenterStatus: ProfitCenterEvent;
  setPurchaseOrderLineStatus: PurchaseOrderLineEvent;
  setPurchaseOrderStatus: PurchaseOrderEvent;
  setPurchaseRequisitionStatus: PurchaseRequisitionEvent;
  setQualityPlanStatus: QualityPlanEvent;
  setQuoteLineStatus: QuoteLineEvent;
  setQuoteStatus: QuoteEvent;
  setReconciliationStatus: ReconciliationEvent;
  setRenewalNoticeStatus: RenewalNoticeEvent;
  setReorderPolicyStatus: ReorderPolicyEvent;
  setRequestForQuoteStatus: RequestForQuoteEvent;
  setRoutingStepStatus: RoutingStepEvent;
  setSalesOrderLineStatus: SalesOrderLineEvent;
  setSalesOrderStatus: SalesOrderEvent;
  setSalesReturnStatus: SalesReturnEvent;
  setSalesTerritoryStatus: SalesTerritoryEvent;
  setScrapReportStatus: ScrapReportEvent;
  setSerialNumberStatus: SerialNumberEvent;
  setShiftScheduleStatus: ShiftScheduleEvent;
  setShipmentParcelStatus: ShipmentParcelEvent;
  setShipmentStatus: ShipmentEvent;
  setShippingRateStatus: ShippingRateEvent;
  setShopFloorLogStatus: ShopFloorLogEvent;
  setSparePartStatus: SparePartEvent;
  setStockAdjustmentStatus: StockAdjustmentEvent;
  setStockMovementStatus: StockMovementEvent;
  setStockReservationStatus: StockReservationEvent;
  setStorageBinStatus: StorageBinEvent;
  setSubscriptionContractStatus: SubscriptionContractEvent;
  setSubscriptionPlanStatus: SubscriptionPlanEvent;
  setSubsidiaryStatus: SubsidiaryEvent;
  setTaxCodeStatus: TaxCodeEvent;
  setTaxReturnStatus: TaxReturnEvent;
  setTeamStatus: TeamEvent;
  setTimeEntryStatus: TimeEntryEvent;
  setTravelRequestStatus: TravelRequestEvent;
  setTrialBalanceStatus: TrialBalanceEvent;
  setUnitOfMeasureStatus: UnitOfMeasureEvent;
  setUsageRecordStatus: UsageRecordEvent;
  setVendorBidStatus: VendorBidEvent;
  setVendorBillStatus: VendorBillEvent;
  setVendorContactStatus: VendorContactEvent;
  setVendorPaymentStatus: VendorPaymentEvent;
  setVendorRatingStatus: VendorRatingEvent;
  setVendorStatus: VendorEvent;
  setWarehouseStatus: WarehouseEvent;
  setWarehouseTransferStatus: WarehouseTransferEvent;
  setWarehouseZoneStatus: WarehouseZoneEvent;
  setWorkCenterStatus: WorkCenterEvent;
  setWorkOrderStatus: WorkOrderEvent;
  setWorkOrderTaskStatus: WorkOrderTaskEvent;
  setYieldMetricStatus: YieldMetricEvent;
};


export type MutationSetApprovalChainStatusArgs = {
  id: Scalars['ID']['input'];
  status: ApprovalChainStatus;
};


export type MutationSetAuditTrailStatusArgs = {
  id: Scalars['ID']['input'];
  status: AuditTrailStatus;
};


export type MutationSetBankAccountStatusArgs = {
  id: Scalars['ID']['input'];
  status: BankAccountStatus;
};


export type MutationSetBankStatementStatusArgs = {
  id: Scalars['ID']['input'];
  status: BankStatementStatus;
};


export type MutationSetBarcodeRecordStatusArgs = {
  id: Scalars['ID']['input'];
  status: BarcodeRecordStatus;
};


export type MutationSetBenefitPlanStatusArgs = {
  id: Scalars['ID']['input'];
  status: BenefitPlanStatus;
};


export type MutationSetBillOfMaterialsStatusArgs = {
  id: Scalars['ID']['input'];
  status: BillOfMaterialsStatus;
};


export type MutationSetBillingScheduleStatusArgs = {
  id: Scalars['ID']['input'];
  status: BillingScheduleStatus;
};


export type MutationSetBomComponentStatusArgs = {
  id: Scalars['ID']['input'];
  status: BomComponentStatus;
};


export type MutationSetBudgetAllocationStatusArgs = {
  id: Scalars['ID']['input'];
  status: BudgetAllocationStatus;
};


export type MutationSetBudgetPlanStatusArgs = {
  id: Scalars['ID']['input'];
  status: BudgetPlanStatus;
};


export type MutationSetBusinessUnitStatusArgs = {
  id: Scalars['ID']['input'];
  status: BusinessUnitStatus;
};


export type MutationSetCalibrationLogStatusArgs = {
  id: Scalars['ID']['input'];
  status: CalibrationLogStatus;
};


export type MutationSetCarrierStatusArgs = {
  id: Scalars['ID']['input'];
  status: CarrierStatus;
};


export type MutationSetCashFlowItemStatusArgs = {
  id: Scalars['ID']['input'];
  status: CashFlowItemStatus;
};


export type MutationSetCommissionRuleStatusArgs = {
  id: Scalars['ID']['input'];
  status: CommissionRuleStatus;
};


export type MutationSetComplianceCertStatusArgs = {
  id: Scalars['ID']['input'];
  status: ComplianceCertStatus;
};


export type MutationSetContractorStatusArgs = {
  id: Scalars['ID']['input'];
  status: ContractorStatus;
};


export type MutationSetCorrectiveActionStatusArgs = {
  id: Scalars['ID']['input'];
  status: CorrectiveActionStatus;
};


export type MutationSetCostCenterStatusArgs = {
  id: Scalars['ID']['input'];
  status: CostCenterStatus;
};


export type MutationSetCreditLimitStatusArgs = {
  id: Scalars['ID']['input'];
  status: CreditLimitStatus;
};


export type MutationSetCreditMemoStatusArgs = {
  id: Scalars['ID']['input'];
  status: CreditMemoStatus;
};


export type MutationSetCurrencyRateStatusArgs = {
  id: Scalars['ID']['input'];
  status: CurrencyRateStatus;
};


export type MutationSetCustomerAccountStatusArgs = {
  id: Scalars['ID']['input'];
  status: CustomerAccountStatus;
};


export type MutationSetCustomerAddressStatusArgs = {
  id: Scalars['ID']['input'];
  status: CustomerAddressStatus;
};


export type MutationSetCustomerContactStatusArgs = {
  id: Scalars['ID']['input'];
  status: CustomerContactStatus;
};


export type MutationSetCustomsDeclarationStatusArgs = {
  id: Scalars['ID']['input'];
  status: CustomsDeclarationStatus;
};


export type MutationSetCycleCountStatusArgs = {
  id: Scalars['ID']['input'];
  status: CycleCountStatus;
};


export type MutationSetDebitMemoStatusArgs = {
  id: Scalars['ID']['input'];
  status: DebitMemoStatus;
};


export type MutationSetDeliveryRouteStatusArgs = {
  id: Scalars['ID']['input'];
  status: DeliveryRouteStatus;
};


export type MutationSetDepartmentStatusArgs = {
  id: Scalars['ID']['input'];
  status: DepartmentStatus;
};


export type MutationSetDepreciationRuleStatusArgs = {
  id: Scalars['ID']['input'];
  status: DepreciationRuleStatus;
};


export type MutationSetDiscountRuleStatusArgs = {
  id: Scalars['ID']['input'];
  status: DiscountRuleStatus;
};


export type MutationSetDriverLogStatusArgs = {
  id: Scalars['ID']['input'];
  status: DriverLogStatus;
};


export type MutationSetDunningNoticeStatusArgs = {
  id: Scalars['ID']['input'];
  status: DunningNoticeStatus;
};


export type MutationSetEmployeeStatusArgs = {
  id: Scalars['ID']['input'];
  status: EmployeeStatus;
};


export type MutationSetEquipmentMeterStatusArgs = {
  id: Scalars['ID']['input'];
  status: EquipmentMeterStatus;
};


export type MutationSetExpenseClaimStatusArgs = {
  id: Scalars['ID']['input'];
  status: ExpenseClaimStatus;
};


export type MutationSetExpensePolicyStatusArgs = {
  id: Scalars['ID']['input'];
  status: ExpensePolicyStatus;
};


export type MutationSetExpiryAlertStatusArgs = {
  id: Scalars['ID']['input'];
  status: ExpiryAlertStatus;
};


export type MutationSetFiscalPeriodStatusArgs = {
  id: Scalars['ID']['input'];
  status: FiscalPeriodStatus;
};


export type MutationSetFixedAssetStatusArgs = {
  id: Scalars['ID']['input'];
  status: FixedAssetStatus;
};


export type MutationSetFleetVehicleStatusArgs = {
  id: Scalars['ID']['input'];
  status: FleetVehicleStatus;
};


export type MutationSetForecastModelStatusArgs = {
  id: Scalars['ID']['input'];
  status: ForecastModelStatus;
};


export type MutationSetGoodsReceiptStatusArgs = {
  id: Scalars['ID']['input'];
  status: GoodsReceiptStatus;
};


export type MutationSetInspectionCheckStatusArgs = {
  id: Scalars['ID']['input'];
  status: InspectionCheckStatus;
};


export type MutationSetInventoryBalanceStatusArgs = {
  id: Scalars['ID']['input'];
  status: InventoryBalanceStatus;
};


export type MutationSetInvoiceLineStatusArgs = {
  id: Scalars['ID']['input'];
  status: InvoiceLineStatus;
};


export type MutationSetInvoiceStatusArgs = {
  id: Scalars['ID']['input'];
  status: InvoiceStatus;
};


export type MutationSetItemAttributeStatusArgs = {
  id: Scalars['ID']['input'];
  status: ItemAttributeStatus;
};


export type MutationSetItemCategoryStatusArgs = {
  id: Scalars['ID']['input'];
  status: ItemCategoryStatus;
};


export type MutationSetItemMasterStatusArgs = {
  id: Scalars['ID']['input'];
  status: ItemMasterStatus;
};


export type MutationSetItemVariantStatusArgs = {
  id: Scalars['ID']['input'];
  status: ItemVariantStatus;
};


export type MutationSetJournalEntryStatusArgs = {
  id: Scalars['ID']['input'];
  status: JournalEntryStatus;
};


export type MutationSetJournalLineStatusArgs = {
  id: Scalars['ID']['input'];
  status: JournalLineStatus;
};


export type MutationSetKpiSnapshotStatusArgs = {
  id: Scalars['ID']['input'];
  status: KpiSnapshotStatus;
};


export type MutationSetLedgerAccountStatusArgs = {
  id: Scalars['ID']['input'];
  status: LedgerAccountStatus;
};


export type MutationSetLotBatchStatusArgs = {
  id: Scalars['ID']['input'];
  status: LotBatchStatus;
};


export type MutationSetMachineAssetStatusArgs = {
  id: Scalars['ID']['input'];
  status: MachineAssetStatus;
};


export type MutationSetMaintenancePlanStatusArgs = {
  id: Scalars['ID']['input'];
  status: MaintenancePlanStatus;
};


export type MutationSetMaintenanceTicketStatusArgs = {
  id: Scalars['ID']['input'];
  status: MaintenanceTicketStatus;
};


export type MutationSetMaterialIssueStatusArgs = {
  id: Scalars['ID']['input'];
  status: MaterialIssueStatus;
};


export type MutationSetNonConformanceStatusArgs = {
  id: Scalars['ID']['input'];
  status: NonConformanceStatus;
};


export type MutationSetOrganizationStatusArgs = {
  id: Scalars['ID']['input'];
  status: OrganizationStatus;
};


export type MutationSetPackSlipStatusArgs = {
  id: Scalars['ID']['input'];
  status: PackSlipStatus;
};


export type MutationSetPayStubStatusArgs = {
  id: Scalars['ID']['input'];
  status: PayStubStatus;
};


export type MutationSetPaymentAllocationStatusArgs = {
  id: Scalars['ID']['input'];
  status: PaymentAllocationStatus;
};


export type MutationSetPaymentReceiptStatusArgs = {
  id: Scalars['ID']['input'];
  status: PaymentReceiptStatus;
};


export type MutationSetPayrollRunStatusArgs = {
  id: Scalars['ID']['input'];
  status: PayrollRunStatus;
};


export type MutationSetPickWaveStatusArgs = {
  id: Scalars['ID']['input'];
  status: PickWaveStatus;
};


export type MutationSetPriceListStatusArgs = {
  id: Scalars['ID']['input'];
  status: PriceListStatus;
};


export type MutationSetProductionPlanStatusArgs = {
  id: Scalars['ID']['input'];
  status: ProductionPlanStatus;
};


export type MutationSetProfitCenterStatusArgs = {
  id: Scalars['ID']['input'];
  status: ProfitCenterStatus;
};


export type MutationSetPurchaseOrderLineStatusArgs = {
  id: Scalars['ID']['input'];
  status: PurchaseOrderLineStatus;
};


export type MutationSetPurchaseOrderStatusArgs = {
  id: Scalars['ID']['input'];
  status: PurchaseOrderStatus;
};


export type MutationSetPurchaseRequisitionStatusArgs = {
  id: Scalars['ID']['input'];
  status: PurchaseRequisitionStatus;
};


export type MutationSetQualityPlanStatusArgs = {
  id: Scalars['ID']['input'];
  status: QualityPlanStatus;
};


export type MutationSetQuoteLineStatusArgs = {
  id: Scalars['ID']['input'];
  status: QuoteLineStatus;
};


export type MutationSetQuoteStatusArgs = {
  id: Scalars['ID']['input'];
  status: QuoteStatus;
};


export type MutationSetReconciliationStatusArgs = {
  id: Scalars['ID']['input'];
  status: ReconciliationStatus;
};


export type MutationSetRenewalNoticeStatusArgs = {
  id: Scalars['ID']['input'];
  status: RenewalNoticeStatus;
};


export type MutationSetReorderPolicyStatusArgs = {
  id: Scalars['ID']['input'];
  status: ReorderPolicyStatus;
};


export type MutationSetRequestForQuoteStatusArgs = {
  id: Scalars['ID']['input'];
  status: RequestForQuoteStatus;
};


export type MutationSetRoutingStepStatusArgs = {
  id: Scalars['ID']['input'];
  status: RoutingStepStatus;
};


export type MutationSetSalesOrderLineStatusArgs = {
  id: Scalars['ID']['input'];
  status: SalesOrderLineStatus;
};


export type MutationSetSalesOrderStatusArgs = {
  id: Scalars['ID']['input'];
  status: SalesOrderStatus;
};


export type MutationSetSalesReturnStatusArgs = {
  id: Scalars['ID']['input'];
  status: SalesReturnStatus;
};


export type MutationSetSalesTerritoryStatusArgs = {
  id: Scalars['ID']['input'];
  status: SalesTerritoryStatus;
};


export type MutationSetScrapReportStatusArgs = {
  id: Scalars['ID']['input'];
  status: ScrapReportStatus;
};


export type MutationSetSerialNumberStatusArgs = {
  id: Scalars['ID']['input'];
  status: SerialNumberStatus;
};


export type MutationSetShiftScheduleStatusArgs = {
  id: Scalars['ID']['input'];
  status: ShiftScheduleStatus;
};


export type MutationSetShipmentParcelStatusArgs = {
  id: Scalars['ID']['input'];
  status: ShipmentParcelStatus;
};


export type MutationSetShipmentStatusArgs = {
  id: Scalars['ID']['input'];
  status: ShipmentStatus;
};


export type MutationSetShippingRateStatusArgs = {
  id: Scalars['ID']['input'];
  status: ShippingRateStatus;
};


export type MutationSetShopFloorLogStatusArgs = {
  id: Scalars['ID']['input'];
  status: ShopFloorLogStatus;
};


export type MutationSetSparePartStatusArgs = {
  id: Scalars['ID']['input'];
  status: SparePartStatus;
};


export type MutationSetStockAdjustmentStatusArgs = {
  id: Scalars['ID']['input'];
  status: StockAdjustmentStatus;
};


export type MutationSetStockMovementStatusArgs = {
  id: Scalars['ID']['input'];
  status: StockMovementStatus;
};


export type MutationSetStockReservationStatusArgs = {
  id: Scalars['ID']['input'];
  status: StockReservationStatus;
};


export type MutationSetStorageBinStatusArgs = {
  id: Scalars['ID']['input'];
  status: StorageBinStatus;
};


export type MutationSetSubscriptionContractStatusArgs = {
  id: Scalars['ID']['input'];
  status: SubscriptionContractStatus;
};


export type MutationSetSubscriptionPlanStatusArgs = {
  id: Scalars['ID']['input'];
  status: SubscriptionPlanStatus;
};


export type MutationSetSubsidiaryStatusArgs = {
  id: Scalars['ID']['input'];
  status: SubsidiaryStatus;
};


export type MutationSetTaxCodeStatusArgs = {
  id: Scalars['ID']['input'];
  status: TaxCodeStatus;
};


export type MutationSetTaxReturnStatusArgs = {
  id: Scalars['ID']['input'];
  status: TaxReturnStatus;
};


export type MutationSetTeamStatusArgs = {
  id: Scalars['ID']['input'];
  status: TeamStatus;
};


export type MutationSetTimeEntryStatusArgs = {
  id: Scalars['ID']['input'];
  status: TimeEntryStatus;
};


export type MutationSetTravelRequestStatusArgs = {
  id: Scalars['ID']['input'];
  status: TravelRequestStatus;
};


export type MutationSetTrialBalanceStatusArgs = {
  id: Scalars['ID']['input'];
  status: TrialBalanceStatus;
};


export type MutationSetUnitOfMeasureStatusArgs = {
  id: Scalars['ID']['input'];
  status: UnitOfMeasureStatus;
};


export type MutationSetUsageRecordStatusArgs = {
  id: Scalars['ID']['input'];
  status: UsageRecordStatus;
};


export type MutationSetVendorBidStatusArgs = {
  id: Scalars['ID']['input'];
  status: VendorBidStatus;
};


export type MutationSetVendorBillStatusArgs = {
  id: Scalars['ID']['input'];
  status: VendorBillStatus;
};


export type MutationSetVendorContactStatusArgs = {
  id: Scalars['ID']['input'];
  status: VendorContactStatus;
};


export type MutationSetVendorPaymentStatusArgs = {
  id: Scalars['ID']['input'];
  status: VendorPaymentStatus;
};


export type MutationSetVendorRatingStatusArgs = {
  id: Scalars['ID']['input'];
  status: VendorRatingStatus;
};


export type MutationSetVendorStatusArgs = {
  id: Scalars['ID']['input'];
  status: VendorStatus;
};


export type MutationSetWarehouseStatusArgs = {
  id: Scalars['ID']['input'];
  status: WarehouseStatus;
};


export type MutationSetWarehouseTransferStatusArgs = {
  id: Scalars['ID']['input'];
  status: WarehouseTransferStatus;
};


export type MutationSetWarehouseZoneStatusArgs = {
  id: Scalars['ID']['input'];
  status: WarehouseZoneStatus;
};


export type MutationSetWorkCenterStatusArgs = {
  id: Scalars['ID']['input'];
  status: WorkCenterStatus;
};


export type MutationSetWorkOrderStatusArgs = {
  id: Scalars['ID']['input'];
  status: WorkOrderStatus;
};


export type MutationSetWorkOrderTaskStatusArgs = {
  id: Scalars['ID']['input'];
  status: WorkOrderTaskStatus;
};


export type MutationSetYieldMetricStatusArgs = {
  id: Scalars['ID']['input'];
  status: YieldMetricStatus;
};

export type NonConformance = AuditableRecord & {
  __typename?: 'NonConformance';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  correctiveAction?: Maybe<CorrectiveAction>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<NonConformanceNote>;
  publicId: Scalars['UUID']['output'];
  status: NonConformanceStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type NonConformanceNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type NonConformanceConnection = {
  __typename?: 'NonConformanceConnection';
  edges: Array<NonConformanceEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type NonConformanceEdge = {
  __typename?: 'NonConformanceEdge';
  cursor: Scalars['String']['output'];
  node: NonConformance;
};

export type NonConformanceEvent = {
  __typename?: 'NonConformanceEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<NonConformanceStatus>;
  record: NonConformance;
};

export type NonConformanceFilter = {
  and?: InputMaybe<Array<NonConformanceFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<NonConformanceStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type NonConformanceNote = {
  __typename?: 'NonConformanceNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: NonConformance;
};

export type NonConformanceSearchHit = NonConformance | NonConformanceNote;

export enum NonConformanceStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Organization = AuditableRecord & {
  __typename?: 'Organization';
  amount: Scalars['Decimal']['output'];
  businessUnit?: Maybe<BusinessUnit>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<OrganizationNote>;
  publicId: Scalars['UUID']['output'];
  status: OrganizationStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type OrganizationNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type OrganizationConnection = {
  __typename?: 'OrganizationConnection';
  edges: Array<OrganizationEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type OrganizationEdge = {
  __typename?: 'OrganizationEdge';
  cursor: Scalars['String']['output'];
  node: Organization;
};

export type OrganizationEvent = {
  __typename?: 'OrganizationEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<OrganizationStatus>;
  record: Organization;
};

export type OrganizationFilter = {
  and?: InputMaybe<Array<OrganizationFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<OrganizationStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type OrganizationNote = {
  __typename?: 'OrganizationNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Organization;
};

export type OrganizationSearchHit = Organization | OrganizationNote;

export enum OrganizationStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type PackSlip = AuditableRecord & {
  __typename?: 'PackSlip';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  deliveryRoute?: Maybe<DeliveryRoute>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<PackSlipNote>;
  publicId: Scalars['UUID']['output'];
  status: PackSlipStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PackSlipNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PackSlipConnection = {
  __typename?: 'PackSlipConnection';
  edges: Array<PackSlipEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PackSlipEdge = {
  __typename?: 'PackSlipEdge';
  cursor: Scalars['String']['output'];
  node: PackSlip;
};

export type PackSlipEvent = {
  __typename?: 'PackSlipEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<PackSlipStatus>;
  record: PackSlip;
};

export type PackSlipFilter = {
  and?: InputMaybe<Array<PackSlipFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<PackSlipStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PackSlipNote = {
  __typename?: 'PackSlipNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: PackSlip;
};

export type PackSlipSearchHit = PackSlip | PackSlipNote;

export enum PackSlipStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type PayStub = AuditableRecord & {
  __typename?: 'PayStub';
  amount: Scalars['Decimal']['output'];
  benefitPlan?: Maybe<BenefitPlan>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<PayStubNote>;
  publicId: Scalars['UUID']['output'];
  status: PayStubStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PayStubNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PayStubConnection = {
  __typename?: 'PayStubConnection';
  edges: Array<PayStubEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PayStubEdge = {
  __typename?: 'PayStubEdge';
  cursor: Scalars['String']['output'];
  node: PayStub;
};

export type PayStubEvent = {
  __typename?: 'PayStubEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<PayStubStatus>;
  record: PayStub;
};

export type PayStubFilter = {
  and?: InputMaybe<Array<PayStubFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<PayStubStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PayStubNote = {
  __typename?: 'PayStubNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: PayStub;
};

export type PayStubSearchHit = PayStub | PayStubNote;

export enum PayStubStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type PaymentAllocation = AuditableRecord & {
  __typename?: 'PaymentAllocation';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  dunningNotice?: Maybe<DunningNotice>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<PaymentAllocationNote>;
  publicId: Scalars['UUID']['output'];
  status: PaymentAllocationStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PaymentAllocationNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PaymentAllocationConnection = {
  __typename?: 'PaymentAllocationConnection';
  edges: Array<PaymentAllocationEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PaymentAllocationEdge = {
  __typename?: 'PaymentAllocationEdge';
  cursor: Scalars['String']['output'];
  node: PaymentAllocation;
};

export type PaymentAllocationEvent = {
  __typename?: 'PaymentAllocationEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<PaymentAllocationStatus>;
  record: PaymentAllocation;
};

export type PaymentAllocationFilter = {
  and?: InputMaybe<Array<PaymentAllocationFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<PaymentAllocationStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PaymentAllocationNote = {
  __typename?: 'PaymentAllocationNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: PaymentAllocation;
};

export type PaymentAllocationSearchHit = PaymentAllocation | PaymentAllocationNote;

export enum PaymentAllocationStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type PaymentReceipt = AuditableRecord & {
  __typename?: 'PaymentReceipt';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<PaymentReceiptNote>;
  paymentAllocation?: Maybe<PaymentAllocation>;
  publicId: Scalars['UUID']['output'];
  status: PaymentReceiptStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PaymentReceiptNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PaymentReceiptConnection = {
  __typename?: 'PaymentReceiptConnection';
  edges: Array<PaymentReceiptEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PaymentReceiptEdge = {
  __typename?: 'PaymentReceiptEdge';
  cursor: Scalars['String']['output'];
  node: PaymentReceipt;
};

export type PaymentReceiptEvent = {
  __typename?: 'PaymentReceiptEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<PaymentReceiptStatus>;
  record: PaymentReceipt;
};

export type PaymentReceiptFilter = {
  and?: InputMaybe<Array<PaymentReceiptFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<PaymentReceiptStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PaymentReceiptNote = {
  __typename?: 'PaymentReceiptNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: PaymentReceipt;
};

export type PaymentReceiptSearchHit = PaymentReceipt | PaymentReceiptNote;

export enum PaymentReceiptStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type PayrollRun = AuditableRecord & {
  __typename?: 'PayrollRun';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<PayrollRunNote>;
  payStub?: Maybe<PayStub>;
  publicId: Scalars['UUID']['output'];
  status: PayrollRunStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PayrollRunNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PayrollRunConnection = {
  __typename?: 'PayrollRunConnection';
  edges: Array<PayrollRunEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PayrollRunEdge = {
  __typename?: 'PayrollRunEdge';
  cursor: Scalars['String']['output'];
  node: PayrollRun;
};

export type PayrollRunEvent = {
  __typename?: 'PayrollRunEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<PayrollRunStatus>;
  record: PayrollRun;
};

export type PayrollRunFilter = {
  and?: InputMaybe<Array<PayrollRunFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<PayrollRunStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PayrollRunNote = {
  __typename?: 'PayrollRunNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: PayrollRun;
};

export type PayrollRunSearchHit = PayrollRun | PayrollRunNote;

export enum PayrollRunStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type PickWave = AuditableRecord & {
  __typename?: 'PickWave';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<PickWaveNote>;
  packSlip?: Maybe<PackSlip>;
  publicId: Scalars['UUID']['output'];
  status: PickWaveStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PickWaveNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PickWaveConnection = {
  __typename?: 'PickWaveConnection';
  edges: Array<PickWaveEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PickWaveEdge = {
  __typename?: 'PickWaveEdge';
  cursor: Scalars['String']['output'];
  node: PickWave;
};

export type PickWaveEvent = {
  __typename?: 'PickWaveEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<PickWaveStatus>;
  record: PickWave;
};

export type PickWaveFilter = {
  and?: InputMaybe<Array<PickWaveFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<PickWaveStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PickWaveNote = {
  __typename?: 'PickWaveNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: PickWave;
};

export type PickWaveSearchHit = PickWave | PickWaveNote;

export enum PickWaveStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type PriceList = AuditableRecord & {
  __typename?: 'PriceList';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  discountRule?: Maybe<DiscountRule>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<PriceListNote>;
  publicId: Scalars['UUID']['output'];
  status: PriceListStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PriceListNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PriceListConnection = {
  __typename?: 'PriceListConnection';
  edges: Array<PriceListEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PriceListEdge = {
  __typename?: 'PriceListEdge';
  cursor: Scalars['String']['output'];
  node: PriceList;
};

export type PriceListEvent = {
  __typename?: 'PriceListEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<PriceListStatus>;
  record: PriceList;
};

export type PriceListFilter = {
  and?: InputMaybe<Array<PriceListFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<PriceListStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PriceListNote = {
  __typename?: 'PriceListNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: PriceList;
};

export type PriceListSearchHit = PriceList | PriceListNote;

export enum PriceListStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ProductionPlan = AuditableRecord & {
  __typename?: 'ProductionPlan';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ProductionPlanNote>;
  publicId: Scalars['UUID']['output'];
  status: ProductionPlanStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  workOrder?: Maybe<WorkOrder>;
};


export type ProductionPlanNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ProductionPlanConnection = {
  __typename?: 'ProductionPlanConnection';
  edges: Array<ProductionPlanEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ProductionPlanEdge = {
  __typename?: 'ProductionPlanEdge';
  cursor: Scalars['String']['output'];
  node: ProductionPlan;
};

export type ProductionPlanEvent = {
  __typename?: 'ProductionPlanEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ProductionPlanStatus>;
  record: ProductionPlan;
};

export type ProductionPlanFilter = {
  and?: InputMaybe<Array<ProductionPlanFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ProductionPlanStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ProductionPlanNote = {
  __typename?: 'ProductionPlanNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ProductionPlan;
};

export type ProductionPlanSearchHit = ProductionPlan | ProductionPlanNote;

export enum ProductionPlanStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ProfitCenter = AuditableRecord & {
  __typename?: 'ProfitCenter';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  department?: Maybe<Department>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ProfitCenterNote>;
  publicId: Scalars['UUID']['output'];
  status: ProfitCenterStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ProfitCenterNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ProfitCenterConnection = {
  __typename?: 'ProfitCenterConnection';
  edges: Array<ProfitCenterEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ProfitCenterEdge = {
  __typename?: 'ProfitCenterEdge';
  cursor: Scalars['String']['output'];
  node: ProfitCenter;
};

export type ProfitCenterEvent = {
  __typename?: 'ProfitCenterEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ProfitCenterStatus>;
  record: ProfitCenter;
};

export type ProfitCenterFilter = {
  and?: InputMaybe<Array<ProfitCenterFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ProfitCenterStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ProfitCenterNote = {
  __typename?: 'ProfitCenterNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ProfitCenter;
};

export type ProfitCenterSearchHit = ProfitCenter | ProfitCenterNote;

export enum ProfitCenterStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type PurchaseOrder = AuditableRecord & {
  __typename?: 'PurchaseOrder';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<PurchaseOrderNote>;
  publicId: Scalars['UUID']['output'];
  purchaseOrderLine?: Maybe<PurchaseOrderLine>;
  status: PurchaseOrderStatus;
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
  previousStatus?: Maybe<PurchaseOrderStatus>;
  record: PurchaseOrder;
};

export type PurchaseOrderFilter = {
  and?: InputMaybe<Array<PurchaseOrderFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<PurchaseOrderStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PurchaseOrderLine = AuditableRecord & {
  __typename?: 'PurchaseOrderLine';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  goodsReceipt?: Maybe<GoodsReceipt>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<PurchaseOrderLineNote>;
  publicId: Scalars['UUID']['output'];
  status: PurchaseOrderLineStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PurchaseOrderLineNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PurchaseOrderLineConnection = {
  __typename?: 'PurchaseOrderLineConnection';
  edges: Array<PurchaseOrderLineEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PurchaseOrderLineEdge = {
  __typename?: 'PurchaseOrderLineEdge';
  cursor: Scalars['String']['output'];
  node: PurchaseOrderLine;
};

export type PurchaseOrderLineEvent = {
  __typename?: 'PurchaseOrderLineEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<PurchaseOrderLineStatus>;
  record: PurchaseOrderLine;
};

export type PurchaseOrderLineFilter = {
  and?: InputMaybe<Array<PurchaseOrderLineFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<PurchaseOrderLineStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PurchaseOrderLineNote = {
  __typename?: 'PurchaseOrderLineNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: PurchaseOrderLine;
};

export type PurchaseOrderLineSearchHit = PurchaseOrderLine | PurchaseOrderLineNote;

export enum PurchaseOrderLineStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type PurchaseOrderNote = {
  __typename?: 'PurchaseOrderNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: PurchaseOrder;
};

export type PurchaseOrderSearchHit = PurchaseOrder | PurchaseOrderNote;

export enum PurchaseOrderStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type PurchaseRequisition = AuditableRecord & {
  __typename?: 'PurchaseRequisition';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<PurchaseRequisitionNote>;
  publicId: Scalars['UUID']['output'];
  requestForQuote?: Maybe<RequestForQuote>;
  status: PurchaseRequisitionStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PurchaseRequisitionNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PurchaseRequisitionConnection = {
  __typename?: 'PurchaseRequisitionConnection';
  edges: Array<PurchaseRequisitionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PurchaseRequisitionEdge = {
  __typename?: 'PurchaseRequisitionEdge';
  cursor: Scalars['String']['output'];
  node: PurchaseRequisition;
};

export type PurchaseRequisitionEvent = {
  __typename?: 'PurchaseRequisitionEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<PurchaseRequisitionStatus>;
  record: PurchaseRequisition;
};

export type PurchaseRequisitionFilter = {
  and?: InputMaybe<Array<PurchaseRequisitionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<PurchaseRequisitionStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PurchaseRequisitionNote = {
  __typename?: 'PurchaseRequisitionNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: PurchaseRequisition;
};

export type PurchaseRequisitionSearchHit = PurchaseRequisition | PurchaseRequisitionNote;

export enum PurchaseRequisitionStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type QualityPlan = AuditableRecord & {
  __typename?: 'QualityPlan';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  inspectionCheck?: Maybe<InspectionCheck>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<QualityPlanNote>;
  publicId: Scalars['UUID']['output'];
  status: QualityPlanStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type QualityPlanNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type QualityPlanConnection = {
  __typename?: 'QualityPlanConnection';
  edges: Array<QualityPlanEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type QualityPlanEdge = {
  __typename?: 'QualityPlanEdge';
  cursor: Scalars['String']['output'];
  node: QualityPlan;
};

export type QualityPlanEvent = {
  __typename?: 'QualityPlanEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<QualityPlanStatus>;
  record: QualityPlan;
};

export type QualityPlanFilter = {
  and?: InputMaybe<Array<QualityPlanFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<QualityPlanStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type QualityPlanNote = {
  __typename?: 'QualityPlanNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: QualityPlan;
};

export type QualityPlanSearchHit = QualityPlan | QualityPlanNote;

export enum QualityPlanStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Query = {
  __typename?: 'Query';
  approvalChainPage: ApprovalChainConnection;
  auditTrailPage: AuditTrailConnection;
  bankAccountPage: BankAccountConnection;
  bankStatementPage: BankStatementConnection;
  barcodeRecordPage: BarcodeRecordConnection;
  benefitPlanPage: BenefitPlanConnection;
  billOfMaterialsPage: BillOfMaterialsConnection;
  billingSchedulePage: BillingScheduleConnection;
  bomComponentPage: BomComponentConnection;
  budgetAllocationPage: BudgetAllocationConnection;
  budgetPlanPage: BudgetPlanConnection;
  businessUnitPage: BusinessUnitConnection;
  calibrationLogPage: CalibrationLogConnection;
  carrierPage: CarrierConnection;
  cashFlowItemPage: CashFlowItemConnection;
  commissionRulePage: CommissionRuleConnection;
  complianceCertPage: ComplianceCertConnection;
  contractorPage: ContractorConnection;
  correctiveActionPage: CorrectiveActionConnection;
  costCenterPage: CostCenterConnection;
  creditLimitPage: CreditLimitConnection;
  creditMemoPage: CreditMemoConnection;
  currencyRatePage: CurrencyRateConnection;
  customerAccountPage: CustomerAccountConnection;
  customerAddressPage: CustomerAddressConnection;
  customerContactPage: CustomerContactConnection;
  customsDeclarationPage: CustomsDeclarationConnection;
  cycleCountPage: CycleCountConnection;
  debitMemoPage: DebitMemoConnection;
  deliveryRoutePage: DeliveryRouteConnection;
  departmentPage: DepartmentConnection;
  depreciationRulePage: DepreciationRuleConnection;
  discountRulePage: DiscountRuleConnection;
  driverLogPage: DriverLogConnection;
  dunningNoticePage: DunningNoticeConnection;
  employeePage: EmployeeConnection;
  equipmentMeterPage: EquipmentMeterConnection;
  expenseClaimPage: ExpenseClaimConnection;
  expensePolicyPage: ExpensePolicyConnection;
  expiryAlertPage: ExpiryAlertConnection;
  fiscalPeriodPage: FiscalPeriodConnection;
  fixedAssetPage: FixedAssetConnection;
  fleetVehiclePage: FleetVehicleConnection;
  forecastModelPage: ForecastModelConnection;
  goodsReceiptPage: GoodsReceiptConnection;
  inspectionCheckPage: InspectionCheckConnection;
  inventoryBalancePage: InventoryBalanceConnection;
  invoiceLinePage: InvoiceLineConnection;
  invoicePage: InvoiceConnection;
  itemAttributePage: ItemAttributeConnection;
  itemCategoryPage: ItemCategoryConnection;
  itemMasterPage: ItemMasterConnection;
  itemVariantPage: ItemVariantConnection;
  journalEntryPage: JournalEntryConnection;
  journalLinePage: JournalLineConnection;
  kpiSnapshotPage: KpiSnapshotConnection;
  ledgerAccountPage: LedgerAccountConnection;
  lotBatchPage: LotBatchConnection;
  machineAssetPage: MachineAssetConnection;
  maintenancePlanPage: MaintenancePlanConnection;
  maintenanceTicketPage: MaintenanceTicketConnection;
  materialIssuePage: MaterialIssueConnection;
  node?: Maybe<AuditableRecord>;
  nonConformancePage: NonConformanceConnection;
  organizationPage: OrganizationConnection;
  packSlipPage: PackSlipConnection;
  payStubPage: PayStubConnection;
  paymentAllocationPage: PaymentAllocationConnection;
  paymentReceiptPage: PaymentReceiptConnection;
  payrollRunPage: PayrollRunConnection;
  pickWavePage: PickWaveConnection;
  priceListPage: PriceListConnection;
  productionPlanPage: ProductionPlanConnection;
  profitCenterPage: ProfitCenterConnection;
  purchaseOrderLinePage: PurchaseOrderLineConnection;
  purchaseOrderPage: PurchaseOrderConnection;
  purchaseRequisitionPage: PurchaseRequisitionConnection;
  qualityPlanPage: QualityPlanConnection;
  quoteLinePage: QuoteLineConnection;
  quotePage: QuoteConnection;
  reconciliationPage: ReconciliationConnection;
  renewalNoticePage: RenewalNoticeConnection;
  reorderPolicyPage: ReorderPolicyConnection;
  requestForQuotePage: RequestForQuoteConnection;
  routingStepPage: RoutingStepConnection;
  salesOrderLinePage: SalesOrderLineConnection;
  salesOrderPage: SalesOrderConnection;
  salesReturnPage: SalesReturnConnection;
  salesTerritoryPage: SalesTerritoryConnection;
  scrapReportPage: ScrapReportConnection;
  searchApprovalChain: Array<ApprovalChainSearchHit>;
  searchAuditTrail: Array<AuditTrailSearchHit>;
  searchBankAccount: Array<BankAccountSearchHit>;
  searchBankStatement: Array<BankStatementSearchHit>;
  searchBarcodeRecord: Array<BarcodeRecordSearchHit>;
  searchBenefitPlan: Array<BenefitPlanSearchHit>;
  searchBillOfMaterials: Array<BillOfMaterialsSearchHit>;
  searchBillingSchedule: Array<BillingScheduleSearchHit>;
  searchBomComponent: Array<BomComponentSearchHit>;
  searchBudgetAllocation: Array<BudgetAllocationSearchHit>;
  searchBudgetPlan: Array<BudgetPlanSearchHit>;
  searchBusinessUnit: Array<BusinessUnitSearchHit>;
  searchCalibrationLog: Array<CalibrationLogSearchHit>;
  searchCarrier: Array<CarrierSearchHit>;
  searchCashFlowItem: Array<CashFlowItemSearchHit>;
  searchCommissionRule: Array<CommissionRuleSearchHit>;
  searchComplianceCert: Array<ComplianceCertSearchHit>;
  searchContractor: Array<ContractorSearchHit>;
  searchCorrectiveAction: Array<CorrectiveActionSearchHit>;
  searchCostCenter: Array<CostCenterSearchHit>;
  searchCreditLimit: Array<CreditLimitSearchHit>;
  searchCreditMemo: Array<CreditMemoSearchHit>;
  searchCurrencyRate: Array<CurrencyRateSearchHit>;
  searchCustomerAccount: Array<CustomerAccountSearchHit>;
  searchCustomerAddress: Array<CustomerAddressSearchHit>;
  searchCustomerContact: Array<CustomerContactSearchHit>;
  searchCustomsDeclaration: Array<CustomsDeclarationSearchHit>;
  searchCycleCount: Array<CycleCountSearchHit>;
  searchDebitMemo: Array<DebitMemoSearchHit>;
  searchDeliveryRoute: Array<DeliveryRouteSearchHit>;
  searchDepartment: Array<DepartmentSearchHit>;
  searchDepreciationRule: Array<DepreciationRuleSearchHit>;
  searchDiscountRule: Array<DiscountRuleSearchHit>;
  searchDriverLog: Array<DriverLogSearchHit>;
  searchDunningNotice: Array<DunningNoticeSearchHit>;
  searchEmployee: Array<EmployeeSearchHit>;
  searchEquipmentMeter: Array<EquipmentMeterSearchHit>;
  searchExpenseClaim: Array<ExpenseClaimSearchHit>;
  searchExpensePolicy: Array<ExpensePolicySearchHit>;
  searchExpiryAlert: Array<ExpiryAlertSearchHit>;
  searchFiscalPeriod: Array<FiscalPeriodSearchHit>;
  searchFixedAsset: Array<FixedAssetSearchHit>;
  searchFleetVehicle: Array<FleetVehicleSearchHit>;
  searchForecastModel: Array<ForecastModelSearchHit>;
  searchGoodsReceipt: Array<GoodsReceiptSearchHit>;
  searchInspectionCheck: Array<InspectionCheckSearchHit>;
  searchInventoryBalance: Array<InventoryBalanceSearchHit>;
  searchInvoice: Array<InvoiceSearchHit>;
  searchInvoiceLine: Array<InvoiceLineSearchHit>;
  searchItemAttribute: Array<ItemAttributeSearchHit>;
  searchItemCategory: Array<ItemCategorySearchHit>;
  searchItemMaster: Array<ItemMasterSearchHit>;
  searchItemVariant: Array<ItemVariantSearchHit>;
  searchJournalEntry: Array<JournalEntrySearchHit>;
  searchJournalLine: Array<JournalLineSearchHit>;
  searchKpiSnapshot: Array<KpiSnapshotSearchHit>;
  searchLedgerAccount: Array<LedgerAccountSearchHit>;
  searchLotBatch: Array<LotBatchSearchHit>;
  searchMachineAsset: Array<MachineAssetSearchHit>;
  searchMaintenancePlan: Array<MaintenancePlanSearchHit>;
  searchMaintenanceTicket: Array<MaintenanceTicketSearchHit>;
  searchMaterialIssue: Array<MaterialIssueSearchHit>;
  searchNonConformance: Array<NonConformanceSearchHit>;
  searchOrganization: Array<OrganizationSearchHit>;
  searchPackSlip: Array<PackSlipSearchHit>;
  searchPayStub: Array<PayStubSearchHit>;
  searchPaymentAllocation: Array<PaymentAllocationSearchHit>;
  searchPaymentReceipt: Array<PaymentReceiptSearchHit>;
  searchPayrollRun: Array<PayrollRunSearchHit>;
  searchPickWave: Array<PickWaveSearchHit>;
  searchPriceList: Array<PriceListSearchHit>;
  searchProductionPlan: Array<ProductionPlanSearchHit>;
  searchProfitCenter: Array<ProfitCenterSearchHit>;
  searchPurchaseOrder: Array<PurchaseOrderSearchHit>;
  searchPurchaseOrderLine: Array<PurchaseOrderLineSearchHit>;
  searchPurchaseRequisition: Array<PurchaseRequisitionSearchHit>;
  searchQualityPlan: Array<QualityPlanSearchHit>;
  searchQuote: Array<QuoteSearchHit>;
  searchQuoteLine: Array<QuoteLineSearchHit>;
  searchReconciliation: Array<ReconciliationSearchHit>;
  searchRenewalNotice: Array<RenewalNoticeSearchHit>;
  searchReorderPolicy: Array<ReorderPolicySearchHit>;
  searchRequestForQuote: Array<RequestForQuoteSearchHit>;
  searchRoutingStep: Array<RoutingStepSearchHit>;
  searchSalesOrder: Array<SalesOrderSearchHit>;
  searchSalesOrderLine: Array<SalesOrderLineSearchHit>;
  searchSalesReturn: Array<SalesReturnSearchHit>;
  searchSalesTerritory: Array<SalesTerritorySearchHit>;
  searchScrapReport: Array<ScrapReportSearchHit>;
  searchSerialNumber: Array<SerialNumberSearchHit>;
  searchShiftSchedule: Array<ShiftScheduleSearchHit>;
  searchShipment: Array<ShipmentSearchHit>;
  searchShipmentParcel: Array<ShipmentParcelSearchHit>;
  searchShippingRate: Array<ShippingRateSearchHit>;
  searchShopFloorLog: Array<ShopFloorLogSearchHit>;
  searchSparePart: Array<SparePartSearchHit>;
  searchStockAdjustment: Array<StockAdjustmentSearchHit>;
  searchStockMovement: Array<StockMovementSearchHit>;
  searchStockReservation: Array<StockReservationSearchHit>;
  searchStorageBin: Array<StorageBinSearchHit>;
  searchSubscriptionContract: Array<SubscriptionContractSearchHit>;
  searchSubscriptionPlan: Array<SubscriptionPlanSearchHit>;
  searchSubsidiary: Array<SubsidiarySearchHit>;
  searchTaxCode: Array<TaxCodeSearchHit>;
  searchTaxReturn: Array<TaxReturnSearchHit>;
  searchTeam: Array<TeamSearchHit>;
  searchTimeEntry: Array<TimeEntrySearchHit>;
  searchTravelRequest: Array<TravelRequestSearchHit>;
  searchTrialBalance: Array<TrialBalanceSearchHit>;
  searchUnitOfMeasure: Array<UnitOfMeasureSearchHit>;
  searchUsageRecord: Array<UsageRecordSearchHit>;
  searchVendor: Array<VendorSearchHit>;
  searchVendorBid: Array<VendorBidSearchHit>;
  searchVendorBill: Array<VendorBillSearchHit>;
  searchVendorContact: Array<VendorContactSearchHit>;
  searchVendorPayment: Array<VendorPaymentSearchHit>;
  searchVendorRating: Array<VendorRatingSearchHit>;
  searchWarehouse: Array<WarehouseSearchHit>;
  searchWarehouseTransfer: Array<WarehouseTransferSearchHit>;
  searchWarehouseZone: Array<WarehouseZoneSearchHit>;
  searchWorkCenter: Array<WorkCenterSearchHit>;
  searchWorkOrder: Array<WorkOrderSearchHit>;
  searchWorkOrderTask: Array<WorkOrderTaskSearchHit>;
  searchYieldMetric: Array<YieldMetricSearchHit>;
  serialNumberPage: SerialNumberConnection;
  shiftSchedulePage: ShiftScheduleConnection;
  shipmentPage: ShipmentConnection;
  shipmentParcelPage: ShipmentParcelConnection;
  shippingRatePage: ShippingRateConnection;
  shopFloorLogPage: ShopFloorLogConnection;
  sparePartPage: SparePartConnection;
  stockAdjustmentPage: StockAdjustmentConnection;
  stockMovementPage: StockMovementConnection;
  stockReservationPage: StockReservationConnection;
  storageBinPage: StorageBinConnection;
  subscriptionContractPage: SubscriptionContractConnection;
  subscriptionPlanPage: SubscriptionPlanConnection;
  subsidiaryPage: SubsidiaryConnection;
  taxCodePage: TaxCodeConnection;
  taxReturnPage: TaxReturnConnection;
  teamPage: TeamConnection;
  timeEntryPage: TimeEntryConnection;
  travelRequestPage: TravelRequestConnection;
  trialBalancePage: TrialBalanceConnection;
  unitOfMeasurePage: UnitOfMeasureConnection;
  usageRecordPage: UsageRecordConnection;
  vendorBidPage: VendorBidConnection;
  vendorBillPage: VendorBillConnection;
  vendorContactPage: VendorContactConnection;
  vendorPage: VendorConnection;
  vendorPaymentPage: VendorPaymentConnection;
  vendorRatingPage: VendorRatingConnection;
  warehousePage: WarehouseConnection;
  warehouseTransferPage: WarehouseTransferConnection;
  warehouseZonePage: WarehouseZoneConnection;
  workCenterPage: WorkCenterConnection;
  workOrderPage: WorkOrderConnection;
  workOrderTaskPage: WorkOrderTaskConnection;
  yieldMetricPage: YieldMetricConnection;
};


export type QueryApprovalChainPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ApprovalChainFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAuditTrailPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AuditTrailFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBankAccountPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BankAccountFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBankStatementPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BankStatementFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBarcodeRecordPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BarcodeRecordFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBenefitPlanPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BenefitPlanFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBillOfMaterialsPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BillOfMaterialsFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBillingSchedulePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BillingScheduleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBomComponentPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BomComponentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBudgetAllocationPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BudgetAllocationFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBudgetPlanPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BudgetPlanFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBusinessUnitPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BusinessUnitFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCalibrationLogPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CalibrationLogFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCarrierPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CarrierFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCashFlowItemPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CashFlowItemFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCommissionRulePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CommissionRuleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryComplianceCertPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ComplianceCertFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryContractorPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ContractorFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCorrectiveActionPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CorrectiveActionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCostCenterPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CostCenterFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCreditLimitPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CreditLimitFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCreditMemoPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CreditMemoFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCurrencyRatePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CurrencyRateFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCustomerAccountPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CustomerAccountFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCustomerAddressPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CustomerAddressFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCustomerContactPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CustomerContactFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCustomsDeclarationPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CustomsDeclarationFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCycleCountPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CycleCountFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDebitMemoPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DebitMemoFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDeliveryRoutePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DeliveryRouteFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDepartmentPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DepartmentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDepreciationRulePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DepreciationRuleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDiscountRulePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DiscountRuleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDriverLogPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DriverLogFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDunningNoticePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DunningNoticeFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryEmployeePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<EmployeeFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryEquipmentMeterPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<EquipmentMeterFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryExpenseClaimPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ExpenseClaimFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryExpensePolicyPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ExpensePolicyFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryExpiryAlertPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ExpiryAlertFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFiscalPeriodPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FiscalPeriodFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFixedAssetPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FixedAssetFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFleetVehiclePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FleetVehicleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryForecastModelPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ForecastModelFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGoodsReceiptPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<GoodsReceiptFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryInspectionCheckPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<InspectionCheckFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryInventoryBalancePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<InventoryBalanceFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryInvoiceLinePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<InvoiceLineFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryInvoicePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<InvoiceFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryItemAttributePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ItemAttributeFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryItemCategoryPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ItemCategoryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryItemMasterPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ItemMasterFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryItemVariantPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ItemVariantFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryJournalEntryPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<JournalEntryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryJournalLinePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<JournalLineFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryKpiSnapshotPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<KpiSnapshotFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryLedgerAccountPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<LedgerAccountFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryLotBatchPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<LotBatchFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryMachineAssetPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<MachineAssetFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryMaintenancePlanPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<MaintenancePlanFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryMaintenanceTicketPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<MaintenanceTicketFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryMaterialIssuePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<MaterialIssueFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryNodeArgs = {
  id: Scalars['ID']['input'];
};


export type QueryNonConformancePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<NonConformanceFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryOrganizationPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<OrganizationFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPackSlipPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PackSlipFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPayStubPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PayStubFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPaymentAllocationPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PaymentAllocationFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPaymentReceiptPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PaymentReceiptFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPayrollRunPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PayrollRunFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPickWavePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PickWaveFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPriceListPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PriceListFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryProductionPlanPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ProductionPlanFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryProfitCenterPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ProfitCenterFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPurchaseOrderLinePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PurchaseOrderLineFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPurchaseOrderPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PurchaseOrderFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPurchaseRequisitionPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PurchaseRequisitionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryQualityPlanPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<QualityPlanFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryQuoteLinePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<QuoteLineFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryQuotePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<QuoteFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryReconciliationPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ReconciliationFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRenewalNoticePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RenewalNoticeFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryReorderPolicyPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ReorderPolicyFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRequestForQuotePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RequestForQuoteFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRoutingStepPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RoutingStepFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySalesOrderLinePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SalesOrderLineFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySalesOrderPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SalesOrderFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySalesReturnPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SalesReturnFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySalesTerritoryPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SalesTerritoryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryScrapReportPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ScrapReportFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySearchApprovalChainArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchAuditTrailArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchBankAccountArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchBankStatementArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchBarcodeRecordArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchBenefitPlanArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchBillOfMaterialsArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchBillingScheduleArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchBomComponentArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchBudgetAllocationArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchBudgetPlanArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchBusinessUnitArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCalibrationLogArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCarrierArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCashFlowItemArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCommissionRuleArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchComplianceCertArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchContractorArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCorrectiveActionArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCostCenterArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCreditLimitArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCreditMemoArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCurrencyRateArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCustomerAccountArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCustomerAddressArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCustomerContactArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCustomsDeclarationArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchCycleCountArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchDebitMemoArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchDeliveryRouteArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchDepartmentArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchDepreciationRuleArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchDiscountRuleArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchDriverLogArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchDunningNoticeArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchEmployeeArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchEquipmentMeterArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchExpenseClaimArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchExpensePolicyArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchExpiryAlertArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchFiscalPeriodArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchFixedAssetArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchFleetVehicleArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchForecastModelArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchGoodsReceiptArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchInspectionCheckArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchInventoryBalanceArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchInvoiceArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchInvoiceLineArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchItemAttributeArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchItemCategoryArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchItemMasterArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchItemVariantArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchJournalEntryArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchJournalLineArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchKpiSnapshotArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchLedgerAccountArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchLotBatchArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchMachineAssetArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchMaintenancePlanArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchMaintenanceTicketArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchMaterialIssueArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchNonConformanceArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchOrganizationArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchPackSlipArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchPayStubArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchPaymentAllocationArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchPaymentReceiptArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchPayrollRunArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchPickWaveArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchPriceListArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchProductionPlanArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchProfitCenterArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchPurchaseOrderArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchPurchaseOrderLineArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchPurchaseRequisitionArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchQualityPlanArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchQuoteArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchQuoteLineArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchReconciliationArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchRenewalNoticeArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchReorderPolicyArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchRequestForQuoteArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchRoutingStepArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchSalesOrderArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchSalesOrderLineArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchSalesReturnArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchSalesTerritoryArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchScrapReportArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchSerialNumberArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchShiftScheduleArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchShipmentArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchShipmentParcelArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchShippingRateArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchShopFloorLogArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchSparePartArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchStockAdjustmentArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchStockMovementArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchStockReservationArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchStorageBinArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchSubscriptionContractArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchSubscriptionPlanArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchSubsidiaryArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchTaxCodeArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchTaxReturnArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchTeamArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchTimeEntryArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchTravelRequestArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchTrialBalanceArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchUnitOfMeasureArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchUsageRecordArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchVendorArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchVendorBidArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchVendorBillArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchVendorContactArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchVendorPaymentArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchVendorRatingArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchWarehouseArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchWarehouseTransferArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchWarehouseZoneArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchWorkCenterArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchWorkOrderArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchWorkOrderTaskArgs = {
  text: Scalars['String']['input'];
};


export type QuerySearchYieldMetricArgs = {
  text: Scalars['String']['input'];
};


export type QuerySerialNumberPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SerialNumberFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryShiftSchedulePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ShiftScheduleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryShipmentPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ShipmentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryShipmentParcelPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ShipmentParcelFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryShippingRatePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ShippingRateFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryShopFloorLogPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ShopFloorLogFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySparePartPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SparePartFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryStockAdjustmentPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<StockAdjustmentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryStockMovementPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<StockMovementFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryStockReservationPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<StockReservationFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryStorageBinPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<StorageBinFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySubscriptionContractPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SubscriptionContractFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySubscriptionPlanPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SubscriptionPlanFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySubsidiaryPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SubsidiaryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTaxCodePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TaxCodeFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTaxReturnPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TaxReturnFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTeamPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TeamFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTimeEntryPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TimeEntryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTravelRequestPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TravelRequestFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTrialBalancePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TrialBalanceFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryUnitOfMeasurePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<UnitOfMeasureFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryUsageRecordPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<UsageRecordFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryVendorBidPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<VendorBidFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryVendorBillPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<VendorBillFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryVendorContactPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<VendorContactFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryVendorPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<VendorFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryVendorPaymentPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<VendorPaymentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryVendorRatingPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<VendorRatingFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWarehousePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WarehouseFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWarehouseTransferPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WarehouseTransferFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWarehouseZonePageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WarehouseZoneFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWorkCenterPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WorkCenterFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWorkOrderPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WorkOrderFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWorkOrderTaskPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WorkOrderTaskFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryYieldMetricPageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<YieldMetricFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type Quote = AuditableRecord & {
  __typename?: 'Quote';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<QuoteNote>;
  publicId: Scalars['UUID']['output'];
  quoteLine?: Maybe<QuoteLine>;
  status: QuoteStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type QuoteNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type QuoteConnection = {
  __typename?: 'QuoteConnection';
  edges: Array<QuoteEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type QuoteEdge = {
  __typename?: 'QuoteEdge';
  cursor: Scalars['String']['output'];
  node: Quote;
};

export type QuoteEvent = {
  __typename?: 'QuoteEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<QuoteStatus>;
  record: Quote;
};

export type QuoteFilter = {
  and?: InputMaybe<Array<QuoteFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<QuoteStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type QuoteLine = AuditableRecord & {
  __typename?: 'QuoteLine';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<QuoteLineNote>;
  publicId: Scalars['UUID']['output'];
  salesOrder?: Maybe<SalesOrder>;
  status: QuoteLineStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type QuoteLineNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type QuoteLineConnection = {
  __typename?: 'QuoteLineConnection';
  edges: Array<QuoteLineEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type QuoteLineEdge = {
  __typename?: 'QuoteLineEdge';
  cursor: Scalars['String']['output'];
  node: QuoteLine;
};

export type QuoteLineEvent = {
  __typename?: 'QuoteLineEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<QuoteLineStatus>;
  record: QuoteLine;
};

export type QuoteLineFilter = {
  and?: InputMaybe<Array<QuoteLineFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<QuoteLineStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type QuoteLineNote = {
  __typename?: 'QuoteLineNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: QuoteLine;
};

export type QuoteLineSearchHit = QuoteLine | QuoteLineNote;

export enum QuoteLineStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type QuoteNote = {
  __typename?: 'QuoteNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Quote;
};

export type QuoteSearchHit = Quote | QuoteNote;

export enum QuoteStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Reconciliation = AuditableRecord & {
  __typename?: 'Reconciliation';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ReconciliationNote>;
  publicId: Scalars['UUID']['output'];
  status: ReconciliationStatus;
  tags: Array<Scalars['String']['output']>;
  taxCode?: Maybe<TaxCode>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ReconciliationNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ReconciliationConnection = {
  __typename?: 'ReconciliationConnection';
  edges: Array<ReconciliationEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ReconciliationEdge = {
  __typename?: 'ReconciliationEdge';
  cursor: Scalars['String']['output'];
  node: Reconciliation;
};

export type ReconciliationEvent = {
  __typename?: 'ReconciliationEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ReconciliationStatus>;
  record: Reconciliation;
};

export type ReconciliationFilter = {
  and?: InputMaybe<Array<ReconciliationFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ReconciliationStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ReconciliationNote = {
  __typename?: 'ReconciliationNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Reconciliation;
};

export type ReconciliationSearchHit = Reconciliation | ReconciliationNote;

export enum ReconciliationStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type RenewalNotice = AuditableRecord & {
  __typename?: 'RenewalNotice';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  commissionRule?: Maybe<CommissionRule>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<RenewalNoticeNote>;
  publicId: Scalars['UUID']['output'];
  status: RenewalNoticeStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type RenewalNoticeNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RenewalNoticeConnection = {
  __typename?: 'RenewalNoticeConnection';
  edges: Array<RenewalNoticeEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RenewalNoticeEdge = {
  __typename?: 'RenewalNoticeEdge';
  cursor: Scalars['String']['output'];
  node: RenewalNotice;
};

export type RenewalNoticeEvent = {
  __typename?: 'RenewalNoticeEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<RenewalNoticeStatus>;
  record: RenewalNotice;
};

export type RenewalNoticeFilter = {
  and?: InputMaybe<Array<RenewalNoticeFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<RenewalNoticeStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RenewalNoticeNote = {
  __typename?: 'RenewalNoticeNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: RenewalNotice;
};

export type RenewalNoticeSearchHit = RenewalNotice | RenewalNoticeNote;

export enum RenewalNoticeStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ReorderPolicy = AuditableRecord & {
  __typename?: 'ReorderPolicy';
  amount: Scalars['Decimal']['output'];
  billOfMaterials?: Maybe<BillOfMaterials>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ReorderPolicyNote>;
  publicId: Scalars['UUID']['output'];
  status: ReorderPolicyStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ReorderPolicyNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ReorderPolicyConnection = {
  __typename?: 'ReorderPolicyConnection';
  edges: Array<ReorderPolicyEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ReorderPolicyEdge = {
  __typename?: 'ReorderPolicyEdge';
  cursor: Scalars['String']['output'];
  node: ReorderPolicy;
};

export type ReorderPolicyEvent = {
  __typename?: 'ReorderPolicyEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ReorderPolicyStatus>;
  record: ReorderPolicy;
};

export type ReorderPolicyFilter = {
  and?: InputMaybe<Array<ReorderPolicyFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ReorderPolicyStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ReorderPolicyNote = {
  __typename?: 'ReorderPolicyNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ReorderPolicy;
};

export type ReorderPolicySearchHit = ReorderPolicy | ReorderPolicyNote;

export enum ReorderPolicyStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type RequestForQuote = AuditableRecord & {
  __typename?: 'RequestForQuote';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<RequestForQuoteNote>;
  publicId: Scalars['UUID']['output'];
  status: RequestForQuoteStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  vendorBid?: Maybe<VendorBid>;
};


export type RequestForQuoteNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RequestForQuoteConnection = {
  __typename?: 'RequestForQuoteConnection';
  edges: Array<RequestForQuoteEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RequestForQuoteEdge = {
  __typename?: 'RequestForQuoteEdge';
  cursor: Scalars['String']['output'];
  node: RequestForQuote;
};

export type RequestForQuoteEvent = {
  __typename?: 'RequestForQuoteEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<RequestForQuoteStatus>;
  record: RequestForQuote;
};

export type RequestForQuoteFilter = {
  and?: InputMaybe<Array<RequestForQuoteFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<RequestForQuoteStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RequestForQuoteNote = {
  __typename?: 'RequestForQuoteNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: RequestForQuote;
};

export type RequestForQuoteSearchHit = RequestForQuote | RequestForQuoteNote;

export enum RequestForQuoteStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type RoutingStep = AuditableRecord & {
  __typename?: 'RoutingStep';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<RoutingStepNote>;
  productionPlan?: Maybe<ProductionPlan>;
  publicId: Scalars['UUID']['output'];
  status: RoutingStepStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type RoutingStepNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RoutingStepConnection = {
  __typename?: 'RoutingStepConnection';
  edges: Array<RoutingStepEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RoutingStepEdge = {
  __typename?: 'RoutingStepEdge';
  cursor: Scalars['String']['output'];
  node: RoutingStep;
};

export type RoutingStepEvent = {
  __typename?: 'RoutingStepEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<RoutingStepStatus>;
  record: RoutingStep;
};

export type RoutingStepFilter = {
  and?: InputMaybe<Array<RoutingStepFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<RoutingStepStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RoutingStepNote = {
  __typename?: 'RoutingStepNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: RoutingStep;
};

export type RoutingStepSearchHit = RoutingStep | RoutingStepNote;

export enum RoutingStepStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type SalesOrder = AuditableRecord & {
  __typename?: 'SalesOrder';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<SalesOrderNote>;
  publicId: Scalars['UUID']['output'];
  salesOrderLine?: Maybe<SalesOrderLine>;
  status: SalesOrderStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type SalesOrderNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SalesOrderConnection = {
  __typename?: 'SalesOrderConnection';
  edges: Array<SalesOrderEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SalesOrderEdge = {
  __typename?: 'SalesOrderEdge';
  cursor: Scalars['String']['output'];
  node: SalesOrder;
};

export type SalesOrderEvent = {
  __typename?: 'SalesOrderEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<SalesOrderStatus>;
  record: SalesOrder;
};

export type SalesOrderFilter = {
  and?: InputMaybe<Array<SalesOrderFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<SalesOrderStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SalesOrderLine = AuditableRecord & {
  __typename?: 'SalesOrderLine';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<SalesOrderLineNote>;
  publicId: Scalars['UUID']['output'];
  salesReturn?: Maybe<SalesReturn>;
  status: SalesOrderLineStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type SalesOrderLineNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SalesOrderLineConnection = {
  __typename?: 'SalesOrderLineConnection';
  edges: Array<SalesOrderLineEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SalesOrderLineEdge = {
  __typename?: 'SalesOrderLineEdge';
  cursor: Scalars['String']['output'];
  node: SalesOrderLine;
};

export type SalesOrderLineEvent = {
  __typename?: 'SalesOrderLineEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<SalesOrderLineStatus>;
  record: SalesOrderLine;
};

export type SalesOrderLineFilter = {
  and?: InputMaybe<Array<SalesOrderLineFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<SalesOrderLineStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SalesOrderLineNote = {
  __typename?: 'SalesOrderLineNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: SalesOrderLine;
};

export type SalesOrderLineSearchHit = SalesOrderLine | SalesOrderLineNote;

export enum SalesOrderLineStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type SalesOrderNote = {
  __typename?: 'SalesOrderNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: SalesOrder;
};

export type SalesOrderSearchHit = SalesOrder | SalesOrderNote;

export enum SalesOrderStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type SalesReturn = AuditableRecord & {
  __typename?: 'SalesReturn';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  creditMemo?: Maybe<CreditMemo>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<SalesReturnNote>;
  publicId: Scalars['UUID']['output'];
  status: SalesReturnStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type SalesReturnNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SalesReturnConnection = {
  __typename?: 'SalesReturnConnection';
  edges: Array<SalesReturnEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SalesReturnEdge = {
  __typename?: 'SalesReturnEdge';
  cursor: Scalars['String']['output'];
  node: SalesReturn;
};

export type SalesReturnEvent = {
  __typename?: 'SalesReturnEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<SalesReturnStatus>;
  record: SalesReturn;
};

export type SalesReturnFilter = {
  and?: InputMaybe<Array<SalesReturnFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<SalesReturnStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SalesReturnNote = {
  __typename?: 'SalesReturnNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: SalesReturn;
};

export type SalesReturnSearchHit = SalesReturn | SalesReturnNote;

export enum SalesReturnStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type SalesTerritory = AuditableRecord & {
  __typename?: 'SalesTerritory';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<SalesTerritoryNote>;
  publicId: Scalars['UUID']['output'];
  status: SalesTerritoryStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  vendor?: Maybe<Vendor>;
};


export type SalesTerritoryNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SalesTerritoryConnection = {
  __typename?: 'SalesTerritoryConnection';
  edges: Array<SalesTerritoryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SalesTerritoryEdge = {
  __typename?: 'SalesTerritoryEdge';
  cursor: Scalars['String']['output'];
  node: SalesTerritory;
};

export type SalesTerritoryEvent = {
  __typename?: 'SalesTerritoryEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<SalesTerritoryStatus>;
  record: SalesTerritory;
};

export type SalesTerritoryFilter = {
  and?: InputMaybe<Array<SalesTerritoryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<SalesTerritoryStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SalesTerritoryNote = {
  __typename?: 'SalesTerritoryNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: SalesTerritory;
};

export type SalesTerritorySearchHit = SalesTerritory | SalesTerritoryNote;

export enum SalesTerritoryStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ScrapReport = AuditableRecord & {
  __typename?: 'ScrapReport';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ScrapReportNote>;
  publicId: Scalars['UUID']['output'];
  status: ScrapReportStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  yieldMetric?: Maybe<YieldMetric>;
};


export type ScrapReportNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ScrapReportConnection = {
  __typename?: 'ScrapReportConnection';
  edges: Array<ScrapReportEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ScrapReportEdge = {
  __typename?: 'ScrapReportEdge';
  cursor: Scalars['String']['output'];
  node: ScrapReport;
};

export type ScrapReportEvent = {
  __typename?: 'ScrapReportEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ScrapReportStatus>;
  record: ScrapReport;
};

export type ScrapReportFilter = {
  and?: InputMaybe<Array<ScrapReportFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ScrapReportStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ScrapReportNote = {
  __typename?: 'ScrapReportNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ScrapReport;
};

export type ScrapReportSearchHit = ScrapReport | ScrapReportNote;

export enum ScrapReportStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type SerialNumber = AuditableRecord & {
  __typename?: 'SerialNumber';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  expiryAlert?: Maybe<ExpiryAlert>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<SerialNumberNote>;
  publicId: Scalars['UUID']['output'];
  status: SerialNumberStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type SerialNumberNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SerialNumberConnection = {
  __typename?: 'SerialNumberConnection';
  edges: Array<SerialNumberEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SerialNumberEdge = {
  __typename?: 'SerialNumberEdge';
  cursor: Scalars['String']['output'];
  node: SerialNumber;
};

export type SerialNumberEvent = {
  __typename?: 'SerialNumberEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<SerialNumberStatus>;
  record: SerialNumber;
};

export type SerialNumberFilter = {
  and?: InputMaybe<Array<SerialNumberFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<SerialNumberStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SerialNumberNote = {
  __typename?: 'SerialNumberNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: SerialNumber;
};

export type SerialNumberSearchHit = SerialNumber | SerialNumberNote;

export enum SerialNumberStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ShiftSchedule = AuditableRecord & {
  __typename?: 'ShiftSchedule';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ShiftScheduleNote>;
  publicId: Scalars['UUID']['output'];
  status: ShiftScheduleStatus;
  tags: Array<Scalars['String']['output']>;
  timeEntry?: Maybe<TimeEntry>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ShiftScheduleNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ShiftScheduleConnection = {
  __typename?: 'ShiftScheduleConnection';
  edges: Array<ShiftScheduleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ShiftScheduleEdge = {
  __typename?: 'ShiftScheduleEdge';
  cursor: Scalars['String']['output'];
  node: ShiftSchedule;
};

export type ShiftScheduleEvent = {
  __typename?: 'ShiftScheduleEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ShiftScheduleStatus>;
  record: ShiftSchedule;
};

export type ShiftScheduleFilter = {
  and?: InputMaybe<Array<ShiftScheduleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ShiftScheduleStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ShiftScheduleNote = {
  __typename?: 'ShiftScheduleNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ShiftSchedule;
};

export type ShiftScheduleSearchHit = ShiftSchedule | ShiftScheduleNote;

export enum ShiftScheduleStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Shipment = AuditableRecord & {
  __typename?: 'Shipment';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ShipmentNote>;
  publicId: Scalars['UUID']['output'];
  shipmentParcel?: Maybe<ShipmentParcel>;
  status: ShipmentStatus;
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
  previousStatus?: Maybe<ShipmentStatus>;
  record: Shipment;
};

export type ShipmentFilter = {
  and?: InputMaybe<Array<ShipmentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ShipmentStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ShipmentNote = {
  __typename?: 'ShipmentNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Shipment;
};

export type ShipmentParcel = AuditableRecord & {
  __typename?: 'ShipmentParcel';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ShipmentParcelNote>;
  pickWave?: Maybe<PickWave>;
  publicId: Scalars['UUID']['output'];
  status: ShipmentParcelStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ShipmentParcelNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ShipmentParcelConnection = {
  __typename?: 'ShipmentParcelConnection';
  edges: Array<ShipmentParcelEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ShipmentParcelEdge = {
  __typename?: 'ShipmentParcelEdge';
  cursor: Scalars['String']['output'];
  node: ShipmentParcel;
};

export type ShipmentParcelEvent = {
  __typename?: 'ShipmentParcelEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ShipmentParcelStatus>;
  record: ShipmentParcel;
};

export type ShipmentParcelFilter = {
  and?: InputMaybe<Array<ShipmentParcelFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ShipmentParcelStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ShipmentParcelNote = {
  __typename?: 'ShipmentParcelNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ShipmentParcel;
};

export type ShipmentParcelSearchHit = ShipmentParcel | ShipmentParcelNote;

export enum ShipmentParcelStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ShipmentSearchHit = Shipment | ShipmentNote;

export enum ShipmentStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ShippingRate = AuditableRecord & {
  __typename?: 'ShippingRate';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ShippingRateNote>;
  publicId: Scalars['UUID']['output'];
  shipment?: Maybe<Shipment>;
  status: ShippingRateStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ShippingRateNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ShippingRateConnection = {
  __typename?: 'ShippingRateConnection';
  edges: Array<ShippingRateEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ShippingRateEdge = {
  __typename?: 'ShippingRateEdge';
  cursor: Scalars['String']['output'];
  node: ShippingRate;
};

export type ShippingRateEvent = {
  __typename?: 'ShippingRateEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ShippingRateStatus>;
  record: ShippingRate;
};

export type ShippingRateFilter = {
  and?: InputMaybe<Array<ShippingRateFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ShippingRateStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ShippingRateNote = {
  __typename?: 'ShippingRateNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ShippingRate;
};

export type ShippingRateSearchHit = ShippingRate | ShippingRateNote;

export enum ShippingRateStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type ShopFloorLog = AuditableRecord & {
  __typename?: 'ShopFloorLog';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<ShopFloorLogNote>;
  publicId: Scalars['UUID']['output'];
  scrapReport?: Maybe<ScrapReport>;
  status: ShopFloorLogStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ShopFloorLogNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ShopFloorLogConnection = {
  __typename?: 'ShopFloorLogConnection';
  edges: Array<ShopFloorLogEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ShopFloorLogEdge = {
  __typename?: 'ShopFloorLogEdge';
  cursor: Scalars['String']['output'];
  node: ShopFloorLog;
};

export type ShopFloorLogEvent = {
  __typename?: 'ShopFloorLogEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<ShopFloorLogStatus>;
  record: ShopFloorLog;
};

export type ShopFloorLogFilter = {
  and?: InputMaybe<Array<ShopFloorLogFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<ShopFloorLogStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ShopFloorLogNote = {
  __typename?: 'ShopFloorLogNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: ShopFloorLog;
};

export type ShopFloorLogSearchHit = ShopFloorLog | ShopFloorLogNote;

export enum ShopFloorLogStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type SparePart = AuditableRecord & {
  __typename?: 'SparePart';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  equipmentMeter?: Maybe<EquipmentMeter>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<SparePartNote>;
  publicId: Scalars['UUID']['output'];
  status: SparePartStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type SparePartNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SparePartConnection = {
  __typename?: 'SparePartConnection';
  edges: Array<SparePartEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SparePartEdge = {
  __typename?: 'SparePartEdge';
  cursor: Scalars['String']['output'];
  node: SparePart;
};

export type SparePartEvent = {
  __typename?: 'SparePartEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<SparePartStatus>;
  record: SparePart;
};

export type SparePartFilter = {
  and?: InputMaybe<Array<SparePartFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<SparePartStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SparePartNote = {
  __typename?: 'SparePartNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: SparePart;
};

export type SparePartSearchHit = SparePart | SparePartNote;

export enum SparePartStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type StockAdjustment = AuditableRecord & {
  __typename?: 'StockAdjustment';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  lotBatch?: Maybe<LotBatch>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<StockAdjustmentNote>;
  publicId: Scalars['UUID']['output'];
  status: StockAdjustmentStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type StockAdjustmentNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type StockAdjustmentConnection = {
  __typename?: 'StockAdjustmentConnection';
  edges: Array<StockAdjustmentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type StockAdjustmentEdge = {
  __typename?: 'StockAdjustmentEdge';
  cursor: Scalars['String']['output'];
  node: StockAdjustment;
};

export type StockAdjustmentEvent = {
  __typename?: 'StockAdjustmentEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<StockAdjustmentStatus>;
  record: StockAdjustment;
};

export type StockAdjustmentFilter = {
  and?: InputMaybe<Array<StockAdjustmentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<StockAdjustmentStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type StockAdjustmentNote = {
  __typename?: 'StockAdjustmentNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: StockAdjustment;
};

export type StockAdjustmentSearchHit = StockAdjustment | StockAdjustmentNote;

export enum StockAdjustmentStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type StockMovement = AuditableRecord & {
  __typename?: 'StockMovement';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<StockMovementNote>;
  publicId: Scalars['UUID']['output'];
  status: StockMovementStatus;
  stockReservation?: Maybe<StockReservation>;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type StockMovementNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type StockMovementConnection = {
  __typename?: 'StockMovementConnection';
  edges: Array<StockMovementEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type StockMovementEdge = {
  __typename?: 'StockMovementEdge';
  cursor: Scalars['String']['output'];
  node: StockMovement;
};

export type StockMovementEvent = {
  __typename?: 'StockMovementEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<StockMovementStatus>;
  record: StockMovement;
};

export type StockMovementFilter = {
  and?: InputMaybe<Array<StockMovementFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<StockMovementStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type StockMovementNote = {
  __typename?: 'StockMovementNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: StockMovement;
};

export type StockMovementSearchHit = StockMovement | StockMovementNote;

export enum StockMovementStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type StockReservation = AuditableRecord & {
  __typename?: 'StockReservation';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  cycleCount?: Maybe<CycleCount>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<StockReservationNote>;
  publicId: Scalars['UUID']['output'];
  status: StockReservationStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type StockReservationNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type StockReservationConnection = {
  __typename?: 'StockReservationConnection';
  edges: Array<StockReservationEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type StockReservationEdge = {
  __typename?: 'StockReservationEdge';
  cursor: Scalars['String']['output'];
  node: StockReservation;
};

export type StockReservationEvent = {
  __typename?: 'StockReservationEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<StockReservationStatus>;
  record: StockReservation;
};

export type StockReservationFilter = {
  and?: InputMaybe<Array<StockReservationFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<StockReservationStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type StockReservationNote = {
  __typename?: 'StockReservationNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: StockReservation;
};

export type StockReservationSearchHit = StockReservation | StockReservationNote;

export enum StockReservationStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type StorageBin = AuditableRecord & {
  __typename?: 'StorageBin';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  inventoryBalance?: Maybe<InventoryBalance>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<StorageBinNote>;
  publicId: Scalars['UUID']['output'];
  status: StorageBinStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type StorageBinNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type StorageBinConnection = {
  __typename?: 'StorageBinConnection';
  edges: Array<StorageBinEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type StorageBinEdge = {
  __typename?: 'StorageBinEdge';
  cursor: Scalars['String']['output'];
  node: StorageBin;
};

export type StorageBinEvent = {
  __typename?: 'StorageBinEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<StorageBinStatus>;
  record: StorageBin;
};

export type StorageBinFilter = {
  and?: InputMaybe<Array<StorageBinFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<StorageBinStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type StorageBinNote = {
  __typename?: 'StorageBinNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: StorageBin;
};

export type StorageBinSearchHit = StorageBin | StorageBinNote;

export enum StorageBinStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Subscription = {
  __typename?: 'Subscription';
  watchApprovalChain: ApprovalChainEvent;
  watchAuditTrail: AuditTrailEvent;
  watchBankAccount: BankAccountEvent;
  watchBankStatement: BankStatementEvent;
  watchBarcodeRecord: BarcodeRecordEvent;
  watchBenefitPlan: BenefitPlanEvent;
  watchBillOfMaterials: BillOfMaterialsEvent;
  watchBillingSchedule: BillingScheduleEvent;
  watchBomComponent: BomComponentEvent;
  watchBudgetAllocation: BudgetAllocationEvent;
  watchBudgetPlan: BudgetPlanEvent;
  watchBusinessUnit: BusinessUnitEvent;
  watchCalibrationLog: CalibrationLogEvent;
  watchCarrier: CarrierEvent;
  watchCashFlowItem: CashFlowItemEvent;
  watchCommissionRule: CommissionRuleEvent;
  watchComplianceCert: ComplianceCertEvent;
  watchContractor: ContractorEvent;
  watchCorrectiveAction: CorrectiveActionEvent;
  watchCostCenter: CostCenterEvent;
  watchCreditLimit: CreditLimitEvent;
  watchCreditMemo: CreditMemoEvent;
  watchCurrencyRate: CurrencyRateEvent;
  watchCustomerAccount: CustomerAccountEvent;
  watchCustomerAddress: CustomerAddressEvent;
  watchCustomerContact: CustomerContactEvent;
  watchCustomsDeclaration: CustomsDeclarationEvent;
  watchCycleCount: CycleCountEvent;
  watchDebitMemo: DebitMemoEvent;
  watchDeliveryRoute: DeliveryRouteEvent;
  watchDepartment: DepartmentEvent;
  watchDepreciationRule: DepreciationRuleEvent;
  watchDiscountRule: DiscountRuleEvent;
  watchDriverLog: DriverLogEvent;
  watchDunningNotice: DunningNoticeEvent;
  watchEmployee: EmployeeEvent;
  watchEquipmentMeter: EquipmentMeterEvent;
  watchExpenseClaim: ExpenseClaimEvent;
  watchExpensePolicy: ExpensePolicyEvent;
  watchExpiryAlert: ExpiryAlertEvent;
  watchFiscalPeriod: FiscalPeriodEvent;
  watchFixedAsset: FixedAssetEvent;
  watchFleetVehicle: FleetVehicleEvent;
  watchForecastModel: ForecastModelEvent;
  watchGoodsReceipt: GoodsReceiptEvent;
  watchInspectionCheck: InspectionCheckEvent;
  watchInventoryBalance: InventoryBalanceEvent;
  watchInvoice: InvoiceEvent;
  watchInvoiceLine: InvoiceLineEvent;
  watchItemAttribute: ItemAttributeEvent;
  watchItemCategory: ItemCategoryEvent;
  watchItemMaster: ItemMasterEvent;
  watchItemVariant: ItemVariantEvent;
  watchJournalEntry: JournalEntryEvent;
  watchJournalLine: JournalLineEvent;
  watchKpiSnapshot: KpiSnapshotEvent;
  watchLedgerAccount: LedgerAccountEvent;
  watchLotBatch: LotBatchEvent;
  watchMachineAsset: MachineAssetEvent;
  watchMaintenancePlan: MaintenancePlanEvent;
  watchMaintenanceTicket: MaintenanceTicketEvent;
  watchMaterialIssue: MaterialIssueEvent;
  watchNonConformance: NonConformanceEvent;
  watchOrganization: OrganizationEvent;
  watchPackSlip: PackSlipEvent;
  watchPayStub: PayStubEvent;
  watchPaymentAllocation: PaymentAllocationEvent;
  watchPaymentReceipt: PaymentReceiptEvent;
  watchPayrollRun: PayrollRunEvent;
  watchPickWave: PickWaveEvent;
  watchPriceList: PriceListEvent;
  watchProductionPlan: ProductionPlanEvent;
  watchProfitCenter: ProfitCenterEvent;
  watchPurchaseOrder: PurchaseOrderEvent;
  watchPurchaseOrderLine: PurchaseOrderLineEvent;
  watchPurchaseRequisition: PurchaseRequisitionEvent;
  watchQualityPlan: QualityPlanEvent;
  watchQuote: QuoteEvent;
  watchQuoteLine: QuoteLineEvent;
  watchReconciliation: ReconciliationEvent;
  watchRenewalNotice: RenewalNoticeEvent;
  watchReorderPolicy: ReorderPolicyEvent;
  watchRequestForQuote: RequestForQuoteEvent;
  watchRoutingStep: RoutingStepEvent;
  watchSalesOrder: SalesOrderEvent;
  watchSalesOrderLine: SalesOrderLineEvent;
  watchSalesReturn: SalesReturnEvent;
  watchSalesTerritory: SalesTerritoryEvent;
  watchScrapReport: ScrapReportEvent;
  watchSerialNumber: SerialNumberEvent;
  watchShiftSchedule: ShiftScheduleEvent;
  watchShipment: ShipmentEvent;
  watchShipmentParcel: ShipmentParcelEvent;
  watchShippingRate: ShippingRateEvent;
  watchShopFloorLog: ShopFloorLogEvent;
  watchSparePart: SparePartEvent;
  watchStockAdjustment: StockAdjustmentEvent;
  watchStockMovement: StockMovementEvent;
  watchStockReservation: StockReservationEvent;
  watchStorageBin: StorageBinEvent;
  watchSubscriptionContract: SubscriptionContractEvent;
  watchSubscriptionPlan: SubscriptionPlanEvent;
  watchSubsidiary: SubsidiaryEvent;
  watchTaxCode: TaxCodeEvent;
  watchTaxReturn: TaxReturnEvent;
  watchTeam: TeamEvent;
  watchTimeEntry: TimeEntryEvent;
  watchTravelRequest: TravelRequestEvent;
  watchTrialBalance: TrialBalanceEvent;
  watchUnitOfMeasure: UnitOfMeasureEvent;
  watchUsageRecord: UsageRecordEvent;
  watchVendor: VendorEvent;
  watchVendorBid: VendorBidEvent;
  watchVendorBill: VendorBillEvent;
  watchVendorContact: VendorContactEvent;
  watchVendorPayment: VendorPaymentEvent;
  watchVendorRating: VendorRatingEvent;
  watchWarehouse: WarehouseEvent;
  watchWarehouseTransfer: WarehouseTransferEvent;
  watchWarehouseZone: WarehouseZoneEvent;
  watchWorkCenter: WorkCenterEvent;
  watchWorkOrder: WorkOrderEvent;
  watchWorkOrderTask: WorkOrderTaskEvent;
  watchYieldMetric: YieldMetricEvent;
};


export type SubscriptionWatchApprovalChainArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchAuditTrailArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchBankAccountArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchBankStatementArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchBarcodeRecordArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchBenefitPlanArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchBillOfMaterialsArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchBillingScheduleArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchBomComponentArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchBudgetAllocationArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchBudgetPlanArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchBusinessUnitArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCalibrationLogArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCarrierArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCashFlowItemArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCommissionRuleArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchComplianceCertArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchContractorArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCorrectiveActionArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCostCenterArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCreditLimitArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCreditMemoArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCurrencyRateArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCustomerAccountArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCustomerAddressArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCustomerContactArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCustomsDeclarationArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchCycleCountArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchDebitMemoArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchDeliveryRouteArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchDepartmentArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchDepreciationRuleArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchDiscountRuleArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchDriverLogArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchDunningNoticeArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchEmployeeArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchEquipmentMeterArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchExpenseClaimArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchExpensePolicyArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchExpiryAlertArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchFiscalPeriodArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchFixedAssetArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchFleetVehicleArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchForecastModelArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchGoodsReceiptArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchInspectionCheckArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchInventoryBalanceArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchInvoiceArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchInvoiceLineArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchItemAttributeArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchItemCategoryArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchItemMasterArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchItemVariantArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchJournalEntryArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchJournalLineArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchKpiSnapshotArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchLedgerAccountArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchLotBatchArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchMachineAssetArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchMaintenancePlanArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchMaintenanceTicketArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchMaterialIssueArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchNonConformanceArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchOrganizationArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchPackSlipArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchPayStubArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchPaymentAllocationArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchPaymentReceiptArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchPayrollRunArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchPickWaveArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchPriceListArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchProductionPlanArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchProfitCenterArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchPurchaseOrderArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchPurchaseOrderLineArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchPurchaseRequisitionArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchQualityPlanArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchQuoteArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchQuoteLineArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchReconciliationArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchRenewalNoticeArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchReorderPolicyArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchRequestForQuoteArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchRoutingStepArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchSalesOrderArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchSalesOrderLineArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchSalesReturnArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchSalesTerritoryArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchScrapReportArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchSerialNumberArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchShiftScheduleArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchShipmentArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchShipmentParcelArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchShippingRateArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchShopFloorLogArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchSparePartArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchStockAdjustmentArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchStockMovementArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchStockReservationArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchStorageBinArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchSubscriptionContractArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchSubscriptionPlanArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchSubsidiaryArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchTaxCodeArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchTaxReturnArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchTeamArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchTimeEntryArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchTravelRequestArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchTrialBalanceArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchUnitOfMeasureArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchUsageRecordArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchVendorArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchVendorBidArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchVendorBillArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchVendorContactArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchVendorPaymentArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchVendorRatingArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchWarehouseArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchWarehouseTransferArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchWarehouseZoneArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchWorkCenterArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchWorkOrderArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchWorkOrderTaskArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionWatchYieldMetricArgs = {
  ids: Array<Scalars['ID']['input']>;
};

export type SubscriptionContract = AuditableRecord & {
  __typename?: 'SubscriptionContract';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<SubscriptionContractNote>;
  publicId: Scalars['UUID']['output'];
  status: SubscriptionContractStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  usageRecord?: Maybe<UsageRecord>;
};


export type SubscriptionContractNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SubscriptionContractConnection = {
  __typename?: 'SubscriptionContractConnection';
  edges: Array<SubscriptionContractEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SubscriptionContractEdge = {
  __typename?: 'SubscriptionContractEdge';
  cursor: Scalars['String']['output'];
  node: SubscriptionContract;
};

export type SubscriptionContractEvent = {
  __typename?: 'SubscriptionContractEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<SubscriptionContractStatus>;
  record: SubscriptionContract;
};

export type SubscriptionContractFilter = {
  and?: InputMaybe<Array<SubscriptionContractFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<SubscriptionContractStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SubscriptionContractNote = {
  __typename?: 'SubscriptionContractNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: SubscriptionContract;
};

export type SubscriptionContractSearchHit = SubscriptionContract | SubscriptionContractNote;

export enum SubscriptionContractStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type SubscriptionPlan = AuditableRecord & {
  __typename?: 'SubscriptionPlan';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<SubscriptionPlanNote>;
  publicId: Scalars['UUID']['output'];
  status: SubscriptionPlanStatus;
  subscriptionContract?: Maybe<SubscriptionContract>;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type SubscriptionPlanNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SubscriptionPlanConnection = {
  __typename?: 'SubscriptionPlanConnection';
  edges: Array<SubscriptionPlanEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SubscriptionPlanEdge = {
  __typename?: 'SubscriptionPlanEdge';
  cursor: Scalars['String']['output'];
  node: SubscriptionPlan;
};

export type SubscriptionPlanEvent = {
  __typename?: 'SubscriptionPlanEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<SubscriptionPlanStatus>;
  record: SubscriptionPlan;
};

export type SubscriptionPlanFilter = {
  and?: InputMaybe<Array<SubscriptionPlanFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<SubscriptionPlanStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SubscriptionPlanNote = {
  __typename?: 'SubscriptionPlanNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: SubscriptionPlan;
};

export type SubscriptionPlanSearchHit = SubscriptionPlan | SubscriptionPlanNote;

export enum SubscriptionPlanStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Subsidiary = AuditableRecord & {
  __typename?: 'Subsidiary';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  costCenter?: Maybe<CostCenter>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<SubsidiaryNote>;
  publicId: Scalars['UUID']['output'];
  status: SubsidiaryStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type SubsidiaryNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SubsidiaryConnection = {
  __typename?: 'SubsidiaryConnection';
  edges: Array<SubsidiaryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SubsidiaryEdge = {
  __typename?: 'SubsidiaryEdge';
  cursor: Scalars['String']['output'];
  node: Subsidiary;
};

export type SubsidiaryEvent = {
  __typename?: 'SubsidiaryEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<SubsidiaryStatus>;
  record: Subsidiary;
};

export type SubsidiaryFilter = {
  and?: InputMaybe<Array<SubsidiaryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<SubsidiaryStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SubsidiaryNote = {
  __typename?: 'SubsidiaryNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Subsidiary;
};

export type SubsidiarySearchHit = Subsidiary | SubsidiaryNote;

export enum SubsidiaryStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type TaxCode = AuditableRecord & {
  __typename?: 'TaxCode';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<TaxCodeNote>;
  publicId: Scalars['UUID']['output'];
  status: TaxCodeStatus;
  tags: Array<Scalars['String']['output']>;
  taxReturn?: Maybe<TaxReturn>;
  updatedAt: Scalars['DateTime']['output'];
};


export type TaxCodeNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TaxCodeConnection = {
  __typename?: 'TaxCodeConnection';
  edges: Array<TaxCodeEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TaxCodeEdge = {
  __typename?: 'TaxCodeEdge';
  cursor: Scalars['String']['output'];
  node: TaxCode;
};

export type TaxCodeEvent = {
  __typename?: 'TaxCodeEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<TaxCodeStatus>;
  record: TaxCode;
};

export type TaxCodeFilter = {
  and?: InputMaybe<Array<TaxCodeFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<TaxCodeStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TaxCodeNote = {
  __typename?: 'TaxCodeNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: TaxCode;
};

export type TaxCodeSearchHit = TaxCode | TaxCodeNote;

export enum TaxCodeStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type TaxReturn = AuditableRecord & {
  __typename?: 'TaxReturn';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  currencyRate?: Maybe<CurrencyRate>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<TaxReturnNote>;
  publicId: Scalars['UUID']['output'];
  status: TaxReturnStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type TaxReturnNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TaxReturnConnection = {
  __typename?: 'TaxReturnConnection';
  edges: Array<TaxReturnEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TaxReturnEdge = {
  __typename?: 'TaxReturnEdge';
  cursor: Scalars['String']['output'];
  node: TaxReturn;
};

export type TaxReturnEvent = {
  __typename?: 'TaxReturnEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<TaxReturnStatus>;
  record: TaxReturn;
};

export type TaxReturnFilter = {
  and?: InputMaybe<Array<TaxReturnFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<TaxReturnStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TaxReturnNote = {
  __typename?: 'TaxReturnNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: TaxReturn;
};

export type TaxReturnSearchHit = TaxReturn | TaxReturnNote;

export enum TaxReturnStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Team = AuditableRecord & {
  __typename?: 'Team';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<TeamNote>;
  publicId: Scalars['UUID']['output'];
  shiftSchedule?: Maybe<ShiftSchedule>;
  status: TeamStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type TeamNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TeamConnection = {
  __typename?: 'TeamConnection';
  edges: Array<TeamEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TeamEdge = {
  __typename?: 'TeamEdge';
  cursor: Scalars['String']['output'];
  node: Team;
};

export type TeamEvent = {
  __typename?: 'TeamEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<TeamStatus>;
  record: Team;
};

export type TeamFilter = {
  and?: InputMaybe<Array<TeamFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<TeamStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TeamNote = {
  __typename?: 'TeamNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Team;
};

export type TeamSearchHit = Team | TeamNote;

export enum TeamStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type TimeEntry = AuditableRecord & {
  __typename?: 'TimeEntry';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<TimeEntryNote>;
  payrollRun?: Maybe<PayrollRun>;
  publicId: Scalars['UUID']['output'];
  status: TimeEntryStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type TimeEntryNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TimeEntryConnection = {
  __typename?: 'TimeEntryConnection';
  edges: Array<TimeEntryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TimeEntryEdge = {
  __typename?: 'TimeEntryEdge';
  cursor: Scalars['String']['output'];
  node: TimeEntry;
};

export type TimeEntryEvent = {
  __typename?: 'TimeEntryEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<TimeEntryStatus>;
  record: TimeEntry;
};

export type TimeEntryFilter = {
  and?: InputMaybe<Array<TimeEntryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<TimeEntryStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TimeEntryNote = {
  __typename?: 'TimeEntryNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: TimeEntry;
};

export type TimeEntrySearchHit = TimeEntry | TimeEntryNote;

export enum TimeEntryStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type TravelRequest = AuditableRecord & {
  __typename?: 'TravelRequest';
  amount: Scalars['Decimal']['output'];
  approvalChain?: Maybe<ApprovalChain>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<TravelRequestNote>;
  publicId: Scalars['UUID']['output'];
  status: TravelRequestStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type TravelRequestNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TravelRequestConnection = {
  __typename?: 'TravelRequestConnection';
  edges: Array<TravelRequestEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TravelRequestEdge = {
  __typename?: 'TravelRequestEdge';
  cursor: Scalars['String']['output'];
  node: TravelRequest;
};

export type TravelRequestEvent = {
  __typename?: 'TravelRequestEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<TravelRequestStatus>;
  record: TravelRequest;
};

export type TravelRequestFilter = {
  and?: InputMaybe<Array<TravelRequestFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<TravelRequestStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TravelRequestNote = {
  __typename?: 'TravelRequestNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: TravelRequest;
};

export type TravelRequestSearchHit = TravelRequest | TravelRequestNote;

export enum TravelRequestStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type TrialBalance = AuditableRecord & {
  __typename?: 'TrialBalance';
  amount: Scalars['Decimal']['output'];
  budgetPlan?: Maybe<BudgetPlan>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<TrialBalanceNote>;
  publicId: Scalars['UUID']['output'];
  status: TrialBalanceStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type TrialBalanceNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TrialBalanceConnection = {
  __typename?: 'TrialBalanceConnection';
  edges: Array<TrialBalanceEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TrialBalanceEdge = {
  __typename?: 'TrialBalanceEdge';
  cursor: Scalars['String']['output'];
  node: TrialBalance;
};

export type TrialBalanceEvent = {
  __typename?: 'TrialBalanceEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<TrialBalanceStatus>;
  record: TrialBalance;
};

export type TrialBalanceFilter = {
  and?: InputMaybe<Array<TrialBalanceFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<TrialBalanceStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TrialBalanceNote = {
  __typename?: 'TrialBalanceNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: TrialBalance;
};

export type TrialBalanceSearchHit = TrialBalance | TrialBalanceNote;

export enum TrialBalanceStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type UnitOfMeasure = AuditableRecord & {
  __typename?: 'UnitOfMeasure';
  amount: Scalars['Decimal']['output'];
  barcodeRecord?: Maybe<BarcodeRecord>;
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<UnitOfMeasureNote>;
  publicId: Scalars['UUID']['output'];
  status: UnitOfMeasureStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type UnitOfMeasureNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type UnitOfMeasureConnection = {
  __typename?: 'UnitOfMeasureConnection';
  edges: Array<UnitOfMeasureEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type UnitOfMeasureEdge = {
  __typename?: 'UnitOfMeasureEdge';
  cursor: Scalars['String']['output'];
  node: UnitOfMeasure;
};

export type UnitOfMeasureEvent = {
  __typename?: 'UnitOfMeasureEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<UnitOfMeasureStatus>;
  record: UnitOfMeasure;
};

export type UnitOfMeasureFilter = {
  and?: InputMaybe<Array<UnitOfMeasureFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<UnitOfMeasureStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type UnitOfMeasureNote = {
  __typename?: 'UnitOfMeasureNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: UnitOfMeasure;
};

export type UnitOfMeasureSearchHit = UnitOfMeasure | UnitOfMeasureNote;

export enum UnitOfMeasureStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type UsageRecord = AuditableRecord & {
  __typename?: 'UsageRecord';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<UsageRecordNote>;
  publicId: Scalars['UUID']['output'];
  renewalNotice?: Maybe<RenewalNotice>;
  status: UsageRecordStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type UsageRecordNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type UsageRecordConnection = {
  __typename?: 'UsageRecordConnection';
  edges: Array<UsageRecordEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type UsageRecordEdge = {
  __typename?: 'UsageRecordEdge';
  cursor: Scalars['String']['output'];
  node: UsageRecord;
};

export type UsageRecordEvent = {
  __typename?: 'UsageRecordEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<UsageRecordStatus>;
  record: UsageRecord;
};

export type UsageRecordFilter = {
  and?: InputMaybe<Array<UsageRecordFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<UsageRecordStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type UsageRecordNote = {
  __typename?: 'UsageRecordNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: UsageRecord;
};

export type UsageRecordSearchHit = UsageRecord | UsageRecordNote;

export enum UsageRecordStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Vendor = AuditableRecord & {
  __typename?: 'Vendor';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<VendorNote>;
  publicId: Scalars['UUID']['output'];
  status: VendorStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  vendorContact?: Maybe<VendorContact>;
};


export type VendorNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type VendorBid = AuditableRecord & {
  __typename?: 'VendorBid';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<VendorBidNote>;
  publicId: Scalars['UUID']['output'];
  purchaseOrder?: Maybe<PurchaseOrder>;
  status: VendorBidStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type VendorBidNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type VendorBidConnection = {
  __typename?: 'VendorBidConnection';
  edges: Array<VendorBidEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type VendorBidEdge = {
  __typename?: 'VendorBidEdge';
  cursor: Scalars['String']['output'];
  node: VendorBid;
};

export type VendorBidEvent = {
  __typename?: 'VendorBidEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<VendorBidStatus>;
  record: VendorBid;
};

export type VendorBidFilter = {
  and?: InputMaybe<Array<VendorBidFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<VendorBidStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type VendorBidNote = {
  __typename?: 'VendorBidNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: VendorBid;
};

export type VendorBidSearchHit = VendorBid | VendorBidNote;

export enum VendorBidStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type VendorBill = AuditableRecord & {
  __typename?: 'VendorBill';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<VendorBillNote>;
  publicId: Scalars['UUID']['output'];
  status: VendorBillStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  vendorPayment?: Maybe<VendorPayment>;
};


export type VendorBillNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type VendorBillConnection = {
  __typename?: 'VendorBillConnection';
  edges: Array<VendorBillEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type VendorBillEdge = {
  __typename?: 'VendorBillEdge';
  cursor: Scalars['String']['output'];
  node: VendorBill;
};

export type VendorBillEvent = {
  __typename?: 'VendorBillEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<VendorBillStatus>;
  record: VendorBill;
};

export type VendorBillFilter = {
  and?: InputMaybe<Array<VendorBillFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<VendorBillStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type VendorBillNote = {
  __typename?: 'VendorBillNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: VendorBill;
};

export type VendorBillSearchHit = VendorBill | VendorBillNote;

export enum VendorBillStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type VendorConnection = {
  __typename?: 'VendorConnection';
  edges: Array<VendorEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type VendorContact = AuditableRecord & {
  __typename?: 'VendorContact';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<VendorContactNote>;
  publicId: Scalars['UUID']['output'];
  status: VendorContactStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  vendorRating?: Maybe<VendorRating>;
};


export type VendorContactNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type VendorContactConnection = {
  __typename?: 'VendorContactConnection';
  edges: Array<VendorContactEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type VendorContactEdge = {
  __typename?: 'VendorContactEdge';
  cursor: Scalars['String']['output'];
  node: VendorContact;
};

export type VendorContactEvent = {
  __typename?: 'VendorContactEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<VendorContactStatus>;
  record: VendorContact;
};

export type VendorContactFilter = {
  and?: InputMaybe<Array<VendorContactFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<VendorContactStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type VendorContactNote = {
  __typename?: 'VendorContactNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: VendorContact;
};

export type VendorContactSearchHit = VendorContact | VendorContactNote;

export enum VendorContactStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type VendorEdge = {
  __typename?: 'VendorEdge';
  cursor: Scalars['String']['output'];
  node: Vendor;
};

export type VendorEvent = {
  __typename?: 'VendorEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<VendorStatus>;
  record: Vendor;
};

export type VendorFilter = {
  and?: InputMaybe<Array<VendorFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<VendorStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type VendorNote = {
  __typename?: 'VendorNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: Vendor;
};

export type VendorPayment = AuditableRecord & {
  __typename?: 'VendorPayment';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  debitMemo?: Maybe<DebitMemo>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<VendorPaymentNote>;
  publicId: Scalars['UUID']['output'];
  status: VendorPaymentStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type VendorPaymentNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type VendorPaymentConnection = {
  __typename?: 'VendorPaymentConnection';
  edges: Array<VendorPaymentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type VendorPaymentEdge = {
  __typename?: 'VendorPaymentEdge';
  cursor: Scalars['String']['output'];
  node: VendorPayment;
};

export type VendorPaymentEvent = {
  __typename?: 'VendorPaymentEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<VendorPaymentStatus>;
  record: VendorPayment;
};

export type VendorPaymentFilter = {
  and?: InputMaybe<Array<VendorPaymentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<VendorPaymentStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type VendorPaymentNote = {
  __typename?: 'VendorPaymentNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: VendorPayment;
};

export type VendorPaymentSearchHit = VendorPayment | VendorPaymentNote;

export enum VendorPaymentStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type VendorRating = AuditableRecord & {
  __typename?: 'VendorRating';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<VendorRatingNote>;
  publicId: Scalars['UUID']['output'];
  purchaseRequisition?: Maybe<PurchaseRequisition>;
  status: VendorRatingStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type VendorRatingNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type VendorRatingConnection = {
  __typename?: 'VendorRatingConnection';
  edges: Array<VendorRatingEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type VendorRatingEdge = {
  __typename?: 'VendorRatingEdge';
  cursor: Scalars['String']['output'];
  node: VendorRating;
};

export type VendorRatingEvent = {
  __typename?: 'VendorRatingEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<VendorRatingStatus>;
  record: VendorRating;
};

export type VendorRatingFilter = {
  and?: InputMaybe<Array<VendorRatingFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<VendorRatingStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type VendorRatingNote = {
  __typename?: 'VendorRatingNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: VendorRating;
};

export type VendorRatingSearchHit = VendorRating | VendorRatingNote;

export enum VendorRatingStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type VendorSearchHit = Vendor | VendorNote;

export enum VendorStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type Warehouse = AuditableRecord & {
  __typename?: 'Warehouse';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<WarehouseNote>;
  publicId: Scalars['UUID']['output'];
  status: WarehouseStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  warehouseZone?: Maybe<WarehouseZone>;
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
  previousStatus?: Maybe<WarehouseStatus>;
  record: Warehouse;
};

export type WarehouseFilter = {
  and?: InputMaybe<Array<WarehouseFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<WarehouseStatus>>;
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

export enum WarehouseStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type WarehouseTransfer = AuditableRecord & {
  __typename?: 'WarehouseTransfer';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  kpiSnapshot?: Maybe<KpiSnapshot>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<WarehouseTransferNote>;
  publicId: Scalars['UUID']['output'];
  status: WarehouseTransferStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type WarehouseTransferNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type WarehouseTransferConnection = {
  __typename?: 'WarehouseTransferConnection';
  edges: Array<WarehouseTransferEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type WarehouseTransferEdge = {
  __typename?: 'WarehouseTransferEdge';
  cursor: Scalars['String']['output'];
  node: WarehouseTransfer;
};

export type WarehouseTransferEvent = {
  __typename?: 'WarehouseTransferEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<WarehouseTransferStatus>;
  record: WarehouseTransfer;
};

export type WarehouseTransferFilter = {
  and?: InputMaybe<Array<WarehouseTransferFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<WarehouseTransferStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type WarehouseTransferNote = {
  __typename?: 'WarehouseTransferNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: WarehouseTransfer;
};

export type WarehouseTransferSearchHit = WarehouseTransfer | WarehouseTransferNote;

export enum WarehouseTransferStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type WarehouseZone = AuditableRecord & {
  __typename?: 'WarehouseZone';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<WarehouseZoneNote>;
  publicId: Scalars['UUID']['output'];
  status: WarehouseZoneStatus;
  storageBin?: Maybe<StorageBin>;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type WarehouseZoneNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type WarehouseZoneConnection = {
  __typename?: 'WarehouseZoneConnection';
  edges: Array<WarehouseZoneEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type WarehouseZoneEdge = {
  __typename?: 'WarehouseZoneEdge';
  cursor: Scalars['String']['output'];
  node: WarehouseZone;
};

export type WarehouseZoneEvent = {
  __typename?: 'WarehouseZoneEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<WarehouseZoneStatus>;
  record: WarehouseZone;
};

export type WarehouseZoneFilter = {
  and?: InputMaybe<Array<WarehouseZoneFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<WarehouseZoneStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type WarehouseZoneNote = {
  __typename?: 'WarehouseZoneNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: WarehouseZone;
};

export type WarehouseZoneSearchHit = WarehouseZone | WarehouseZoneNote;

export enum WarehouseZoneStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type WorkCenter = AuditableRecord & {
  __typename?: 'WorkCenter';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  machineAsset?: Maybe<MachineAsset>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<WorkCenterNote>;
  publicId: Scalars['UUID']['output'];
  status: WorkCenterStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type WorkCenterNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type WorkCenterConnection = {
  __typename?: 'WorkCenterConnection';
  edges: Array<WorkCenterEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type WorkCenterEdge = {
  __typename?: 'WorkCenterEdge';
  cursor: Scalars['String']['output'];
  node: WorkCenter;
};

export type WorkCenterEvent = {
  __typename?: 'WorkCenterEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<WorkCenterStatus>;
  record: WorkCenter;
};

export type WorkCenterFilter = {
  and?: InputMaybe<Array<WorkCenterFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<WorkCenterStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type WorkCenterNote = {
  __typename?: 'WorkCenterNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: WorkCenter;
};

export type WorkCenterSearchHit = WorkCenter | WorkCenterNote;

export enum WorkCenterStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type WorkOrder = AuditableRecord & {
  __typename?: 'WorkOrder';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<WorkOrderNote>;
  publicId: Scalars['UUID']['output'];
  status: WorkOrderStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  workOrderTask?: Maybe<WorkOrderTask>;
};


export type WorkOrderNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type WorkOrderConnection = {
  __typename?: 'WorkOrderConnection';
  edges: Array<WorkOrderEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type WorkOrderEdge = {
  __typename?: 'WorkOrderEdge';
  cursor: Scalars['String']['output'];
  node: WorkOrder;
};

export type WorkOrderEvent = {
  __typename?: 'WorkOrderEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<WorkOrderStatus>;
  record: WorkOrder;
};

export type WorkOrderFilter = {
  and?: InputMaybe<Array<WorkOrderFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<WorkOrderStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type WorkOrderNote = {
  __typename?: 'WorkOrderNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: WorkOrder;
};

export type WorkOrderSearchHit = WorkOrder | WorkOrderNote;

export enum WorkOrderStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type WorkOrderTask = AuditableRecord & {
  __typename?: 'WorkOrderTask';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  materialIssue?: Maybe<MaterialIssue>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<WorkOrderTaskNote>;
  publicId: Scalars['UUID']['output'];
  status: WorkOrderTaskStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type WorkOrderTaskNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type WorkOrderTaskConnection = {
  __typename?: 'WorkOrderTaskConnection';
  edges: Array<WorkOrderTaskEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type WorkOrderTaskEdge = {
  __typename?: 'WorkOrderTaskEdge';
  cursor: Scalars['String']['output'];
  node: WorkOrderTask;
};

export type WorkOrderTaskEvent = {
  __typename?: 'WorkOrderTaskEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<WorkOrderTaskStatus>;
  record: WorkOrderTask;
};

export type WorkOrderTaskFilter = {
  and?: InputMaybe<Array<WorkOrderTaskFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<WorkOrderTaskStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type WorkOrderTaskNote = {
  __typename?: 'WorkOrderTaskNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: WorkOrderTask;
};

export type WorkOrderTaskSearchHit = WorkOrderTask | WorkOrderTaskNote;

export enum WorkOrderTaskStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}

export type YieldMetric = AuditableRecord & {
  __typename?: 'YieldMetric';
  amount: Scalars['Decimal']['output'];
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  notes: Array<YieldMetricNote>;
  publicId: Scalars['UUID']['output'];
  qualityPlan?: Maybe<QualityPlan>;
  status: YieldMetricStatus;
  tags: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type YieldMetricNotesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type YieldMetricConnection = {
  __typename?: 'YieldMetricConnection';
  edges: Array<YieldMetricEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type YieldMetricEdge = {
  __typename?: 'YieldMetricEdge';
  cursor: Scalars['String']['output'];
  node: YieldMetric;
};

export type YieldMetricEvent = {
  __typename?: 'YieldMetricEvent';
  occurredAt: Scalars['DateTime']['output'];
  previousStatus?: Maybe<YieldMetricStatus>;
  record: YieldMetric;
};

export type YieldMetricFilter = {
  and?: InputMaybe<Array<YieldMetricFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  statuses?: InputMaybe<Array<YieldMetricStatus>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type YieldMetricNote = {
  __typename?: 'YieldMetricNote';
  body: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  subject: YieldMetric;
};

export type YieldMetricSearchHit = YieldMetric | YieldMetricNote;

export enum YieldMetricStatus {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Pending = 'PENDING'
}
