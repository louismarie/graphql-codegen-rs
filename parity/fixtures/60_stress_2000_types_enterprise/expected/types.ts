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

export type AccessGrant = EnterpriseEntity & {
  __typename?: 'AccessGrant';
  code: Scalars['String']['output'];
  entries: Array<AccessGrantEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  sessionToken?: Maybe<SessionToken>;
  state: AccessGrantState;
  updatedAt: Scalars['DateTime']['output'];
};


export type AccessGrantEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type AccessGrantChangeEvent = {
  __typename?: 'AccessGrantChangeEvent';
  entity: AccessGrant;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<AccessGrantState>;
};

export type AccessGrantConnection = {
  __typename?: 'AccessGrantConnection';
  edges: Array<AccessGrantEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type AccessGrantEdge = {
  __typename?: 'AccessGrantEdge';
  cursor: Scalars['String']['output'];
  node: AccessGrant;
};

export type AccessGrantEntry = {
  __typename?: 'AccessGrantEntry';
  id: Scalars['ID']['output'];
  owner: AccessGrant;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type AccessGrantFilter = {
  and?: InputMaybe<Array<AccessGrantFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<AccessGrantState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type AccessGrantMatch = AccessGrant | AccessGrantEntry;

export enum AccessGrantState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type AccountCode = EnterpriseEntity & {
  __typename?: 'AccountCode';
  code: Scalars['String']['output'];
  entries: Array<AccountCodeEntry>;
  id: Scalars['ID']['output'];
  journalBatch?: Maybe<JournalBatch>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: AccountCodeState;
  updatedAt: Scalars['DateTime']['output'];
};


export type AccountCodeEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type AccountCodeChangeEvent = {
  __typename?: 'AccountCodeChangeEvent';
  entity: AccountCode;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<AccountCodeState>;
};

export type AccountCodeConnection = {
  __typename?: 'AccountCodeConnection';
  edges: Array<AccountCodeEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type AccountCodeEdge = {
  __typename?: 'AccountCodeEdge';
  cursor: Scalars['String']['output'];
  node: AccountCode;
};

export type AccountCodeEntry = {
  __typename?: 'AccountCodeEntry';
  id: Scalars['ID']['output'];
  owner: AccountCode;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type AccountCodeFilter = {
  and?: InputMaybe<Array<AccountCodeFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<AccountCodeState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type AccountCodeMatch = AccountCode | AccountCodeEntry;

export enum AccountCodeState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type AccountProfile = EnterpriseEntity & {
  __typename?: 'AccountProfile';
  code: Scalars['String']['output'];
  contactPerson?: Maybe<ContactPerson>;
  entries: Array<AccountProfileEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: AccountProfileState;
  updatedAt: Scalars['DateTime']['output'];
};


export type AccountProfileEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type AccountProfileChangeEvent = {
  __typename?: 'AccountProfileChangeEvent';
  entity: AccountProfile;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<AccountProfileState>;
};

export type AccountProfileConnection = {
  __typename?: 'AccountProfileConnection';
  edges: Array<AccountProfileEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type AccountProfileEdge = {
  __typename?: 'AccountProfileEdge';
  cursor: Scalars['String']['output'];
  node: AccountProfile;
};

export type AccountProfileEntry = {
  __typename?: 'AccountProfileEntry';
  id: Scalars['ID']['output'];
  owner: AccountProfile;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type AccountProfileFilter = {
  and?: InputMaybe<Array<AccountProfileFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<AccountProfileState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type AccountProfileMatch = AccountProfile | AccountProfileEntry;

export enum AccountProfileState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type AlertIncident = EnterpriseEntity & {
  __typename?: 'AlertIncident';
  code: Scalars['String']['output'];
  entries: Array<AlertIncidentEntry>;
  escalationPolicy?: Maybe<EscalationPolicy>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: AlertIncidentState;
  updatedAt: Scalars['DateTime']['output'];
};


export type AlertIncidentEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type AlertIncidentChangeEvent = {
  __typename?: 'AlertIncidentChangeEvent';
  entity: AlertIncident;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<AlertIncidentState>;
};

export type AlertIncidentConnection = {
  __typename?: 'AlertIncidentConnection';
  edges: Array<AlertIncidentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type AlertIncidentEdge = {
  __typename?: 'AlertIncidentEdge';
  cursor: Scalars['String']['output'];
  node: AlertIncident;
};

export type AlertIncidentEntry = {
  __typename?: 'AlertIncidentEntry';
  id: Scalars['ID']['output'];
  owner: AlertIncident;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type AlertIncidentFilter = {
  and?: InputMaybe<Array<AlertIncidentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<AlertIncidentState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type AlertIncidentMatch = AlertIncident | AlertIncidentEntry;

export enum AlertIncidentState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type AlertRule = EnterpriseEntity & {
  __typename?: 'AlertRule';
  alertIncident?: Maybe<AlertIncident>;
  code: Scalars['String']['output'];
  entries: Array<AlertRuleEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: AlertRuleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type AlertRuleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type AlertRuleChangeEvent = {
  __typename?: 'AlertRuleChangeEvent';
  entity: AlertRule;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<AlertRuleState>;
};

export type AlertRuleConnection = {
  __typename?: 'AlertRuleConnection';
  edges: Array<AlertRuleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type AlertRuleEdge = {
  __typename?: 'AlertRuleEdge';
  cursor: Scalars['String']['output'];
  node: AlertRule;
};

export type AlertRuleEntry = {
  __typename?: 'AlertRuleEntry';
  id: Scalars['ID']['output'];
  owner: AlertRule;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type AlertRuleFilter = {
  and?: InputMaybe<Array<AlertRuleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<AlertRuleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type AlertRuleMatch = AlertRule | AlertRuleEntry;

export enum AlertRuleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type AmortizationEntry = EnterpriseEntity & {
  __typename?: 'AmortizationEntry';
  code: Scalars['String']['output'];
  costAllocation?: Maybe<CostAllocation>;
  entries: Array<AmortizationEntryEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: AmortizationEntryState;
  updatedAt: Scalars['DateTime']['output'];
};


export type AmortizationEntryEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type AmortizationEntryChangeEvent = {
  __typename?: 'AmortizationEntryChangeEvent';
  entity: AmortizationEntry;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<AmortizationEntryState>;
};

export type AmortizationEntryConnection = {
  __typename?: 'AmortizationEntryConnection';
  edges: Array<AmortizationEntryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type AmortizationEntryEdge = {
  __typename?: 'AmortizationEntryEdge';
  cursor: Scalars['String']['output'];
  node: AmortizationEntry;
};

export type AmortizationEntryEntry = {
  __typename?: 'AmortizationEntryEntry';
  id: Scalars['ID']['output'];
  owner: AmortizationEntry;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type AmortizationEntryFilter = {
  and?: InputMaybe<Array<AmortizationEntryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<AmortizationEntryState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type AmortizationEntryMatch = AmortizationEntry | AmortizationEntryEntry;

export enum AmortizationEntryState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type AnnouncementPost = EnterpriseEntity & {
  __typename?: 'AnnouncementPost';
  changelogEntry?: Maybe<ChangelogEntry>;
  code: Scalars['String']['output'];
  entries: Array<AnnouncementPostEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: AnnouncementPostState;
  updatedAt: Scalars['DateTime']['output'];
};


export type AnnouncementPostEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type AnnouncementPostChangeEvent = {
  __typename?: 'AnnouncementPostChangeEvent';
  entity: AnnouncementPost;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<AnnouncementPostState>;
};

export type AnnouncementPostConnection = {
  __typename?: 'AnnouncementPostConnection';
  edges: Array<AnnouncementPostEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type AnnouncementPostEdge = {
  __typename?: 'AnnouncementPostEdge';
  cursor: Scalars['String']['output'];
  node: AnnouncementPost;
};

export type AnnouncementPostEntry = {
  __typename?: 'AnnouncementPostEntry';
  id: Scalars['ID']['output'];
  owner: AnnouncementPost;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type AnnouncementPostFilter = {
  and?: InputMaybe<Array<AnnouncementPostFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<AnnouncementPostState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type AnnouncementPostMatch = AnnouncementPost | AnnouncementPostEntry;

export enum AnnouncementPostState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type AnomalySignal = EnterpriseEntity & {
  __typename?: 'AnomalySignal';
  catalogAsset?: Maybe<CatalogAsset>;
  code: Scalars['String']['output'];
  entries: Array<AnomalySignalEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: AnomalySignalState;
  updatedAt: Scalars['DateTime']['output'];
};


export type AnomalySignalEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type AnomalySignalChangeEvent = {
  __typename?: 'AnomalySignalChangeEvent';
  entity: AnomalySignal;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<AnomalySignalState>;
};

export type AnomalySignalConnection = {
  __typename?: 'AnomalySignalConnection';
  edges: Array<AnomalySignalEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type AnomalySignalEdge = {
  __typename?: 'AnomalySignalEdge';
  cursor: Scalars['String']['output'];
  node: AnomalySignal;
};

export type AnomalySignalEntry = {
  __typename?: 'AnomalySignalEntry';
  id: Scalars['ID']['output'];
  owner: AnomalySignal;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type AnomalySignalFilter = {
  and?: InputMaybe<Array<AnomalySignalFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<AnomalySignalState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type AnomalySignalMatch = AnomalySignal | AnomalySignalEntry;

export enum AnomalySignalState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ApiKey = EnterpriseEntity & {
  __typename?: 'ApiKey';
  code: Scalars['String']['output'];
  entries: Array<ApiKeyEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ApiKeyState;
  updatedAt: Scalars['DateTime']['output'];
  webhookEndpoint?: Maybe<WebhookEndpoint>;
};


export type ApiKeyEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ApiKeyChangeEvent = {
  __typename?: 'ApiKeyChangeEvent';
  entity: ApiKey;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ApiKeyState>;
};

export type ApiKeyConnection = {
  __typename?: 'ApiKeyConnection';
  edges: Array<ApiKeyEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ApiKeyEdge = {
  __typename?: 'ApiKeyEdge';
  cursor: Scalars['String']['output'];
  node: ApiKey;
};

export type ApiKeyEntry = {
  __typename?: 'ApiKeyEntry';
  id: Scalars['ID']['output'];
  owner: ApiKey;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ApiKeyFilter = {
  and?: InputMaybe<Array<ApiKeyFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ApiKeyState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ApiKeyMatch = ApiKey | ApiKeyEntry;

export enum ApiKeyState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ApprovalRequest = EnterpriseEntity & {
  __typename?: 'ApprovalRequest';
  code: Scalars['String']['output'];
  entries: Array<ApprovalRequestEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  reviewChecklist?: Maybe<ReviewChecklist>;
  score: Scalars['Decimal']['output'];
  state: ApprovalRequestState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ApprovalRequestEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ApprovalRequestChangeEvent = {
  __typename?: 'ApprovalRequestChangeEvent';
  entity: ApprovalRequest;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ApprovalRequestState>;
};

export type ApprovalRequestConnection = {
  __typename?: 'ApprovalRequestConnection';
  edges: Array<ApprovalRequestEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ApprovalRequestEdge = {
  __typename?: 'ApprovalRequestEdge';
  cursor: Scalars['String']['output'];
  node: ApprovalRequest;
};

export type ApprovalRequestEntry = {
  __typename?: 'ApprovalRequestEntry';
  id: Scalars['ID']['output'];
  owner: ApprovalRequest;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ApprovalRequestFilter = {
  and?: InputMaybe<Array<ApprovalRequestFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ApprovalRequestState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ApprovalRequestMatch = ApprovalRequest | ApprovalRequestEntry;

export enum ApprovalRequestState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ArticleRevision = EnterpriseEntity & {
  __typename?: 'ArticleRevision';
  code: Scalars['String']['output'];
  entries: Array<ArticleRevisionEntry>;
  feedbackEntry?: Maybe<FeedbackEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ArticleRevisionState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ArticleRevisionEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ArticleRevisionChangeEvent = {
  __typename?: 'ArticleRevisionChangeEvent';
  entity: ArticleRevision;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ArticleRevisionState>;
};

export type ArticleRevisionConnection = {
  __typename?: 'ArticleRevisionConnection';
  edges: Array<ArticleRevisionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ArticleRevisionEdge = {
  __typename?: 'ArticleRevisionEdge';
  cursor: Scalars['String']['output'];
  node: ArticleRevision;
};

export type ArticleRevisionEntry = {
  __typename?: 'ArticleRevisionEntry';
  id: Scalars['ID']['output'];
  owner: ArticleRevision;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ArticleRevisionFilter = {
  and?: InputMaybe<Array<ArticleRevisionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ArticleRevisionState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ArticleRevisionMatch = ArticleRevision | ArticleRevisionEntry;

export enum ArticleRevisionState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ArtifactBuild = EnterpriseEntity & {
  __typename?: 'ArtifactBuild';
  code: Scalars['String']['output'];
  containerImage?: Maybe<ContainerImage>;
  entries: Array<ArtifactBuildEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ArtifactBuildState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ArtifactBuildEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ArtifactBuildChangeEvent = {
  __typename?: 'ArtifactBuildChangeEvent';
  entity: ArtifactBuild;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ArtifactBuildState>;
};

export type ArtifactBuildConnection = {
  __typename?: 'ArtifactBuildConnection';
  edges: Array<ArtifactBuildEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ArtifactBuildEdge = {
  __typename?: 'ArtifactBuildEdge';
  cursor: Scalars['String']['output'];
  node: ArtifactBuild;
};

export type ArtifactBuildEntry = {
  __typename?: 'ArtifactBuildEntry';
  id: Scalars['ID']['output'];
  owner: ArtifactBuild;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ArtifactBuildFilter = {
  and?: InputMaybe<Array<ArtifactBuildFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ArtifactBuildState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ArtifactBuildMatch = ArtifactBuild | ArtifactBuildEntry;

export enum ArtifactBuildState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type AssetRegister = EnterpriseEntity & {
  __typename?: 'AssetRegister';
  amortizationEntry?: Maybe<AmortizationEntry>;
  code: Scalars['String']['output'];
  entries: Array<AssetRegisterEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: AssetRegisterState;
  updatedAt: Scalars['DateTime']['output'];
};


export type AssetRegisterEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type AssetRegisterChangeEvent = {
  __typename?: 'AssetRegisterChangeEvent';
  entity: AssetRegister;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<AssetRegisterState>;
};

export type AssetRegisterConnection = {
  __typename?: 'AssetRegisterConnection';
  edges: Array<AssetRegisterEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type AssetRegisterEdge = {
  __typename?: 'AssetRegisterEdge';
  cursor: Scalars['String']['output'];
  node: AssetRegister;
};

export type AssetRegisterEntry = {
  __typename?: 'AssetRegisterEntry';
  id: Scalars['ID']['output'];
  owner: AssetRegister;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type AssetRegisterFilter = {
  and?: InputMaybe<Array<AssetRegisterFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<AssetRegisterState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type AssetRegisterMatch = AssetRegister | AssetRegisterEntry;

export enum AssetRegisterState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type AuditEvent = EnterpriseEntity & {
  __typename?: 'AuditEvent';
  code: Scalars['String']['output'];
  complianceReport?: Maybe<ComplianceReport>;
  entries: Array<AuditEventEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: AuditEventState;
  updatedAt: Scalars['DateTime']['output'];
};


export type AuditEventEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type AuditEventChangeEvent = {
  __typename?: 'AuditEventChangeEvent';
  entity: AuditEvent;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<AuditEventState>;
};

export type AuditEventConnection = {
  __typename?: 'AuditEventConnection';
  edges: Array<AuditEventEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type AuditEventEdge = {
  __typename?: 'AuditEventEdge';
  cursor: Scalars['String']['output'];
  node: AuditEvent;
};

export type AuditEventEntry = {
  __typename?: 'AuditEventEntry';
  id: Scalars['ID']['output'];
  owner: AuditEvent;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type AuditEventFilter = {
  and?: InputMaybe<Array<AuditEventFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<AuditEventState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type AuditEventMatch = AuditEvent | AuditEventEntry;

export enum AuditEventState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type BackupArchive = EnterpriseEntity & {
  __typename?: 'BackupArchive';
  code: Scalars['String']['output'];
  entries: Array<BackupArchiveEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  restorePoint?: Maybe<RestorePoint>;
  score: Scalars['Decimal']['output'];
  state: BackupArchiveState;
  updatedAt: Scalars['DateTime']['output'];
};


export type BackupArchiveEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BackupArchiveChangeEvent = {
  __typename?: 'BackupArchiveChangeEvent';
  entity: BackupArchive;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<BackupArchiveState>;
};

export type BackupArchiveConnection = {
  __typename?: 'BackupArchiveConnection';
  edges: Array<BackupArchiveEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BackupArchiveEdge = {
  __typename?: 'BackupArchiveEdge';
  cursor: Scalars['String']['output'];
  node: BackupArchive;
};

export type BackupArchiveEntry = {
  __typename?: 'BackupArchiveEntry';
  id: Scalars['ID']['output'];
  owner: BackupArchive;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type BackupArchiveFilter = {
  and?: InputMaybe<Array<BackupArchiveFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<BackupArchiveState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BackupArchiveMatch = BackupArchive | BackupArchiveEntry;

export enum BackupArchiveState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type BadgeSwipe = EnterpriseEntity & {
  __typename?: 'BadgeSwipe';
  code: Scalars['String']['output'];
  entries: Array<BadgeSwipeEntry>;
  fleetAsset?: Maybe<FleetAsset>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: BadgeSwipeState;
  updatedAt: Scalars['DateTime']['output'];
};


export type BadgeSwipeEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BadgeSwipeChangeEvent = {
  __typename?: 'BadgeSwipeChangeEvent';
  entity: BadgeSwipe;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<BadgeSwipeState>;
};

export type BadgeSwipeConnection = {
  __typename?: 'BadgeSwipeConnection';
  edges: Array<BadgeSwipeEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BadgeSwipeEdge = {
  __typename?: 'BadgeSwipeEdge';
  cursor: Scalars['String']['output'];
  node: BadgeSwipe;
};

export type BadgeSwipeEntry = {
  __typename?: 'BadgeSwipeEntry';
  id: Scalars['ID']['output'];
  owner: BadgeSwipe;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type BadgeSwipeFilter = {
  and?: InputMaybe<Array<BadgeSwipeFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<BadgeSwipeState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BadgeSwipeMatch = BadgeSwipe | BadgeSwipeEntry;

export enum BadgeSwipeState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type BankFeed = EnterpriseEntity & {
  __typename?: 'BankFeed';
  code: Scalars['String']['output'];
  entries: Array<BankFeedEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  matchRule?: Maybe<MatchRule>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: BankFeedState;
  updatedAt: Scalars['DateTime']['output'];
};


export type BankFeedEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BankFeedChangeEvent = {
  __typename?: 'BankFeedChangeEvent';
  entity: BankFeed;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<BankFeedState>;
};

export type BankFeedConnection = {
  __typename?: 'BankFeedConnection';
  edges: Array<BankFeedEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BankFeedEdge = {
  __typename?: 'BankFeedEdge';
  cursor: Scalars['String']['output'];
  node: BankFeed;
};

export type BankFeedEntry = {
  __typename?: 'BankFeedEntry';
  id: Scalars['ID']['output'];
  owner: BankFeed;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type BankFeedFilter = {
  and?: InputMaybe<Array<BankFeedFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<BankFeedState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BankFeedMatch = BankFeed | BankFeedEntry;

export enum BankFeedState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type BenefitEnrollment = EnterpriseEntity & {
  __typename?: 'BenefitEnrollment';
  code: Scalars['String']['output'];
  complianceFiling?: Maybe<ComplianceFiling>;
  entries: Array<BenefitEnrollmentEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: BenefitEnrollmentState;
  updatedAt: Scalars['DateTime']['output'];
};


export type BenefitEnrollmentEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BenefitEnrollmentChangeEvent = {
  __typename?: 'BenefitEnrollmentChangeEvent';
  entity: BenefitEnrollment;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<BenefitEnrollmentState>;
};

export type BenefitEnrollmentConnection = {
  __typename?: 'BenefitEnrollmentConnection';
  edges: Array<BenefitEnrollmentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BenefitEnrollmentEdge = {
  __typename?: 'BenefitEnrollmentEdge';
  cursor: Scalars['String']['output'];
  node: BenefitEnrollment;
};

export type BenefitEnrollmentEntry = {
  __typename?: 'BenefitEnrollmentEntry';
  id: Scalars['ID']['output'];
  owner: BenefitEnrollment;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type BenefitEnrollmentFilter = {
  and?: InputMaybe<Array<BenefitEnrollmentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<BenefitEnrollmentState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BenefitEnrollmentMatch = BenefitEnrollment | BenefitEnrollmentEntry;

export enum BenefitEnrollmentState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type BillingAccount = EnterpriseEntity & {
  __typename?: 'BillingAccount';
  code: Scalars['String']['output'];
  entries: Array<BillingAccountEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: BillingAccountState;
  updatedAt: Scalars['DateTime']['output'];
  usageMeter?: Maybe<UsageMeter>;
};


export type BillingAccountEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BillingAccountChangeEvent = {
  __typename?: 'BillingAccountChangeEvent';
  entity: BillingAccount;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<BillingAccountState>;
};

export type BillingAccountConnection = {
  __typename?: 'BillingAccountConnection';
  edges: Array<BillingAccountEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BillingAccountEdge = {
  __typename?: 'BillingAccountEdge';
  cursor: Scalars['String']['output'];
  node: BillingAccount;
};

export type BillingAccountEntry = {
  __typename?: 'BillingAccountEntry';
  id: Scalars['ID']['output'];
  owner: BillingAccount;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type BillingAccountFilter = {
  and?: InputMaybe<Array<BillingAccountFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<BillingAccountState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BillingAccountMatch = BillingAccount | BillingAccountEntry;

export enum BillingAccountState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type BinLocation = EnterpriseEntity & {
  __typename?: 'BinLocation';
  code: Scalars['String']['output'];
  entries: Array<BinLocationEntry>;
  fulfillmentOrder?: Maybe<FulfillmentOrder>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: BinLocationState;
  updatedAt: Scalars['DateTime']['output'];
};


export type BinLocationEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BinLocationChangeEvent = {
  __typename?: 'BinLocationChangeEvent';
  entity: BinLocation;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<BinLocationState>;
};

export type BinLocationConnection = {
  __typename?: 'BinLocationConnection';
  edges: Array<BinLocationEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BinLocationEdge = {
  __typename?: 'BinLocationEdge';
  cursor: Scalars['String']['output'];
  node: BinLocation;
};

export type BinLocationEntry = {
  __typename?: 'BinLocationEntry';
  id: Scalars['ID']['output'];
  owner: BinLocation;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type BinLocationFilter = {
  and?: InputMaybe<Array<BinLocationFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<BinLocationState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BinLocationMatch = BinLocation | BinLocationEntry;

export enum BinLocationState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type BoardColumn = EnterpriseEntity & {
  __typename?: 'BoardColumn';
  code: Scalars['String']['output'];
  entries: Array<BoardColumnEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  sprintCycle?: Maybe<SprintCycle>;
  state: BoardColumnState;
  updatedAt: Scalars['DateTime']['output'];
};


export type BoardColumnEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BoardColumnChangeEvent = {
  __typename?: 'BoardColumnChangeEvent';
  entity: BoardColumn;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<BoardColumnState>;
};

export type BoardColumnConnection = {
  __typename?: 'BoardColumnConnection';
  edges: Array<BoardColumnEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BoardColumnEdge = {
  __typename?: 'BoardColumnEdge';
  cursor: Scalars['String']['output'];
  node: BoardColumn;
};

export type BoardColumnEntry = {
  __typename?: 'BoardColumnEntry';
  id: Scalars['ID']['output'];
  owner: BoardColumn;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type BoardColumnFilter = {
  and?: InputMaybe<Array<BoardColumnFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<BoardColumnState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BoardColumnMatch = BoardColumn | BoardColumnEntry;

export enum BoardColumnState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type BranchRule = EnterpriseEntity & {
  __typename?: 'BranchRule';
  code: Scalars['String']['output'];
  commitRecord?: Maybe<CommitRecord>;
  entries: Array<BranchRuleEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: BranchRuleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type BranchRuleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BranchRuleChangeEvent = {
  __typename?: 'BranchRuleChangeEvent';
  entity: BranchRule;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<BranchRuleState>;
};

export type BranchRuleConnection = {
  __typename?: 'BranchRuleConnection';
  edges: Array<BranchRuleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BranchRuleEdge = {
  __typename?: 'BranchRuleEdge';
  cursor: Scalars['String']['output'];
  node: BranchRule;
};

export type BranchRuleEntry = {
  __typename?: 'BranchRuleEntry';
  id: Scalars['ID']['output'];
  owner: BranchRule;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type BranchRuleFilter = {
  and?: InputMaybe<Array<BranchRuleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<BranchRuleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BranchRuleMatch = BranchRule | BranchRuleEntry;

export enum BranchRuleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type BudgetLine = EnterpriseEntity & {
  __typename?: 'BudgetLine';
  code: Scalars['String']['output'];
  entries: Array<BudgetLineEntry>;
  forecastScenario?: Maybe<ForecastScenario>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: BudgetLineState;
  updatedAt: Scalars['DateTime']['output'];
};


export type BudgetLineEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BudgetLineChangeEvent = {
  __typename?: 'BudgetLineChangeEvent';
  entity: BudgetLine;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<BudgetLineState>;
};

export type BudgetLineConnection = {
  __typename?: 'BudgetLineConnection';
  edges: Array<BudgetLineEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BudgetLineEdge = {
  __typename?: 'BudgetLineEdge';
  cursor: Scalars['String']['output'];
  node: BudgetLine;
};

export type BudgetLineEntry = {
  __typename?: 'BudgetLineEntry';
  id: Scalars['ID']['output'];
  owner: BudgetLine;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type BudgetLineFilter = {
  and?: InputMaybe<Array<BudgetLineFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<BudgetLineState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BudgetLineMatch = BudgetLine | BudgetLineEntry;

export enum BudgetLineState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type BuildPipeline = EnterpriseEntity & {
  __typename?: 'BuildPipeline';
  code: Scalars['String']['output'];
  entries: Array<BuildPipelineEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  runnerAgent?: Maybe<RunnerAgent>;
  score: Scalars['Decimal']['output'];
  state: BuildPipelineState;
  updatedAt: Scalars['DateTime']['output'];
};


export type BuildPipelineEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type BuildPipelineChangeEvent = {
  __typename?: 'BuildPipelineChangeEvent';
  entity: BuildPipeline;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<BuildPipelineState>;
};

export type BuildPipelineConnection = {
  __typename?: 'BuildPipelineConnection';
  edges: Array<BuildPipelineEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type BuildPipelineEdge = {
  __typename?: 'BuildPipelineEdge';
  cursor: Scalars['String']['output'];
  node: BuildPipeline;
};

export type BuildPipelineEntry = {
  __typename?: 'BuildPipelineEntry';
  id: Scalars['ID']['output'];
  owner: BuildPipeline;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type BuildPipelineFilter = {
  and?: InputMaybe<Array<BuildPipelineFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<BuildPipelineState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type BuildPipelineMatch = BuildPipeline | BuildPipelineEntry;

export enum BuildPipelineState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CacheCluster = EnterpriseEntity & {
  __typename?: 'CacheCluster';
  cacheKey?: Maybe<CacheKey>;
  code: Scalars['String']['output'];
  entries: Array<CacheClusterEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CacheClusterState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CacheClusterEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CacheClusterChangeEvent = {
  __typename?: 'CacheClusterChangeEvent';
  entity: CacheCluster;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CacheClusterState>;
};

export type CacheClusterConnection = {
  __typename?: 'CacheClusterConnection';
  edges: Array<CacheClusterEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CacheClusterEdge = {
  __typename?: 'CacheClusterEdge';
  cursor: Scalars['String']['output'];
  node: CacheCluster;
};

export type CacheClusterEntry = {
  __typename?: 'CacheClusterEntry';
  id: Scalars['ID']['output'];
  owner: CacheCluster;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CacheClusterFilter = {
  and?: InputMaybe<Array<CacheClusterFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CacheClusterState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CacheClusterMatch = CacheCluster | CacheClusterEntry;

export enum CacheClusterState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CacheKey = EnterpriseEntity & {
  __typename?: 'CacheKey';
  code: Scalars['String']['output'];
  entries: Array<CacheKeyEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  rateLimitBucket?: Maybe<RateLimitBucket>;
  score: Scalars['Decimal']['output'];
  state: CacheKeyState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CacheKeyEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CacheKeyChangeEvent = {
  __typename?: 'CacheKeyChangeEvent';
  entity: CacheKey;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CacheKeyState>;
};

export type CacheKeyConnection = {
  __typename?: 'CacheKeyConnection';
  edges: Array<CacheKeyEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CacheKeyEdge = {
  __typename?: 'CacheKeyEdge';
  cursor: Scalars['String']['output'];
  node: CacheKey;
};

export type CacheKeyEntry = {
  __typename?: 'CacheKeyEntry';
  id: Scalars['ID']['output'];
  owner: CacheKey;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CacheKeyFilter = {
  and?: InputMaybe<Array<CacheKeyFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CacheKeyState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CacheKeyMatch = CacheKey | CacheKeyEntry;

export enum CacheKeyState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CalibrationRecord = EnterpriseEntity & {
  __typename?: 'CalibrationRecord';
  code: Scalars['String']['output'];
  entries: Array<CalibrationRecordEntry>;
  facilityZone?: Maybe<FacilityZone>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CalibrationRecordState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CalibrationRecordEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CalibrationRecordChangeEvent = {
  __typename?: 'CalibrationRecordChangeEvent';
  entity: CalibrationRecord;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CalibrationRecordState>;
};

export type CalibrationRecordConnection = {
  __typename?: 'CalibrationRecordConnection';
  edges: Array<CalibrationRecordEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CalibrationRecordEdge = {
  __typename?: 'CalibrationRecordEdge';
  cursor: Scalars['String']['output'];
  node: CalibrationRecord;
};

export type CalibrationRecordEntry = {
  __typename?: 'CalibrationRecordEntry';
  id: Scalars['ID']['output'];
  owner: CalibrationRecord;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CalibrationRecordFilter = {
  and?: InputMaybe<Array<CalibrationRecordFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CalibrationRecordState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CalibrationRecordMatch = CalibrationRecord | CalibrationRecordEntry;

export enum CalibrationRecordState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CanaryMetric = EnterpriseEntity & {
  __typename?: 'CanaryMetric';
  code: Scalars['String']['output'];
  entries: Array<CanaryMetricEntry>;
  featureFlag?: Maybe<FeatureFlag>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CanaryMetricState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CanaryMetricEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CanaryMetricChangeEvent = {
  __typename?: 'CanaryMetricChangeEvent';
  entity: CanaryMetric;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CanaryMetricState>;
};

export type CanaryMetricConnection = {
  __typename?: 'CanaryMetricConnection';
  edges: Array<CanaryMetricEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CanaryMetricEdge = {
  __typename?: 'CanaryMetricEdge';
  cursor: Scalars['String']['output'];
  node: CanaryMetric;
};

export type CanaryMetricEntry = {
  __typename?: 'CanaryMetricEntry';
  id: Scalars['ID']['output'];
  owner: CanaryMetric;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CanaryMetricFilter = {
  and?: InputMaybe<Array<CanaryMetricFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CanaryMetricState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CanaryMetricMatch = CanaryMetric | CanaryMetricEntry;

export enum CanaryMetricState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CandidateProfile = EnterpriseEntity & {
  __typename?: 'CandidateProfile';
  code: Scalars['String']['output'];
  entries: Array<CandidateProfileEntry>;
  id: Scalars['ID']['output'];
  interviewStage?: Maybe<InterviewStage>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CandidateProfileState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CandidateProfileEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CandidateProfileChangeEvent = {
  __typename?: 'CandidateProfileChangeEvent';
  entity: CandidateProfile;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CandidateProfileState>;
};

export type CandidateProfileConnection = {
  __typename?: 'CandidateProfileConnection';
  edges: Array<CandidateProfileEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CandidateProfileEdge = {
  __typename?: 'CandidateProfileEdge';
  cursor: Scalars['String']['output'];
  node: CandidateProfile;
};

export type CandidateProfileEntry = {
  __typename?: 'CandidateProfileEntry';
  id: Scalars['ID']['output'];
  owner: CandidateProfile;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CandidateProfileFilter = {
  and?: InputMaybe<Array<CandidateProfileFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CandidateProfileState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CandidateProfileMatch = CandidateProfile | CandidateProfileEntry;

export enum CandidateProfileState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CarrierLabel = EnterpriseEntity & {
  __typename?: 'CarrierLabel';
  code: Scalars['String']['output'];
  entries: Array<CarrierLabelEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CarrierLabelState;
  trackingCheckpoint?: Maybe<TrackingCheckpoint>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CarrierLabelEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CarrierLabelChangeEvent = {
  __typename?: 'CarrierLabelChangeEvent';
  entity: CarrierLabel;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CarrierLabelState>;
};

export type CarrierLabelConnection = {
  __typename?: 'CarrierLabelConnection';
  edges: Array<CarrierLabelEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CarrierLabelEdge = {
  __typename?: 'CarrierLabelEdge';
  cursor: Scalars['String']['output'];
  node: CarrierLabel;
};

export type CarrierLabelEntry = {
  __typename?: 'CarrierLabelEntry';
  id: Scalars['ID']['output'];
  owner: CarrierLabel;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CarrierLabelFilter = {
  and?: InputMaybe<Array<CarrierLabelFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CarrierLabelState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CarrierLabelMatch = CarrierLabel | CarrierLabelEntry;

export enum CarrierLabelState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CaseMessage = EnterpriseEntity & {
  __typename?: 'CaseMessage';
  code: Scalars['String']['output'];
  entries: Array<CaseMessageEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  slaTarget?: Maybe<SlaTarget>;
  state: CaseMessageState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CaseMessageEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CaseMessageChangeEvent = {
  __typename?: 'CaseMessageChangeEvent';
  entity: CaseMessage;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CaseMessageState>;
};

export type CaseMessageConnection = {
  __typename?: 'CaseMessageConnection';
  edges: Array<CaseMessageEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CaseMessageEdge = {
  __typename?: 'CaseMessageEdge';
  cursor: Scalars['String']['output'];
  node: CaseMessage;
};

export type CaseMessageEntry = {
  __typename?: 'CaseMessageEntry';
  id: Scalars['ID']['output'];
  owner: CaseMessage;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CaseMessageFilter = {
  and?: InputMaybe<Array<CaseMessageFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CaseMessageState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CaseMessageMatch = CaseMessage | CaseMessageEntry;

export enum CaseMessageState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CashPosition = EnterpriseEntity & {
  __typename?: 'CashPosition';
  code: Scalars['String']['output'];
  entries: Array<CashPositionEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CashPositionState;
  treasuryTransfer?: Maybe<TreasuryTransfer>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CashPositionEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CashPositionChangeEvent = {
  __typename?: 'CashPositionChangeEvent';
  entity: CashPosition;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CashPositionState>;
};

export type CashPositionConnection = {
  __typename?: 'CashPositionConnection';
  edges: Array<CashPositionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CashPositionEdge = {
  __typename?: 'CashPositionEdge';
  cursor: Scalars['String']['output'];
  node: CashPosition;
};

export type CashPositionEntry = {
  __typename?: 'CashPositionEntry';
  id: Scalars['ID']['output'];
  owner: CashPosition;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CashPositionFilter = {
  and?: InputMaybe<Array<CashPositionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CashPositionState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CashPositionMatch = CashPosition | CashPositionEntry;

export enum CashPositionState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CatalogAsset = EnterpriseEntity & {
  __typename?: 'CatalogAsset';
  code: Scalars['String']['output'];
  entries: Array<CatalogAssetEntry>;
  glossaryTerm?: Maybe<GlossaryTerm>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CatalogAssetState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CatalogAssetEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CatalogAssetChangeEvent = {
  __typename?: 'CatalogAssetChangeEvent';
  entity: CatalogAsset;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CatalogAssetState>;
};

export type CatalogAssetConnection = {
  __typename?: 'CatalogAssetConnection';
  edges: Array<CatalogAssetEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CatalogAssetEdge = {
  __typename?: 'CatalogAssetEdge';
  cursor: Scalars['String']['output'];
  node: CatalogAsset;
};

export type CatalogAssetEntry = {
  __typename?: 'CatalogAssetEntry';
  id: Scalars['ID']['output'];
  owner: CatalogAsset;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CatalogAssetFilter = {
  and?: InputMaybe<Array<CatalogAssetFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CatalogAssetState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CatalogAssetMatch = CatalogAsset | CatalogAssetEntry;

export enum CatalogAssetState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CatalogProduct = EnterpriseEntity & {
  __typename?: 'CatalogProduct';
  code: Scalars['String']['output'];
  entries: Array<CatalogProductEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  productFamily?: Maybe<ProductFamily>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CatalogProductState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CatalogProductEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CatalogProductChangeEvent = {
  __typename?: 'CatalogProductChangeEvent';
  entity: CatalogProduct;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CatalogProductState>;
};

export type CatalogProductConnection = {
  __typename?: 'CatalogProductConnection';
  edges: Array<CatalogProductEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CatalogProductEdge = {
  __typename?: 'CatalogProductEdge';
  cursor: Scalars['String']['output'];
  node: CatalogProduct;
};

export type CatalogProductEntry = {
  __typename?: 'CatalogProductEntry';
  id: Scalars['ID']['output'];
  owner: CatalogProduct;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CatalogProductFilter = {
  and?: InputMaybe<Array<CatalogProductFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CatalogProductState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CatalogProductMatch = CatalogProduct | CatalogProductEntry;

export enum CatalogProductState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type Certificate = EnterpriseEntity & {
  __typename?: 'Certificate';
  code: Scalars['String']['output'];
  entries: Array<CertificateEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  policy?: Maybe<Policy>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CertificateState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CertificateEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CertificateChangeEvent = {
  __typename?: 'CertificateChangeEvent';
  entity: Certificate;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CertificateState>;
};

export type CertificateConnection = {
  __typename?: 'CertificateConnection';
  edges: Array<CertificateEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CertificateEdge = {
  __typename?: 'CertificateEdge';
  cursor: Scalars['String']['output'];
  node: Certificate;
};

export type CertificateEntry = {
  __typename?: 'CertificateEntry';
  id: Scalars['ID']['output'];
  owner: Certificate;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CertificateFilter = {
  and?: InputMaybe<Array<CertificateFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CertificateState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CertificateMatch = Certificate | CertificateEntry;

export enum CertificateState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CertificationBadge = EnterpriseEntity & {
  __typename?: 'CertificationBadge';
  code: Scalars['String']['output'];
  entries: Array<CertificationBadgeEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  performanceCycle?: Maybe<PerformanceCycle>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CertificationBadgeState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CertificationBadgeEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CertificationBadgeChangeEvent = {
  __typename?: 'CertificationBadgeChangeEvent';
  entity: CertificationBadge;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CertificationBadgeState>;
};

export type CertificationBadgeConnection = {
  __typename?: 'CertificationBadgeConnection';
  edges: Array<CertificationBadgeEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CertificationBadgeEdge = {
  __typename?: 'CertificationBadgeEdge';
  cursor: Scalars['String']['output'];
  node: CertificationBadge;
};

export type CertificationBadgeEntry = {
  __typename?: 'CertificationBadgeEntry';
  id: Scalars['ID']['output'];
  owner: CertificationBadge;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CertificationBadgeFilter = {
  and?: InputMaybe<Array<CertificationBadgeFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CertificationBadgeState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CertificationBadgeMatch = CertificationBadge | CertificationBadgeEntry;

export enum CertificationBadgeState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ChangelogEntry = EnterpriseEntity & {
  __typename?: 'ChangelogEntry';
  code: Scalars['String']['output'];
  entries: Array<ChangelogEntryEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notificationRule?: Maybe<NotificationRule>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ChangelogEntryState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ChangelogEntryEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ChangelogEntryChangeEvent = {
  __typename?: 'ChangelogEntryChangeEvent';
  entity: ChangelogEntry;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ChangelogEntryState>;
};

export type ChangelogEntryConnection = {
  __typename?: 'ChangelogEntryConnection';
  edges: Array<ChangelogEntryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ChangelogEntryEdge = {
  __typename?: 'ChangelogEntryEdge';
  cursor: Scalars['String']['output'];
  node: ChangelogEntry;
};

export type ChangelogEntryEntry = {
  __typename?: 'ChangelogEntryEntry';
  id: Scalars['ID']['output'];
  owner: ChangelogEntry;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ChangelogEntryFilter = {
  and?: InputMaybe<Array<ChangelogEntryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ChangelogEntryState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ChangelogEntryMatch = ChangelogEntry | ChangelogEntryEntry;

export enum ChangelogEntryState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ChannelMember = EnterpriseEntity & {
  __typename?: 'ChannelMember';
  code: Scalars['String']['output'];
  directMessage?: Maybe<DirectMessage>;
  entries: Array<ChannelMemberEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ChannelMemberState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ChannelMemberEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ChannelMemberChangeEvent = {
  __typename?: 'ChannelMemberChangeEvent';
  entity: ChannelMember;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ChannelMemberState>;
};

export type ChannelMemberConnection = {
  __typename?: 'ChannelMemberConnection';
  edges: Array<ChannelMemberEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ChannelMemberEdge = {
  __typename?: 'ChannelMemberEdge';
  cursor: Scalars['String']['output'];
  node: ChannelMember;
};

export type ChannelMemberEntry = {
  __typename?: 'ChannelMemberEntry';
  id: Scalars['ID']['output'];
  owner: ChannelMember;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ChannelMemberFilter = {
  and?: InputMaybe<Array<ChannelMemberFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ChannelMemberState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ChannelMemberMatch = ChannelMember | ChannelMemberEntry;

export enum ChannelMemberState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ChatChannel = EnterpriseEntity & {
  __typename?: 'ChatChannel';
  channelMember?: Maybe<ChannelMember>;
  code: Scalars['String']['output'];
  entries: Array<ChatChannelEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ChatChannelState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ChatChannelEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ChatChannelChangeEvent = {
  __typename?: 'ChatChannelChangeEvent';
  entity: ChatChannel;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ChatChannelState>;
};

export type ChatChannelConnection = {
  __typename?: 'ChatChannelConnection';
  edges: Array<ChatChannelEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ChatChannelEdge = {
  __typename?: 'ChatChannelEdge';
  cursor: Scalars['String']['output'];
  node: ChatChannel;
};

export type ChatChannelEntry = {
  __typename?: 'ChatChannelEntry';
  id: Scalars['ID']['output'];
  owner: ChatChannel;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ChatChannelFilter = {
  and?: InputMaybe<Array<ChatChannelFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ChatChannelState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ChatChannelMatch = ChatChannel | ChatChannelEntry;

export enum ChatChannelState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CircuitBreaker = EnterpriseEntity & {
  __typename?: 'CircuitBreaker';
  code: Scalars['String']['output'];
  entries: Array<CircuitBreakerEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CircuitBreakerState;
  trafficRoute?: Maybe<TrafficRoute>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CircuitBreakerEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CircuitBreakerChangeEvent = {
  __typename?: 'CircuitBreakerChangeEvent';
  entity: CircuitBreaker;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CircuitBreakerState>;
};

export type CircuitBreakerConnection = {
  __typename?: 'CircuitBreakerConnection';
  edges: Array<CircuitBreakerEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CircuitBreakerEdge = {
  __typename?: 'CircuitBreakerEdge';
  cursor: Scalars['String']['output'];
  node: CircuitBreaker;
};

export type CircuitBreakerEntry = {
  __typename?: 'CircuitBreakerEntry';
  id: Scalars['ID']['output'];
  owner: CircuitBreaker;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CircuitBreakerFilter = {
  and?: InputMaybe<Array<CircuitBreakerFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CircuitBreakerState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CircuitBreakerMatch = CircuitBreaker | CircuitBreakerEntry;

export enum CircuitBreakerState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type Cluster = EnterpriseEntity & {
  __typename?: 'Cluster';
  code: Scalars['String']['output'];
  entries: Array<ClusterEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  namespace?: Maybe<Namespace>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ClusterState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ClusterEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ClusterChangeEvent = {
  __typename?: 'ClusterChangeEvent';
  entity: Cluster;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ClusterState>;
};

export type ClusterConnection = {
  __typename?: 'ClusterConnection';
  edges: Array<ClusterEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ClusterEdge = {
  __typename?: 'ClusterEdge';
  cursor: Scalars['String']['output'];
  node: Cluster;
};

export type ClusterEntry = {
  __typename?: 'ClusterEntry';
  id: Scalars['ID']['output'];
  owner: Cluster;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ClusterFilter = {
  and?: InputMaybe<Array<ClusterFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ClusterState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ClusterMatch = Cluster | ClusterEntry;

export enum ClusterState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CodeRepository = EnterpriseEntity & {
  __typename?: 'CodeRepository';
  branchRule?: Maybe<BranchRule>;
  code: Scalars['String']['output'];
  entries: Array<CodeRepositoryEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CodeRepositoryState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CodeRepositoryEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CodeRepositoryChangeEvent = {
  __typename?: 'CodeRepositoryChangeEvent';
  entity: CodeRepository;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CodeRepositoryState>;
};

export type CodeRepositoryConnection = {
  __typename?: 'CodeRepositoryConnection';
  edges: Array<CodeRepositoryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CodeRepositoryEdge = {
  __typename?: 'CodeRepositoryEdge';
  cursor: Scalars['String']['output'];
  node: CodeRepository;
};

export type CodeRepositoryEntry = {
  __typename?: 'CodeRepositoryEntry';
  id: Scalars['ID']['output'];
  owner: CodeRepository;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CodeRepositoryFilter = {
  and?: InputMaybe<Array<CodeRepositoryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CodeRepositoryState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CodeRepositoryMatch = CodeRepository | CodeRepositoryEntry;

export enum CodeRepositoryState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CommitRecord = EnterpriseEntity & {
  __typename?: 'CommitRecord';
  code: Scalars['String']['output'];
  entries: Array<CommitRecordEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  mergeRequest?: Maybe<MergeRequest>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CommitRecordState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CommitRecordEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CommitRecordChangeEvent = {
  __typename?: 'CommitRecordChangeEvent';
  entity: CommitRecord;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CommitRecordState>;
};

export type CommitRecordConnection = {
  __typename?: 'CommitRecordConnection';
  edges: Array<CommitRecordEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CommitRecordEdge = {
  __typename?: 'CommitRecordEdge';
  cursor: Scalars['String']['output'];
  node: CommitRecord;
};

export type CommitRecordEntry = {
  __typename?: 'CommitRecordEntry';
  id: Scalars['ID']['output'];
  owner: CommitRecord;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CommitRecordFilter = {
  and?: InputMaybe<Array<CommitRecordFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CommitRecordState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CommitRecordMatch = CommitRecord | CommitRecordEntry;

export enum CommitRecordState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CompensationBand = EnterpriseEntity & {
  __typename?: 'CompensationBand';
  code: Scalars['String']['output'];
  entries: Array<CompensationBandEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  leaveBalance?: Maybe<LeaveBalance>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CompensationBandState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CompensationBandEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CompensationBandChangeEvent = {
  __typename?: 'CompensationBandChangeEvent';
  entity: CompensationBand;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CompensationBandState>;
};

export type CompensationBandConnection = {
  __typename?: 'CompensationBandConnection';
  edges: Array<CompensationBandEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CompensationBandEdge = {
  __typename?: 'CompensationBandEdge';
  cursor: Scalars['String']['output'];
  node: CompensationBand;
};

export type CompensationBandEntry = {
  __typename?: 'CompensationBandEntry';
  id: Scalars['ID']['output'];
  owner: CompensationBand;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CompensationBandFilter = {
  and?: InputMaybe<Array<CompensationBandFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CompensationBandState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CompensationBandMatch = CompensationBand | CompensationBandEntry;

export enum CompensationBandState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ComplianceFiling = EnterpriseEntity & {
  __typename?: 'ComplianceFiling';
  code: Scalars['String']['output'];
  entries: Array<ComplianceFilingEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  legalEntity?: Maybe<LegalEntity>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ComplianceFilingState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ComplianceFilingEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ComplianceFilingChangeEvent = {
  __typename?: 'ComplianceFilingChangeEvent';
  entity: ComplianceFiling;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ComplianceFilingState>;
};

export type ComplianceFilingConnection = {
  __typename?: 'ComplianceFilingConnection';
  edges: Array<ComplianceFilingEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ComplianceFilingEdge = {
  __typename?: 'ComplianceFilingEdge';
  cursor: Scalars['String']['output'];
  node: ComplianceFiling;
};

export type ComplianceFilingEntry = {
  __typename?: 'ComplianceFilingEntry';
  id: Scalars['ID']['output'];
  owner: ComplianceFiling;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ComplianceFilingFilter = {
  and?: InputMaybe<Array<ComplianceFilingFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ComplianceFilingState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ComplianceFilingMatch = ComplianceFiling | ComplianceFilingEntry;

export enum ComplianceFilingState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ComplianceReport = EnterpriseEntity & {
  __typename?: 'ComplianceReport';
  code: Scalars['String']['output'];
  entries: Array<ComplianceReportEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  riskAssessment?: Maybe<RiskAssessment>;
  score: Scalars['Decimal']['output'];
  state: ComplianceReportState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ComplianceReportEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ComplianceReportChangeEvent = {
  __typename?: 'ComplianceReportChangeEvent';
  entity: ComplianceReport;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ComplianceReportState>;
};

export type ComplianceReportConnection = {
  __typename?: 'ComplianceReportConnection';
  edges: Array<ComplianceReportEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ComplianceReportEdge = {
  __typename?: 'ComplianceReportEdge';
  cursor: Scalars['String']['output'];
  node: ComplianceReport;
};

export type ComplianceReportEntry = {
  __typename?: 'ComplianceReportEntry';
  id: Scalars['ID']['output'];
  owner: ComplianceReport;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ComplianceReportFilter = {
  and?: InputMaybe<Array<ComplianceReportFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ComplianceReportState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ComplianceReportMatch = ComplianceReport | ComplianceReportEntry;

export enum ComplianceReportState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ComputeNode = EnterpriseEntity & {
  __typename?: 'ComputeNode';
  code: Scalars['String']['output'];
  entries: Array<ComputeNodeEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  nodePool?: Maybe<NodePool>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ComputeNodeState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ComputeNodeEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ComputeNodeChangeEvent = {
  __typename?: 'ComputeNodeChangeEvent';
  entity: ComputeNode;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ComputeNodeState>;
};

export type ComputeNodeConnection = {
  __typename?: 'ComputeNodeConnection';
  edges: Array<ComputeNodeEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ComputeNodeEdge = {
  __typename?: 'ComputeNodeEdge';
  cursor: Scalars['String']['output'];
  node: ComputeNode;
};

export type ComputeNodeEntry = {
  __typename?: 'ComputeNodeEntry';
  id: Scalars['ID']['output'];
  owner: ComputeNode;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ComputeNodeFilter = {
  and?: InputMaybe<Array<ComputeNodeFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ComputeNodeState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ComputeNodeMatch = ComputeNode | ComputeNodeEntry;

export enum ComputeNodeState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ConflictRecord = EnterpriseEntity & {
  __typename?: 'ConflictRecord';
  backupArchive?: Maybe<BackupArchive>;
  code: Scalars['String']['output'];
  entries: Array<ConflictRecordEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ConflictRecordState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ConflictRecordEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ConflictRecordChangeEvent = {
  __typename?: 'ConflictRecordChangeEvent';
  entity: ConflictRecord;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ConflictRecordState>;
};

export type ConflictRecordConnection = {
  __typename?: 'ConflictRecordConnection';
  edges: Array<ConflictRecordEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ConflictRecordEdge = {
  __typename?: 'ConflictRecordEdge';
  cursor: Scalars['String']['output'];
  node: ConflictRecord;
};

export type ConflictRecordEntry = {
  __typename?: 'ConflictRecordEntry';
  id: Scalars['ID']['output'];
  owner: ConflictRecord;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ConflictRecordFilter = {
  and?: InputMaybe<Array<ConflictRecordFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ConflictRecordState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ConflictRecordMatch = ConflictRecord | ConflictRecordEntry;

export enum ConflictRecordState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ContactPerson = EnterpriseEntity & {
  __typename?: 'ContactPerson';
  code: Scalars['String']['output'];
  entries: Array<ContactPersonEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  mailingAddress?: Maybe<MailingAddress>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ContactPersonState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ContactPersonEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ContactPersonChangeEvent = {
  __typename?: 'ContactPersonChangeEvent';
  entity: ContactPerson;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ContactPersonState>;
};

export type ContactPersonConnection = {
  __typename?: 'ContactPersonConnection';
  edges: Array<ContactPersonEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ContactPersonEdge = {
  __typename?: 'ContactPersonEdge';
  cursor: Scalars['String']['output'];
  node: ContactPerson;
};

export type ContactPersonEntry = {
  __typename?: 'ContactPersonEntry';
  id: Scalars['ID']['output'];
  owner: ContactPerson;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ContactPersonFilter = {
  and?: InputMaybe<Array<ContactPersonFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ContactPersonState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ContactPersonMatch = ContactPerson | ContactPersonEntry;

export enum ContactPersonState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ContainerImage = EnterpriseEntity & {
  __typename?: 'ContainerImage';
  code: Scalars['String']['output'];
  entries: Array<ContainerImageEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  releaseChannel?: Maybe<ReleaseChannel>;
  score: Scalars['Decimal']['output'];
  state: ContainerImageState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ContainerImageEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ContainerImageChangeEvent = {
  __typename?: 'ContainerImageChangeEvent';
  entity: ContainerImage;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ContainerImageState>;
};

export type ContainerImageConnection = {
  __typename?: 'ContainerImageConnection';
  edges: Array<ContainerImageEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ContainerImageEdge = {
  __typename?: 'ContainerImageEdge';
  cursor: Scalars['String']['output'];
  node: ContainerImage;
};

export type ContainerImageEntry = {
  __typename?: 'ContainerImageEntry';
  id: Scalars['ID']['output'];
  owner: ContainerImage;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ContainerImageFilter = {
  and?: InputMaybe<Array<ContainerImageFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ContainerImageState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ContainerImageMatch = ContainerImage | ContainerImageEntry;

export enum ContainerImageState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ContractTerm = EnterpriseEntity & {
  __typename?: 'ContractTerm';
  code: Scalars['String']['output'];
  entries: Array<ContractTermEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  renewalQuote?: Maybe<RenewalQuote>;
  score: Scalars['Decimal']['output'];
  state: ContractTermState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ContractTermEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ContractTermChangeEvent = {
  __typename?: 'ContractTermChangeEvent';
  entity: ContractTerm;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ContractTermState>;
};

export type ContractTermConnection = {
  __typename?: 'ContractTermConnection';
  edges: Array<ContractTermEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ContractTermEdge = {
  __typename?: 'ContractTermEdge';
  cursor: Scalars['String']['output'];
  node: ContractTerm;
};

export type ContractTermEntry = {
  __typename?: 'ContractTermEntry';
  id: Scalars['ID']['output'];
  owner: ContractTerm;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ContractTermFilter = {
  and?: InputMaybe<Array<ContractTermFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ContractTermState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ContractTermMatch = ContractTerm | ContractTermEntry;

export enum ContractTermState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ControlTest = EnterpriseEntity & {
  __typename?: 'ControlTest';
  code: Scalars['String']['output'];
  entries: Array<ControlTestEntry>;
  evidenceFile?: Maybe<EvidenceFile>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ControlTestState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ControlTestEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ControlTestChangeEvent = {
  __typename?: 'ControlTestChangeEvent';
  entity: ControlTest;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ControlTestState>;
};

export type ControlTestConnection = {
  __typename?: 'ControlTestConnection';
  edges: Array<ControlTestEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ControlTestEdge = {
  __typename?: 'ControlTestEdge';
  cursor: Scalars['String']['output'];
  node: ControlTest;
};

export type ControlTestEntry = {
  __typename?: 'ControlTestEntry';
  id: Scalars['ID']['output'];
  owner: ControlTest;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ControlTestFilter = {
  and?: InputMaybe<Array<ControlTestFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ControlTestState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ControlTestMatch = ControlTest | ControlTestEntry;

export enum ControlTestState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CorrectivePlan = EnterpriseEntity & {
  __typename?: 'CorrectivePlan';
  code: Scalars['String']['output'];
  entries: Array<CorrectivePlanEntry>;
  equipmentAsset?: Maybe<EquipmentAsset>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CorrectivePlanState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CorrectivePlanEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CorrectivePlanChangeEvent = {
  __typename?: 'CorrectivePlanChangeEvent';
  entity: CorrectivePlan;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CorrectivePlanState>;
};

export type CorrectivePlanConnection = {
  __typename?: 'CorrectivePlanConnection';
  edges: Array<CorrectivePlanEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CorrectivePlanEdge = {
  __typename?: 'CorrectivePlanEdge';
  cursor: Scalars['String']['output'];
  node: CorrectivePlan;
};

export type CorrectivePlanEntry = {
  __typename?: 'CorrectivePlanEntry';
  id: Scalars['ID']['output'];
  owner: CorrectivePlan;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CorrectivePlanFilter = {
  and?: InputMaybe<Array<CorrectivePlanFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CorrectivePlanState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CorrectivePlanMatch = CorrectivePlan | CorrectivePlanEntry;

export enum CorrectivePlanState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CostAllocation = EnterpriseEntity & {
  __typename?: 'CostAllocation';
  code: Scalars['String']['output'];
  entries: Array<CostAllocationEntry>;
  expenseReport?: Maybe<ExpenseReport>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CostAllocationState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CostAllocationEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CostAllocationChangeEvent = {
  __typename?: 'CostAllocationChangeEvent';
  entity: CostAllocation;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CostAllocationState>;
};

export type CostAllocationConnection = {
  __typename?: 'CostAllocationConnection';
  edges: Array<CostAllocationEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CostAllocationEdge = {
  __typename?: 'CostAllocationEdge';
  cursor: Scalars['String']['output'];
  node: CostAllocation;
};

export type CostAllocationEntry = {
  __typename?: 'CostAllocationEntry';
  id: Scalars['ID']['output'];
  owner: CostAllocation;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CostAllocationFilter = {
  and?: InputMaybe<Array<CostAllocationFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CostAllocationState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CostAllocationMatch = CostAllocation | CostAllocationEntry;

export enum CostAllocationState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CouponCode = EnterpriseEntity & {
  __typename?: 'CouponCode';
  code: Scalars['String']['output'];
  entries: Array<CouponCodeEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  pricingPlan?: Maybe<PricingPlan>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CouponCodeState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CouponCodeEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CouponCodeChangeEvent = {
  __typename?: 'CouponCodeChangeEvent';
  entity: CouponCode;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CouponCodeState>;
};

export type CouponCodeConnection = {
  __typename?: 'CouponCodeConnection';
  edges: Array<CouponCodeEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CouponCodeEdge = {
  __typename?: 'CouponCodeEdge';
  cursor: Scalars['String']['output'];
  node: CouponCode;
};

export type CouponCodeEntry = {
  __typename?: 'CouponCodeEntry';
  id: Scalars['ID']['output'];
  owner: CouponCode;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CouponCodeFilter = {
  and?: InputMaybe<Array<CouponCodeFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CouponCodeState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CouponCodeMatch = CouponCode | CouponCodeEntry;

export enum CouponCodeState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CreditNote = EnterpriseEntity & {
  __typename?: 'CreditNote';
  code: Scalars['String']['output'];
  entries: Array<CreditNoteEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  paymentMethod?: Maybe<PaymentMethod>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CreditNoteState;
  updatedAt: Scalars['DateTime']['output'];
};


export type CreditNoteEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CreditNoteChangeEvent = {
  __typename?: 'CreditNoteChangeEvent';
  entity: CreditNote;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CreditNoteState>;
};

export type CreditNoteConnection = {
  __typename?: 'CreditNoteConnection';
  edges: Array<CreditNoteEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CreditNoteEdge = {
  __typename?: 'CreditNoteEdge';
  cursor: Scalars['String']['output'];
  node: CreditNote;
};

export type CreditNoteEntry = {
  __typename?: 'CreditNoteEntry';
  id: Scalars['ID']['output'];
  owner: CreditNote;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CreditNoteFilter = {
  and?: InputMaybe<Array<CreditNoteFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CreditNoteState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CreditNoteMatch = CreditNote | CreditNoteEntry;

export enum CreditNoteState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CronSchedule = EnterpriseEntity & {
  __typename?: 'CronSchedule';
  code: Scalars['String']['output'];
  entries: Array<CronScheduleEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CronScheduleState;
  updatedAt: Scalars['DateTime']['output'];
  workflowGraph?: Maybe<WorkflowGraph>;
};


export type CronScheduleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CronScheduleChangeEvent = {
  __typename?: 'CronScheduleChangeEvent';
  entity: CronSchedule;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CronScheduleState>;
};

export type CronScheduleConnection = {
  __typename?: 'CronScheduleConnection';
  edges: Array<CronScheduleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CronScheduleEdge = {
  __typename?: 'CronScheduleEdge';
  cursor: Scalars['String']['output'];
  node: CronSchedule;
};

export type CronScheduleEntry = {
  __typename?: 'CronScheduleEntry';
  id: Scalars['ID']['output'];
  owner: CronSchedule;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CronScheduleFilter = {
  and?: InputMaybe<Array<CronScheduleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CronScheduleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CronScheduleMatch = CronSchedule | CronScheduleEntry;

export enum CronScheduleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type CustomsManifest = EnterpriseEntity & {
  __typename?: 'CustomsManifest';
  code: Scalars['String']['output'];
  entries: Array<CustomsManifestEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: CustomsManifestState;
  tariffSchedule?: Maybe<TariffSchedule>;
  updatedAt: Scalars['DateTime']['output'];
};


export type CustomsManifestEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type CustomsManifestChangeEvent = {
  __typename?: 'CustomsManifestChangeEvent';
  entity: CustomsManifest;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<CustomsManifestState>;
};

export type CustomsManifestConnection = {
  __typename?: 'CustomsManifestConnection';
  edges: Array<CustomsManifestEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type CustomsManifestEdge = {
  __typename?: 'CustomsManifestEdge';
  cursor: Scalars['String']['output'];
  node: CustomsManifest;
};

export type CustomsManifestEntry = {
  __typename?: 'CustomsManifestEntry';
  id: Scalars['ID']['output'];
  owner: CustomsManifest;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type CustomsManifestFilter = {
  and?: InputMaybe<Array<CustomsManifestFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<CustomsManifestState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type CustomsManifestMatch = CustomsManifest | CustomsManifestEntry;

export enum CustomsManifestState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DashboardPanel = EnterpriseEntity & {
  __typename?: 'DashboardPanel';
  code: Scalars['String']['output'];
  entries: Array<DashboardPanelEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  savedQuery?: Maybe<SavedQuery>;
  score: Scalars['Decimal']['output'];
  state: DashboardPanelState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DashboardPanelEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DashboardPanelChangeEvent = {
  __typename?: 'DashboardPanelChangeEvent';
  entity: DashboardPanel;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DashboardPanelState>;
};

export type DashboardPanelConnection = {
  __typename?: 'DashboardPanelConnection';
  edges: Array<DashboardPanelEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DashboardPanelEdge = {
  __typename?: 'DashboardPanelEdge';
  cursor: Scalars['String']['output'];
  node: DashboardPanel;
};

export type DashboardPanelEntry = {
  __typename?: 'DashboardPanelEntry';
  id: Scalars['ID']['output'];
  owner: DashboardPanel;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DashboardPanelFilter = {
  and?: InputMaybe<Array<DashboardPanelFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DashboardPanelState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DashboardPanelMatch = DashboardPanel | DashboardPanelEntry;

export enum DashboardPanelState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DataPipeline = EnterpriseEntity & {
  __typename?: 'DataPipeline';
  code: Scalars['String']['output'];
  entries: Array<DataPipelineEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  pipelineStage?: Maybe<PipelineStage>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: DataPipelineState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DataPipelineEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DataPipelineChangeEvent = {
  __typename?: 'DataPipelineChangeEvent';
  entity: DataPipeline;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DataPipelineState>;
};

export type DataPipelineConnection = {
  __typename?: 'DataPipelineConnection';
  edges: Array<DataPipelineEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DataPipelineEdge = {
  __typename?: 'DataPipelineEdge';
  cursor: Scalars['String']['output'];
  node: DataPipeline;
};

export type DataPipelineEntry = {
  __typename?: 'DataPipelineEntry';
  id: Scalars['ID']['output'];
  owner: DataPipeline;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DataPipelineFilter = {
  and?: InputMaybe<Array<DataPipelineFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DataPipelineState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DataPipelineMatch = DataPipeline | DataPipelineEntry;

export enum DataPipelineState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DataSource = EnterpriseEntity & {
  __typename?: 'DataSource';
  code: Scalars['String']['output'];
  dataPipeline?: Maybe<DataPipeline>;
  entries: Array<DataSourceEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: DataSourceState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DataSourceEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DataSourceChangeEvent = {
  __typename?: 'DataSourceChangeEvent';
  entity: DataSource;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DataSourceState>;
};

export type DataSourceConnection = {
  __typename?: 'DataSourceConnection';
  edges: Array<DataSourceEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DataSourceEdge = {
  __typename?: 'DataSourceEdge';
  cursor: Scalars['String']['output'];
  node: DataSource;
};

export type DataSourceEntry = {
  __typename?: 'DataSourceEntry';
  id: Scalars['ID']['output'];
  owner: DataSource;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DataSourceFilter = {
  and?: InputMaybe<Array<DataSourceFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DataSourceState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DataSourceMatch = DataSource | DataSourceEntry;

export enum DataSourceState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DatasetSnapshot = EnterpriseEntity & {
  __typename?: 'DatasetSnapshot';
  code: Scalars['String']['output'];
  entries: Array<DatasetSnapshotEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  partitionIndex?: Maybe<PartitionIndex>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: DatasetSnapshotState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DatasetSnapshotEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DatasetSnapshotChangeEvent = {
  __typename?: 'DatasetSnapshotChangeEvent';
  entity: DatasetSnapshot;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DatasetSnapshotState>;
};

export type DatasetSnapshotConnection = {
  __typename?: 'DatasetSnapshotConnection';
  edges: Array<DatasetSnapshotEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DatasetSnapshotEdge = {
  __typename?: 'DatasetSnapshotEdge';
  cursor: Scalars['String']['output'];
  node: DatasetSnapshot;
};

export type DatasetSnapshotEntry = {
  __typename?: 'DatasetSnapshotEntry';
  id: Scalars['ID']['output'];
  owner: DatasetSnapshot;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DatasetSnapshotFilter = {
  and?: InputMaybe<Array<DatasetSnapshotFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DatasetSnapshotState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DatasetSnapshotMatch = DatasetSnapshot | DatasetSnapshotEntry;

export enum DatasetSnapshotState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DeadLetterItem = EnterpriseEntity & {
  __typename?: 'DeadLetterItem';
  code: Scalars['String']['output'];
  entries: Array<DeadLetterItemEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  queuePartition?: Maybe<QueuePartition>;
  score: Scalars['Decimal']['output'];
  state: DeadLetterItemState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DeadLetterItemEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DeadLetterItemChangeEvent = {
  __typename?: 'DeadLetterItemChangeEvent';
  entity: DeadLetterItem;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DeadLetterItemState>;
};

export type DeadLetterItemConnection = {
  __typename?: 'DeadLetterItemConnection';
  edges: Array<DeadLetterItemEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DeadLetterItemEdge = {
  __typename?: 'DeadLetterItemEdge';
  cursor: Scalars['String']['output'];
  node: DeadLetterItem;
};

export type DeadLetterItemEntry = {
  __typename?: 'DeadLetterItemEntry';
  id: Scalars['ID']['output'];
  owner: DeadLetterItem;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DeadLetterItemFilter = {
  and?: InputMaybe<Array<DeadLetterItemFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DeadLetterItemState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DeadLetterItemMatch = DeadLetterItem | DeadLetterItemEntry;

export enum DeadLetterItemState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DeductionRule = EnterpriseEntity & {
  __typename?: 'DeductionRule';
  benefitEnrollment?: Maybe<BenefitEnrollment>;
  code: Scalars['String']['output'];
  entries: Array<DeductionRuleEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: DeductionRuleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DeductionRuleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DeductionRuleChangeEvent = {
  __typename?: 'DeductionRuleChangeEvent';
  entity: DeductionRule;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DeductionRuleState>;
};

export type DeductionRuleConnection = {
  __typename?: 'DeductionRuleConnection';
  edges: Array<DeductionRuleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DeductionRuleEdge = {
  __typename?: 'DeductionRuleEdge';
  cursor: Scalars['String']['output'];
  node: DeductionRule;
};

export type DeductionRuleEntry = {
  __typename?: 'DeductionRuleEntry';
  id: Scalars['ID']['output'];
  owner: DeductionRule;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DeductionRuleFilter = {
  and?: InputMaybe<Array<DeductionRuleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DeductionRuleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DeductionRuleMatch = DeductionRule | DeductionRuleEntry;

export enum DeductionRuleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DefectReport = EnterpriseEntity & {
  __typename?: 'DefectReport';
  code: Scalars['String']['output'];
  entries: Array<DefectReportEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  patchSet?: Maybe<PatchSet>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: DefectReportState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DefectReportEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DefectReportChangeEvent = {
  __typename?: 'DefectReportChangeEvent';
  entity: DefectReport;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DefectReportState>;
};

export type DefectReportConnection = {
  __typename?: 'DefectReportConnection';
  edges: Array<DefectReportEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DefectReportEdge = {
  __typename?: 'DefectReportEdge';
  cursor: Scalars['String']['output'];
  node: DefectReport;
};

export type DefectReportEntry = {
  __typename?: 'DefectReportEntry';
  id: Scalars['ID']['output'];
  owner: DefectReport;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DefectReportFilter = {
  and?: InputMaybe<Array<DefectReportFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DefectReportState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DefectReportMatch = DefectReport | DefectReportEntry;

export enum DefectReportState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DependencyAlert = EnterpriseEntity & {
  __typename?: 'DependencyAlert';
  buildPipeline?: Maybe<BuildPipeline>;
  code: Scalars['String']['output'];
  entries: Array<DependencyAlertEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: DependencyAlertState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DependencyAlertEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DependencyAlertChangeEvent = {
  __typename?: 'DependencyAlertChangeEvent';
  entity: DependencyAlert;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DependencyAlertState>;
};

export type DependencyAlertConnection = {
  __typename?: 'DependencyAlertConnection';
  edges: Array<DependencyAlertEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DependencyAlertEdge = {
  __typename?: 'DependencyAlertEdge';
  cursor: Scalars['String']['output'];
  node: DependencyAlert;
};

export type DependencyAlertEntry = {
  __typename?: 'DependencyAlertEntry';
  id: Scalars['ID']['output'];
  owner: DependencyAlert;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DependencyAlertFilter = {
  and?: InputMaybe<Array<DependencyAlertFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DependencyAlertState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DependencyAlertMatch = DependencyAlert | DependencyAlertEntry;

export enum DependencyAlertState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DeploymentPlan = EnterpriseEntity & {
  __typename?: 'DeploymentPlan';
  code: Scalars['String']['output'];
  entries: Array<DeploymentPlanEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  rolloutStage?: Maybe<RolloutStage>;
  score: Scalars['Decimal']['output'];
  state: DeploymentPlanState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DeploymentPlanEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DeploymentPlanChangeEvent = {
  __typename?: 'DeploymentPlanChangeEvent';
  entity: DeploymentPlan;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DeploymentPlanState>;
};

export type DeploymentPlanConnection = {
  __typename?: 'DeploymentPlanConnection';
  edges: Array<DeploymentPlanEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DeploymentPlanEdge = {
  __typename?: 'DeploymentPlanEdge';
  cursor: Scalars['String']['output'];
  node: DeploymentPlan;
};

export type DeploymentPlanEntry = {
  __typename?: 'DeploymentPlanEntry';
  id: Scalars['ID']['output'];
  owner: DeploymentPlan;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DeploymentPlanFilter = {
  and?: InputMaybe<Array<DeploymentPlanFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DeploymentPlanState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DeploymentPlanMatch = DeploymentPlan | DeploymentPlanEntry;

export enum DeploymentPlanState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DesignAsset = EnterpriseEntity & {
  __typename?: 'DesignAsset';
  code: Scalars['String']['output'];
  entries: Array<DesignAssetEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  prototypeFrame?: Maybe<PrototypeFrame>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: DesignAssetState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DesignAssetEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DesignAssetChangeEvent = {
  __typename?: 'DesignAssetChangeEvent';
  entity: DesignAsset;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DesignAssetState>;
};

export type DesignAssetConnection = {
  __typename?: 'DesignAssetConnection';
  edges: Array<DesignAssetEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DesignAssetEdge = {
  __typename?: 'DesignAssetEdge';
  cursor: Scalars['String']['output'];
  node: DesignAsset;
};

export type DesignAssetEntry = {
  __typename?: 'DesignAssetEntry';
  id: Scalars['ID']['output'];
  owner: DesignAsset;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DesignAssetFilter = {
  and?: InputMaybe<Array<DesignAssetFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DesignAssetState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DesignAssetMatch = DesignAsset | DesignAssetEntry;

export enum DesignAssetState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DeskBooking = EnterpriseEntity & {
  __typename?: 'DeskBooking';
  code: Scalars['String']['output'];
  entries: Array<DeskBookingEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: DeskBookingState;
  updatedAt: Scalars['DateTime']['output'];
  visitorPass?: Maybe<VisitorPass>;
};


export type DeskBookingEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DeskBookingChangeEvent = {
  __typename?: 'DeskBookingChangeEvent';
  entity: DeskBooking;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DeskBookingState>;
};

export type DeskBookingConnection = {
  __typename?: 'DeskBookingConnection';
  edges: Array<DeskBookingEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DeskBookingEdge = {
  __typename?: 'DeskBookingEdge';
  cursor: Scalars['String']['output'];
  node: DeskBooking;
};

export type DeskBookingEntry = {
  __typename?: 'DeskBookingEntry';
  id: Scalars['ID']['output'];
  owner: DeskBooking;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DeskBookingFilter = {
  and?: InputMaybe<Array<DeskBookingFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DeskBookingState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DeskBookingMatch = DeskBooking | DeskBookingEntry;

export enum DeskBookingState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DirectMessage = EnterpriseEntity & {
  __typename?: 'DirectMessage';
  code: Scalars['String']['output'];
  entries: Array<DirectMessageEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  reactionBadge?: Maybe<ReactionBadge>;
  score: Scalars['Decimal']['output'];
  state: DirectMessageState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DirectMessageEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DirectMessageChangeEvent = {
  __typename?: 'DirectMessageChangeEvent';
  entity: DirectMessage;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DirectMessageState>;
};

export type DirectMessageConnection = {
  __typename?: 'DirectMessageConnection';
  edges: Array<DirectMessageEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DirectMessageEdge = {
  __typename?: 'DirectMessageEdge';
  cursor: Scalars['String']['output'];
  node: DirectMessage;
};

export type DirectMessageEntry = {
  __typename?: 'DirectMessageEntry';
  id: Scalars['ID']['output'];
  owner: DirectMessage;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DirectMessageFilter = {
  and?: InputMaybe<Array<DirectMessageFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DirectMessageState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DirectMessageMatch = DirectMessage | DirectMessageEntry;

export enum DirectMessageState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DirectoryGroup = EnterpriseEntity & {
  __typename?: 'DirectoryGroup';
  apiKey?: Maybe<ApiKey>;
  code: Scalars['String']['output'];
  entries: Array<DirectoryGroupEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: DirectoryGroupState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DirectoryGroupEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DirectoryGroupChangeEvent = {
  __typename?: 'DirectoryGroupChangeEvent';
  entity: DirectoryGroup;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DirectoryGroupState>;
};

export type DirectoryGroupConnection = {
  __typename?: 'DirectoryGroupConnection';
  edges: Array<DirectoryGroupEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DirectoryGroupEdge = {
  __typename?: 'DirectoryGroupEdge';
  cursor: Scalars['String']['output'];
  node: DirectoryGroup;
};

export type DirectoryGroupEntry = {
  __typename?: 'DirectoryGroupEntry';
  id: Scalars['ID']['output'];
  owner: DirectoryGroup;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DirectoryGroupFilter = {
  and?: InputMaybe<Array<DirectoryGroupFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DirectoryGroupState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DirectoryGroupMatch = DirectoryGroup | DirectoryGroupEntry;

export enum DirectoryGroupState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DispatchStop = EnterpriseEntity & {
  __typename?: 'DispatchStop';
  code: Scalars['String']['output'];
  entries: Array<DispatchStopEntry>;
  fuelLog?: Maybe<FuelLog>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: DispatchStopState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DispatchStopEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DispatchStopChangeEvent = {
  __typename?: 'DispatchStopChangeEvent';
  entity: DispatchStop;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DispatchStopState>;
};

export type DispatchStopConnection = {
  __typename?: 'DispatchStopConnection';
  edges: Array<DispatchStopEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DispatchStopEdge = {
  __typename?: 'DispatchStopEdge';
  cursor: Scalars['String']['output'];
  node: DispatchStop;
};

export type DispatchStopEntry = {
  __typename?: 'DispatchStopEntry';
  id: Scalars['ID']['output'];
  owner: DispatchStop;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DispatchStopFilter = {
  and?: InputMaybe<Array<DispatchStopFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DispatchStopState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DispatchStopMatch = DispatchStop | DispatchStopEntry;

export enum DispatchStopState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DnsRecord = EnterpriseEntity & {
  __typename?: 'DnsRecord';
  code: Scalars['String']['output'];
  entries: Array<DnsRecordEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: DnsRecordState;
  updatedAt: Scalars['DateTime']['output'];
  vpcNetwork?: Maybe<VpcNetwork>;
};


export type DnsRecordEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DnsRecordChangeEvent = {
  __typename?: 'DnsRecordChangeEvent';
  entity: DnsRecord;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DnsRecordState>;
};

export type DnsRecordConnection = {
  __typename?: 'DnsRecordConnection';
  edges: Array<DnsRecordEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DnsRecordEdge = {
  __typename?: 'DnsRecordEdge';
  cursor: Scalars['String']['output'];
  node: DnsRecord;
};

export type DnsRecordEntry = {
  __typename?: 'DnsRecordEntry';
  id: Scalars['ID']['output'];
  owner: DnsRecord;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DnsRecordFilter = {
  and?: InputMaybe<Array<DnsRecordFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DnsRecordState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DnsRecordMatch = DnsRecord | DnsRecordEntry;

export enum DnsRecordState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DnsZone = EnterpriseEntity & {
  __typename?: 'DnsZone';
  code: Scalars['String']['output'];
  dnsRecord?: Maybe<DnsRecord>;
  entries: Array<DnsZoneEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: DnsZoneState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DnsZoneEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DnsZoneChangeEvent = {
  __typename?: 'DnsZoneChangeEvent';
  entity: DnsZone;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DnsZoneState>;
};

export type DnsZoneConnection = {
  __typename?: 'DnsZoneConnection';
  edges: Array<DnsZoneEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DnsZoneEdge = {
  __typename?: 'DnsZoneEdge';
  cursor: Scalars['String']['output'];
  node: DnsZone;
};

export type DnsZoneEntry = {
  __typename?: 'DnsZoneEntry';
  id: Scalars['ID']['output'];
  owner: DnsZone;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DnsZoneFilter = {
  and?: InputMaybe<Array<DnsZoneFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DnsZoneState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DnsZoneMatch = DnsZone | DnsZoneEntry;

export enum DnsZoneState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DocumentFolder = EnterpriseEntity & {
  __typename?: 'DocumentFolder';
  code: Scalars['String']['output'];
  documentPage?: Maybe<DocumentPage>;
  entries: Array<DocumentFolderEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: DocumentFolderState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DocumentFolderEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DocumentFolderChangeEvent = {
  __typename?: 'DocumentFolderChangeEvent';
  entity: DocumentFolder;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DocumentFolderState>;
};

export type DocumentFolderConnection = {
  __typename?: 'DocumentFolderConnection';
  edges: Array<DocumentFolderEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DocumentFolderEdge = {
  __typename?: 'DocumentFolderEdge';
  cursor: Scalars['String']['output'];
  node: DocumentFolder;
};

export type DocumentFolderEntry = {
  __typename?: 'DocumentFolderEntry';
  id: Scalars['ID']['output'];
  owner: DocumentFolder;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DocumentFolderFilter = {
  and?: InputMaybe<Array<DocumentFolderFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DocumentFolderState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DocumentFolderMatch = DocumentFolder | DocumentFolderEntry;

export enum DocumentFolderState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type DocumentPage = EnterpriseEntity & {
  __typename?: 'DocumentPage';
  code: Scalars['String']['output'];
  entries: Array<DocumentPageEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  pageComment?: Maybe<PageComment>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: DocumentPageState;
  updatedAt: Scalars['DateTime']['output'];
};


export type DocumentPageEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type DocumentPageChangeEvent = {
  __typename?: 'DocumentPageChangeEvent';
  entity: DocumentPage;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<DocumentPageState>;
};

export type DocumentPageConnection = {
  __typename?: 'DocumentPageConnection';
  edges: Array<DocumentPageEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type DocumentPageEdge = {
  __typename?: 'DocumentPageEdge';
  cursor: Scalars['String']['output'];
  node: DocumentPage;
};

export type DocumentPageEntry = {
  __typename?: 'DocumentPageEntry';
  id: Scalars['ID']['output'];
  owner: DocumentPage;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type DocumentPageFilter = {
  and?: InputMaybe<Array<DocumentPageFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<DocumentPageState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type DocumentPageMatch = DocumentPage | DocumentPageEntry;

export enum DocumentPageState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type EmailTemplate = EnterpriseEntity & {
  __typename?: 'EmailTemplate';
  code: Scalars['String']['output'];
  entries: Array<EmailTemplateEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  smsDispatch?: Maybe<SmsDispatch>;
  state: EmailTemplateState;
  updatedAt: Scalars['DateTime']['output'];
};


export type EmailTemplateEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type EmailTemplateChangeEvent = {
  __typename?: 'EmailTemplateChangeEvent';
  entity: EmailTemplate;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<EmailTemplateState>;
};

export type EmailTemplateConnection = {
  __typename?: 'EmailTemplateConnection';
  edges: Array<EmailTemplateEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type EmailTemplateEdge = {
  __typename?: 'EmailTemplateEdge';
  cursor: Scalars['String']['output'];
  node: EmailTemplate;
};

export type EmailTemplateEntry = {
  __typename?: 'EmailTemplateEntry';
  id: Scalars['ID']['output'];
  owner: EmailTemplate;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type EmailTemplateFilter = {
  and?: InputMaybe<Array<EmailTemplateFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<EmailTemplateState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type EmailTemplateMatch = EmailTemplate | EmailTemplateEntry;

export enum EmailTemplateState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type EnterpriseEntity = {
  id: Scalars['ID']['output'];
  publicId: Scalars['UUID']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type Environment = EnterpriseEntity & {
  __typename?: 'Environment';
  code: Scalars['String']['output'];
  entries: Array<EnvironmentEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  secret?: Maybe<Secret>;
  state: EnvironmentState;
  updatedAt: Scalars['DateTime']['output'];
};


export type EnvironmentEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type EnvironmentChangeEvent = {
  __typename?: 'EnvironmentChangeEvent';
  entity: Environment;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<EnvironmentState>;
};

export type EnvironmentConnection = {
  __typename?: 'EnvironmentConnection';
  edges: Array<EnvironmentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type EnvironmentEdge = {
  __typename?: 'EnvironmentEdge';
  cursor: Scalars['String']['output'];
  node: Environment;
};

export type EnvironmentEntry = {
  __typename?: 'EnvironmentEntry';
  id: Scalars['ID']['output'];
  owner: Environment;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type EnvironmentFilter = {
  and?: InputMaybe<Array<EnvironmentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<EnvironmentState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type EnvironmentMatch = Environment | EnvironmentEntry;

export enum EnvironmentState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type EquipmentAsset = EnterpriseEntity & {
  __typename?: 'EquipmentAsset';
  code: Scalars['String']['output'];
  entries: Array<EquipmentAssetEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  sensorReading?: Maybe<SensorReading>;
  state: EquipmentAssetState;
  updatedAt: Scalars['DateTime']['output'];
};


export type EquipmentAssetEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type EquipmentAssetChangeEvent = {
  __typename?: 'EquipmentAssetChangeEvent';
  entity: EquipmentAsset;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<EquipmentAssetState>;
};

export type EquipmentAssetConnection = {
  __typename?: 'EquipmentAssetConnection';
  edges: Array<EquipmentAssetEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type EquipmentAssetEdge = {
  __typename?: 'EquipmentAssetEdge';
  cursor: Scalars['String']['output'];
  node: EquipmentAsset;
};

export type EquipmentAssetEntry = {
  __typename?: 'EquipmentAssetEntry';
  id: Scalars['ID']['output'];
  owner: EquipmentAsset;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type EquipmentAssetFilter = {
  and?: InputMaybe<Array<EquipmentAssetFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<EquipmentAssetState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type EquipmentAssetMatch = EquipmentAsset | EquipmentAssetEntry;

export enum EquipmentAssetState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type EscalationPolicy = EnterpriseEntity & {
  __typename?: 'EscalationPolicy';
  code: Scalars['String']['output'];
  entries: Array<EscalationPolicyEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  onCallShift?: Maybe<OnCallShift>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: EscalationPolicyState;
  updatedAt: Scalars['DateTime']['output'];
};


export type EscalationPolicyEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type EscalationPolicyChangeEvent = {
  __typename?: 'EscalationPolicyChangeEvent';
  entity: EscalationPolicy;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<EscalationPolicyState>;
};

export type EscalationPolicyConnection = {
  __typename?: 'EscalationPolicyConnection';
  edges: Array<EscalationPolicyEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type EscalationPolicyEdge = {
  __typename?: 'EscalationPolicyEdge';
  cursor: Scalars['String']['output'];
  node: EscalationPolicy;
};

export type EscalationPolicyEntry = {
  __typename?: 'EscalationPolicyEntry';
  id: Scalars['ID']['output'];
  owner: EscalationPolicy;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type EscalationPolicyFilter = {
  and?: InputMaybe<Array<EscalationPolicyFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<EscalationPolicyState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type EscalationPolicyMatch = EscalationPolicy | EscalationPolicyEntry;

export enum EscalationPolicyState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type EventStream = EnterpriseEntity & {
  __typename?: 'EventStream';
  code: Scalars['String']['output'];
  entries: Array<EventStreamEntry>;
  eventSubscription?: Maybe<EventSubscription>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: EventStreamState;
  updatedAt: Scalars['DateTime']['output'];
};


export type EventStreamEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type EventStreamChangeEvent = {
  __typename?: 'EventStreamChangeEvent';
  entity: EventStream;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<EventStreamState>;
};

export type EventStreamConnection = {
  __typename?: 'EventStreamConnection';
  edges: Array<EventStreamEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type EventStreamEdge = {
  __typename?: 'EventStreamEdge';
  cursor: Scalars['String']['output'];
  node: EventStream;
};

export type EventStreamEntry = {
  __typename?: 'EventStreamEntry';
  id: Scalars['ID']['output'];
  owner: EventStream;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type EventStreamFilter = {
  and?: InputMaybe<Array<EventStreamFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<EventStreamState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type EventStreamMatch = EventStream | EventStreamEntry;

export enum EventStreamState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type EventSubscription = EnterpriseEntity & {
  __typename?: 'EventSubscription';
  code: Scalars['String']['output'];
  deadLetterItem?: Maybe<DeadLetterItem>;
  entries: Array<EventSubscriptionEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: EventSubscriptionState;
  updatedAt: Scalars['DateTime']['output'];
};


export type EventSubscriptionEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type EventSubscriptionChangeEvent = {
  __typename?: 'EventSubscriptionChangeEvent';
  entity: EventSubscription;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<EventSubscriptionState>;
};

export type EventSubscriptionConnection = {
  __typename?: 'EventSubscriptionConnection';
  edges: Array<EventSubscriptionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type EventSubscriptionEdge = {
  __typename?: 'EventSubscriptionEdge';
  cursor: Scalars['String']['output'];
  node: EventSubscription;
};

export type EventSubscriptionEntry = {
  __typename?: 'EventSubscriptionEntry';
  id: Scalars['ID']['output'];
  owner: EventSubscription;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type EventSubscriptionFilter = {
  and?: InputMaybe<Array<EventSubscriptionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<EventSubscriptionState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type EventSubscriptionMatch = EventSubscription | EventSubscriptionEntry;

export enum EventSubscriptionState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type EvidenceFile = EnterpriseEntity & {
  __typename?: 'EvidenceFile';
  code: Scalars['String']['output'];
  entries: Array<EvidenceFileEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  metricRollup?: Maybe<MetricRollup>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: EvidenceFileState;
  updatedAt: Scalars['DateTime']['output'];
};


export type EvidenceFileEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type EvidenceFileChangeEvent = {
  __typename?: 'EvidenceFileChangeEvent';
  entity: EvidenceFile;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<EvidenceFileState>;
};

export type EvidenceFileConnection = {
  __typename?: 'EvidenceFileConnection';
  edges: Array<EvidenceFileEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type EvidenceFileEdge = {
  __typename?: 'EvidenceFileEdge';
  cursor: Scalars['String']['output'];
  node: EvidenceFile;
};

export type EvidenceFileEntry = {
  __typename?: 'EvidenceFileEntry';
  id: Scalars['ID']['output'];
  owner: EvidenceFile;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type EvidenceFileFilter = {
  and?: InputMaybe<Array<EvidenceFileFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<EvidenceFileState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type EvidenceFileMatch = EvidenceFile | EvidenceFileEntry;

export enum EvidenceFileState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ExpenseReport = EnterpriseEntity & {
  __typename?: 'ExpenseReport';
  code: Scalars['String']['output'];
  entries: Array<ExpenseReportEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  receiptScan?: Maybe<ReceiptScan>;
  score: Scalars['Decimal']['output'];
  state: ExpenseReportState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ExpenseReportEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ExpenseReportChangeEvent = {
  __typename?: 'ExpenseReportChangeEvent';
  entity: ExpenseReport;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ExpenseReportState>;
};

export type ExpenseReportConnection = {
  __typename?: 'ExpenseReportConnection';
  edges: Array<ExpenseReportEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ExpenseReportEdge = {
  __typename?: 'ExpenseReportEdge';
  cursor: Scalars['String']['output'];
  node: ExpenseReport;
};

export type ExpenseReportEntry = {
  __typename?: 'ExpenseReportEntry';
  id: Scalars['ID']['output'];
  owner: ExpenseReport;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ExpenseReportFilter = {
  and?: InputMaybe<Array<ExpenseReportFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ExpenseReportState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ExpenseReportMatch = ExpenseReport | ExpenseReportEntry;

export enum ExpenseReportState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ExperimentArm = EnterpriseEntity & {
  __typename?: 'ExperimentArm';
  code: Scalars['String']['output'];
  entries: Array<ExperimentArmEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ExperimentArmState;
  telemetrySpan?: Maybe<TelemetrySpan>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ExperimentArmEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ExperimentArmChangeEvent = {
  __typename?: 'ExperimentArmChangeEvent';
  entity: ExperimentArm;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ExperimentArmState>;
};

export type ExperimentArmConnection = {
  __typename?: 'ExperimentArmConnection';
  edges: Array<ExperimentArmEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ExperimentArmEdge = {
  __typename?: 'ExperimentArmEdge';
  cursor: Scalars['String']['output'];
  node: ExperimentArm;
};

export type ExperimentArmEntry = {
  __typename?: 'ExperimentArmEntry';
  id: Scalars['ID']['output'];
  owner: ExperimentArm;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ExperimentArmFilter = {
  and?: InputMaybe<Array<ExperimentArmFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ExperimentArmState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ExperimentArmMatch = ExperimentArm | ExperimentArmEntry;

export enum ExperimentArmState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ExportTask = EnterpriseEntity & {
  __typename?: 'ExportTask';
  code: Scalars['String']['output'];
  entries: Array<ExportTaskEntry>;
  id: Scalars['ID']['output'];
  importBatch?: Maybe<ImportBatch>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ExportTaskState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ExportTaskEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ExportTaskChangeEvent = {
  __typename?: 'ExportTaskChangeEvent';
  entity: ExportTask;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ExportTaskState>;
};

export type ExportTaskConnection = {
  __typename?: 'ExportTaskConnection';
  edges: Array<ExportTaskEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ExportTaskEdge = {
  __typename?: 'ExportTaskEdge';
  cursor: Scalars['String']['output'];
  node: ExportTask;
};

export type ExportTaskEntry = {
  __typename?: 'ExportTaskEntry';
  id: Scalars['ID']['output'];
  owner: ExportTask;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ExportTaskFilter = {
  and?: InputMaybe<Array<ExportTaskFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ExportTaskState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ExportTaskMatch = ExportTask | ExportTaskEntry;

export enum ExportTaskState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type FacilityZone = EnterpriseEntity & {
  __typename?: 'FacilityZone';
  code: Scalars['String']['output'];
  entries: Array<FacilityZoneEntry>;
  floorPlan?: Maybe<FloorPlan>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: FacilityZoneState;
  updatedAt: Scalars['DateTime']['output'];
};


export type FacilityZoneEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FacilityZoneChangeEvent = {
  __typename?: 'FacilityZoneChangeEvent';
  entity: FacilityZone;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<FacilityZoneState>;
};

export type FacilityZoneConnection = {
  __typename?: 'FacilityZoneConnection';
  edges: Array<FacilityZoneEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FacilityZoneEdge = {
  __typename?: 'FacilityZoneEdge';
  cursor: Scalars['String']['output'];
  node: FacilityZone;
};

export type FacilityZoneEntry = {
  __typename?: 'FacilityZoneEntry';
  id: Scalars['ID']['output'];
  owner: FacilityZone;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type FacilityZoneFilter = {
  and?: InputMaybe<Array<FacilityZoneFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<FacilityZoneState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FacilityZoneMatch = FacilityZone | FacilityZoneEntry;

export enum FacilityZoneState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type FeatureFlag = EnterpriseEntity & {
  __typename?: 'FeatureFlag';
  code: Scalars['String']['output'];
  entries: Array<FeatureFlagEntry>;
  flagRule?: Maybe<FlagRule>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: FeatureFlagState;
  updatedAt: Scalars['DateTime']['output'];
};


export type FeatureFlagEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FeatureFlagChangeEvent = {
  __typename?: 'FeatureFlagChangeEvent';
  entity: FeatureFlag;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<FeatureFlagState>;
};

export type FeatureFlagConnection = {
  __typename?: 'FeatureFlagConnection';
  edges: Array<FeatureFlagEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FeatureFlagEdge = {
  __typename?: 'FeatureFlagEdge';
  cursor: Scalars['String']['output'];
  node: FeatureFlag;
};

export type FeatureFlagEntry = {
  __typename?: 'FeatureFlagEntry';
  id: Scalars['ID']['output'];
  owner: FeatureFlag;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type FeatureFlagFilter = {
  and?: InputMaybe<Array<FeatureFlagFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<FeatureFlagState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FeatureFlagMatch = FeatureFlag | FeatureFlagEntry;

export enum FeatureFlagState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type FeedbackEntry = EnterpriseEntity & {
  __typename?: 'FeedbackEntry';
  code: Scalars['String']['output'];
  entries: Array<FeedbackEntryEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: FeedbackEntryState;
  surveyResponse?: Maybe<SurveyResponse>;
  updatedAt: Scalars['DateTime']['output'];
};


export type FeedbackEntryEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FeedbackEntryChangeEvent = {
  __typename?: 'FeedbackEntryChangeEvent';
  entity: FeedbackEntry;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<FeedbackEntryState>;
};

export type FeedbackEntryConnection = {
  __typename?: 'FeedbackEntryConnection';
  edges: Array<FeedbackEntryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FeedbackEntryEdge = {
  __typename?: 'FeedbackEntryEdge';
  cursor: Scalars['String']['output'];
  node: FeedbackEntry;
};

export type FeedbackEntryEntry = {
  __typename?: 'FeedbackEntryEntry';
  id: Scalars['ID']['output'];
  owner: FeedbackEntry;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type FeedbackEntryFilter = {
  and?: InputMaybe<Array<FeedbackEntryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<FeedbackEntryState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FeedbackEntryMatch = FeedbackEntry | FeedbackEntryEntry;

export enum FeedbackEntryState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type FieldMapping = EnterpriseEntity & {
  __typename?: 'FieldMapping';
  code: Scalars['String']['output'];
  conflictRecord?: Maybe<ConflictRecord>;
  entries: Array<FieldMappingEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: FieldMappingState;
  updatedAt: Scalars['DateTime']['output'];
};


export type FieldMappingEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FieldMappingChangeEvent = {
  __typename?: 'FieldMappingChangeEvent';
  entity: FieldMapping;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<FieldMappingState>;
};

export type FieldMappingConnection = {
  __typename?: 'FieldMappingConnection';
  edges: Array<FieldMappingEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FieldMappingEdge = {
  __typename?: 'FieldMappingEdge';
  cursor: Scalars['String']['output'];
  node: FieldMapping;
};

export type FieldMappingEntry = {
  __typename?: 'FieldMappingEntry';
  id: Scalars['ID']['output'];
  owner: FieldMapping;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type FieldMappingFilter = {
  and?: InputMaybe<Array<FieldMappingFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<FieldMappingState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FieldMappingMatch = FieldMapping | FieldMappingEntry;

export enum FieldMappingState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type FileAttachment = EnterpriseEntity & {
  __typename?: 'FileAttachment';
  code: Scalars['String']['output'];
  documentFolder?: Maybe<DocumentFolder>;
  entries: Array<FileAttachmentEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: FileAttachmentState;
  updatedAt: Scalars['DateTime']['output'];
};


export type FileAttachmentEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FileAttachmentChangeEvent = {
  __typename?: 'FileAttachmentChangeEvent';
  entity: FileAttachment;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<FileAttachmentState>;
};

export type FileAttachmentConnection = {
  __typename?: 'FileAttachmentConnection';
  edges: Array<FileAttachmentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FileAttachmentEdge = {
  __typename?: 'FileAttachmentEdge';
  cursor: Scalars['String']['output'];
  node: FileAttachment;
};

export type FileAttachmentEntry = {
  __typename?: 'FileAttachmentEntry';
  id: Scalars['ID']['output'];
  owner: FileAttachment;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type FileAttachmentFilter = {
  and?: InputMaybe<Array<FileAttachmentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<FileAttachmentState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FileAttachmentMatch = FileAttachment | FileAttachmentEntry;

export enum FileAttachmentState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type FirewallRule = EnterpriseEntity & {
  __typename?: 'FirewallRule';
  code: Scalars['String']['output'];
  dnsZone?: Maybe<DnsZone>;
  entries: Array<FirewallRuleEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: FirewallRuleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type FirewallRuleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FirewallRuleChangeEvent = {
  __typename?: 'FirewallRuleChangeEvent';
  entity: FirewallRule;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<FirewallRuleState>;
};

export type FirewallRuleConnection = {
  __typename?: 'FirewallRuleConnection';
  edges: Array<FirewallRuleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FirewallRuleEdge = {
  __typename?: 'FirewallRuleEdge';
  cursor: Scalars['String']['output'];
  node: FirewallRule;
};

export type FirewallRuleEntry = {
  __typename?: 'FirewallRuleEntry';
  id: Scalars['ID']['output'];
  owner: FirewallRule;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type FirewallRuleFilter = {
  and?: InputMaybe<Array<FirewallRuleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<FirewallRuleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FirewallRuleMatch = FirewallRule | FirewallRuleEntry;

export enum FirewallRuleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type FiscalQuarter = EnterpriseEntity & {
  __typename?: 'FiscalQuarter';
  budgetLine?: Maybe<BudgetLine>;
  code: Scalars['String']['output'];
  entries: Array<FiscalQuarterEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: FiscalQuarterState;
  updatedAt: Scalars['DateTime']['output'];
};


export type FiscalQuarterEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FiscalQuarterChangeEvent = {
  __typename?: 'FiscalQuarterChangeEvent';
  entity: FiscalQuarter;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<FiscalQuarterState>;
};

export type FiscalQuarterConnection = {
  __typename?: 'FiscalQuarterConnection';
  edges: Array<FiscalQuarterEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FiscalQuarterEdge = {
  __typename?: 'FiscalQuarterEdge';
  cursor: Scalars['String']['output'];
  node: FiscalQuarter;
};

export type FiscalQuarterEntry = {
  __typename?: 'FiscalQuarterEntry';
  id: Scalars['ID']['output'];
  owner: FiscalQuarter;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type FiscalQuarterFilter = {
  and?: InputMaybe<Array<FiscalQuarterFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<FiscalQuarterState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FiscalQuarterMatch = FiscalQuarter | FiscalQuarterEntry;

export enum FiscalQuarterState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type FlagRule = EnterpriseEntity & {
  __typename?: 'FlagRule';
  code: Scalars['String']['output'];
  entries: Array<FlagRuleEntry>;
  experimentArm?: Maybe<ExperimentArm>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: FlagRuleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type FlagRuleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FlagRuleChangeEvent = {
  __typename?: 'FlagRuleChangeEvent';
  entity: FlagRule;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<FlagRuleState>;
};

export type FlagRuleConnection = {
  __typename?: 'FlagRuleConnection';
  edges: Array<FlagRuleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FlagRuleEdge = {
  __typename?: 'FlagRuleEdge';
  cursor: Scalars['String']['output'];
  node: FlagRule;
};

export type FlagRuleEntry = {
  __typename?: 'FlagRuleEntry';
  id: Scalars['ID']['output'];
  owner: FlagRule;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type FlagRuleFilter = {
  and?: InputMaybe<Array<FlagRuleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<FlagRuleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FlagRuleMatch = FlagRule | FlagRuleEntry;

export enum FlagRuleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type FleetAsset = EnterpriseEntity & {
  __typename?: 'FleetAsset';
  code: Scalars['String']['output'];
  entries: Array<FleetAssetEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  routeManifest?: Maybe<RouteManifest>;
  score: Scalars['Decimal']['output'];
  state: FleetAssetState;
  updatedAt: Scalars['DateTime']['output'];
};


export type FleetAssetEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FleetAssetChangeEvent = {
  __typename?: 'FleetAssetChangeEvent';
  entity: FleetAsset;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<FleetAssetState>;
};

export type FleetAssetConnection = {
  __typename?: 'FleetAssetConnection';
  edges: Array<FleetAssetEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FleetAssetEdge = {
  __typename?: 'FleetAssetEdge';
  cursor: Scalars['String']['output'];
  node: FleetAsset;
};

export type FleetAssetEntry = {
  __typename?: 'FleetAssetEntry';
  id: Scalars['ID']['output'];
  owner: FleetAsset;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type FleetAssetFilter = {
  and?: InputMaybe<Array<FleetAssetFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<FleetAssetState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FleetAssetMatch = FleetAsset | FleetAssetEntry;

export enum FleetAssetState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type FloorPlan = EnterpriseEntity & {
  __typename?: 'FloorPlan';
  code: Scalars['String']['output'];
  deskBooking?: Maybe<DeskBooking>;
  entries: Array<FloorPlanEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: FloorPlanState;
  updatedAt: Scalars['DateTime']['output'];
};


export type FloorPlanEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FloorPlanChangeEvent = {
  __typename?: 'FloorPlanChangeEvent';
  entity: FloorPlan;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<FloorPlanState>;
};

export type FloorPlanConnection = {
  __typename?: 'FloorPlanConnection';
  edges: Array<FloorPlanEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FloorPlanEdge = {
  __typename?: 'FloorPlanEdge';
  cursor: Scalars['String']['output'];
  node: FloorPlan;
};

export type FloorPlanEntry = {
  __typename?: 'FloorPlanEntry';
  id: Scalars['ID']['output'];
  owner: FloorPlan;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type FloorPlanFilter = {
  and?: InputMaybe<Array<FloorPlanFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<FloorPlanState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FloorPlanMatch = FloorPlan | FloorPlanEntry;

export enum FloorPlanState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ForecastScenario = EnterpriseEntity & {
  __typename?: 'ForecastScenario';
  cashPosition?: Maybe<CashPosition>;
  code: Scalars['String']['output'];
  entries: Array<ForecastScenarioEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ForecastScenarioState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ForecastScenarioEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ForecastScenarioChangeEvent = {
  __typename?: 'ForecastScenarioChangeEvent';
  entity: ForecastScenario;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ForecastScenarioState>;
};

export type ForecastScenarioConnection = {
  __typename?: 'ForecastScenarioConnection';
  edges: Array<ForecastScenarioEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ForecastScenarioEdge = {
  __typename?: 'ForecastScenarioEdge';
  cursor: Scalars['String']['output'];
  node: ForecastScenario;
};

export type ForecastScenarioEntry = {
  __typename?: 'ForecastScenarioEntry';
  id: Scalars['ID']['output'];
  owner: ForecastScenario;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ForecastScenarioFilter = {
  and?: InputMaybe<Array<ForecastScenarioFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ForecastScenarioState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ForecastScenarioMatch = ForecastScenario | ForecastScenarioEntry;

export enum ForecastScenarioState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type FreightQuote = EnterpriseEntity & {
  __typename?: 'FreightQuote';
  code: Scalars['String']['output'];
  entries: Array<FreightQuoteEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  ledgerBook?: Maybe<LedgerBook>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: FreightQuoteState;
  updatedAt: Scalars['DateTime']['output'];
};


export type FreightQuoteEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FreightQuoteChangeEvent = {
  __typename?: 'FreightQuoteChangeEvent';
  entity: FreightQuote;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<FreightQuoteState>;
};

export type FreightQuoteConnection = {
  __typename?: 'FreightQuoteConnection';
  edges: Array<FreightQuoteEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FreightQuoteEdge = {
  __typename?: 'FreightQuoteEdge';
  cursor: Scalars['String']['output'];
  node: FreightQuote;
};

export type FreightQuoteEntry = {
  __typename?: 'FreightQuoteEntry';
  id: Scalars['ID']['output'];
  owner: FreightQuote;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type FreightQuoteFilter = {
  and?: InputMaybe<Array<FreightQuoteFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<FreightQuoteState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FreightQuoteMatch = FreightQuote | FreightQuoteEntry;

export enum FreightQuoteState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type FuelLog = EnterpriseEntity & {
  __typename?: 'FuelLog';
  code: Scalars['String']['output'];
  customsManifest?: Maybe<CustomsManifest>;
  entries: Array<FuelLogEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: FuelLogState;
  updatedAt: Scalars['DateTime']['output'];
};


export type FuelLogEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FuelLogChangeEvent = {
  __typename?: 'FuelLogChangeEvent';
  entity: FuelLog;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<FuelLogState>;
};

export type FuelLogConnection = {
  __typename?: 'FuelLogConnection';
  edges: Array<FuelLogEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FuelLogEdge = {
  __typename?: 'FuelLogEdge';
  cursor: Scalars['String']['output'];
  node: FuelLog;
};

export type FuelLogEntry = {
  __typename?: 'FuelLogEntry';
  id: Scalars['ID']['output'];
  owner: FuelLog;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type FuelLogFilter = {
  and?: InputMaybe<Array<FuelLogFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<FuelLogState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FuelLogMatch = FuelLog | FuelLogEntry;

export enum FuelLogState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type FulfillmentOrder = EnterpriseEntity & {
  __typename?: 'FulfillmentOrder';
  code: Scalars['String']['output'];
  entries: Array<FulfillmentOrderEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  pickList?: Maybe<PickList>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: FulfillmentOrderState;
  updatedAt: Scalars['DateTime']['output'];
};


export type FulfillmentOrderEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type FulfillmentOrderChangeEvent = {
  __typename?: 'FulfillmentOrderChangeEvent';
  entity: FulfillmentOrder;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<FulfillmentOrderState>;
};

export type FulfillmentOrderConnection = {
  __typename?: 'FulfillmentOrderConnection';
  edges: Array<FulfillmentOrderEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type FulfillmentOrderEdge = {
  __typename?: 'FulfillmentOrderEdge';
  cursor: Scalars['String']['output'];
  node: FulfillmentOrder;
};

export type FulfillmentOrderEntry = {
  __typename?: 'FulfillmentOrderEntry';
  id: Scalars['ID']['output'];
  owner: FulfillmentOrder;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type FulfillmentOrderFilter = {
  and?: InputMaybe<Array<FulfillmentOrderFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<FulfillmentOrderState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type FulfillmentOrderMatch = FulfillmentOrder | FulfillmentOrderEntry;

export enum FulfillmentOrderState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type GatewayPeer = EnterpriseEntity & {
  __typename?: 'GatewayPeer';
  code: Scalars['String']['output'];
  entries: Array<GatewayPeerEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: GatewayPeerState;
  tunnelEndpoint?: Maybe<TunnelEndpoint>;
  updatedAt: Scalars['DateTime']['output'];
};


export type GatewayPeerEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type GatewayPeerChangeEvent = {
  __typename?: 'GatewayPeerChangeEvent';
  entity: GatewayPeer;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<GatewayPeerState>;
};

export type GatewayPeerConnection = {
  __typename?: 'GatewayPeerConnection';
  edges: Array<GatewayPeerEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type GatewayPeerEdge = {
  __typename?: 'GatewayPeerEdge';
  cursor: Scalars['String']['output'];
  node: GatewayPeer;
};

export type GatewayPeerEntry = {
  __typename?: 'GatewayPeerEntry';
  id: Scalars['ID']['output'];
  owner: GatewayPeer;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type GatewayPeerFilter = {
  and?: InputMaybe<Array<GatewayPeerFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<GatewayPeerState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type GatewayPeerMatch = GatewayPeer | GatewayPeerEntry;

export enum GatewayPeerState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type GlossaryTerm = EnterpriseEntity & {
  __typename?: 'GlossaryTerm';
  code: Scalars['String']['output'];
  entries: Array<GlossaryTermEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  ownershipTag?: Maybe<OwnershipTag>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: GlossaryTermState;
  updatedAt: Scalars['DateTime']['output'];
};


export type GlossaryTermEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type GlossaryTermChangeEvent = {
  __typename?: 'GlossaryTermChangeEvent';
  entity: GlossaryTerm;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<GlossaryTermState>;
};

export type GlossaryTermConnection = {
  __typename?: 'GlossaryTermConnection';
  edges: Array<GlossaryTermEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type GlossaryTermEdge = {
  __typename?: 'GlossaryTermEdge';
  cursor: Scalars['String']['output'];
  node: GlossaryTerm;
};

export type GlossaryTermEntry = {
  __typename?: 'GlossaryTermEntry';
  id: Scalars['ID']['output'];
  owner: GlossaryTerm;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type GlossaryTermFilter = {
  and?: InputMaybe<Array<GlossaryTermFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<GlossaryTermState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type GlossaryTermMatch = GlossaryTerm | GlossaryTermEntry;

export enum GlossaryTermState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type GoalCheckin = EnterpriseEntity & {
  __typename?: 'GoalCheckin';
  code: Scalars['String']['output'];
  entries: Array<GoalCheckinEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  recruitingRole?: Maybe<RecruitingRole>;
  score: Scalars['Decimal']['output'];
  state: GoalCheckinState;
  updatedAt: Scalars['DateTime']['output'];
};


export type GoalCheckinEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type GoalCheckinChangeEvent = {
  __typename?: 'GoalCheckinChangeEvent';
  entity: GoalCheckin;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<GoalCheckinState>;
};

export type GoalCheckinConnection = {
  __typename?: 'GoalCheckinConnection';
  edges: Array<GoalCheckinEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type GoalCheckinEdge = {
  __typename?: 'GoalCheckinEdge';
  cursor: Scalars['String']['output'];
  node: GoalCheckin;
};

export type GoalCheckinEntry = {
  __typename?: 'GoalCheckinEntry';
  id: Scalars['ID']['output'];
  owner: GoalCheckin;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type GoalCheckinFilter = {
  and?: InputMaybe<Array<GoalCheckinFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<GoalCheckinState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type GoalCheckinMatch = GoalCheckin | GoalCheckinEntry;

export enum GoalCheckinState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type GpuAllocation = EnterpriseEntity & {
  __typename?: 'GpuAllocation';
  code: Scalars['String']['output'];
  entries: Array<GpuAllocationEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  quotaUsage?: Maybe<QuotaUsage>;
  score: Scalars['Decimal']['output'];
  state: GpuAllocationState;
  updatedAt: Scalars['DateTime']['output'];
};


export type GpuAllocationEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type GpuAllocationChangeEvent = {
  __typename?: 'GpuAllocationChangeEvent';
  entity: GpuAllocation;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<GpuAllocationState>;
};

export type GpuAllocationConnection = {
  __typename?: 'GpuAllocationConnection';
  edges: Array<GpuAllocationEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type GpuAllocationEdge = {
  __typename?: 'GpuAllocationEdge';
  cursor: Scalars['String']['output'];
  node: GpuAllocation;
};

export type GpuAllocationEntry = {
  __typename?: 'GpuAllocationEntry';
  id: Scalars['ID']['output'];
  owner: GpuAllocation;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type GpuAllocationFilter = {
  and?: InputMaybe<Array<GpuAllocationFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<GpuAllocationState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type GpuAllocationMatch = GpuAllocation | GpuAllocationEntry;

export enum GpuAllocationState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type IdentityProvider = EnterpriseEntity & {
  __typename?: 'IdentityProvider';
  code: Scalars['String']['output'];
  directoryGroup?: Maybe<DirectoryGroup>;
  entries: Array<IdentityProviderEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: IdentityProviderState;
  updatedAt: Scalars['DateTime']['output'];
};


export type IdentityProviderEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type IdentityProviderChangeEvent = {
  __typename?: 'IdentityProviderChangeEvent';
  entity: IdentityProvider;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<IdentityProviderState>;
};

export type IdentityProviderConnection = {
  __typename?: 'IdentityProviderConnection';
  edges: Array<IdentityProviderEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type IdentityProviderEdge = {
  __typename?: 'IdentityProviderEdge';
  cursor: Scalars['String']['output'];
  node: IdentityProvider;
};

export type IdentityProviderEntry = {
  __typename?: 'IdentityProviderEntry';
  id: Scalars['ID']['output'];
  owner: IdentityProvider;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type IdentityProviderFilter = {
  and?: InputMaybe<Array<IdentityProviderFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<IdentityProviderState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type IdentityProviderMatch = IdentityProvider | IdentityProviderEntry;

export enum IdentityProviderState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ImportBatch = EnterpriseEntity & {
  __typename?: 'ImportBatch';
  code: Scalars['String']['output'];
  entries: Array<ImportBatchEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ImportBatchState;
  syncConnector?: Maybe<SyncConnector>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ImportBatchEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ImportBatchChangeEvent = {
  __typename?: 'ImportBatchChangeEvent';
  entity: ImportBatch;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ImportBatchState>;
};

export type ImportBatchConnection = {
  __typename?: 'ImportBatchConnection';
  edges: Array<ImportBatchEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ImportBatchEdge = {
  __typename?: 'ImportBatchEdge';
  cursor: Scalars['String']['output'];
  node: ImportBatch;
};

export type ImportBatchEntry = {
  __typename?: 'ImportBatchEntry';
  id: Scalars['ID']['output'];
  owner: ImportBatch;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ImportBatchFilter = {
  and?: InputMaybe<Array<ImportBatchFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ImportBatchState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ImportBatchMatch = ImportBatch | ImportBatchEntry;

export enum ImportBatchState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type InboxThread = EnterpriseEntity & {
  __typename?: 'InboxThread';
  chatChannel?: Maybe<ChatChannel>;
  code: Scalars['String']['output'];
  entries: Array<InboxThreadEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: InboxThreadState;
  updatedAt: Scalars['DateTime']['output'];
};


export type InboxThreadEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type InboxThreadChangeEvent = {
  __typename?: 'InboxThreadChangeEvent';
  entity: InboxThread;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<InboxThreadState>;
};

export type InboxThreadConnection = {
  __typename?: 'InboxThreadConnection';
  edges: Array<InboxThreadEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type InboxThreadEdge = {
  __typename?: 'InboxThreadEdge';
  cursor: Scalars['String']['output'];
  node: InboxThread;
};

export type InboxThreadEntry = {
  __typename?: 'InboxThreadEntry';
  id: Scalars['ID']['output'];
  owner: InboxThread;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type InboxThreadFilter = {
  and?: InputMaybe<Array<InboxThreadFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<InboxThreadState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type InboxThreadMatch = InboxThread | InboxThreadEntry;

export enum InboxThreadState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type IncidentClaim = EnterpriseEntity & {
  __typename?: 'IncidentClaim';
  code: Scalars['String']['output'];
  entries: Array<IncidentClaimEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  riskMitigation?: Maybe<RiskMitigation>;
  score: Scalars['Decimal']['output'];
  state: IncidentClaimState;
  updatedAt: Scalars['DateTime']['output'];
};


export type IncidentClaimEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type IncidentClaimChangeEvent = {
  __typename?: 'IncidentClaimChangeEvent';
  entity: IncidentClaim;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<IncidentClaimState>;
};

export type IncidentClaimConnection = {
  __typename?: 'IncidentClaimConnection';
  edges: Array<IncidentClaimEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type IncidentClaimEdge = {
  __typename?: 'IncidentClaimEdge';
  cursor: Scalars['String']['output'];
  node: IncidentClaim;
};

export type IncidentClaimEntry = {
  __typename?: 'IncidentClaimEntry';
  id: Scalars['ID']['output'];
  owner: IncidentClaim;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type IncidentClaimFilter = {
  and?: InputMaybe<Array<IncidentClaimFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<IncidentClaimState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type IncidentClaimMatch = IncidentClaim | IncidentClaimEntry;

export enum IncidentClaimState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type IngressRule = EnterpriseEntity & {
  __typename?: 'IngressRule';
  code: Scalars['String']['output'];
  entries: Array<IngressRuleEntry>;
  firewallRule?: Maybe<FirewallRule>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: IngressRuleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type IngressRuleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type IngressRuleChangeEvent = {
  __typename?: 'IngressRuleChangeEvent';
  entity: IngressRule;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<IngressRuleState>;
};

export type IngressRuleConnection = {
  __typename?: 'IngressRuleConnection';
  edges: Array<IngressRuleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type IngressRuleEdge = {
  __typename?: 'IngressRuleEdge';
  cursor: Scalars['String']['output'];
  node: IngressRule;
};

export type IngressRuleEntry = {
  __typename?: 'IngressRuleEntry';
  id: Scalars['ID']['output'];
  owner: IngressRule;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type IngressRuleFilter = {
  and?: InputMaybe<Array<IngressRuleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<IngressRuleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type IngressRuleMatch = IngressRule | IngressRuleEntry;

export enum IngressRuleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type InspectionLot = EnterpriseEntity & {
  __typename?: 'InspectionLot';
  code: Scalars['String']['output'];
  entries: Array<InspectionLotEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  qualityDefect?: Maybe<QualityDefect>;
  score: Scalars['Decimal']['output'];
  state: InspectionLotState;
  updatedAt: Scalars['DateTime']['output'];
};


export type InspectionLotEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type InspectionLotChangeEvent = {
  __typename?: 'InspectionLotChangeEvent';
  entity: InspectionLot;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<InspectionLotState>;
};

export type InspectionLotConnection = {
  __typename?: 'InspectionLotConnection';
  edges: Array<InspectionLotEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type InspectionLotEdge = {
  __typename?: 'InspectionLotEdge';
  cursor: Scalars['String']['output'];
  node: InspectionLot;
};

export type InspectionLotEntry = {
  __typename?: 'InspectionLotEntry';
  id: Scalars['ID']['output'];
  owner: InspectionLot;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type InspectionLotFilter = {
  and?: InputMaybe<Array<InspectionLotFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<InspectionLotState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type InspectionLotMatch = InspectionLot | InspectionLotEntry;

export enum InspectionLotState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type InsurancePolicy = EnterpriseEntity & {
  __typename?: 'InsurancePolicy';
  code: Scalars['String']['output'];
  entries: Array<InsurancePolicyEntry>;
  id: Scalars['ID']['output'];
  incidentClaim?: Maybe<IncidentClaim>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: InsurancePolicyState;
  updatedAt: Scalars['DateTime']['output'];
};


export type InsurancePolicyEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type InsurancePolicyChangeEvent = {
  __typename?: 'InsurancePolicyChangeEvent';
  entity: InsurancePolicy;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<InsurancePolicyState>;
};

export type InsurancePolicyConnection = {
  __typename?: 'InsurancePolicyConnection';
  edges: Array<InsurancePolicyEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type InsurancePolicyEdge = {
  __typename?: 'InsurancePolicyEdge';
  cursor: Scalars['String']['output'];
  node: InsurancePolicy;
};

export type InsurancePolicyEntry = {
  __typename?: 'InsurancePolicyEntry';
  id: Scalars['ID']['output'];
  owner: InsurancePolicy;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type InsurancePolicyFilter = {
  and?: InputMaybe<Array<InsurancePolicyFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<InsurancePolicyState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type InsurancePolicyMatch = InsurancePolicy | InsurancePolicyEntry;

export enum InsurancePolicyState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type InterviewStage = EnterpriseEntity & {
  __typename?: 'InterviewStage';
  code: Scalars['String']['output'];
  entries: Array<InterviewStageEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  offerLetter?: Maybe<OfferLetter>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: InterviewStageState;
  updatedAt: Scalars['DateTime']['output'];
};


export type InterviewStageEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type InterviewStageChangeEvent = {
  __typename?: 'InterviewStageChangeEvent';
  entity: InterviewStage;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<InterviewStageState>;
};

export type InterviewStageConnection = {
  __typename?: 'InterviewStageConnection';
  edges: Array<InterviewStageEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type InterviewStageEdge = {
  __typename?: 'InterviewStageEdge';
  cursor: Scalars['String']['output'];
  node: InterviewStage;
};

export type InterviewStageEntry = {
  __typename?: 'InterviewStageEntry';
  id: Scalars['ID']['output'];
  owner: InterviewStage;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type InterviewStageFilter = {
  and?: InputMaybe<Array<InterviewStageFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<InterviewStageState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type InterviewStageMatch = InterviewStage | InterviewStageEntry;

export enum InterviewStageState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type InventoryLot = EnterpriseEntity & {
  __typename?: 'InventoryLot';
  code: Scalars['String']['output'];
  entries: Array<InventoryLotEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: InventoryLotState;
  stockLedger?: Maybe<StockLedger>;
  updatedAt: Scalars['DateTime']['output'];
};


export type InventoryLotEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type InventoryLotChangeEvent = {
  __typename?: 'InventoryLotChangeEvent';
  entity: InventoryLot;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<InventoryLotState>;
};

export type InventoryLotConnection = {
  __typename?: 'InventoryLotConnection';
  edges: Array<InventoryLotEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type InventoryLotEdge = {
  __typename?: 'InventoryLotEdge';
  cursor: Scalars['String']['output'];
  node: InventoryLot;
};

export type InventoryLotEntry = {
  __typename?: 'InventoryLotEntry';
  id: Scalars['ID']['output'];
  owner: InventoryLot;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type InventoryLotFilter = {
  and?: InputMaybe<Array<InventoryLotFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<InventoryLotState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type InventoryLotMatch = InventoryLot | InventoryLotEntry;

export enum InventoryLotState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type InvoiceCycle = EnterpriseEntity & {
  __typename?: 'InvoiceCycle';
  code: Scalars['String']['output'];
  entries: Array<InvoiceCycleEntry>;
  id: Scalars['ID']['output'];
  invoiceItem?: Maybe<InvoiceItem>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: InvoiceCycleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type InvoiceCycleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type InvoiceCycleChangeEvent = {
  __typename?: 'InvoiceCycleChangeEvent';
  entity: InvoiceCycle;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<InvoiceCycleState>;
};

export type InvoiceCycleConnection = {
  __typename?: 'InvoiceCycleConnection';
  edges: Array<InvoiceCycleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type InvoiceCycleEdge = {
  __typename?: 'InvoiceCycleEdge';
  cursor: Scalars['String']['output'];
  node: InvoiceCycle;
};

export type InvoiceCycleEntry = {
  __typename?: 'InvoiceCycleEntry';
  id: Scalars['ID']['output'];
  owner: InvoiceCycle;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type InvoiceCycleFilter = {
  and?: InputMaybe<Array<InvoiceCycleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<InvoiceCycleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type InvoiceCycleMatch = InvoiceCycle | InvoiceCycleEntry;

export enum InvoiceCycleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type InvoiceItem = EnterpriseEntity & {
  __typename?: 'InvoiceItem';
  code: Scalars['String']['output'];
  creditNote?: Maybe<CreditNote>;
  entries: Array<InvoiceItemEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: InvoiceItemState;
  updatedAt: Scalars['DateTime']['output'];
};


export type InvoiceItemEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type InvoiceItemChangeEvent = {
  __typename?: 'InvoiceItemChangeEvent';
  entity: InvoiceItem;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<InvoiceItemState>;
};

export type InvoiceItemConnection = {
  __typename?: 'InvoiceItemConnection';
  edges: Array<InvoiceItemEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type InvoiceItemEdge = {
  __typename?: 'InvoiceItemEdge';
  cursor: Scalars['String']['output'];
  node: InvoiceItem;
};

export type InvoiceItemEntry = {
  __typename?: 'InvoiceItemEntry';
  id: Scalars['ID']['output'];
  owner: InvoiceItem;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type InvoiceItemFilter = {
  and?: InputMaybe<Array<InvoiceItemFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<InvoiceItemState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type InvoiceItemMatch = InvoiceItem | InvoiceItemEntry;

export enum InvoiceItemState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type JobDefinition = EnterpriseEntity & {
  __typename?: 'JobDefinition';
  code: Scalars['String']['output'];
  entries: Array<JobDefinitionEntry>;
  id: Scalars['ID']['output'];
  jobExecution?: Maybe<JobExecution>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: JobDefinitionState;
  updatedAt: Scalars['DateTime']['output'];
};


export type JobDefinitionEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type JobDefinitionChangeEvent = {
  __typename?: 'JobDefinitionChangeEvent';
  entity: JobDefinition;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<JobDefinitionState>;
};

export type JobDefinitionConnection = {
  __typename?: 'JobDefinitionConnection';
  edges: Array<JobDefinitionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type JobDefinitionEdge = {
  __typename?: 'JobDefinitionEdge';
  cursor: Scalars['String']['output'];
  node: JobDefinition;
};

export type JobDefinitionEntry = {
  __typename?: 'JobDefinitionEntry';
  id: Scalars['ID']['output'];
  owner: JobDefinition;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type JobDefinitionFilter = {
  and?: InputMaybe<Array<JobDefinitionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<JobDefinitionState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type JobDefinitionMatch = JobDefinition | JobDefinitionEntry;

export enum JobDefinitionState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type JobExecution = EnterpriseEntity & {
  __typename?: 'JobExecution';
  code: Scalars['String']['output'];
  cronSchedule?: Maybe<CronSchedule>;
  entries: Array<JobExecutionEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: JobExecutionState;
  updatedAt: Scalars['DateTime']['output'];
};


export type JobExecutionEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type JobExecutionChangeEvent = {
  __typename?: 'JobExecutionChangeEvent';
  entity: JobExecution;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<JobExecutionState>;
};

export type JobExecutionConnection = {
  __typename?: 'JobExecutionConnection';
  edges: Array<JobExecutionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type JobExecutionEdge = {
  __typename?: 'JobExecutionEdge';
  cursor: Scalars['String']['output'];
  node: JobExecution;
};

export type JobExecutionEntry = {
  __typename?: 'JobExecutionEntry';
  id: Scalars['ID']['output'];
  owner: JobExecution;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type JobExecutionFilter = {
  and?: InputMaybe<Array<JobExecutionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<JobExecutionState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type JobExecutionMatch = JobExecution | JobExecutionEntry;

export enum JobExecutionState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type JobPosition = EnterpriseEntity & {
  __typename?: 'JobPosition';
  code: Scalars['String']['output'];
  compensationBand?: Maybe<CompensationBand>;
  entries: Array<JobPositionEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: JobPositionState;
  updatedAt: Scalars['DateTime']['output'];
};


export type JobPositionEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type JobPositionChangeEvent = {
  __typename?: 'JobPositionChangeEvent';
  entity: JobPosition;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<JobPositionState>;
};

export type JobPositionConnection = {
  __typename?: 'JobPositionConnection';
  edges: Array<JobPositionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type JobPositionEdge = {
  __typename?: 'JobPositionEdge';
  cursor: Scalars['String']['output'];
  node: JobPosition;
};

export type JobPositionEntry = {
  __typename?: 'JobPositionEntry';
  id: Scalars['ID']['output'];
  owner: JobPosition;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type JobPositionFilter = {
  and?: InputMaybe<Array<JobPositionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<JobPositionState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type JobPositionMatch = JobPosition | JobPositionEntry;

export enum JobPositionState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type JournalBatch = EnterpriseEntity & {
  __typename?: 'JournalBatch';
  code: Scalars['String']['output'];
  entries: Array<JournalBatchEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  postingLine?: Maybe<PostingLine>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: JournalBatchState;
  updatedAt: Scalars['DateTime']['output'];
};


export type JournalBatchEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type JournalBatchChangeEvent = {
  __typename?: 'JournalBatchChangeEvent';
  entity: JournalBatch;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<JournalBatchState>;
};

export type JournalBatchConnection = {
  __typename?: 'JournalBatchConnection';
  edges: Array<JournalBatchEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type JournalBatchEdge = {
  __typename?: 'JournalBatchEdge';
  cursor: Scalars['String']['output'];
  node: JournalBatch;
};

export type JournalBatchEntry = {
  __typename?: 'JournalBatchEntry';
  id: Scalars['ID']['output'];
  owner: JournalBatch;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type JournalBatchFilter = {
  and?: InputMaybe<Array<JournalBatchFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<JournalBatchState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type JournalBatchMatch = JournalBatch | JournalBatchEntry;

export enum JournalBatchState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type KnowledgeArticle = EnterpriseEntity & {
  __typename?: 'KnowledgeArticle';
  articleRevision?: Maybe<ArticleRevision>;
  code: Scalars['String']['output'];
  entries: Array<KnowledgeArticleEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: KnowledgeArticleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type KnowledgeArticleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type KnowledgeArticleChangeEvent = {
  __typename?: 'KnowledgeArticleChangeEvent';
  entity: KnowledgeArticle;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<KnowledgeArticleState>;
};

export type KnowledgeArticleConnection = {
  __typename?: 'KnowledgeArticleConnection';
  edges: Array<KnowledgeArticleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type KnowledgeArticleEdge = {
  __typename?: 'KnowledgeArticleEdge';
  cursor: Scalars['String']['output'];
  node: KnowledgeArticle;
};

export type KnowledgeArticleEntry = {
  __typename?: 'KnowledgeArticleEntry';
  id: Scalars['ID']['output'];
  owner: KnowledgeArticle;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type KnowledgeArticleFilter = {
  and?: InputMaybe<Array<KnowledgeArticleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<KnowledgeArticleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type KnowledgeArticleMatch = KnowledgeArticle | KnowledgeArticleEntry;

export enum KnowledgeArticleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type LeaveBalance = EnterpriseEntity & {
  __typename?: 'LeaveBalance';
  code: Scalars['String']['output'];
  entries: Array<LeaveBalanceEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: LeaveBalanceState;
  timeSheet?: Maybe<TimeSheet>;
  updatedAt: Scalars['DateTime']['output'];
};


export type LeaveBalanceEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type LeaveBalanceChangeEvent = {
  __typename?: 'LeaveBalanceChangeEvent';
  entity: LeaveBalance;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<LeaveBalanceState>;
};

export type LeaveBalanceConnection = {
  __typename?: 'LeaveBalanceConnection';
  edges: Array<LeaveBalanceEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type LeaveBalanceEdge = {
  __typename?: 'LeaveBalanceEdge';
  cursor: Scalars['String']['output'];
  node: LeaveBalance;
};

export type LeaveBalanceEntry = {
  __typename?: 'LeaveBalanceEntry';
  id: Scalars['ID']['output'];
  owner: LeaveBalance;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type LeaveBalanceFilter = {
  and?: InputMaybe<Array<LeaveBalanceFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<LeaveBalanceState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type LeaveBalanceMatch = LeaveBalance | LeaveBalanceEntry;

export enum LeaveBalanceState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type LedgerBook = EnterpriseEntity & {
  __typename?: 'LedgerBook';
  accountCode?: Maybe<AccountCode>;
  code: Scalars['String']['output'];
  entries: Array<LedgerBookEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: LedgerBookState;
  updatedAt: Scalars['DateTime']['output'];
};


export type LedgerBookEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type LedgerBookChangeEvent = {
  __typename?: 'LedgerBookChangeEvent';
  entity: LedgerBook;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<LedgerBookState>;
};

export type LedgerBookConnection = {
  __typename?: 'LedgerBookConnection';
  edges: Array<LedgerBookEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type LedgerBookEdge = {
  __typename?: 'LedgerBookEdge';
  cursor: Scalars['String']['output'];
  node: LedgerBook;
};

export type LedgerBookEntry = {
  __typename?: 'LedgerBookEntry';
  id: Scalars['ID']['output'];
  owner: LedgerBook;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type LedgerBookFilter = {
  and?: InputMaybe<Array<LedgerBookFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<LedgerBookState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type LedgerBookMatch = LedgerBook | LedgerBookEntry;

export enum LedgerBookState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type LegalEntity = EnterpriseEntity & {
  __typename?: 'LegalEntity';
  code: Scalars['String']['output'];
  entries: Array<LegalEntityEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: LegalEntityState;
  updatedAt: Scalars['DateTime']['output'];
  vendorContract?: Maybe<VendorContract>;
};


export type LegalEntityEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type LegalEntityChangeEvent = {
  __typename?: 'LegalEntityChangeEvent';
  entity: LegalEntity;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<LegalEntityState>;
};

export type LegalEntityConnection = {
  __typename?: 'LegalEntityConnection';
  edges: Array<LegalEntityEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type LegalEntityEdge = {
  __typename?: 'LegalEntityEdge';
  cursor: Scalars['String']['output'];
  node: LegalEntity;
};

export type LegalEntityEntry = {
  __typename?: 'LegalEntityEntry';
  id: Scalars['ID']['output'];
  owner: LegalEntity;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type LegalEntityFilter = {
  and?: InputMaybe<Array<LegalEntityFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<LegalEntityState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type LegalEntityMatch = LegalEntity | LegalEntityEntry;

export enum LegalEntityState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type LicenseKey = EnterpriseEntity & {
  __typename?: 'LicenseKey';
  code: Scalars['String']['output'];
  contractTerm?: Maybe<ContractTerm>;
  entries: Array<LicenseKeyEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: LicenseKeyState;
  updatedAt: Scalars['DateTime']['output'];
};


export type LicenseKeyEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type LicenseKeyChangeEvent = {
  __typename?: 'LicenseKeyChangeEvent';
  entity: LicenseKey;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<LicenseKeyState>;
};

export type LicenseKeyConnection = {
  __typename?: 'LicenseKeyConnection';
  edges: Array<LicenseKeyEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type LicenseKeyEdge = {
  __typename?: 'LicenseKeyEdge';
  cursor: Scalars['String']['output'];
  node: LicenseKey;
};

export type LicenseKeyEntry = {
  __typename?: 'LicenseKeyEntry';
  id: Scalars['ID']['output'];
  owner: LicenseKey;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type LicenseKeyFilter = {
  and?: InputMaybe<Array<LicenseKeyFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<LicenseKeyState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type LicenseKeyMatch = LicenseKey | LicenseKeyEntry;

export enum LicenseKeyState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type LifecycleRule = EnterpriseEntity & {
  __typename?: 'LifecycleRule';
  code: Scalars['String']['output'];
  entries: Array<LifecycleRuleEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  replicationLink?: Maybe<ReplicationLink>;
  score: Scalars['Decimal']['output'];
  state: LifecycleRuleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type LifecycleRuleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type LifecycleRuleChangeEvent = {
  __typename?: 'LifecycleRuleChangeEvent';
  entity: LifecycleRule;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<LifecycleRuleState>;
};

export type LifecycleRuleConnection = {
  __typename?: 'LifecycleRuleConnection';
  edges: Array<LifecycleRuleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type LifecycleRuleEdge = {
  __typename?: 'LifecycleRuleEdge';
  cursor: Scalars['String']['output'];
  node: LifecycleRule;
};

export type LifecycleRuleEntry = {
  __typename?: 'LifecycleRuleEntry';
  id: Scalars['ID']['output'];
  owner: LifecycleRule;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type LifecycleRuleFilter = {
  and?: InputMaybe<Array<LifecycleRuleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<LifecycleRuleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type LifecycleRuleMatch = LifecycleRule | LifecycleRuleEntry;

export enum LifecycleRuleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type LineageEdge = EnterpriseEntity & {
  __typename?: 'LineageEdge';
  code: Scalars['String']['output'];
  entries: Array<LineageEdgeEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  qualityCheck?: Maybe<QualityCheck>;
  score: Scalars['Decimal']['output'];
  state: LineageEdgeState;
  updatedAt: Scalars['DateTime']['output'];
};


export type LineageEdgeEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type LineageEdgeChangeEvent = {
  __typename?: 'LineageEdgeChangeEvent';
  entity: LineageEdge;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<LineageEdgeState>;
};

export type LineageEdgeConnection = {
  __typename?: 'LineageEdgeConnection';
  edges: Array<LineageEdgeEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type LineageEdgeEdge = {
  __typename?: 'LineageEdgeEdge';
  cursor: Scalars['String']['output'];
  node: LineageEdge;
};

export type LineageEdgeEntry = {
  __typename?: 'LineageEdgeEntry';
  id: Scalars['ID']['output'];
  owner: LineageEdge;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type LineageEdgeFilter = {
  and?: InputMaybe<Array<LineageEdgeFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<LineageEdgeState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type LineageEdgeMatch = LineageEdge | LineageEdgeEntry;

export enum LineageEdgeState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type LoadBalancer = EnterpriseEntity & {
  __typename?: 'LoadBalancer';
  code: Scalars['String']['output'];
  entries: Array<LoadBalancerEntry>;
  id: Scalars['ID']['output'];
  ingressRule?: Maybe<IngressRule>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: LoadBalancerState;
  updatedAt: Scalars['DateTime']['output'];
};


export type LoadBalancerEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type LoadBalancerChangeEvent = {
  __typename?: 'LoadBalancerChangeEvent';
  entity: LoadBalancer;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<LoadBalancerState>;
};

export type LoadBalancerConnection = {
  __typename?: 'LoadBalancerConnection';
  edges: Array<LoadBalancerEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type LoadBalancerEdge = {
  __typename?: 'LoadBalancerEdge';
  cursor: Scalars['String']['output'];
  node: LoadBalancer;
};

export type LoadBalancerEntry = {
  __typename?: 'LoadBalancerEntry';
  id: Scalars['ID']['output'];
  owner: LoadBalancer;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type LoadBalancerFilter = {
  and?: InputMaybe<Array<LoadBalancerFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<LoadBalancerState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type LoadBalancerMatch = LoadBalancer | LoadBalancerEntry;

export enum LoadBalancerState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type LogArchive = EnterpriseEntity & {
  __typename?: 'LogArchive';
  code: Scalars['String']['output'];
  entries: Array<LogArchiveEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: LogArchiveState;
  traceSample?: Maybe<TraceSample>;
  updatedAt: Scalars['DateTime']['output'];
};


export type LogArchiveEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type LogArchiveChangeEvent = {
  __typename?: 'LogArchiveChangeEvent';
  entity: LogArchive;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<LogArchiveState>;
};

export type LogArchiveConnection = {
  __typename?: 'LogArchiveConnection';
  edges: Array<LogArchiveEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type LogArchiveEdge = {
  __typename?: 'LogArchiveEdge';
  cursor: Scalars['String']['output'];
  node: LogArchive;
};

export type LogArchiveEntry = {
  __typename?: 'LogArchiveEntry';
  id: Scalars['ID']['output'];
  owner: LogArchive;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type LogArchiveFilter = {
  and?: InputMaybe<Array<LogArchiveFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<LogArchiveState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type LogArchiveMatch = LogArchive | LogArchiveEntry;

export enum LogArchiveState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type MailingAddress = EnterpriseEntity & {
  __typename?: 'MailingAddress';
  code: Scalars['String']['output'];
  entries: Array<MailingAddressEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: MailingAddressState;
  supportCase?: Maybe<SupportCase>;
  updatedAt: Scalars['DateTime']['output'];
};


export type MailingAddressEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type MailingAddressChangeEvent = {
  __typename?: 'MailingAddressChangeEvent';
  entity: MailingAddress;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<MailingAddressState>;
};

export type MailingAddressConnection = {
  __typename?: 'MailingAddressConnection';
  edges: Array<MailingAddressEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type MailingAddressEdge = {
  __typename?: 'MailingAddressEdge';
  cursor: Scalars['String']['output'];
  node: MailingAddress;
};

export type MailingAddressEntry = {
  __typename?: 'MailingAddressEntry';
  id: Scalars['ID']['output'];
  owner: MailingAddress;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type MailingAddressFilter = {
  and?: InputMaybe<Array<MailingAddressFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<MailingAddressState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type MailingAddressMatch = MailingAddress | MailingAddressEntry;

export enum MailingAddressState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type MaintenanceLog = EnterpriseEntity & {
  __typename?: 'MaintenanceLog';
  calibrationRecord?: Maybe<CalibrationRecord>;
  code: Scalars['String']['output'];
  entries: Array<MaintenanceLogEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: MaintenanceLogState;
  updatedAt: Scalars['DateTime']['output'];
};


export type MaintenanceLogEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type MaintenanceLogChangeEvent = {
  __typename?: 'MaintenanceLogChangeEvent';
  entity: MaintenanceLog;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<MaintenanceLogState>;
};

export type MaintenanceLogConnection = {
  __typename?: 'MaintenanceLogConnection';
  edges: Array<MaintenanceLogEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type MaintenanceLogEdge = {
  __typename?: 'MaintenanceLogEdge';
  cursor: Scalars['String']['output'];
  node: MaintenanceLog;
};

export type MaintenanceLogEntry = {
  __typename?: 'MaintenanceLogEntry';
  id: Scalars['ID']['output'];
  owner: MaintenanceLog;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type MaintenanceLogFilter = {
  and?: InputMaybe<Array<MaintenanceLogFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<MaintenanceLogState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type MaintenanceLogMatch = MaintenanceLog | MaintenanceLogEntry;

export enum MaintenanceLogState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type MaintenanceWindow = EnterpriseEntity & {
  __typename?: 'MaintenanceWindow';
  code: Scalars['String']['output'];
  entries: Array<MaintenanceWindowEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  logArchive?: Maybe<LogArchive>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: MaintenanceWindowState;
  updatedAt: Scalars['DateTime']['output'];
};


export type MaintenanceWindowEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type MaintenanceWindowChangeEvent = {
  __typename?: 'MaintenanceWindowChangeEvent';
  entity: MaintenanceWindow;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<MaintenanceWindowState>;
};

export type MaintenanceWindowConnection = {
  __typename?: 'MaintenanceWindowConnection';
  edges: Array<MaintenanceWindowEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type MaintenanceWindowEdge = {
  __typename?: 'MaintenanceWindowEdge';
  cursor: Scalars['String']['output'];
  node: MaintenanceWindow;
};

export type MaintenanceWindowEntry = {
  __typename?: 'MaintenanceWindowEntry';
  id: Scalars['ID']['output'];
  owner: MaintenanceWindow;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type MaintenanceWindowFilter = {
  and?: InputMaybe<Array<MaintenanceWindowFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<MaintenanceWindowState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type MaintenanceWindowMatch = MaintenanceWindow | MaintenanceWindowEntry;

export enum MaintenanceWindowState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type MatchRule = EnterpriseEntity & {
  __typename?: 'MatchRule';
  assetRegister?: Maybe<AssetRegister>;
  code: Scalars['String']['output'];
  entries: Array<MatchRuleEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: MatchRuleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type MatchRuleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type MatchRuleChangeEvent = {
  __typename?: 'MatchRuleChangeEvent';
  entity: MatchRule;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<MatchRuleState>;
};

export type MatchRuleConnection = {
  __typename?: 'MatchRuleConnection';
  edges: Array<MatchRuleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type MatchRuleEdge = {
  __typename?: 'MatchRuleEdge';
  cursor: Scalars['String']['output'];
  node: MatchRule;
};

export type MatchRuleEntry = {
  __typename?: 'MatchRuleEntry';
  id: Scalars['ID']['output'];
  owner: MatchRule;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type MatchRuleFilter = {
  and?: InputMaybe<Array<MatchRuleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<MatchRuleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type MatchRuleMatch = MatchRule | MatchRuleEntry;

export enum MatchRuleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type MergeRequest = EnterpriseEntity & {
  __typename?: 'MergeRequest';
  code: Scalars['String']['output'];
  entries: Array<MergeRequestEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  reviewThread?: Maybe<ReviewThread>;
  score: Scalars['Decimal']['output'];
  state: MergeRequestState;
  updatedAt: Scalars['DateTime']['output'];
};


export type MergeRequestEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type MergeRequestChangeEvent = {
  __typename?: 'MergeRequestChangeEvent';
  entity: MergeRequest;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<MergeRequestState>;
};

export type MergeRequestConnection = {
  __typename?: 'MergeRequestConnection';
  edges: Array<MergeRequestEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type MergeRequestEdge = {
  __typename?: 'MergeRequestEdge';
  cursor: Scalars['String']['output'];
  node: MergeRequest;
};

export type MergeRequestEntry = {
  __typename?: 'MergeRequestEntry';
  id: Scalars['ID']['output'];
  owner: MergeRequest;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type MergeRequestFilter = {
  and?: InputMaybe<Array<MergeRequestFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<MergeRequestState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type MergeRequestMatch = MergeRequest | MergeRequestEntry;

export enum MergeRequestState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type MetricRollup = EnterpriseEntity & {
  __typename?: 'MetricRollup';
  code: Scalars['String']['output'];
  entries: Array<MetricRollupEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: MetricRollupState;
  tenant?: Maybe<Tenant>;
  updatedAt: Scalars['DateTime']['output'];
};


export type MetricRollupEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type MetricRollupChangeEvent = {
  __typename?: 'MetricRollupChangeEvent';
  entity: MetricRollup;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<MetricRollupState>;
};

export type MetricRollupConnection = {
  __typename?: 'MetricRollupConnection';
  edges: Array<MetricRollupEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type MetricRollupEdge = {
  __typename?: 'MetricRollupEdge';
  cursor: Scalars['String']['output'];
  node: MetricRollup;
};

export type MetricRollupEntry = {
  __typename?: 'MetricRollupEntry';
  id: Scalars['ID']['output'];
  owner: MetricRollup;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type MetricRollupFilter = {
  and?: InputMaybe<Array<MetricRollupFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<MetricRollupState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type MetricRollupMatch = MetricRollup | MetricRollupEntry;

export enum MetricRollupState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type MetricSeries = EnterpriseEntity & {
  __typename?: 'MetricSeries';
  alertRule?: Maybe<AlertRule>;
  code: Scalars['String']['output'];
  entries: Array<MetricSeriesEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: MetricSeriesState;
  updatedAt: Scalars['DateTime']['output'];
};


export type MetricSeriesEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type MetricSeriesChangeEvent = {
  __typename?: 'MetricSeriesChangeEvent';
  entity: MetricSeries;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<MetricSeriesState>;
};

export type MetricSeriesConnection = {
  __typename?: 'MetricSeriesConnection';
  edges: Array<MetricSeriesEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type MetricSeriesEdge = {
  __typename?: 'MetricSeriesEdge';
  cursor: Scalars['String']['output'];
  node: MetricSeries;
};

export type MetricSeriesEntry = {
  __typename?: 'MetricSeriesEntry';
  id: Scalars['ID']['output'];
  owner: MetricSeries;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type MetricSeriesFilter = {
  and?: InputMaybe<Array<MetricSeriesFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<MetricSeriesState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type MetricSeriesMatch = MetricSeries | MetricSeriesEntry;

export enum MetricSeriesState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type MilestoneGoal = EnterpriseEntity & {
  __typename?: 'MilestoneGoal';
  code: Scalars['String']['output'];
  entries: Array<MilestoneGoalEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  roadmapItem?: Maybe<RoadmapItem>;
  score: Scalars['Decimal']['output'];
  state: MilestoneGoalState;
  updatedAt: Scalars['DateTime']['output'];
};


export type MilestoneGoalEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type MilestoneGoalChangeEvent = {
  __typename?: 'MilestoneGoalChangeEvent';
  entity: MilestoneGoal;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<MilestoneGoalState>;
};

export type MilestoneGoalConnection = {
  __typename?: 'MilestoneGoalConnection';
  edges: Array<MilestoneGoalEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type MilestoneGoalEdge = {
  __typename?: 'MilestoneGoalEdge';
  cursor: Scalars['String']['output'];
  node: MilestoneGoal;
};

export type MilestoneGoalEntry = {
  __typename?: 'MilestoneGoalEntry';
  id: Scalars['ID']['output'];
  owner: MilestoneGoal;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type MilestoneGoalFilter = {
  and?: InputMaybe<Array<MilestoneGoalFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<MilestoneGoalState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type MilestoneGoalMatch = MilestoneGoal | MilestoneGoalEntry;

export enum MilestoneGoalState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type Mutation = {
  __typename?: 'Mutation';
  updateAccessGrantState: AccessGrantChangeEvent;
  updateAccountCodeState: AccountCodeChangeEvent;
  updateAccountProfileState: AccountProfileChangeEvent;
  updateAlertIncidentState: AlertIncidentChangeEvent;
  updateAlertRuleState: AlertRuleChangeEvent;
  updateAmortizationEntryState: AmortizationEntryChangeEvent;
  updateAnnouncementPostState: AnnouncementPostChangeEvent;
  updateAnomalySignalState: AnomalySignalChangeEvent;
  updateApiKeyState: ApiKeyChangeEvent;
  updateApprovalRequestState: ApprovalRequestChangeEvent;
  updateArticleRevisionState: ArticleRevisionChangeEvent;
  updateArtifactBuildState: ArtifactBuildChangeEvent;
  updateAssetRegisterState: AssetRegisterChangeEvent;
  updateAuditEventState: AuditEventChangeEvent;
  updateBackupArchiveState: BackupArchiveChangeEvent;
  updateBadgeSwipeState: BadgeSwipeChangeEvent;
  updateBankFeedState: BankFeedChangeEvent;
  updateBenefitEnrollmentState: BenefitEnrollmentChangeEvent;
  updateBillingAccountState: BillingAccountChangeEvent;
  updateBinLocationState: BinLocationChangeEvent;
  updateBoardColumnState: BoardColumnChangeEvent;
  updateBranchRuleState: BranchRuleChangeEvent;
  updateBudgetLineState: BudgetLineChangeEvent;
  updateBuildPipelineState: BuildPipelineChangeEvent;
  updateCacheClusterState: CacheClusterChangeEvent;
  updateCacheKeyState: CacheKeyChangeEvent;
  updateCalibrationRecordState: CalibrationRecordChangeEvent;
  updateCanaryMetricState: CanaryMetricChangeEvent;
  updateCandidateProfileState: CandidateProfileChangeEvent;
  updateCarrierLabelState: CarrierLabelChangeEvent;
  updateCaseMessageState: CaseMessageChangeEvent;
  updateCashPositionState: CashPositionChangeEvent;
  updateCatalogAssetState: CatalogAssetChangeEvent;
  updateCatalogProductState: CatalogProductChangeEvent;
  updateCertificateState: CertificateChangeEvent;
  updateCertificationBadgeState: CertificationBadgeChangeEvent;
  updateChangelogEntryState: ChangelogEntryChangeEvent;
  updateChannelMemberState: ChannelMemberChangeEvent;
  updateChatChannelState: ChatChannelChangeEvent;
  updateCircuitBreakerState: CircuitBreakerChangeEvent;
  updateClusterState: ClusterChangeEvent;
  updateCodeRepositoryState: CodeRepositoryChangeEvent;
  updateCommitRecordState: CommitRecordChangeEvent;
  updateCompensationBandState: CompensationBandChangeEvent;
  updateComplianceFilingState: ComplianceFilingChangeEvent;
  updateComplianceReportState: ComplianceReportChangeEvent;
  updateComputeNodeState: ComputeNodeChangeEvent;
  updateConflictRecordState: ConflictRecordChangeEvent;
  updateContactPersonState: ContactPersonChangeEvent;
  updateContainerImageState: ContainerImageChangeEvent;
  updateContractTermState: ContractTermChangeEvent;
  updateControlTestState: ControlTestChangeEvent;
  updateCorrectivePlanState: CorrectivePlanChangeEvent;
  updateCostAllocationState: CostAllocationChangeEvent;
  updateCouponCodeState: CouponCodeChangeEvent;
  updateCreditNoteState: CreditNoteChangeEvent;
  updateCronScheduleState: CronScheduleChangeEvent;
  updateCustomsManifestState: CustomsManifestChangeEvent;
  updateDashboardPanelState: DashboardPanelChangeEvent;
  updateDataPipelineState: DataPipelineChangeEvent;
  updateDataSourceState: DataSourceChangeEvent;
  updateDatasetSnapshotState: DatasetSnapshotChangeEvent;
  updateDeadLetterItemState: DeadLetterItemChangeEvent;
  updateDeductionRuleState: DeductionRuleChangeEvent;
  updateDefectReportState: DefectReportChangeEvent;
  updateDependencyAlertState: DependencyAlertChangeEvent;
  updateDeploymentPlanState: DeploymentPlanChangeEvent;
  updateDesignAssetState: DesignAssetChangeEvent;
  updateDeskBookingState: DeskBookingChangeEvent;
  updateDirectMessageState: DirectMessageChangeEvent;
  updateDirectoryGroupState: DirectoryGroupChangeEvent;
  updateDispatchStopState: DispatchStopChangeEvent;
  updateDnsRecordState: DnsRecordChangeEvent;
  updateDnsZoneState: DnsZoneChangeEvent;
  updateDocumentFolderState: DocumentFolderChangeEvent;
  updateDocumentPageState: DocumentPageChangeEvent;
  updateEmailTemplateState: EmailTemplateChangeEvent;
  updateEnvironmentState: EnvironmentChangeEvent;
  updateEquipmentAssetState: EquipmentAssetChangeEvent;
  updateEscalationPolicyState: EscalationPolicyChangeEvent;
  updateEventStreamState: EventStreamChangeEvent;
  updateEventSubscriptionState: EventSubscriptionChangeEvent;
  updateEvidenceFileState: EvidenceFileChangeEvent;
  updateExpenseReportState: ExpenseReportChangeEvent;
  updateExperimentArmState: ExperimentArmChangeEvent;
  updateExportTaskState: ExportTaskChangeEvent;
  updateFacilityZoneState: FacilityZoneChangeEvent;
  updateFeatureFlagState: FeatureFlagChangeEvent;
  updateFeedbackEntryState: FeedbackEntryChangeEvent;
  updateFieldMappingState: FieldMappingChangeEvent;
  updateFileAttachmentState: FileAttachmentChangeEvent;
  updateFirewallRuleState: FirewallRuleChangeEvent;
  updateFiscalQuarterState: FiscalQuarterChangeEvent;
  updateFlagRuleState: FlagRuleChangeEvent;
  updateFleetAssetState: FleetAssetChangeEvent;
  updateFloorPlanState: FloorPlanChangeEvent;
  updateForecastScenarioState: ForecastScenarioChangeEvent;
  updateFreightQuoteState: FreightQuoteChangeEvent;
  updateFuelLogState: FuelLogChangeEvent;
  updateFulfillmentOrderState: FulfillmentOrderChangeEvent;
  updateGatewayPeerState: GatewayPeerChangeEvent;
  updateGlossaryTermState: GlossaryTermChangeEvent;
  updateGoalCheckinState: GoalCheckinChangeEvent;
  updateGpuAllocationState: GpuAllocationChangeEvent;
  updateIdentityProviderState: IdentityProviderChangeEvent;
  updateImportBatchState: ImportBatchChangeEvent;
  updateInboxThreadState: InboxThreadChangeEvent;
  updateIncidentClaimState: IncidentClaimChangeEvent;
  updateIngressRuleState: IngressRuleChangeEvent;
  updateInspectionLotState: InspectionLotChangeEvent;
  updateInsurancePolicyState: InsurancePolicyChangeEvent;
  updateInterviewStageState: InterviewStageChangeEvent;
  updateInventoryLotState: InventoryLotChangeEvent;
  updateInvoiceCycleState: InvoiceCycleChangeEvent;
  updateInvoiceItemState: InvoiceItemChangeEvent;
  updateJobDefinitionState: JobDefinitionChangeEvent;
  updateJobExecutionState: JobExecutionChangeEvent;
  updateJobPositionState: JobPositionChangeEvent;
  updateJournalBatchState: JournalBatchChangeEvent;
  updateKnowledgeArticleState: KnowledgeArticleChangeEvent;
  updateLeaveBalanceState: LeaveBalanceChangeEvent;
  updateLedgerBookState: LedgerBookChangeEvent;
  updateLegalEntityState: LegalEntityChangeEvent;
  updateLicenseKeyState: LicenseKeyChangeEvent;
  updateLifecycleRuleState: LifecycleRuleChangeEvent;
  updateLineageEdgeState: LineageEdgeChangeEvent;
  updateLoadBalancerState: LoadBalancerChangeEvent;
  updateLogArchiveState: LogArchiveChangeEvent;
  updateMailingAddressState: MailingAddressChangeEvent;
  updateMaintenanceLogState: MaintenanceLogChangeEvent;
  updateMaintenanceWindowState: MaintenanceWindowChangeEvent;
  updateMatchRuleState: MatchRuleChangeEvent;
  updateMergeRequestState: MergeRequestChangeEvent;
  updateMetricRollupState: MetricRollupChangeEvent;
  updateMetricSeriesState: MetricSeriesChangeEvent;
  updateMilestoneGoalState: MilestoneGoalChangeEvent;
  updateNamespaceState: NamespaceChangeEvent;
  updateNodePoolState: NodePoolChangeEvent;
  updateNotificationLogState: NotificationLogChangeEvent;
  updateNotificationRuleState: NotificationRuleChangeEvent;
  updateObjectVersionState: ObjectVersionChangeEvent;
  updateOfferLetterState: OfferLetterChangeEvent;
  updateOnCallShiftState: OnCallShiftChangeEvent;
  updateOnboardingTaskState: OnboardingTaskChangeEvent;
  updateOrgUnitState: OrgUnitChangeEvent;
  updateOwnershipTagState: OwnershipTagChangeEvent;
  updatePackageVersionState: PackageVersionChangeEvent;
  updatePackingCartonState: PackingCartonChangeEvent;
  updatePageCommentState: PageCommentChangeEvent;
  updatePartitionIndexState: PartitionIndexChangeEvent;
  updatePatchSetState: PatchSetChangeEvent;
  updatePaymentMethodState: PaymentMethodChangeEvent;
  updatePayoutTransferState: PayoutTransferChangeEvent;
  updatePayrollBatchState: PayrollBatchChangeEvent;
  updatePerDiemPolicyState: PerDiemPolicyChangeEvent;
  updatePerformanceCycleState: PerformanceCycleChangeEvent;
  updatePickListState: PickListChangeEvent;
  updatePipelineStageState: PipelineStageChangeEvent;
  updatePlanEntitlementState: PlanEntitlementChangeEvent;
  updatePolicyState: PolicyChangeEvent;
  updatePostingLineState: PostingLineChangeEvent;
  updatePricingPlanState: PricingPlanChangeEvent;
  updateProductFamilyState: ProductFamilyChangeEvent;
  updatePrototypeFrameState: PrototypeFrameChangeEvent;
  updatePurchaseDraftState: PurchaseDraftChangeEvent;
  updatePushDeviceState: PushDeviceChangeEvent;
  updateQualityCheckState: QualityCheckChangeEvent;
  updateQualityDefectState: QualityDefectChangeEvent;
  updateQueuePartitionState: QueuePartitionChangeEvent;
  updateQuotaUsageState: QuotaUsageChangeEvent;
  updateRateCardState: RateCardChangeEvent;
  updateRateLimitBucketState: RateLimitBucketChangeEvent;
  updateReactionBadgeState: ReactionBadgeChangeEvent;
  updateReceiptScanState: ReceiptScanChangeEvent;
  updateReceivingDockState: ReceivingDockChangeEvent;
  updateRecruitingRoleState: RecruitingRoleChangeEvent;
  updateRefundLedgerState: RefundLedgerChangeEvent;
  updateRegionState: RegionChangeEvent;
  updateReleaseChannelState: ReleaseChannelChangeEvent;
  updateRenewalQuoteState: RenewalQuoteChangeEvent;
  updateReplicationLinkState: ReplicationLinkChangeEvent;
  updateRequirementSpecState: RequirementSpecChangeEvent;
  updateRestorePointState: RestorePointChangeEvent;
  updateRetentionPolicyState: RetentionPolicyChangeEvent;
  updateReturnRequestState: ReturnRequestChangeEvent;
  updateReviewChecklistState: ReviewChecklistChangeEvent;
  updateReviewThreadState: ReviewThreadChangeEvent;
  updateRiskAssessmentState: RiskAssessmentChangeEvent;
  updateRiskMitigationState: RiskMitigationChangeEvent;
  updateRoadmapItemState: RoadmapItemChangeEvent;
  updateRoleBindingState: RoleBindingChangeEvent;
  updateRolloutStageState: RolloutStageChangeEvent;
  updateRouteManifestState: RouteManifestChangeEvent;
  updateRunnerAgentState: RunnerAgentChangeEvent;
  updateSavedQueryState: SavedQueryChangeEvent;
  updateSchemaRegistryState: SchemaRegistryChangeEvent;
  updateSeatAllocationState: SeatAllocationChangeEvent;
  updateSecretState: SecretChangeEvent;
  updateSensorReadingState: SensorReadingChangeEvent;
  updateServiceAccountState: ServiceAccountChangeEvent;
  updateSessionTokenState: SessionTokenChangeEvent;
  updateSlaTargetState: SlaTargetChangeEvent;
  updateSmsDispatchState: SmsDispatchChangeEvent;
  updateSnapshotScheduleState: SnapshotScheduleChangeEvent;
  updateSprintCycleState: SprintCycleChangeEvent;
  updateStaffMemberState: StaffMemberChangeEvent;
  updateStatusComponentState: StatusComponentChangeEvent;
  updateStatusPageState: StatusPageChangeEvent;
  updateStockLedgerState: StockLedgerChangeEvent;
  updateStorageBucketState: StorageBucketChangeEvent;
  updateSubnetAllocationState: SubnetAllocationChangeEvent;
  updateSupplierCatalogState: SupplierCatalogChangeEvent;
  updateSupplierProfileState: SupplierProfileChangeEvent;
  updateSupportCaseState: SupportCaseChangeEvent;
  updateSurveyResponseState: SurveyResponseChangeEvent;
  updateSyncConnectorState: SyncConnectorChangeEvent;
  updateSyncCursorState: SyncCursorChangeEvent;
  updateTariffScheduleState: TariffScheduleChangeEvent;
  updateTaskBoardState: TaskBoardChangeEvent;
  updateTaxExemptionState: TaxExemptionChangeEvent;
  updateTaxJurisdictionState: TaxJurisdictionChangeEvent;
  updateTelemetrySpanState: TelemetrySpanChangeEvent;
  updateTenantState: TenantChangeEvent;
  updateTestCaseState: TestCaseChangeEvent;
  updateTestRunState: TestRunChangeEvent;
  updateTestSuiteState: TestSuiteChangeEvent;
  updateTierBracketState: TierBracketChangeEvent;
  updateTimeSheetState: TimeSheetChangeEvent;
  updateTraceSampleState: TraceSampleChangeEvent;
  updateTrackingCheckpointState: TrackingCheckpointChangeEvent;
  updateTrafficRouteState: TrafficRouteChangeEvent;
  updateTrainingCourseState: TrainingCourseChangeEvent;
  updateTransformRuleState: TransformRuleChangeEvent;
  updateTreasuryTransferState: TreasuryTransferChangeEvent;
  updateTunnelEndpointState: TunnelEndpointChangeEvent;
  updateUsageMeterState: UsageMeterChangeEvent;
  updateVariantOptionState: VariantOptionChangeEvent;
  updateVendorContractState: VendorContractChangeEvent;
  updateVisitorPassState: VisitorPassChangeEvent;
  updateVolumeClaimState: VolumeClaimChangeEvent;
  updateVpcNetworkState: VpcNetworkChangeEvent;
  updateWarehouseAisleState: WarehouseAisleChangeEvent;
  updateWebhookDeliveryState: WebhookDeliveryChangeEvent;
  updateWebhookEndpointState: WebhookEndpointChangeEvent;
  updateWorkerPoolState: WorkerPoolChangeEvent;
  updateWorkflowGraphState: WorkflowGraphChangeEvent;
  updateWorkflowRunState: WorkflowRunChangeEvent;
  updateWorkflowStepState: WorkflowStepChangeEvent;
  updateWorkspaceState: WorkspaceChangeEvent;
};


export type MutationUpdateAccessGrantStateArgs = {
  id: Scalars['ID']['input'];
  state: AccessGrantState;
};


export type MutationUpdateAccountCodeStateArgs = {
  id: Scalars['ID']['input'];
  state: AccountCodeState;
};


export type MutationUpdateAccountProfileStateArgs = {
  id: Scalars['ID']['input'];
  state: AccountProfileState;
};


export type MutationUpdateAlertIncidentStateArgs = {
  id: Scalars['ID']['input'];
  state: AlertIncidentState;
};


export type MutationUpdateAlertRuleStateArgs = {
  id: Scalars['ID']['input'];
  state: AlertRuleState;
};


export type MutationUpdateAmortizationEntryStateArgs = {
  id: Scalars['ID']['input'];
  state: AmortizationEntryState;
};


export type MutationUpdateAnnouncementPostStateArgs = {
  id: Scalars['ID']['input'];
  state: AnnouncementPostState;
};


export type MutationUpdateAnomalySignalStateArgs = {
  id: Scalars['ID']['input'];
  state: AnomalySignalState;
};


export type MutationUpdateApiKeyStateArgs = {
  id: Scalars['ID']['input'];
  state: ApiKeyState;
};


export type MutationUpdateApprovalRequestStateArgs = {
  id: Scalars['ID']['input'];
  state: ApprovalRequestState;
};


export type MutationUpdateArticleRevisionStateArgs = {
  id: Scalars['ID']['input'];
  state: ArticleRevisionState;
};


export type MutationUpdateArtifactBuildStateArgs = {
  id: Scalars['ID']['input'];
  state: ArtifactBuildState;
};


export type MutationUpdateAssetRegisterStateArgs = {
  id: Scalars['ID']['input'];
  state: AssetRegisterState;
};


export type MutationUpdateAuditEventStateArgs = {
  id: Scalars['ID']['input'];
  state: AuditEventState;
};


export type MutationUpdateBackupArchiveStateArgs = {
  id: Scalars['ID']['input'];
  state: BackupArchiveState;
};


export type MutationUpdateBadgeSwipeStateArgs = {
  id: Scalars['ID']['input'];
  state: BadgeSwipeState;
};


export type MutationUpdateBankFeedStateArgs = {
  id: Scalars['ID']['input'];
  state: BankFeedState;
};


export type MutationUpdateBenefitEnrollmentStateArgs = {
  id: Scalars['ID']['input'];
  state: BenefitEnrollmentState;
};


export type MutationUpdateBillingAccountStateArgs = {
  id: Scalars['ID']['input'];
  state: BillingAccountState;
};


export type MutationUpdateBinLocationStateArgs = {
  id: Scalars['ID']['input'];
  state: BinLocationState;
};


export type MutationUpdateBoardColumnStateArgs = {
  id: Scalars['ID']['input'];
  state: BoardColumnState;
};


export type MutationUpdateBranchRuleStateArgs = {
  id: Scalars['ID']['input'];
  state: BranchRuleState;
};


export type MutationUpdateBudgetLineStateArgs = {
  id: Scalars['ID']['input'];
  state: BudgetLineState;
};


export type MutationUpdateBuildPipelineStateArgs = {
  id: Scalars['ID']['input'];
  state: BuildPipelineState;
};


export type MutationUpdateCacheClusterStateArgs = {
  id: Scalars['ID']['input'];
  state: CacheClusterState;
};


export type MutationUpdateCacheKeyStateArgs = {
  id: Scalars['ID']['input'];
  state: CacheKeyState;
};


export type MutationUpdateCalibrationRecordStateArgs = {
  id: Scalars['ID']['input'];
  state: CalibrationRecordState;
};


export type MutationUpdateCanaryMetricStateArgs = {
  id: Scalars['ID']['input'];
  state: CanaryMetricState;
};


export type MutationUpdateCandidateProfileStateArgs = {
  id: Scalars['ID']['input'];
  state: CandidateProfileState;
};


export type MutationUpdateCarrierLabelStateArgs = {
  id: Scalars['ID']['input'];
  state: CarrierLabelState;
};


export type MutationUpdateCaseMessageStateArgs = {
  id: Scalars['ID']['input'];
  state: CaseMessageState;
};


export type MutationUpdateCashPositionStateArgs = {
  id: Scalars['ID']['input'];
  state: CashPositionState;
};


export type MutationUpdateCatalogAssetStateArgs = {
  id: Scalars['ID']['input'];
  state: CatalogAssetState;
};


export type MutationUpdateCatalogProductStateArgs = {
  id: Scalars['ID']['input'];
  state: CatalogProductState;
};


export type MutationUpdateCertificateStateArgs = {
  id: Scalars['ID']['input'];
  state: CertificateState;
};


export type MutationUpdateCertificationBadgeStateArgs = {
  id: Scalars['ID']['input'];
  state: CertificationBadgeState;
};


export type MutationUpdateChangelogEntryStateArgs = {
  id: Scalars['ID']['input'];
  state: ChangelogEntryState;
};


export type MutationUpdateChannelMemberStateArgs = {
  id: Scalars['ID']['input'];
  state: ChannelMemberState;
};


export type MutationUpdateChatChannelStateArgs = {
  id: Scalars['ID']['input'];
  state: ChatChannelState;
};


export type MutationUpdateCircuitBreakerStateArgs = {
  id: Scalars['ID']['input'];
  state: CircuitBreakerState;
};


export type MutationUpdateClusterStateArgs = {
  id: Scalars['ID']['input'];
  state: ClusterState;
};


export type MutationUpdateCodeRepositoryStateArgs = {
  id: Scalars['ID']['input'];
  state: CodeRepositoryState;
};


export type MutationUpdateCommitRecordStateArgs = {
  id: Scalars['ID']['input'];
  state: CommitRecordState;
};


export type MutationUpdateCompensationBandStateArgs = {
  id: Scalars['ID']['input'];
  state: CompensationBandState;
};


export type MutationUpdateComplianceFilingStateArgs = {
  id: Scalars['ID']['input'];
  state: ComplianceFilingState;
};


export type MutationUpdateComplianceReportStateArgs = {
  id: Scalars['ID']['input'];
  state: ComplianceReportState;
};


export type MutationUpdateComputeNodeStateArgs = {
  id: Scalars['ID']['input'];
  state: ComputeNodeState;
};


export type MutationUpdateConflictRecordStateArgs = {
  id: Scalars['ID']['input'];
  state: ConflictRecordState;
};


export type MutationUpdateContactPersonStateArgs = {
  id: Scalars['ID']['input'];
  state: ContactPersonState;
};


export type MutationUpdateContainerImageStateArgs = {
  id: Scalars['ID']['input'];
  state: ContainerImageState;
};


export type MutationUpdateContractTermStateArgs = {
  id: Scalars['ID']['input'];
  state: ContractTermState;
};


export type MutationUpdateControlTestStateArgs = {
  id: Scalars['ID']['input'];
  state: ControlTestState;
};


export type MutationUpdateCorrectivePlanStateArgs = {
  id: Scalars['ID']['input'];
  state: CorrectivePlanState;
};


export type MutationUpdateCostAllocationStateArgs = {
  id: Scalars['ID']['input'];
  state: CostAllocationState;
};


export type MutationUpdateCouponCodeStateArgs = {
  id: Scalars['ID']['input'];
  state: CouponCodeState;
};


export type MutationUpdateCreditNoteStateArgs = {
  id: Scalars['ID']['input'];
  state: CreditNoteState;
};


export type MutationUpdateCronScheduleStateArgs = {
  id: Scalars['ID']['input'];
  state: CronScheduleState;
};


export type MutationUpdateCustomsManifestStateArgs = {
  id: Scalars['ID']['input'];
  state: CustomsManifestState;
};


export type MutationUpdateDashboardPanelStateArgs = {
  id: Scalars['ID']['input'];
  state: DashboardPanelState;
};


export type MutationUpdateDataPipelineStateArgs = {
  id: Scalars['ID']['input'];
  state: DataPipelineState;
};


export type MutationUpdateDataSourceStateArgs = {
  id: Scalars['ID']['input'];
  state: DataSourceState;
};


export type MutationUpdateDatasetSnapshotStateArgs = {
  id: Scalars['ID']['input'];
  state: DatasetSnapshotState;
};


export type MutationUpdateDeadLetterItemStateArgs = {
  id: Scalars['ID']['input'];
  state: DeadLetterItemState;
};


export type MutationUpdateDeductionRuleStateArgs = {
  id: Scalars['ID']['input'];
  state: DeductionRuleState;
};


export type MutationUpdateDefectReportStateArgs = {
  id: Scalars['ID']['input'];
  state: DefectReportState;
};


export type MutationUpdateDependencyAlertStateArgs = {
  id: Scalars['ID']['input'];
  state: DependencyAlertState;
};


export type MutationUpdateDeploymentPlanStateArgs = {
  id: Scalars['ID']['input'];
  state: DeploymentPlanState;
};


export type MutationUpdateDesignAssetStateArgs = {
  id: Scalars['ID']['input'];
  state: DesignAssetState;
};


export type MutationUpdateDeskBookingStateArgs = {
  id: Scalars['ID']['input'];
  state: DeskBookingState;
};


export type MutationUpdateDirectMessageStateArgs = {
  id: Scalars['ID']['input'];
  state: DirectMessageState;
};


export type MutationUpdateDirectoryGroupStateArgs = {
  id: Scalars['ID']['input'];
  state: DirectoryGroupState;
};


export type MutationUpdateDispatchStopStateArgs = {
  id: Scalars['ID']['input'];
  state: DispatchStopState;
};


export type MutationUpdateDnsRecordStateArgs = {
  id: Scalars['ID']['input'];
  state: DnsRecordState;
};


export type MutationUpdateDnsZoneStateArgs = {
  id: Scalars['ID']['input'];
  state: DnsZoneState;
};


export type MutationUpdateDocumentFolderStateArgs = {
  id: Scalars['ID']['input'];
  state: DocumentFolderState;
};


export type MutationUpdateDocumentPageStateArgs = {
  id: Scalars['ID']['input'];
  state: DocumentPageState;
};


export type MutationUpdateEmailTemplateStateArgs = {
  id: Scalars['ID']['input'];
  state: EmailTemplateState;
};


export type MutationUpdateEnvironmentStateArgs = {
  id: Scalars['ID']['input'];
  state: EnvironmentState;
};


export type MutationUpdateEquipmentAssetStateArgs = {
  id: Scalars['ID']['input'];
  state: EquipmentAssetState;
};


export type MutationUpdateEscalationPolicyStateArgs = {
  id: Scalars['ID']['input'];
  state: EscalationPolicyState;
};


export type MutationUpdateEventStreamStateArgs = {
  id: Scalars['ID']['input'];
  state: EventStreamState;
};


export type MutationUpdateEventSubscriptionStateArgs = {
  id: Scalars['ID']['input'];
  state: EventSubscriptionState;
};


export type MutationUpdateEvidenceFileStateArgs = {
  id: Scalars['ID']['input'];
  state: EvidenceFileState;
};


export type MutationUpdateExpenseReportStateArgs = {
  id: Scalars['ID']['input'];
  state: ExpenseReportState;
};


export type MutationUpdateExperimentArmStateArgs = {
  id: Scalars['ID']['input'];
  state: ExperimentArmState;
};


export type MutationUpdateExportTaskStateArgs = {
  id: Scalars['ID']['input'];
  state: ExportTaskState;
};


export type MutationUpdateFacilityZoneStateArgs = {
  id: Scalars['ID']['input'];
  state: FacilityZoneState;
};


export type MutationUpdateFeatureFlagStateArgs = {
  id: Scalars['ID']['input'];
  state: FeatureFlagState;
};


export type MutationUpdateFeedbackEntryStateArgs = {
  id: Scalars['ID']['input'];
  state: FeedbackEntryState;
};


export type MutationUpdateFieldMappingStateArgs = {
  id: Scalars['ID']['input'];
  state: FieldMappingState;
};


export type MutationUpdateFileAttachmentStateArgs = {
  id: Scalars['ID']['input'];
  state: FileAttachmentState;
};


export type MutationUpdateFirewallRuleStateArgs = {
  id: Scalars['ID']['input'];
  state: FirewallRuleState;
};


export type MutationUpdateFiscalQuarterStateArgs = {
  id: Scalars['ID']['input'];
  state: FiscalQuarterState;
};


export type MutationUpdateFlagRuleStateArgs = {
  id: Scalars['ID']['input'];
  state: FlagRuleState;
};


export type MutationUpdateFleetAssetStateArgs = {
  id: Scalars['ID']['input'];
  state: FleetAssetState;
};


export type MutationUpdateFloorPlanStateArgs = {
  id: Scalars['ID']['input'];
  state: FloorPlanState;
};


export type MutationUpdateForecastScenarioStateArgs = {
  id: Scalars['ID']['input'];
  state: ForecastScenarioState;
};


export type MutationUpdateFreightQuoteStateArgs = {
  id: Scalars['ID']['input'];
  state: FreightQuoteState;
};


export type MutationUpdateFuelLogStateArgs = {
  id: Scalars['ID']['input'];
  state: FuelLogState;
};


export type MutationUpdateFulfillmentOrderStateArgs = {
  id: Scalars['ID']['input'];
  state: FulfillmentOrderState;
};


export type MutationUpdateGatewayPeerStateArgs = {
  id: Scalars['ID']['input'];
  state: GatewayPeerState;
};


export type MutationUpdateGlossaryTermStateArgs = {
  id: Scalars['ID']['input'];
  state: GlossaryTermState;
};


export type MutationUpdateGoalCheckinStateArgs = {
  id: Scalars['ID']['input'];
  state: GoalCheckinState;
};


export type MutationUpdateGpuAllocationStateArgs = {
  id: Scalars['ID']['input'];
  state: GpuAllocationState;
};


export type MutationUpdateIdentityProviderStateArgs = {
  id: Scalars['ID']['input'];
  state: IdentityProviderState;
};


export type MutationUpdateImportBatchStateArgs = {
  id: Scalars['ID']['input'];
  state: ImportBatchState;
};


export type MutationUpdateInboxThreadStateArgs = {
  id: Scalars['ID']['input'];
  state: InboxThreadState;
};


export type MutationUpdateIncidentClaimStateArgs = {
  id: Scalars['ID']['input'];
  state: IncidentClaimState;
};


export type MutationUpdateIngressRuleStateArgs = {
  id: Scalars['ID']['input'];
  state: IngressRuleState;
};


export type MutationUpdateInspectionLotStateArgs = {
  id: Scalars['ID']['input'];
  state: InspectionLotState;
};


export type MutationUpdateInsurancePolicyStateArgs = {
  id: Scalars['ID']['input'];
  state: InsurancePolicyState;
};


export type MutationUpdateInterviewStageStateArgs = {
  id: Scalars['ID']['input'];
  state: InterviewStageState;
};


export type MutationUpdateInventoryLotStateArgs = {
  id: Scalars['ID']['input'];
  state: InventoryLotState;
};


export type MutationUpdateInvoiceCycleStateArgs = {
  id: Scalars['ID']['input'];
  state: InvoiceCycleState;
};


export type MutationUpdateInvoiceItemStateArgs = {
  id: Scalars['ID']['input'];
  state: InvoiceItemState;
};


export type MutationUpdateJobDefinitionStateArgs = {
  id: Scalars['ID']['input'];
  state: JobDefinitionState;
};


export type MutationUpdateJobExecutionStateArgs = {
  id: Scalars['ID']['input'];
  state: JobExecutionState;
};


export type MutationUpdateJobPositionStateArgs = {
  id: Scalars['ID']['input'];
  state: JobPositionState;
};


export type MutationUpdateJournalBatchStateArgs = {
  id: Scalars['ID']['input'];
  state: JournalBatchState;
};


export type MutationUpdateKnowledgeArticleStateArgs = {
  id: Scalars['ID']['input'];
  state: KnowledgeArticleState;
};


export type MutationUpdateLeaveBalanceStateArgs = {
  id: Scalars['ID']['input'];
  state: LeaveBalanceState;
};


export type MutationUpdateLedgerBookStateArgs = {
  id: Scalars['ID']['input'];
  state: LedgerBookState;
};


export type MutationUpdateLegalEntityStateArgs = {
  id: Scalars['ID']['input'];
  state: LegalEntityState;
};


export type MutationUpdateLicenseKeyStateArgs = {
  id: Scalars['ID']['input'];
  state: LicenseKeyState;
};


export type MutationUpdateLifecycleRuleStateArgs = {
  id: Scalars['ID']['input'];
  state: LifecycleRuleState;
};


export type MutationUpdateLineageEdgeStateArgs = {
  id: Scalars['ID']['input'];
  state: LineageEdgeState;
};


export type MutationUpdateLoadBalancerStateArgs = {
  id: Scalars['ID']['input'];
  state: LoadBalancerState;
};


export type MutationUpdateLogArchiveStateArgs = {
  id: Scalars['ID']['input'];
  state: LogArchiveState;
};


export type MutationUpdateMailingAddressStateArgs = {
  id: Scalars['ID']['input'];
  state: MailingAddressState;
};


export type MutationUpdateMaintenanceLogStateArgs = {
  id: Scalars['ID']['input'];
  state: MaintenanceLogState;
};


export type MutationUpdateMaintenanceWindowStateArgs = {
  id: Scalars['ID']['input'];
  state: MaintenanceWindowState;
};


export type MutationUpdateMatchRuleStateArgs = {
  id: Scalars['ID']['input'];
  state: MatchRuleState;
};


export type MutationUpdateMergeRequestStateArgs = {
  id: Scalars['ID']['input'];
  state: MergeRequestState;
};


export type MutationUpdateMetricRollupStateArgs = {
  id: Scalars['ID']['input'];
  state: MetricRollupState;
};


export type MutationUpdateMetricSeriesStateArgs = {
  id: Scalars['ID']['input'];
  state: MetricSeriesState;
};


export type MutationUpdateMilestoneGoalStateArgs = {
  id: Scalars['ID']['input'];
  state: MilestoneGoalState;
};


export type MutationUpdateNamespaceStateArgs = {
  id: Scalars['ID']['input'];
  state: NamespaceState;
};


export type MutationUpdateNodePoolStateArgs = {
  id: Scalars['ID']['input'];
  state: NodePoolState;
};


export type MutationUpdateNotificationLogStateArgs = {
  id: Scalars['ID']['input'];
  state: NotificationLogState;
};


export type MutationUpdateNotificationRuleStateArgs = {
  id: Scalars['ID']['input'];
  state: NotificationRuleState;
};


export type MutationUpdateObjectVersionStateArgs = {
  id: Scalars['ID']['input'];
  state: ObjectVersionState;
};


export type MutationUpdateOfferLetterStateArgs = {
  id: Scalars['ID']['input'];
  state: OfferLetterState;
};


export type MutationUpdateOnCallShiftStateArgs = {
  id: Scalars['ID']['input'];
  state: OnCallShiftState;
};


export type MutationUpdateOnboardingTaskStateArgs = {
  id: Scalars['ID']['input'];
  state: OnboardingTaskState;
};


export type MutationUpdateOrgUnitStateArgs = {
  id: Scalars['ID']['input'];
  state: OrgUnitState;
};


export type MutationUpdateOwnershipTagStateArgs = {
  id: Scalars['ID']['input'];
  state: OwnershipTagState;
};


export type MutationUpdatePackageVersionStateArgs = {
  id: Scalars['ID']['input'];
  state: PackageVersionState;
};


export type MutationUpdatePackingCartonStateArgs = {
  id: Scalars['ID']['input'];
  state: PackingCartonState;
};


export type MutationUpdatePageCommentStateArgs = {
  id: Scalars['ID']['input'];
  state: PageCommentState;
};


export type MutationUpdatePartitionIndexStateArgs = {
  id: Scalars['ID']['input'];
  state: PartitionIndexState;
};


export type MutationUpdatePatchSetStateArgs = {
  id: Scalars['ID']['input'];
  state: PatchSetState;
};


export type MutationUpdatePaymentMethodStateArgs = {
  id: Scalars['ID']['input'];
  state: PaymentMethodState;
};


export type MutationUpdatePayoutTransferStateArgs = {
  id: Scalars['ID']['input'];
  state: PayoutTransferState;
};


export type MutationUpdatePayrollBatchStateArgs = {
  id: Scalars['ID']['input'];
  state: PayrollBatchState;
};


export type MutationUpdatePerDiemPolicyStateArgs = {
  id: Scalars['ID']['input'];
  state: PerDiemPolicyState;
};


export type MutationUpdatePerformanceCycleStateArgs = {
  id: Scalars['ID']['input'];
  state: PerformanceCycleState;
};


export type MutationUpdatePickListStateArgs = {
  id: Scalars['ID']['input'];
  state: PickListState;
};


export type MutationUpdatePipelineStageStateArgs = {
  id: Scalars['ID']['input'];
  state: PipelineStageState;
};


export type MutationUpdatePlanEntitlementStateArgs = {
  id: Scalars['ID']['input'];
  state: PlanEntitlementState;
};


export type MutationUpdatePolicyStateArgs = {
  id: Scalars['ID']['input'];
  state: PolicyState;
};


export type MutationUpdatePostingLineStateArgs = {
  id: Scalars['ID']['input'];
  state: PostingLineState;
};


export type MutationUpdatePricingPlanStateArgs = {
  id: Scalars['ID']['input'];
  state: PricingPlanState;
};


export type MutationUpdateProductFamilyStateArgs = {
  id: Scalars['ID']['input'];
  state: ProductFamilyState;
};


export type MutationUpdatePrototypeFrameStateArgs = {
  id: Scalars['ID']['input'];
  state: PrototypeFrameState;
};


export type MutationUpdatePurchaseDraftStateArgs = {
  id: Scalars['ID']['input'];
  state: PurchaseDraftState;
};


export type MutationUpdatePushDeviceStateArgs = {
  id: Scalars['ID']['input'];
  state: PushDeviceState;
};


export type MutationUpdateQualityCheckStateArgs = {
  id: Scalars['ID']['input'];
  state: QualityCheckState;
};


export type MutationUpdateQualityDefectStateArgs = {
  id: Scalars['ID']['input'];
  state: QualityDefectState;
};


export type MutationUpdateQueuePartitionStateArgs = {
  id: Scalars['ID']['input'];
  state: QueuePartitionState;
};


export type MutationUpdateQuotaUsageStateArgs = {
  id: Scalars['ID']['input'];
  state: QuotaUsageState;
};


export type MutationUpdateRateCardStateArgs = {
  id: Scalars['ID']['input'];
  state: RateCardState;
};


export type MutationUpdateRateLimitBucketStateArgs = {
  id: Scalars['ID']['input'];
  state: RateLimitBucketState;
};


export type MutationUpdateReactionBadgeStateArgs = {
  id: Scalars['ID']['input'];
  state: ReactionBadgeState;
};


export type MutationUpdateReceiptScanStateArgs = {
  id: Scalars['ID']['input'];
  state: ReceiptScanState;
};


export type MutationUpdateReceivingDockStateArgs = {
  id: Scalars['ID']['input'];
  state: ReceivingDockState;
};


export type MutationUpdateRecruitingRoleStateArgs = {
  id: Scalars['ID']['input'];
  state: RecruitingRoleState;
};


export type MutationUpdateRefundLedgerStateArgs = {
  id: Scalars['ID']['input'];
  state: RefundLedgerState;
};


export type MutationUpdateRegionStateArgs = {
  id: Scalars['ID']['input'];
  state: RegionState;
};


export type MutationUpdateReleaseChannelStateArgs = {
  id: Scalars['ID']['input'];
  state: ReleaseChannelState;
};


export type MutationUpdateRenewalQuoteStateArgs = {
  id: Scalars['ID']['input'];
  state: RenewalQuoteState;
};


export type MutationUpdateReplicationLinkStateArgs = {
  id: Scalars['ID']['input'];
  state: ReplicationLinkState;
};


export type MutationUpdateRequirementSpecStateArgs = {
  id: Scalars['ID']['input'];
  state: RequirementSpecState;
};


export type MutationUpdateRestorePointStateArgs = {
  id: Scalars['ID']['input'];
  state: RestorePointState;
};


export type MutationUpdateRetentionPolicyStateArgs = {
  id: Scalars['ID']['input'];
  state: RetentionPolicyState;
};


export type MutationUpdateReturnRequestStateArgs = {
  id: Scalars['ID']['input'];
  state: ReturnRequestState;
};


export type MutationUpdateReviewChecklistStateArgs = {
  id: Scalars['ID']['input'];
  state: ReviewChecklistState;
};


export type MutationUpdateReviewThreadStateArgs = {
  id: Scalars['ID']['input'];
  state: ReviewThreadState;
};


export type MutationUpdateRiskAssessmentStateArgs = {
  id: Scalars['ID']['input'];
  state: RiskAssessmentState;
};


export type MutationUpdateRiskMitigationStateArgs = {
  id: Scalars['ID']['input'];
  state: RiskMitigationState;
};


export type MutationUpdateRoadmapItemStateArgs = {
  id: Scalars['ID']['input'];
  state: RoadmapItemState;
};


export type MutationUpdateRoleBindingStateArgs = {
  id: Scalars['ID']['input'];
  state: RoleBindingState;
};


export type MutationUpdateRolloutStageStateArgs = {
  id: Scalars['ID']['input'];
  state: RolloutStageState;
};


export type MutationUpdateRouteManifestStateArgs = {
  id: Scalars['ID']['input'];
  state: RouteManifestState;
};


export type MutationUpdateRunnerAgentStateArgs = {
  id: Scalars['ID']['input'];
  state: RunnerAgentState;
};


export type MutationUpdateSavedQueryStateArgs = {
  id: Scalars['ID']['input'];
  state: SavedQueryState;
};


export type MutationUpdateSchemaRegistryStateArgs = {
  id: Scalars['ID']['input'];
  state: SchemaRegistryState;
};


export type MutationUpdateSeatAllocationStateArgs = {
  id: Scalars['ID']['input'];
  state: SeatAllocationState;
};


export type MutationUpdateSecretStateArgs = {
  id: Scalars['ID']['input'];
  state: SecretState;
};


export type MutationUpdateSensorReadingStateArgs = {
  id: Scalars['ID']['input'];
  state: SensorReadingState;
};


export type MutationUpdateServiceAccountStateArgs = {
  id: Scalars['ID']['input'];
  state: ServiceAccountState;
};


export type MutationUpdateSessionTokenStateArgs = {
  id: Scalars['ID']['input'];
  state: SessionTokenState;
};


export type MutationUpdateSlaTargetStateArgs = {
  id: Scalars['ID']['input'];
  state: SlaTargetState;
};


export type MutationUpdateSmsDispatchStateArgs = {
  id: Scalars['ID']['input'];
  state: SmsDispatchState;
};


export type MutationUpdateSnapshotScheduleStateArgs = {
  id: Scalars['ID']['input'];
  state: SnapshotScheduleState;
};


export type MutationUpdateSprintCycleStateArgs = {
  id: Scalars['ID']['input'];
  state: SprintCycleState;
};


export type MutationUpdateStaffMemberStateArgs = {
  id: Scalars['ID']['input'];
  state: StaffMemberState;
};


export type MutationUpdateStatusComponentStateArgs = {
  id: Scalars['ID']['input'];
  state: StatusComponentState;
};


export type MutationUpdateStatusPageStateArgs = {
  id: Scalars['ID']['input'];
  state: StatusPageState;
};


export type MutationUpdateStockLedgerStateArgs = {
  id: Scalars['ID']['input'];
  state: StockLedgerState;
};


export type MutationUpdateStorageBucketStateArgs = {
  id: Scalars['ID']['input'];
  state: StorageBucketState;
};


export type MutationUpdateSubnetAllocationStateArgs = {
  id: Scalars['ID']['input'];
  state: SubnetAllocationState;
};


export type MutationUpdateSupplierCatalogStateArgs = {
  id: Scalars['ID']['input'];
  state: SupplierCatalogState;
};


export type MutationUpdateSupplierProfileStateArgs = {
  id: Scalars['ID']['input'];
  state: SupplierProfileState;
};


export type MutationUpdateSupportCaseStateArgs = {
  id: Scalars['ID']['input'];
  state: SupportCaseState;
};


export type MutationUpdateSurveyResponseStateArgs = {
  id: Scalars['ID']['input'];
  state: SurveyResponseState;
};


export type MutationUpdateSyncConnectorStateArgs = {
  id: Scalars['ID']['input'];
  state: SyncConnectorState;
};


export type MutationUpdateSyncCursorStateArgs = {
  id: Scalars['ID']['input'];
  state: SyncCursorState;
};


export type MutationUpdateTariffScheduleStateArgs = {
  id: Scalars['ID']['input'];
  state: TariffScheduleState;
};


export type MutationUpdateTaskBoardStateArgs = {
  id: Scalars['ID']['input'];
  state: TaskBoardState;
};


export type MutationUpdateTaxExemptionStateArgs = {
  id: Scalars['ID']['input'];
  state: TaxExemptionState;
};


export type MutationUpdateTaxJurisdictionStateArgs = {
  id: Scalars['ID']['input'];
  state: TaxJurisdictionState;
};


export type MutationUpdateTelemetrySpanStateArgs = {
  id: Scalars['ID']['input'];
  state: TelemetrySpanState;
};


export type MutationUpdateTenantStateArgs = {
  id: Scalars['ID']['input'];
  state: TenantState;
};


export type MutationUpdateTestCaseStateArgs = {
  id: Scalars['ID']['input'];
  state: TestCaseState;
};


export type MutationUpdateTestRunStateArgs = {
  id: Scalars['ID']['input'];
  state: TestRunState;
};


export type MutationUpdateTestSuiteStateArgs = {
  id: Scalars['ID']['input'];
  state: TestSuiteState;
};


export type MutationUpdateTierBracketStateArgs = {
  id: Scalars['ID']['input'];
  state: TierBracketState;
};


export type MutationUpdateTimeSheetStateArgs = {
  id: Scalars['ID']['input'];
  state: TimeSheetState;
};


export type MutationUpdateTraceSampleStateArgs = {
  id: Scalars['ID']['input'];
  state: TraceSampleState;
};


export type MutationUpdateTrackingCheckpointStateArgs = {
  id: Scalars['ID']['input'];
  state: TrackingCheckpointState;
};


export type MutationUpdateTrafficRouteStateArgs = {
  id: Scalars['ID']['input'];
  state: TrafficRouteState;
};


export type MutationUpdateTrainingCourseStateArgs = {
  id: Scalars['ID']['input'];
  state: TrainingCourseState;
};


export type MutationUpdateTransformRuleStateArgs = {
  id: Scalars['ID']['input'];
  state: TransformRuleState;
};


export type MutationUpdateTreasuryTransferStateArgs = {
  id: Scalars['ID']['input'];
  state: TreasuryTransferState;
};


export type MutationUpdateTunnelEndpointStateArgs = {
  id: Scalars['ID']['input'];
  state: TunnelEndpointState;
};


export type MutationUpdateUsageMeterStateArgs = {
  id: Scalars['ID']['input'];
  state: UsageMeterState;
};


export type MutationUpdateVariantOptionStateArgs = {
  id: Scalars['ID']['input'];
  state: VariantOptionState;
};


export type MutationUpdateVendorContractStateArgs = {
  id: Scalars['ID']['input'];
  state: VendorContractState;
};


export type MutationUpdateVisitorPassStateArgs = {
  id: Scalars['ID']['input'];
  state: VisitorPassState;
};


export type MutationUpdateVolumeClaimStateArgs = {
  id: Scalars['ID']['input'];
  state: VolumeClaimState;
};


export type MutationUpdateVpcNetworkStateArgs = {
  id: Scalars['ID']['input'];
  state: VpcNetworkState;
};


export type MutationUpdateWarehouseAisleStateArgs = {
  id: Scalars['ID']['input'];
  state: WarehouseAisleState;
};


export type MutationUpdateWebhookDeliveryStateArgs = {
  id: Scalars['ID']['input'];
  state: WebhookDeliveryState;
};


export type MutationUpdateWebhookEndpointStateArgs = {
  id: Scalars['ID']['input'];
  state: WebhookEndpointState;
};


export type MutationUpdateWorkerPoolStateArgs = {
  id: Scalars['ID']['input'];
  state: WorkerPoolState;
};


export type MutationUpdateWorkflowGraphStateArgs = {
  id: Scalars['ID']['input'];
  state: WorkflowGraphState;
};


export type MutationUpdateWorkflowRunStateArgs = {
  id: Scalars['ID']['input'];
  state: WorkflowRunState;
};


export type MutationUpdateWorkflowStepStateArgs = {
  id: Scalars['ID']['input'];
  state: WorkflowStepState;
};


export type MutationUpdateWorkspaceStateArgs = {
  id: Scalars['ID']['input'];
  state: WorkspaceState;
};

export type Namespace = EnterpriseEntity & {
  __typename?: 'Namespace';
  code: Scalars['String']['output'];
  entries: Array<NamespaceEntry>;
  environment?: Maybe<Environment>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: NamespaceState;
  updatedAt: Scalars['DateTime']['output'];
};


export type NamespaceEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type NamespaceChangeEvent = {
  __typename?: 'NamespaceChangeEvent';
  entity: Namespace;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<NamespaceState>;
};

export type NamespaceConnection = {
  __typename?: 'NamespaceConnection';
  edges: Array<NamespaceEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type NamespaceEdge = {
  __typename?: 'NamespaceEdge';
  cursor: Scalars['String']['output'];
  node: Namespace;
};

export type NamespaceEntry = {
  __typename?: 'NamespaceEntry';
  id: Scalars['ID']['output'];
  owner: Namespace;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type NamespaceFilter = {
  and?: InputMaybe<Array<NamespaceFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<NamespaceState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type NamespaceMatch = Namespace | NamespaceEntry;

export enum NamespaceState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type NodePool = EnterpriseEntity & {
  __typename?: 'NodePool';
  code: Scalars['String']['output'];
  entries: Array<NodePoolEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: NodePoolState;
  updatedAt: Scalars['DateTime']['output'];
  volumeClaim?: Maybe<VolumeClaim>;
};


export type NodePoolEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type NodePoolChangeEvent = {
  __typename?: 'NodePoolChangeEvent';
  entity: NodePool;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<NodePoolState>;
};

export type NodePoolConnection = {
  __typename?: 'NodePoolConnection';
  edges: Array<NodePoolEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type NodePoolEdge = {
  __typename?: 'NodePoolEdge';
  cursor: Scalars['String']['output'];
  node: NodePool;
};

export type NodePoolEntry = {
  __typename?: 'NodePoolEntry';
  id: Scalars['ID']['output'];
  owner: NodePool;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type NodePoolFilter = {
  and?: InputMaybe<Array<NodePoolFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<NodePoolState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type NodePoolMatch = NodePool | NodePoolEntry;

export enum NodePoolState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type NotificationLog = EnterpriseEntity & {
  __typename?: 'NotificationLog';
  code: Scalars['String']['output'];
  emailTemplate?: Maybe<EmailTemplate>;
  entries: Array<NotificationLogEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: NotificationLogState;
  updatedAt: Scalars['DateTime']['output'];
};


export type NotificationLogEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type NotificationLogChangeEvent = {
  __typename?: 'NotificationLogChangeEvent';
  entity: NotificationLog;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<NotificationLogState>;
};

export type NotificationLogConnection = {
  __typename?: 'NotificationLogConnection';
  edges: Array<NotificationLogEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type NotificationLogEdge = {
  __typename?: 'NotificationLogEdge';
  cursor: Scalars['String']['output'];
  node: NotificationLog;
};

export type NotificationLogEntry = {
  __typename?: 'NotificationLogEntry';
  id: Scalars['ID']['output'];
  owner: NotificationLog;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type NotificationLogFilter = {
  and?: InputMaybe<Array<NotificationLogFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<NotificationLogState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type NotificationLogMatch = NotificationLog | NotificationLogEntry;

export enum NotificationLogState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type NotificationRule = EnterpriseEntity & {
  __typename?: 'NotificationRule';
  code: Scalars['String']['output'];
  entries: Array<NotificationRuleEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  notificationLog?: Maybe<NotificationLog>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: NotificationRuleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type NotificationRuleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type NotificationRuleChangeEvent = {
  __typename?: 'NotificationRuleChangeEvent';
  entity: NotificationRule;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<NotificationRuleState>;
};

export type NotificationRuleConnection = {
  __typename?: 'NotificationRuleConnection';
  edges: Array<NotificationRuleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type NotificationRuleEdge = {
  __typename?: 'NotificationRuleEdge';
  cursor: Scalars['String']['output'];
  node: NotificationRule;
};

export type NotificationRuleEntry = {
  __typename?: 'NotificationRuleEntry';
  id: Scalars['ID']['output'];
  owner: NotificationRule;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type NotificationRuleFilter = {
  and?: InputMaybe<Array<NotificationRuleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<NotificationRuleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type NotificationRuleMatch = NotificationRule | NotificationRuleEntry;

export enum NotificationRuleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ObjectVersion = EnterpriseEntity & {
  __typename?: 'ObjectVersion';
  code: Scalars['String']['output'];
  entries: Array<ObjectVersionEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  lifecycleRule?: Maybe<LifecycleRule>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ObjectVersionState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ObjectVersionEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ObjectVersionChangeEvent = {
  __typename?: 'ObjectVersionChangeEvent';
  entity: ObjectVersion;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ObjectVersionState>;
};

export type ObjectVersionConnection = {
  __typename?: 'ObjectVersionConnection';
  edges: Array<ObjectVersionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ObjectVersionEdge = {
  __typename?: 'ObjectVersionEdge';
  cursor: Scalars['String']['output'];
  node: ObjectVersion;
};

export type ObjectVersionEntry = {
  __typename?: 'ObjectVersionEntry';
  id: Scalars['ID']['output'];
  owner: ObjectVersion;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ObjectVersionFilter = {
  and?: InputMaybe<Array<ObjectVersionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ObjectVersionState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ObjectVersionMatch = ObjectVersion | ObjectVersionEntry;

export enum ObjectVersionState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type OfferLetter = EnterpriseEntity & {
  __typename?: 'OfferLetter';
  code: Scalars['String']['output'];
  entries: Array<OfferLetterEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  onboardingTask?: Maybe<OnboardingTask>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: OfferLetterState;
  updatedAt: Scalars['DateTime']['output'];
};


export type OfferLetterEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type OfferLetterChangeEvent = {
  __typename?: 'OfferLetterChangeEvent';
  entity: OfferLetter;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<OfferLetterState>;
};

export type OfferLetterConnection = {
  __typename?: 'OfferLetterConnection';
  edges: Array<OfferLetterEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type OfferLetterEdge = {
  __typename?: 'OfferLetterEdge';
  cursor: Scalars['String']['output'];
  node: OfferLetter;
};

export type OfferLetterEntry = {
  __typename?: 'OfferLetterEntry';
  id: Scalars['ID']['output'];
  owner: OfferLetter;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type OfferLetterFilter = {
  and?: InputMaybe<Array<OfferLetterFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<OfferLetterState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type OfferLetterMatch = OfferLetter | OfferLetterEntry;

export enum OfferLetterState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type OnCallShift = EnterpriseEntity & {
  __typename?: 'OnCallShift';
  code: Scalars['String']['output'];
  entries: Array<OnCallShiftEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: OnCallShiftState;
  statusPage?: Maybe<StatusPage>;
  updatedAt: Scalars['DateTime']['output'];
};


export type OnCallShiftEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type OnCallShiftChangeEvent = {
  __typename?: 'OnCallShiftChangeEvent';
  entity: OnCallShift;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<OnCallShiftState>;
};

export type OnCallShiftConnection = {
  __typename?: 'OnCallShiftConnection';
  edges: Array<OnCallShiftEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type OnCallShiftEdge = {
  __typename?: 'OnCallShiftEdge';
  cursor: Scalars['String']['output'];
  node: OnCallShift;
};

export type OnCallShiftEntry = {
  __typename?: 'OnCallShiftEntry';
  id: Scalars['ID']['output'];
  owner: OnCallShift;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type OnCallShiftFilter = {
  and?: InputMaybe<Array<OnCallShiftFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<OnCallShiftState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type OnCallShiftMatch = OnCallShift | OnCallShiftEntry;

export enum OnCallShiftState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type OnboardingTask = EnterpriseEntity & {
  __typename?: 'OnboardingTask';
  code: Scalars['String']['output'];
  entries: Array<OnboardingTaskEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  payrollBatch?: Maybe<PayrollBatch>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: OnboardingTaskState;
  updatedAt: Scalars['DateTime']['output'];
};


export type OnboardingTaskEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type OnboardingTaskChangeEvent = {
  __typename?: 'OnboardingTaskChangeEvent';
  entity: OnboardingTask;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<OnboardingTaskState>;
};

export type OnboardingTaskConnection = {
  __typename?: 'OnboardingTaskConnection';
  edges: Array<OnboardingTaskEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type OnboardingTaskEdge = {
  __typename?: 'OnboardingTaskEdge';
  cursor: Scalars['String']['output'];
  node: OnboardingTask;
};

export type OnboardingTaskEntry = {
  __typename?: 'OnboardingTaskEntry';
  id: Scalars['ID']['output'];
  owner: OnboardingTask;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type OnboardingTaskFilter = {
  and?: InputMaybe<Array<OnboardingTaskFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<OnboardingTaskState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type OnboardingTaskMatch = OnboardingTask | OnboardingTaskEntry;

export enum OnboardingTaskState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type OrgUnit = EnterpriseEntity & {
  __typename?: 'OrgUnit';
  code: Scalars['String']['output'];
  entries: Array<OrgUnitEntry>;
  id: Scalars['ID']['output'];
  jobPosition?: Maybe<JobPosition>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: OrgUnitState;
  updatedAt: Scalars['DateTime']['output'];
};


export type OrgUnitEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type OrgUnitChangeEvent = {
  __typename?: 'OrgUnitChangeEvent';
  entity: OrgUnit;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<OrgUnitState>;
};

export type OrgUnitConnection = {
  __typename?: 'OrgUnitConnection';
  edges: Array<OrgUnitEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type OrgUnitEdge = {
  __typename?: 'OrgUnitEdge';
  cursor: Scalars['String']['output'];
  node: OrgUnit;
};

export type OrgUnitEntry = {
  __typename?: 'OrgUnitEntry';
  id: Scalars['ID']['output'];
  owner: OrgUnit;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type OrgUnitFilter = {
  and?: InputMaybe<Array<OrgUnitFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<OrgUnitState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type OrgUnitMatch = OrgUnit | OrgUnitEntry;

export enum OrgUnitState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type OwnershipTag = EnterpriseEntity & {
  __typename?: 'OwnershipTag';
  code: Scalars['String']['output'];
  entries: Array<OwnershipTagEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  retentionPolicy?: Maybe<RetentionPolicy>;
  score: Scalars['Decimal']['output'];
  state: OwnershipTagState;
  updatedAt: Scalars['DateTime']['output'];
};


export type OwnershipTagEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type OwnershipTagChangeEvent = {
  __typename?: 'OwnershipTagChangeEvent';
  entity: OwnershipTag;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<OwnershipTagState>;
};

export type OwnershipTagConnection = {
  __typename?: 'OwnershipTagConnection';
  edges: Array<OwnershipTagEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type OwnershipTagEdge = {
  __typename?: 'OwnershipTagEdge';
  cursor: Scalars['String']['output'];
  node: OwnershipTag;
};

export type OwnershipTagEntry = {
  __typename?: 'OwnershipTagEntry';
  id: Scalars['ID']['output'];
  owner: OwnershipTag;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type OwnershipTagFilter = {
  and?: InputMaybe<Array<OwnershipTagFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<OwnershipTagState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type OwnershipTagMatch = OwnershipTag | OwnershipTagEntry;

export enum OwnershipTagState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PackageVersion = EnterpriseEntity & {
  __typename?: 'PackageVersion';
  code: Scalars['String']['output'];
  dependencyAlert?: Maybe<DependencyAlert>;
  entries: Array<PackageVersionEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PackageVersionState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PackageVersionEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PackageVersionChangeEvent = {
  __typename?: 'PackageVersionChangeEvent';
  entity: PackageVersion;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PackageVersionState>;
};

export type PackageVersionConnection = {
  __typename?: 'PackageVersionConnection';
  edges: Array<PackageVersionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PackageVersionEdge = {
  __typename?: 'PackageVersionEdge';
  cursor: Scalars['String']['output'];
  node: PackageVersion;
};

export type PackageVersionEntry = {
  __typename?: 'PackageVersionEntry';
  id: Scalars['ID']['output'];
  owner: PackageVersion;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PackageVersionFilter = {
  and?: InputMaybe<Array<PackageVersionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PackageVersionState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PackageVersionMatch = PackageVersion | PackageVersionEntry;

export enum PackageVersionState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PackingCarton = EnterpriseEntity & {
  __typename?: 'PackingCarton';
  carrierLabel?: Maybe<CarrierLabel>;
  code: Scalars['String']['output'];
  entries: Array<PackingCartonEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PackingCartonState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PackingCartonEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PackingCartonChangeEvent = {
  __typename?: 'PackingCartonChangeEvent';
  entity: PackingCarton;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PackingCartonState>;
};

export type PackingCartonConnection = {
  __typename?: 'PackingCartonConnection';
  edges: Array<PackingCartonEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PackingCartonEdge = {
  __typename?: 'PackingCartonEdge';
  cursor: Scalars['String']['output'];
  node: PackingCarton;
};

export type PackingCartonEntry = {
  __typename?: 'PackingCartonEntry';
  id: Scalars['ID']['output'];
  owner: PackingCarton;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PackingCartonFilter = {
  and?: InputMaybe<Array<PackingCartonFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PackingCartonState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PackingCartonMatch = PackingCarton | PackingCartonEntry;

export enum PackingCartonState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PageComment = EnterpriseEntity & {
  __typename?: 'PageComment';
  approvalRequest?: Maybe<ApprovalRequest>;
  code: Scalars['String']['output'];
  entries: Array<PageCommentEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PageCommentState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PageCommentEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PageCommentChangeEvent = {
  __typename?: 'PageCommentChangeEvent';
  entity: PageComment;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PageCommentState>;
};

export type PageCommentConnection = {
  __typename?: 'PageCommentConnection';
  edges: Array<PageCommentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PageCommentEdge = {
  __typename?: 'PageCommentEdge';
  cursor: Scalars['String']['output'];
  node: PageComment;
};

export type PageCommentEntry = {
  __typename?: 'PageCommentEntry';
  id: Scalars['ID']['output'];
  owner: PageComment;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PageCommentFilter = {
  and?: InputMaybe<Array<PageCommentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PageCommentState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PageCommentMatch = PageComment | PageCommentEntry;

export enum PageCommentState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PartitionIndex = EnterpriseEntity & {
  __typename?: 'PartitionIndex';
  code: Scalars['String']['output'];
  entries: Array<PartitionIndexEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  lineageEdge?: Maybe<LineageEdge>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PartitionIndexState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PartitionIndexEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PartitionIndexChangeEvent = {
  __typename?: 'PartitionIndexChangeEvent';
  entity: PartitionIndex;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PartitionIndexState>;
};

export type PartitionIndexConnection = {
  __typename?: 'PartitionIndexConnection';
  edges: Array<PartitionIndexEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PartitionIndexEdge = {
  __typename?: 'PartitionIndexEdge';
  cursor: Scalars['String']['output'];
  node: PartitionIndex;
};

export type PartitionIndexEntry = {
  __typename?: 'PartitionIndexEntry';
  id: Scalars['ID']['output'];
  owner: PartitionIndex;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PartitionIndexFilter = {
  and?: InputMaybe<Array<PartitionIndexFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PartitionIndexState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PartitionIndexMatch = PartitionIndex | PartitionIndexEntry;

export enum PartitionIndexState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PatchSet = EnterpriseEntity & {
  __typename?: 'PatchSet';
  code: Scalars['String']['output'];
  codeRepository?: Maybe<CodeRepository>;
  entries: Array<PatchSetEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PatchSetState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PatchSetEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PatchSetChangeEvent = {
  __typename?: 'PatchSetChangeEvent';
  entity: PatchSet;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PatchSetState>;
};

export type PatchSetConnection = {
  __typename?: 'PatchSetConnection';
  edges: Array<PatchSetEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PatchSetEdge = {
  __typename?: 'PatchSetEdge';
  cursor: Scalars['String']['output'];
  node: PatchSet;
};

export type PatchSetEntry = {
  __typename?: 'PatchSetEntry';
  id: Scalars['ID']['output'];
  owner: PatchSet;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PatchSetFilter = {
  and?: InputMaybe<Array<PatchSetFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PatchSetState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PatchSetMatch = PatchSet | PatchSetEntry;

export enum PatchSetState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PaymentMethod = EnterpriseEntity & {
  __typename?: 'PaymentMethod';
  code: Scalars['String']['output'];
  entries: Array<PaymentMethodEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  payoutTransfer?: Maybe<PayoutTransfer>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PaymentMethodState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PaymentMethodEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PaymentMethodChangeEvent = {
  __typename?: 'PaymentMethodChangeEvent';
  entity: PaymentMethod;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PaymentMethodState>;
};

export type PaymentMethodConnection = {
  __typename?: 'PaymentMethodConnection';
  edges: Array<PaymentMethodEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PaymentMethodEdge = {
  __typename?: 'PaymentMethodEdge';
  cursor: Scalars['String']['output'];
  node: PaymentMethod;
};

export type PaymentMethodEntry = {
  __typename?: 'PaymentMethodEntry';
  id: Scalars['ID']['output'];
  owner: PaymentMethod;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PaymentMethodFilter = {
  and?: InputMaybe<Array<PaymentMethodFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PaymentMethodState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PaymentMethodMatch = PaymentMethod | PaymentMethodEntry;

export enum PaymentMethodState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PayoutTransfer = EnterpriseEntity & {
  __typename?: 'PayoutTransfer';
  code: Scalars['String']['output'];
  entries: Array<PayoutTransferEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PayoutTransferState;
  taxJurisdiction?: Maybe<TaxJurisdiction>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PayoutTransferEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PayoutTransferChangeEvent = {
  __typename?: 'PayoutTransferChangeEvent';
  entity: PayoutTransfer;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PayoutTransferState>;
};

export type PayoutTransferConnection = {
  __typename?: 'PayoutTransferConnection';
  edges: Array<PayoutTransferEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PayoutTransferEdge = {
  __typename?: 'PayoutTransferEdge';
  cursor: Scalars['String']['output'];
  node: PayoutTransfer;
};

export type PayoutTransferEntry = {
  __typename?: 'PayoutTransferEntry';
  id: Scalars['ID']['output'];
  owner: PayoutTransfer;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PayoutTransferFilter = {
  and?: InputMaybe<Array<PayoutTransferFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PayoutTransferState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PayoutTransferMatch = PayoutTransfer | PayoutTransferEntry;

export enum PayoutTransferState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PayrollBatch = EnterpriseEntity & {
  __typename?: 'PayrollBatch';
  code: Scalars['String']['output'];
  deductionRule?: Maybe<DeductionRule>;
  entries: Array<PayrollBatchEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PayrollBatchState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PayrollBatchEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PayrollBatchChangeEvent = {
  __typename?: 'PayrollBatchChangeEvent';
  entity: PayrollBatch;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PayrollBatchState>;
};

export type PayrollBatchConnection = {
  __typename?: 'PayrollBatchConnection';
  edges: Array<PayrollBatchEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PayrollBatchEdge = {
  __typename?: 'PayrollBatchEdge';
  cursor: Scalars['String']['output'];
  node: PayrollBatch;
};

export type PayrollBatchEntry = {
  __typename?: 'PayrollBatchEntry';
  id: Scalars['ID']['output'];
  owner: PayrollBatch;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PayrollBatchFilter = {
  and?: InputMaybe<Array<PayrollBatchFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PayrollBatchState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PayrollBatchMatch = PayrollBatch | PayrollBatchEntry;

export enum PayrollBatchState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PerDiemPolicy = EnterpriseEntity & {
  __typename?: 'PerDiemPolicy';
  code: Scalars['String']['output'];
  entries: Array<PerDiemPolicyEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  staffMember?: Maybe<StaffMember>;
  state: PerDiemPolicyState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PerDiemPolicyEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PerDiemPolicyChangeEvent = {
  __typename?: 'PerDiemPolicyChangeEvent';
  entity: PerDiemPolicy;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PerDiemPolicyState>;
};

export type PerDiemPolicyConnection = {
  __typename?: 'PerDiemPolicyConnection';
  edges: Array<PerDiemPolicyEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PerDiemPolicyEdge = {
  __typename?: 'PerDiemPolicyEdge';
  cursor: Scalars['String']['output'];
  node: PerDiemPolicy;
};

export type PerDiemPolicyEntry = {
  __typename?: 'PerDiemPolicyEntry';
  id: Scalars['ID']['output'];
  owner: PerDiemPolicy;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PerDiemPolicyFilter = {
  and?: InputMaybe<Array<PerDiemPolicyFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PerDiemPolicyState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PerDiemPolicyMatch = PerDiemPolicy | PerDiemPolicyEntry;

export enum PerDiemPolicyState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PerformanceCycle = EnterpriseEntity & {
  __typename?: 'PerformanceCycle';
  code: Scalars['String']['output'];
  entries: Array<PerformanceCycleEntry>;
  goalCheckin?: Maybe<GoalCheckin>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PerformanceCycleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PerformanceCycleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PerformanceCycleChangeEvent = {
  __typename?: 'PerformanceCycleChangeEvent';
  entity: PerformanceCycle;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PerformanceCycleState>;
};

export type PerformanceCycleConnection = {
  __typename?: 'PerformanceCycleConnection';
  edges: Array<PerformanceCycleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PerformanceCycleEdge = {
  __typename?: 'PerformanceCycleEdge';
  cursor: Scalars['String']['output'];
  node: PerformanceCycle;
};

export type PerformanceCycleEntry = {
  __typename?: 'PerformanceCycleEntry';
  id: Scalars['ID']['output'];
  owner: PerformanceCycle;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PerformanceCycleFilter = {
  and?: InputMaybe<Array<PerformanceCycleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PerformanceCycleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PerformanceCycleMatch = PerformanceCycle | PerformanceCycleEntry;

export enum PerformanceCycleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PickList = EnterpriseEntity & {
  __typename?: 'PickList';
  code: Scalars['String']['output'];
  entries: Array<PickListEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  packingCarton?: Maybe<PackingCarton>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PickListState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PickListEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PickListChangeEvent = {
  __typename?: 'PickListChangeEvent';
  entity: PickList;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PickListState>;
};

export type PickListConnection = {
  __typename?: 'PickListConnection';
  edges: Array<PickListEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PickListEdge = {
  __typename?: 'PickListEdge';
  cursor: Scalars['String']['output'];
  node: PickList;
};

export type PickListEntry = {
  __typename?: 'PickListEntry';
  id: Scalars['ID']['output'];
  owner: PickList;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PickListFilter = {
  and?: InputMaybe<Array<PickListFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PickListState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PickListMatch = PickList | PickListEntry;

export enum PickListState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PipelineStage = EnterpriseEntity & {
  __typename?: 'PipelineStage';
  code: Scalars['String']['output'];
  entries: Array<PipelineStageEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PipelineStageState;
  transformRule?: Maybe<TransformRule>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PipelineStageEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PipelineStageChangeEvent = {
  __typename?: 'PipelineStageChangeEvent';
  entity: PipelineStage;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PipelineStageState>;
};

export type PipelineStageConnection = {
  __typename?: 'PipelineStageConnection';
  edges: Array<PipelineStageEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PipelineStageEdge = {
  __typename?: 'PipelineStageEdge';
  cursor: Scalars['String']['output'];
  node: PipelineStage;
};

export type PipelineStageEntry = {
  __typename?: 'PipelineStageEntry';
  id: Scalars['ID']['output'];
  owner: PipelineStage;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PipelineStageFilter = {
  and?: InputMaybe<Array<PipelineStageFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PipelineStageState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PipelineStageMatch = PipelineStage | PipelineStageEntry;

export enum PipelineStageState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PlanEntitlement = EnterpriseEntity & {
  __typename?: 'PlanEntitlement';
  code: Scalars['String']['output'];
  entries: Array<PlanEntitlementEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  seatAllocation?: Maybe<SeatAllocation>;
  state: PlanEntitlementState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PlanEntitlementEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PlanEntitlementChangeEvent = {
  __typename?: 'PlanEntitlementChangeEvent';
  entity: PlanEntitlement;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PlanEntitlementState>;
};

export type PlanEntitlementConnection = {
  __typename?: 'PlanEntitlementConnection';
  edges: Array<PlanEntitlementEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PlanEntitlementEdge = {
  __typename?: 'PlanEntitlementEdge';
  cursor: Scalars['String']['output'];
  node: PlanEntitlement;
};

export type PlanEntitlementEntry = {
  __typename?: 'PlanEntitlementEntry';
  id: Scalars['ID']['output'];
  owner: PlanEntitlement;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PlanEntitlementFilter = {
  and?: InputMaybe<Array<PlanEntitlementFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PlanEntitlementState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PlanEntitlementMatch = PlanEntitlement | PlanEntitlementEntry;

export enum PlanEntitlementState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type Policy = EnterpriseEntity & {
  __typename?: 'Policy';
  code: Scalars['String']['output'];
  entries: Array<PolicyEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  roleBinding?: Maybe<RoleBinding>;
  score: Scalars['Decimal']['output'];
  state: PolicyState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PolicyEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PolicyChangeEvent = {
  __typename?: 'PolicyChangeEvent';
  entity: Policy;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PolicyState>;
};

export type PolicyConnection = {
  __typename?: 'PolicyConnection';
  edges: Array<PolicyEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PolicyEdge = {
  __typename?: 'PolicyEdge';
  cursor: Scalars['String']['output'];
  node: Policy;
};

export type PolicyEntry = {
  __typename?: 'PolicyEntry';
  id: Scalars['ID']['output'];
  owner: Policy;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PolicyFilter = {
  and?: InputMaybe<Array<PolicyFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PolicyState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PolicyMatch = Policy | PolicyEntry;

export enum PolicyState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PostingLine = EnterpriseEntity & {
  __typename?: 'PostingLine';
  code: Scalars['String']['output'];
  entries: Array<PostingLineEntry>;
  fiscalQuarter?: Maybe<FiscalQuarter>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PostingLineState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PostingLineEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PostingLineChangeEvent = {
  __typename?: 'PostingLineChangeEvent';
  entity: PostingLine;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PostingLineState>;
};

export type PostingLineConnection = {
  __typename?: 'PostingLineConnection';
  edges: Array<PostingLineEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PostingLineEdge = {
  __typename?: 'PostingLineEdge';
  cursor: Scalars['String']['output'];
  node: PostingLine;
};

export type PostingLineEntry = {
  __typename?: 'PostingLineEntry';
  id: Scalars['ID']['output'];
  owner: PostingLine;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PostingLineFilter = {
  and?: InputMaybe<Array<PostingLineFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PostingLineState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PostingLineMatch = PostingLine | PostingLineEntry;

export enum PostingLineState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PricingPlan = EnterpriseEntity & {
  __typename?: 'PricingPlan';
  code: Scalars['String']['output'];
  entries: Array<PricingPlanEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  planEntitlement?: Maybe<PlanEntitlement>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PricingPlanState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PricingPlanEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PricingPlanChangeEvent = {
  __typename?: 'PricingPlanChangeEvent';
  entity: PricingPlan;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PricingPlanState>;
};

export type PricingPlanConnection = {
  __typename?: 'PricingPlanConnection';
  edges: Array<PricingPlanEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PricingPlanEdge = {
  __typename?: 'PricingPlanEdge';
  cursor: Scalars['String']['output'];
  node: PricingPlan;
};

export type PricingPlanEntry = {
  __typename?: 'PricingPlanEntry';
  id: Scalars['ID']['output'];
  owner: PricingPlan;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PricingPlanFilter = {
  and?: InputMaybe<Array<PricingPlanFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PricingPlanState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PricingPlanMatch = PricingPlan | PricingPlanEntry;

export enum PricingPlanState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ProductFamily = EnterpriseEntity & {
  __typename?: 'ProductFamily';
  code: Scalars['String']['output'];
  entries: Array<ProductFamilyEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ProductFamilyState;
  updatedAt: Scalars['DateTime']['output'];
  variantOption?: Maybe<VariantOption>;
};


export type ProductFamilyEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ProductFamilyChangeEvent = {
  __typename?: 'ProductFamilyChangeEvent';
  entity: ProductFamily;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ProductFamilyState>;
};

export type ProductFamilyConnection = {
  __typename?: 'ProductFamilyConnection';
  edges: Array<ProductFamilyEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ProductFamilyEdge = {
  __typename?: 'ProductFamilyEdge';
  cursor: Scalars['String']['output'];
  node: ProductFamily;
};

export type ProductFamilyEntry = {
  __typename?: 'ProductFamilyEntry';
  id: Scalars['ID']['output'];
  owner: ProductFamily;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ProductFamilyFilter = {
  and?: InputMaybe<Array<ProductFamilyFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ProductFamilyState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ProductFamilyMatch = ProductFamily | ProductFamilyEntry;

export enum ProductFamilyState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PrototypeFrame = EnterpriseEntity & {
  __typename?: 'PrototypeFrame';
  code: Scalars['String']['output'];
  entries: Array<PrototypeFrameEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PrototypeFrameState;
  testSuite?: Maybe<TestSuite>;
  updatedAt: Scalars['DateTime']['output'];
};


export type PrototypeFrameEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PrototypeFrameChangeEvent = {
  __typename?: 'PrototypeFrameChangeEvent';
  entity: PrototypeFrame;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PrototypeFrameState>;
};

export type PrototypeFrameConnection = {
  __typename?: 'PrototypeFrameConnection';
  edges: Array<PrototypeFrameEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PrototypeFrameEdge = {
  __typename?: 'PrototypeFrameEdge';
  cursor: Scalars['String']['output'];
  node: PrototypeFrame;
};

export type PrototypeFrameEntry = {
  __typename?: 'PrototypeFrameEntry';
  id: Scalars['ID']['output'];
  owner: PrototypeFrame;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PrototypeFrameFilter = {
  and?: InputMaybe<Array<PrototypeFrameFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PrototypeFrameState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PrototypeFrameMatch = PrototypeFrame | PrototypeFrameEntry;

export enum PrototypeFrameState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PurchaseDraft = EnterpriseEntity & {
  __typename?: 'PurchaseDraft';
  code: Scalars['String']['output'];
  entries: Array<PurchaseDraftEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  receivingDock?: Maybe<ReceivingDock>;
  score: Scalars['Decimal']['output'];
  state: PurchaseDraftState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PurchaseDraftEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PurchaseDraftChangeEvent = {
  __typename?: 'PurchaseDraftChangeEvent';
  entity: PurchaseDraft;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PurchaseDraftState>;
};

export type PurchaseDraftConnection = {
  __typename?: 'PurchaseDraftConnection';
  edges: Array<PurchaseDraftEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PurchaseDraftEdge = {
  __typename?: 'PurchaseDraftEdge';
  cursor: Scalars['String']['output'];
  node: PurchaseDraft;
};

export type PurchaseDraftEntry = {
  __typename?: 'PurchaseDraftEntry';
  id: Scalars['ID']['output'];
  owner: PurchaseDraft;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PurchaseDraftFilter = {
  and?: InputMaybe<Array<PurchaseDraftFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PurchaseDraftState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PurchaseDraftMatch = PurchaseDraft | PurchaseDraftEntry;

export enum PurchaseDraftState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type PushDevice = EnterpriseEntity & {
  __typename?: 'PushDevice';
  code: Scalars['String']['output'];
  entries: Array<PushDeviceEntry>;
  id: Scalars['ID']['output'];
  inboxThread?: Maybe<InboxThread>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: PushDeviceState;
  updatedAt: Scalars['DateTime']['output'];
};


export type PushDeviceEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type PushDeviceChangeEvent = {
  __typename?: 'PushDeviceChangeEvent';
  entity: PushDevice;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<PushDeviceState>;
};

export type PushDeviceConnection = {
  __typename?: 'PushDeviceConnection';
  edges: Array<PushDeviceEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type PushDeviceEdge = {
  __typename?: 'PushDeviceEdge';
  cursor: Scalars['String']['output'];
  node: PushDevice;
};

export type PushDeviceEntry = {
  __typename?: 'PushDeviceEntry';
  id: Scalars['ID']['output'];
  owner: PushDevice;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type PushDeviceFilter = {
  and?: InputMaybe<Array<PushDeviceFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<PushDeviceState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type PushDeviceMatch = PushDevice | PushDeviceEntry;

export enum PushDeviceState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type QualityCheck = EnterpriseEntity & {
  __typename?: 'QualityCheck';
  anomalySignal?: Maybe<AnomalySignal>;
  code: Scalars['String']['output'];
  entries: Array<QualityCheckEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: QualityCheckState;
  updatedAt: Scalars['DateTime']['output'];
};


export type QualityCheckEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type QualityCheckChangeEvent = {
  __typename?: 'QualityCheckChangeEvent';
  entity: QualityCheck;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<QualityCheckState>;
};

export type QualityCheckConnection = {
  __typename?: 'QualityCheckConnection';
  edges: Array<QualityCheckEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type QualityCheckEdge = {
  __typename?: 'QualityCheckEdge';
  cursor: Scalars['String']['output'];
  node: QualityCheck;
};

export type QualityCheckEntry = {
  __typename?: 'QualityCheckEntry';
  id: Scalars['ID']['output'];
  owner: QualityCheck;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type QualityCheckFilter = {
  and?: InputMaybe<Array<QualityCheckFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<QualityCheckState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type QualityCheckMatch = QualityCheck | QualityCheckEntry;

export enum QualityCheckState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type QualityDefect = EnterpriseEntity & {
  __typename?: 'QualityDefect';
  code: Scalars['String']['output'];
  correctivePlan?: Maybe<CorrectivePlan>;
  entries: Array<QualityDefectEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: QualityDefectState;
  updatedAt: Scalars['DateTime']['output'];
};


export type QualityDefectEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type QualityDefectChangeEvent = {
  __typename?: 'QualityDefectChangeEvent';
  entity: QualityDefect;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<QualityDefectState>;
};

export type QualityDefectConnection = {
  __typename?: 'QualityDefectConnection';
  edges: Array<QualityDefectEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type QualityDefectEdge = {
  __typename?: 'QualityDefectEdge';
  cursor: Scalars['String']['output'];
  node: QualityDefect;
};

export type QualityDefectEntry = {
  __typename?: 'QualityDefectEntry';
  id: Scalars['ID']['output'];
  owner: QualityDefect;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type QualityDefectFilter = {
  and?: InputMaybe<Array<QualityDefectFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<QualityDefectState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type QualityDefectMatch = QualityDefect | QualityDefectEntry;

export enum QualityDefectState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type Query = {
  __typename?: 'Query';
  accessGrantConnection: AccessGrantConnection;
  accountCodeConnection: AccountCodeConnection;
  accountProfileConnection: AccountProfileConnection;
  alertIncidentConnection: AlertIncidentConnection;
  alertRuleConnection: AlertRuleConnection;
  amortizationEntryConnection: AmortizationEntryConnection;
  announcementPostConnection: AnnouncementPostConnection;
  anomalySignalConnection: AnomalySignalConnection;
  apiKeyConnection: ApiKeyConnection;
  approvalRequestConnection: ApprovalRequestConnection;
  articleRevisionConnection: ArticleRevisionConnection;
  artifactBuildConnection: ArtifactBuildConnection;
  assetRegisterConnection: AssetRegisterConnection;
  auditEventConnection: AuditEventConnection;
  backupArchiveConnection: BackupArchiveConnection;
  badgeSwipeConnection: BadgeSwipeConnection;
  bankFeedConnection: BankFeedConnection;
  benefitEnrollmentConnection: BenefitEnrollmentConnection;
  billingAccountConnection: BillingAccountConnection;
  binLocationConnection: BinLocationConnection;
  boardColumnConnection: BoardColumnConnection;
  branchRuleConnection: BranchRuleConnection;
  budgetLineConnection: BudgetLineConnection;
  buildPipelineConnection: BuildPipelineConnection;
  cacheClusterConnection: CacheClusterConnection;
  cacheKeyConnection: CacheKeyConnection;
  calibrationRecordConnection: CalibrationRecordConnection;
  canaryMetricConnection: CanaryMetricConnection;
  candidateProfileConnection: CandidateProfileConnection;
  carrierLabelConnection: CarrierLabelConnection;
  caseMessageConnection: CaseMessageConnection;
  cashPositionConnection: CashPositionConnection;
  catalogAssetConnection: CatalogAssetConnection;
  catalogProductConnection: CatalogProductConnection;
  certificateConnection: CertificateConnection;
  certificationBadgeConnection: CertificationBadgeConnection;
  changelogEntryConnection: ChangelogEntryConnection;
  channelMemberConnection: ChannelMemberConnection;
  chatChannelConnection: ChatChannelConnection;
  circuitBreakerConnection: CircuitBreakerConnection;
  clusterConnection: ClusterConnection;
  codeRepositoryConnection: CodeRepositoryConnection;
  commitRecordConnection: CommitRecordConnection;
  compensationBandConnection: CompensationBandConnection;
  complianceFilingConnection: ComplianceFilingConnection;
  complianceReportConnection: ComplianceReportConnection;
  computeNodeConnection: ComputeNodeConnection;
  conflictRecordConnection: ConflictRecordConnection;
  contactPersonConnection: ContactPersonConnection;
  containerImageConnection: ContainerImageConnection;
  contractTermConnection: ContractTermConnection;
  controlTestConnection: ControlTestConnection;
  correctivePlanConnection: CorrectivePlanConnection;
  costAllocationConnection: CostAllocationConnection;
  couponCodeConnection: CouponCodeConnection;
  creditNoteConnection: CreditNoteConnection;
  cronScheduleConnection: CronScheduleConnection;
  customsManifestConnection: CustomsManifestConnection;
  dashboardPanelConnection: DashboardPanelConnection;
  dataPipelineConnection: DataPipelineConnection;
  dataSourceConnection: DataSourceConnection;
  datasetSnapshotConnection: DatasetSnapshotConnection;
  deadLetterItemConnection: DeadLetterItemConnection;
  deductionRuleConnection: DeductionRuleConnection;
  defectReportConnection: DefectReportConnection;
  dependencyAlertConnection: DependencyAlertConnection;
  deploymentPlanConnection: DeploymentPlanConnection;
  designAssetConnection: DesignAssetConnection;
  deskBookingConnection: DeskBookingConnection;
  directMessageConnection: DirectMessageConnection;
  directoryGroupConnection: DirectoryGroupConnection;
  dispatchStopConnection: DispatchStopConnection;
  dnsRecordConnection: DnsRecordConnection;
  dnsZoneConnection: DnsZoneConnection;
  documentFolderConnection: DocumentFolderConnection;
  documentPageConnection: DocumentPageConnection;
  emailTemplateConnection: EmailTemplateConnection;
  environmentConnection: EnvironmentConnection;
  equipmentAssetConnection: EquipmentAssetConnection;
  escalationPolicyConnection: EscalationPolicyConnection;
  eventStreamConnection: EventStreamConnection;
  eventSubscriptionConnection: EventSubscriptionConnection;
  evidenceFileConnection: EvidenceFileConnection;
  expenseReportConnection: ExpenseReportConnection;
  experimentArmConnection: ExperimentArmConnection;
  exportTaskConnection: ExportTaskConnection;
  facilityZoneConnection: FacilityZoneConnection;
  featureFlagConnection: FeatureFlagConnection;
  feedbackEntryConnection: FeedbackEntryConnection;
  fieldMappingConnection: FieldMappingConnection;
  fileAttachmentConnection: FileAttachmentConnection;
  findAccessGrant: Array<AccessGrantMatch>;
  findAccountCode: Array<AccountCodeMatch>;
  findAccountProfile: Array<AccountProfileMatch>;
  findAlertIncident: Array<AlertIncidentMatch>;
  findAlertRule: Array<AlertRuleMatch>;
  findAmortizationEntry: Array<AmortizationEntryMatch>;
  findAnnouncementPost: Array<AnnouncementPostMatch>;
  findAnomalySignal: Array<AnomalySignalMatch>;
  findApiKey: Array<ApiKeyMatch>;
  findApprovalRequest: Array<ApprovalRequestMatch>;
  findArticleRevision: Array<ArticleRevisionMatch>;
  findArtifactBuild: Array<ArtifactBuildMatch>;
  findAssetRegister: Array<AssetRegisterMatch>;
  findAuditEvent: Array<AuditEventMatch>;
  findBackupArchive: Array<BackupArchiveMatch>;
  findBadgeSwipe: Array<BadgeSwipeMatch>;
  findBankFeed: Array<BankFeedMatch>;
  findBenefitEnrollment: Array<BenefitEnrollmentMatch>;
  findBillingAccount: Array<BillingAccountMatch>;
  findBinLocation: Array<BinLocationMatch>;
  findBoardColumn: Array<BoardColumnMatch>;
  findBranchRule: Array<BranchRuleMatch>;
  findBudgetLine: Array<BudgetLineMatch>;
  findBuildPipeline: Array<BuildPipelineMatch>;
  findCacheCluster: Array<CacheClusterMatch>;
  findCacheKey: Array<CacheKeyMatch>;
  findCalibrationRecord: Array<CalibrationRecordMatch>;
  findCanaryMetric: Array<CanaryMetricMatch>;
  findCandidateProfile: Array<CandidateProfileMatch>;
  findCarrierLabel: Array<CarrierLabelMatch>;
  findCaseMessage: Array<CaseMessageMatch>;
  findCashPosition: Array<CashPositionMatch>;
  findCatalogAsset: Array<CatalogAssetMatch>;
  findCatalogProduct: Array<CatalogProductMatch>;
  findCertificate: Array<CertificateMatch>;
  findCertificationBadge: Array<CertificationBadgeMatch>;
  findChangelogEntry: Array<ChangelogEntryMatch>;
  findChannelMember: Array<ChannelMemberMatch>;
  findChatChannel: Array<ChatChannelMatch>;
  findCircuitBreaker: Array<CircuitBreakerMatch>;
  findCluster: Array<ClusterMatch>;
  findCodeRepository: Array<CodeRepositoryMatch>;
  findCommitRecord: Array<CommitRecordMatch>;
  findCompensationBand: Array<CompensationBandMatch>;
  findComplianceFiling: Array<ComplianceFilingMatch>;
  findComplianceReport: Array<ComplianceReportMatch>;
  findComputeNode: Array<ComputeNodeMatch>;
  findConflictRecord: Array<ConflictRecordMatch>;
  findContactPerson: Array<ContactPersonMatch>;
  findContainerImage: Array<ContainerImageMatch>;
  findContractTerm: Array<ContractTermMatch>;
  findControlTest: Array<ControlTestMatch>;
  findCorrectivePlan: Array<CorrectivePlanMatch>;
  findCostAllocation: Array<CostAllocationMatch>;
  findCouponCode: Array<CouponCodeMatch>;
  findCreditNote: Array<CreditNoteMatch>;
  findCronSchedule: Array<CronScheduleMatch>;
  findCustomsManifest: Array<CustomsManifestMatch>;
  findDashboardPanel: Array<DashboardPanelMatch>;
  findDataPipeline: Array<DataPipelineMatch>;
  findDataSource: Array<DataSourceMatch>;
  findDatasetSnapshot: Array<DatasetSnapshotMatch>;
  findDeadLetterItem: Array<DeadLetterItemMatch>;
  findDeductionRule: Array<DeductionRuleMatch>;
  findDefectReport: Array<DefectReportMatch>;
  findDependencyAlert: Array<DependencyAlertMatch>;
  findDeploymentPlan: Array<DeploymentPlanMatch>;
  findDesignAsset: Array<DesignAssetMatch>;
  findDeskBooking: Array<DeskBookingMatch>;
  findDirectMessage: Array<DirectMessageMatch>;
  findDirectoryGroup: Array<DirectoryGroupMatch>;
  findDispatchStop: Array<DispatchStopMatch>;
  findDnsRecord: Array<DnsRecordMatch>;
  findDnsZone: Array<DnsZoneMatch>;
  findDocumentFolder: Array<DocumentFolderMatch>;
  findDocumentPage: Array<DocumentPageMatch>;
  findEmailTemplate: Array<EmailTemplateMatch>;
  findEnvironment: Array<EnvironmentMatch>;
  findEquipmentAsset: Array<EquipmentAssetMatch>;
  findEscalationPolicy: Array<EscalationPolicyMatch>;
  findEventStream: Array<EventStreamMatch>;
  findEventSubscription: Array<EventSubscriptionMatch>;
  findEvidenceFile: Array<EvidenceFileMatch>;
  findExpenseReport: Array<ExpenseReportMatch>;
  findExperimentArm: Array<ExperimentArmMatch>;
  findExportTask: Array<ExportTaskMatch>;
  findFacilityZone: Array<FacilityZoneMatch>;
  findFeatureFlag: Array<FeatureFlagMatch>;
  findFeedbackEntry: Array<FeedbackEntryMatch>;
  findFieldMapping: Array<FieldMappingMatch>;
  findFileAttachment: Array<FileAttachmentMatch>;
  findFirewallRule: Array<FirewallRuleMatch>;
  findFiscalQuarter: Array<FiscalQuarterMatch>;
  findFlagRule: Array<FlagRuleMatch>;
  findFleetAsset: Array<FleetAssetMatch>;
  findFloorPlan: Array<FloorPlanMatch>;
  findForecastScenario: Array<ForecastScenarioMatch>;
  findFreightQuote: Array<FreightQuoteMatch>;
  findFuelLog: Array<FuelLogMatch>;
  findFulfillmentOrder: Array<FulfillmentOrderMatch>;
  findGatewayPeer: Array<GatewayPeerMatch>;
  findGlossaryTerm: Array<GlossaryTermMatch>;
  findGoalCheckin: Array<GoalCheckinMatch>;
  findGpuAllocation: Array<GpuAllocationMatch>;
  findIdentityProvider: Array<IdentityProviderMatch>;
  findImportBatch: Array<ImportBatchMatch>;
  findInboxThread: Array<InboxThreadMatch>;
  findIncidentClaim: Array<IncidentClaimMatch>;
  findIngressRule: Array<IngressRuleMatch>;
  findInspectionLot: Array<InspectionLotMatch>;
  findInsurancePolicy: Array<InsurancePolicyMatch>;
  findInterviewStage: Array<InterviewStageMatch>;
  findInventoryLot: Array<InventoryLotMatch>;
  findInvoiceCycle: Array<InvoiceCycleMatch>;
  findInvoiceItem: Array<InvoiceItemMatch>;
  findJobDefinition: Array<JobDefinitionMatch>;
  findJobExecution: Array<JobExecutionMatch>;
  findJobPosition: Array<JobPositionMatch>;
  findJournalBatch: Array<JournalBatchMatch>;
  findKnowledgeArticle: Array<KnowledgeArticleMatch>;
  findLeaveBalance: Array<LeaveBalanceMatch>;
  findLedgerBook: Array<LedgerBookMatch>;
  findLegalEntity: Array<LegalEntityMatch>;
  findLicenseKey: Array<LicenseKeyMatch>;
  findLifecycleRule: Array<LifecycleRuleMatch>;
  findLineageEdge: Array<LineageEdgeMatch>;
  findLoadBalancer: Array<LoadBalancerMatch>;
  findLogArchive: Array<LogArchiveMatch>;
  findMailingAddress: Array<MailingAddressMatch>;
  findMaintenanceLog: Array<MaintenanceLogMatch>;
  findMaintenanceWindow: Array<MaintenanceWindowMatch>;
  findMatchRule: Array<MatchRuleMatch>;
  findMergeRequest: Array<MergeRequestMatch>;
  findMetricRollup: Array<MetricRollupMatch>;
  findMetricSeries: Array<MetricSeriesMatch>;
  findMilestoneGoal: Array<MilestoneGoalMatch>;
  findNamespace: Array<NamespaceMatch>;
  findNodePool: Array<NodePoolMatch>;
  findNotificationLog: Array<NotificationLogMatch>;
  findNotificationRule: Array<NotificationRuleMatch>;
  findObjectVersion: Array<ObjectVersionMatch>;
  findOfferLetter: Array<OfferLetterMatch>;
  findOnCallShift: Array<OnCallShiftMatch>;
  findOnboardingTask: Array<OnboardingTaskMatch>;
  findOrgUnit: Array<OrgUnitMatch>;
  findOwnershipTag: Array<OwnershipTagMatch>;
  findPackageVersion: Array<PackageVersionMatch>;
  findPackingCarton: Array<PackingCartonMatch>;
  findPageComment: Array<PageCommentMatch>;
  findPartitionIndex: Array<PartitionIndexMatch>;
  findPatchSet: Array<PatchSetMatch>;
  findPaymentMethod: Array<PaymentMethodMatch>;
  findPayoutTransfer: Array<PayoutTransferMatch>;
  findPayrollBatch: Array<PayrollBatchMatch>;
  findPerDiemPolicy: Array<PerDiemPolicyMatch>;
  findPerformanceCycle: Array<PerformanceCycleMatch>;
  findPickList: Array<PickListMatch>;
  findPipelineStage: Array<PipelineStageMatch>;
  findPlanEntitlement: Array<PlanEntitlementMatch>;
  findPolicy: Array<PolicyMatch>;
  findPostingLine: Array<PostingLineMatch>;
  findPricingPlan: Array<PricingPlanMatch>;
  findProductFamily: Array<ProductFamilyMatch>;
  findPrototypeFrame: Array<PrototypeFrameMatch>;
  findPurchaseDraft: Array<PurchaseDraftMatch>;
  findPushDevice: Array<PushDeviceMatch>;
  findQualityCheck: Array<QualityCheckMatch>;
  findQualityDefect: Array<QualityDefectMatch>;
  findQueuePartition: Array<QueuePartitionMatch>;
  findQuotaUsage: Array<QuotaUsageMatch>;
  findRateCard: Array<RateCardMatch>;
  findRateLimitBucket: Array<RateLimitBucketMatch>;
  findReactionBadge: Array<ReactionBadgeMatch>;
  findReceiptScan: Array<ReceiptScanMatch>;
  findReceivingDock: Array<ReceivingDockMatch>;
  findRecruitingRole: Array<RecruitingRoleMatch>;
  findRefundLedger: Array<RefundLedgerMatch>;
  findRegion: Array<RegionMatch>;
  findReleaseChannel: Array<ReleaseChannelMatch>;
  findRenewalQuote: Array<RenewalQuoteMatch>;
  findReplicationLink: Array<ReplicationLinkMatch>;
  findRequirementSpec: Array<RequirementSpecMatch>;
  findRestorePoint: Array<RestorePointMatch>;
  findRetentionPolicy: Array<RetentionPolicyMatch>;
  findReturnRequest: Array<ReturnRequestMatch>;
  findReviewChecklist: Array<ReviewChecklistMatch>;
  findReviewThread: Array<ReviewThreadMatch>;
  findRiskAssessment: Array<RiskAssessmentMatch>;
  findRiskMitigation: Array<RiskMitigationMatch>;
  findRoadmapItem: Array<RoadmapItemMatch>;
  findRoleBinding: Array<RoleBindingMatch>;
  findRolloutStage: Array<RolloutStageMatch>;
  findRouteManifest: Array<RouteManifestMatch>;
  findRunnerAgent: Array<RunnerAgentMatch>;
  findSavedQuery: Array<SavedQueryMatch>;
  findSchemaRegistry: Array<SchemaRegistryMatch>;
  findSeatAllocation: Array<SeatAllocationMatch>;
  findSecret: Array<SecretMatch>;
  findSensorReading: Array<SensorReadingMatch>;
  findServiceAccount: Array<ServiceAccountMatch>;
  findSessionToken: Array<SessionTokenMatch>;
  findSlaTarget: Array<SlaTargetMatch>;
  findSmsDispatch: Array<SmsDispatchMatch>;
  findSnapshotSchedule: Array<SnapshotScheduleMatch>;
  findSprintCycle: Array<SprintCycleMatch>;
  findStaffMember: Array<StaffMemberMatch>;
  findStatusComponent: Array<StatusComponentMatch>;
  findStatusPage: Array<StatusPageMatch>;
  findStockLedger: Array<StockLedgerMatch>;
  findStorageBucket: Array<StorageBucketMatch>;
  findSubnetAllocation: Array<SubnetAllocationMatch>;
  findSupplierCatalog: Array<SupplierCatalogMatch>;
  findSupplierProfile: Array<SupplierProfileMatch>;
  findSupportCase: Array<SupportCaseMatch>;
  findSurveyResponse: Array<SurveyResponseMatch>;
  findSyncConnector: Array<SyncConnectorMatch>;
  findSyncCursor: Array<SyncCursorMatch>;
  findTariffSchedule: Array<TariffScheduleMatch>;
  findTaskBoard: Array<TaskBoardMatch>;
  findTaxExemption: Array<TaxExemptionMatch>;
  findTaxJurisdiction: Array<TaxJurisdictionMatch>;
  findTelemetrySpan: Array<TelemetrySpanMatch>;
  findTenant: Array<TenantMatch>;
  findTestCase: Array<TestCaseMatch>;
  findTestRun: Array<TestRunMatch>;
  findTestSuite: Array<TestSuiteMatch>;
  findTierBracket: Array<TierBracketMatch>;
  findTimeSheet: Array<TimeSheetMatch>;
  findTraceSample: Array<TraceSampleMatch>;
  findTrackingCheckpoint: Array<TrackingCheckpointMatch>;
  findTrafficRoute: Array<TrafficRouteMatch>;
  findTrainingCourse: Array<TrainingCourseMatch>;
  findTransformRule: Array<TransformRuleMatch>;
  findTreasuryTransfer: Array<TreasuryTransferMatch>;
  findTunnelEndpoint: Array<TunnelEndpointMatch>;
  findUsageMeter: Array<UsageMeterMatch>;
  findVariantOption: Array<VariantOptionMatch>;
  findVendorContract: Array<VendorContractMatch>;
  findVisitorPass: Array<VisitorPassMatch>;
  findVolumeClaim: Array<VolumeClaimMatch>;
  findVpcNetwork: Array<VpcNetworkMatch>;
  findWarehouseAisle: Array<WarehouseAisleMatch>;
  findWebhookDelivery: Array<WebhookDeliveryMatch>;
  findWebhookEndpoint: Array<WebhookEndpointMatch>;
  findWorkerPool: Array<WorkerPoolMatch>;
  findWorkflowGraph: Array<WorkflowGraphMatch>;
  findWorkflowRun: Array<WorkflowRunMatch>;
  findWorkflowStep: Array<WorkflowStepMatch>;
  findWorkspace: Array<WorkspaceMatch>;
  firewallRuleConnection: FirewallRuleConnection;
  fiscalQuarterConnection: FiscalQuarterConnection;
  flagRuleConnection: FlagRuleConnection;
  fleetAssetConnection: FleetAssetConnection;
  floorPlanConnection: FloorPlanConnection;
  forecastScenarioConnection: ForecastScenarioConnection;
  freightQuoteConnection: FreightQuoteConnection;
  fuelLogConnection: FuelLogConnection;
  fulfillmentOrderConnection: FulfillmentOrderConnection;
  gatewayPeerConnection: GatewayPeerConnection;
  glossaryTermConnection: GlossaryTermConnection;
  goalCheckinConnection: GoalCheckinConnection;
  gpuAllocationConnection: GpuAllocationConnection;
  identityProviderConnection: IdentityProviderConnection;
  importBatchConnection: ImportBatchConnection;
  inboxThreadConnection: InboxThreadConnection;
  incidentClaimConnection: IncidentClaimConnection;
  ingressRuleConnection: IngressRuleConnection;
  inspectionLotConnection: InspectionLotConnection;
  insurancePolicyConnection: InsurancePolicyConnection;
  interviewStageConnection: InterviewStageConnection;
  inventoryLotConnection: InventoryLotConnection;
  invoiceCycleConnection: InvoiceCycleConnection;
  invoiceItemConnection: InvoiceItemConnection;
  jobDefinitionConnection: JobDefinitionConnection;
  jobExecutionConnection: JobExecutionConnection;
  jobPositionConnection: JobPositionConnection;
  journalBatchConnection: JournalBatchConnection;
  knowledgeArticleConnection: KnowledgeArticleConnection;
  leaveBalanceConnection: LeaveBalanceConnection;
  ledgerBookConnection: LedgerBookConnection;
  legalEntityConnection: LegalEntityConnection;
  licenseKeyConnection: LicenseKeyConnection;
  lifecycleRuleConnection: LifecycleRuleConnection;
  lineageEdgeConnection: LineageEdgeConnection;
  loadBalancerConnection: LoadBalancerConnection;
  logArchiveConnection: LogArchiveConnection;
  mailingAddressConnection: MailingAddressConnection;
  maintenanceLogConnection: MaintenanceLogConnection;
  maintenanceWindowConnection: MaintenanceWindowConnection;
  matchRuleConnection: MatchRuleConnection;
  mergeRequestConnection: MergeRequestConnection;
  metricRollupConnection: MetricRollupConnection;
  metricSeriesConnection: MetricSeriesConnection;
  milestoneGoalConnection: MilestoneGoalConnection;
  namespaceConnection: NamespaceConnection;
  node?: Maybe<EnterpriseEntity>;
  nodePoolConnection: NodePoolConnection;
  notificationLogConnection: NotificationLogConnection;
  notificationRuleConnection: NotificationRuleConnection;
  objectVersionConnection: ObjectVersionConnection;
  offerLetterConnection: OfferLetterConnection;
  onCallShiftConnection: OnCallShiftConnection;
  onboardingTaskConnection: OnboardingTaskConnection;
  orgUnitConnection: OrgUnitConnection;
  ownershipTagConnection: OwnershipTagConnection;
  packageVersionConnection: PackageVersionConnection;
  packingCartonConnection: PackingCartonConnection;
  pageCommentConnection: PageCommentConnection;
  partitionIndexConnection: PartitionIndexConnection;
  patchSetConnection: PatchSetConnection;
  paymentMethodConnection: PaymentMethodConnection;
  payoutTransferConnection: PayoutTransferConnection;
  payrollBatchConnection: PayrollBatchConnection;
  perDiemPolicyConnection: PerDiemPolicyConnection;
  performanceCycleConnection: PerformanceCycleConnection;
  pickListConnection: PickListConnection;
  pipelineStageConnection: PipelineStageConnection;
  planEntitlementConnection: PlanEntitlementConnection;
  policyConnection: PolicyConnection;
  postingLineConnection: PostingLineConnection;
  pricingPlanConnection: PricingPlanConnection;
  productFamilyConnection: ProductFamilyConnection;
  prototypeFrameConnection: PrototypeFrameConnection;
  purchaseDraftConnection: PurchaseDraftConnection;
  pushDeviceConnection: PushDeviceConnection;
  qualityCheckConnection: QualityCheckConnection;
  qualityDefectConnection: QualityDefectConnection;
  queuePartitionConnection: QueuePartitionConnection;
  quotaUsageConnection: QuotaUsageConnection;
  rateCardConnection: RateCardConnection;
  rateLimitBucketConnection: RateLimitBucketConnection;
  reactionBadgeConnection: ReactionBadgeConnection;
  receiptScanConnection: ReceiptScanConnection;
  receivingDockConnection: ReceivingDockConnection;
  recruitingRoleConnection: RecruitingRoleConnection;
  refundLedgerConnection: RefundLedgerConnection;
  regionConnection: RegionConnection;
  releaseChannelConnection: ReleaseChannelConnection;
  renewalQuoteConnection: RenewalQuoteConnection;
  replicationLinkConnection: ReplicationLinkConnection;
  requirementSpecConnection: RequirementSpecConnection;
  restorePointConnection: RestorePointConnection;
  retentionPolicyConnection: RetentionPolicyConnection;
  returnRequestConnection: ReturnRequestConnection;
  reviewChecklistConnection: ReviewChecklistConnection;
  reviewThreadConnection: ReviewThreadConnection;
  riskAssessmentConnection: RiskAssessmentConnection;
  riskMitigationConnection: RiskMitigationConnection;
  roadmapItemConnection: RoadmapItemConnection;
  roleBindingConnection: RoleBindingConnection;
  rolloutStageConnection: RolloutStageConnection;
  routeManifestConnection: RouteManifestConnection;
  runnerAgentConnection: RunnerAgentConnection;
  savedQueryConnection: SavedQueryConnection;
  schemaRegistryConnection: SchemaRegistryConnection;
  seatAllocationConnection: SeatAllocationConnection;
  secretConnection: SecretConnection;
  sensorReadingConnection: SensorReadingConnection;
  serviceAccountConnection: ServiceAccountConnection;
  sessionTokenConnection: SessionTokenConnection;
  slaTargetConnection: SlaTargetConnection;
  smsDispatchConnection: SmsDispatchConnection;
  snapshotScheduleConnection: SnapshotScheduleConnection;
  sprintCycleConnection: SprintCycleConnection;
  staffMemberConnection: StaffMemberConnection;
  statusComponentConnection: StatusComponentConnection;
  statusPageConnection: StatusPageConnection;
  stockLedgerConnection: StockLedgerConnection;
  storageBucketConnection: StorageBucketConnection;
  subnetAllocationConnection: SubnetAllocationConnection;
  supplierCatalogConnection: SupplierCatalogConnection;
  supplierProfileConnection: SupplierProfileConnection;
  supportCaseConnection: SupportCaseConnection;
  surveyResponseConnection: SurveyResponseConnection;
  syncConnectorConnection: SyncConnectorConnection;
  syncCursorConnection: SyncCursorConnection;
  tariffScheduleConnection: TariffScheduleConnection;
  taskBoardConnection: TaskBoardConnection;
  taxExemptionConnection: TaxExemptionConnection;
  taxJurisdictionConnection: TaxJurisdictionConnection;
  telemetrySpanConnection: TelemetrySpanConnection;
  tenantConnection: TenantConnection;
  testCaseConnection: TestCaseConnection;
  testRunConnection: TestRunConnection;
  testSuiteConnection: TestSuiteConnection;
  tierBracketConnection: TierBracketConnection;
  timeSheetConnection: TimeSheetConnection;
  traceSampleConnection: TraceSampleConnection;
  trackingCheckpointConnection: TrackingCheckpointConnection;
  trafficRouteConnection: TrafficRouteConnection;
  trainingCourseConnection: TrainingCourseConnection;
  transformRuleConnection: TransformRuleConnection;
  treasuryTransferConnection: TreasuryTransferConnection;
  tunnelEndpointConnection: TunnelEndpointConnection;
  usageMeterConnection: UsageMeterConnection;
  variantOptionConnection: VariantOptionConnection;
  vendorContractConnection: VendorContractConnection;
  visitorPassConnection: VisitorPassConnection;
  volumeClaimConnection: VolumeClaimConnection;
  vpcNetworkConnection: VpcNetworkConnection;
  warehouseAisleConnection: WarehouseAisleConnection;
  webhookDeliveryConnection: WebhookDeliveryConnection;
  webhookEndpointConnection: WebhookEndpointConnection;
  workerPoolConnection: WorkerPoolConnection;
  workflowGraphConnection: WorkflowGraphConnection;
  workflowRunConnection: WorkflowRunConnection;
  workflowStepConnection: WorkflowStepConnection;
  workspaceConnection: WorkspaceConnection;
};


export type QueryAccessGrantConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AccessGrantFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAccountCodeConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AccountCodeFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAccountProfileConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AccountProfileFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAlertIncidentConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AlertIncidentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAlertRuleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AlertRuleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAmortizationEntryConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AmortizationEntryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAnnouncementPostConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AnnouncementPostFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAnomalySignalConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AnomalySignalFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryApiKeyConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ApiKeyFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryApprovalRequestConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ApprovalRequestFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryArticleRevisionConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ArticleRevisionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryArtifactBuildConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ArtifactBuildFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAssetRegisterConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AssetRegisterFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAuditEventConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AuditEventFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBackupArchiveConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BackupArchiveFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBadgeSwipeConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BadgeSwipeFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBankFeedConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BankFeedFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBenefitEnrollmentConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BenefitEnrollmentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBillingAccountConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BillingAccountFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBinLocationConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BinLocationFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBoardColumnConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BoardColumnFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBranchRuleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BranchRuleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBudgetLineConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BudgetLineFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryBuildPipelineConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<BuildPipelineFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCacheClusterConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CacheClusterFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCacheKeyConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CacheKeyFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCalibrationRecordConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CalibrationRecordFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCanaryMetricConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CanaryMetricFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCandidateProfileConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CandidateProfileFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCarrierLabelConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CarrierLabelFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCaseMessageConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CaseMessageFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCashPositionConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CashPositionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCatalogAssetConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CatalogAssetFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCatalogProductConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CatalogProductFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCertificateConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CertificateFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCertificationBadgeConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CertificationBadgeFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryChangelogEntryConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ChangelogEntryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryChannelMemberConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ChannelMemberFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryChatChannelConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ChatChannelFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCircuitBreakerConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CircuitBreakerFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryClusterConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ClusterFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCodeRepositoryConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CodeRepositoryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCommitRecordConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CommitRecordFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCompensationBandConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CompensationBandFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryComplianceFilingConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ComplianceFilingFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryComplianceReportConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ComplianceReportFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryComputeNodeConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ComputeNodeFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryConflictRecordConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ConflictRecordFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryContactPersonConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ContactPersonFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryContainerImageConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ContainerImageFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryContractTermConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ContractTermFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryControlTestConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ControlTestFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCorrectivePlanConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CorrectivePlanFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCostAllocationConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CostAllocationFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCouponCodeConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CouponCodeFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCreditNoteConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CreditNoteFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCronScheduleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CronScheduleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCustomsManifestConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<CustomsManifestFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDashboardPanelConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DashboardPanelFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDataPipelineConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DataPipelineFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDataSourceConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DataSourceFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDatasetSnapshotConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DatasetSnapshotFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDeadLetterItemConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DeadLetterItemFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDeductionRuleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DeductionRuleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDefectReportConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DefectReportFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDependencyAlertConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DependencyAlertFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDeploymentPlanConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DeploymentPlanFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDesignAssetConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DesignAssetFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDeskBookingConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DeskBookingFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDirectMessageConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DirectMessageFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDirectoryGroupConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DirectoryGroupFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDispatchStopConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DispatchStopFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDnsRecordConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DnsRecordFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDnsZoneConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DnsZoneFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDocumentFolderConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DocumentFolderFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDocumentPageConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<DocumentPageFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryEmailTemplateConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<EmailTemplateFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryEnvironmentConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<EnvironmentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryEquipmentAssetConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<EquipmentAssetFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryEscalationPolicyConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<EscalationPolicyFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryEventStreamConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<EventStreamFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryEventSubscriptionConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<EventSubscriptionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryEvidenceFileConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<EvidenceFileFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryExpenseReportConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ExpenseReportFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryExperimentArmConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ExperimentArmFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryExportTaskConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ExportTaskFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFacilityZoneConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FacilityZoneFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFeatureFlagConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FeatureFlagFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFeedbackEntryConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FeedbackEntryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFieldMappingConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FieldMappingFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFileAttachmentConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FileAttachmentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFindAccessGrantArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindAccountCodeArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindAccountProfileArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindAlertIncidentArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindAlertRuleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindAmortizationEntryArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindAnnouncementPostArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindAnomalySignalArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindApiKeyArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindApprovalRequestArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindArticleRevisionArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindArtifactBuildArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindAssetRegisterArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindAuditEventArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindBackupArchiveArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindBadgeSwipeArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindBankFeedArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindBenefitEnrollmentArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindBillingAccountArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindBinLocationArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindBoardColumnArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindBranchRuleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindBudgetLineArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindBuildPipelineArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCacheClusterArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCacheKeyArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCalibrationRecordArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCanaryMetricArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCandidateProfileArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCarrierLabelArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCaseMessageArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCashPositionArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCatalogAssetArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCatalogProductArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCertificateArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCertificationBadgeArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindChangelogEntryArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindChannelMemberArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindChatChannelArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCircuitBreakerArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindClusterArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCodeRepositoryArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCommitRecordArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCompensationBandArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindComplianceFilingArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindComplianceReportArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindComputeNodeArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindConflictRecordArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindContactPersonArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindContainerImageArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindContractTermArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindControlTestArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCorrectivePlanArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCostAllocationArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCouponCodeArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCreditNoteArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCronScheduleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindCustomsManifestArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDashboardPanelArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDataPipelineArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDataSourceArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDatasetSnapshotArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDeadLetterItemArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDeductionRuleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDefectReportArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDependencyAlertArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDeploymentPlanArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDesignAssetArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDeskBookingArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDirectMessageArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDirectoryGroupArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDispatchStopArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDnsRecordArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDnsZoneArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDocumentFolderArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindDocumentPageArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindEmailTemplateArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindEnvironmentArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindEquipmentAssetArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindEscalationPolicyArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindEventStreamArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindEventSubscriptionArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindEvidenceFileArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindExpenseReportArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindExperimentArmArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindExportTaskArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindFacilityZoneArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindFeatureFlagArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindFeedbackEntryArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindFieldMappingArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindFileAttachmentArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindFirewallRuleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindFiscalQuarterArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindFlagRuleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindFleetAssetArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindFloorPlanArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindForecastScenarioArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindFreightQuoteArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindFuelLogArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindFulfillmentOrderArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindGatewayPeerArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindGlossaryTermArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindGoalCheckinArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindGpuAllocationArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindIdentityProviderArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindImportBatchArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindInboxThreadArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindIncidentClaimArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindIngressRuleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindInspectionLotArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindInsurancePolicyArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindInterviewStageArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindInventoryLotArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindInvoiceCycleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindInvoiceItemArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindJobDefinitionArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindJobExecutionArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindJobPositionArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindJournalBatchArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindKnowledgeArticleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindLeaveBalanceArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindLedgerBookArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindLegalEntityArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindLicenseKeyArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindLifecycleRuleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindLineageEdgeArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindLoadBalancerArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindLogArchiveArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindMailingAddressArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindMaintenanceLogArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindMaintenanceWindowArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindMatchRuleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindMergeRequestArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindMetricRollupArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindMetricSeriesArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindMilestoneGoalArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindNamespaceArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindNodePoolArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindNotificationLogArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindNotificationRuleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindObjectVersionArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindOfferLetterArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindOnCallShiftArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindOnboardingTaskArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindOrgUnitArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindOwnershipTagArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPackageVersionArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPackingCartonArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPageCommentArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPartitionIndexArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPatchSetArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPaymentMethodArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPayoutTransferArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPayrollBatchArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPerDiemPolicyArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPerformanceCycleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPickListArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPipelineStageArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPlanEntitlementArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPolicyArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPostingLineArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPricingPlanArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindProductFamilyArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPrototypeFrameArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPurchaseDraftArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindPushDeviceArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindQualityCheckArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindQualityDefectArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindQueuePartitionArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindQuotaUsageArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRateCardArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRateLimitBucketArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindReactionBadgeArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindReceiptScanArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindReceivingDockArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRecruitingRoleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRefundLedgerArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRegionArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindReleaseChannelArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRenewalQuoteArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindReplicationLinkArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRequirementSpecArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRestorePointArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRetentionPolicyArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindReturnRequestArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindReviewChecklistArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindReviewThreadArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRiskAssessmentArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRiskMitigationArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRoadmapItemArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRoleBindingArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRolloutStageArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRouteManifestArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindRunnerAgentArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSavedQueryArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSchemaRegistryArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSeatAllocationArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSecretArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSensorReadingArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindServiceAccountArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSessionTokenArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSlaTargetArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSmsDispatchArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSnapshotScheduleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSprintCycleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindStaffMemberArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindStatusComponentArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindStatusPageArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindStockLedgerArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindStorageBucketArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSubnetAllocationArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSupplierCatalogArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSupplierProfileArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSupportCaseArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSurveyResponseArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSyncConnectorArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindSyncCursorArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTariffScheduleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTaskBoardArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTaxExemptionArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTaxJurisdictionArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTelemetrySpanArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTenantArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTestCaseArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTestRunArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTestSuiteArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTierBracketArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTimeSheetArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTraceSampleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTrackingCheckpointArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTrafficRouteArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTrainingCourseArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTransformRuleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTreasuryTransferArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindTunnelEndpointArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindUsageMeterArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindVariantOptionArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindVendorContractArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindVisitorPassArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindVolumeClaimArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindVpcNetworkArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindWarehouseAisleArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindWebhookDeliveryArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindWebhookEndpointArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindWorkerPoolArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindWorkflowGraphArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindWorkflowRunArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindWorkflowStepArgs = {
  query: Scalars['String']['input'];
};


export type QueryFindWorkspaceArgs = {
  query: Scalars['String']['input'];
};


export type QueryFirewallRuleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FirewallRuleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFiscalQuarterConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FiscalQuarterFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFlagRuleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FlagRuleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFleetAssetConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FleetAssetFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFloorPlanConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FloorPlanFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryForecastScenarioConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ForecastScenarioFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFreightQuoteConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FreightQuoteFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFuelLogConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FuelLogFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryFulfillmentOrderConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<FulfillmentOrderFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGatewayPeerConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<GatewayPeerFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGlossaryTermConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<GlossaryTermFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGoalCheckinConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<GoalCheckinFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryGpuAllocationConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<GpuAllocationFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryIdentityProviderConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<IdentityProviderFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryImportBatchConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ImportBatchFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryInboxThreadConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<InboxThreadFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryIncidentClaimConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<IncidentClaimFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryIngressRuleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<IngressRuleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryInspectionLotConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<InspectionLotFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryInsurancePolicyConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<InsurancePolicyFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryInterviewStageConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<InterviewStageFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryInventoryLotConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<InventoryLotFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryInvoiceCycleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<InvoiceCycleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryInvoiceItemConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<InvoiceItemFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryJobDefinitionConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<JobDefinitionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryJobExecutionConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<JobExecutionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryJobPositionConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<JobPositionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryJournalBatchConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<JournalBatchFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryKnowledgeArticleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<KnowledgeArticleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryLeaveBalanceConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<LeaveBalanceFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryLedgerBookConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<LedgerBookFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryLegalEntityConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<LegalEntityFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryLicenseKeyConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<LicenseKeyFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryLifecycleRuleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<LifecycleRuleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryLineageEdgeConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<LineageEdgeFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryLoadBalancerConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<LoadBalancerFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryLogArchiveConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<LogArchiveFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryMailingAddressConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<MailingAddressFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryMaintenanceLogConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<MaintenanceLogFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryMaintenanceWindowConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<MaintenanceWindowFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryMatchRuleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<MatchRuleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryMergeRequestConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<MergeRequestFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryMetricRollupConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<MetricRollupFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryMetricSeriesConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<MetricSeriesFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryMilestoneGoalConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<MilestoneGoalFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryNamespaceConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<NamespaceFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryNodeArgs = {
  id: Scalars['ID']['input'];
};


export type QueryNodePoolConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<NodePoolFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryNotificationLogConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<NotificationLogFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryNotificationRuleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<NotificationRuleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryObjectVersionConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ObjectVersionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryOfferLetterConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<OfferLetterFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryOnCallShiftConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<OnCallShiftFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryOnboardingTaskConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<OnboardingTaskFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryOrgUnitConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<OrgUnitFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryOwnershipTagConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<OwnershipTagFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPackageVersionConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PackageVersionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPackingCartonConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PackingCartonFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPageCommentConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PageCommentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPartitionIndexConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PartitionIndexFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPatchSetConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PatchSetFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPaymentMethodConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PaymentMethodFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPayoutTransferConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PayoutTransferFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPayrollBatchConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PayrollBatchFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPerDiemPolicyConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PerDiemPolicyFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPerformanceCycleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PerformanceCycleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPickListConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PickListFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPipelineStageConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PipelineStageFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPlanEntitlementConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PlanEntitlementFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPolicyConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PolicyFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPostingLineConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PostingLineFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPricingPlanConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PricingPlanFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryProductFamilyConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ProductFamilyFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPrototypeFrameConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PrototypeFrameFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPurchaseDraftConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PurchaseDraftFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPushDeviceConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<PushDeviceFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryQualityCheckConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<QualityCheckFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryQualityDefectConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<QualityDefectFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryQueuePartitionConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<QueuePartitionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryQuotaUsageConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<QuotaUsageFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRateCardConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RateCardFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRateLimitBucketConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RateLimitBucketFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryReactionBadgeConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ReactionBadgeFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryReceiptScanConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ReceiptScanFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryReceivingDockConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ReceivingDockFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRecruitingRoleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RecruitingRoleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRefundLedgerConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RefundLedgerFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRegionConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RegionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryReleaseChannelConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ReleaseChannelFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRenewalQuoteConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RenewalQuoteFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryReplicationLinkConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ReplicationLinkFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRequirementSpecConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RequirementSpecFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRestorePointConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RestorePointFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRetentionPolicyConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RetentionPolicyFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryReturnRequestConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ReturnRequestFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryReviewChecklistConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ReviewChecklistFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryReviewThreadConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ReviewThreadFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRiskAssessmentConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RiskAssessmentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRiskMitigationConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RiskMitigationFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRoadmapItemConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RoadmapItemFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRoleBindingConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RoleBindingFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRolloutStageConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RolloutStageFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRouteManifestConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RouteManifestFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryRunnerAgentConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<RunnerAgentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySavedQueryConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SavedQueryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySchemaRegistryConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SchemaRegistryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySeatAllocationConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SeatAllocationFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySecretConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SecretFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySensorReadingConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SensorReadingFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryServiceAccountConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<ServiceAccountFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySessionTokenConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SessionTokenFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySlaTargetConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SlaTargetFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySmsDispatchConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SmsDispatchFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySnapshotScheduleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SnapshotScheduleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySprintCycleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SprintCycleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryStaffMemberConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<StaffMemberFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryStatusComponentConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<StatusComponentFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryStatusPageConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<StatusPageFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryStockLedgerConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<StockLedgerFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryStorageBucketConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<StorageBucketFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySubnetAllocationConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SubnetAllocationFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySupplierCatalogConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SupplierCatalogFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySupplierProfileConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SupplierProfileFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySupportCaseConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SupportCaseFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySurveyResponseConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SurveyResponseFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySyncConnectorConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SyncConnectorFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySyncCursorConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<SyncCursorFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTariffScheduleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TariffScheduleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTaskBoardConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TaskBoardFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTaxExemptionConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TaxExemptionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTaxJurisdictionConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TaxJurisdictionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTelemetrySpanConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TelemetrySpanFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTenantConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TenantFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTestCaseConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TestCaseFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTestRunConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TestRunFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTestSuiteConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TestSuiteFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTierBracketConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TierBracketFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTimeSheetConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TimeSheetFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTraceSampleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TraceSampleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTrackingCheckpointConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TrackingCheckpointFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTrafficRouteConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TrafficRouteFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTrainingCourseConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TrainingCourseFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTransformRuleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TransformRuleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTreasuryTransferConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TreasuryTransferFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryTunnelEndpointConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<TunnelEndpointFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryUsageMeterConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<UsageMeterFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryVariantOptionConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<VariantOptionFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryVendorContractConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<VendorContractFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryVisitorPassConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<VisitorPassFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryVolumeClaimConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<VolumeClaimFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryVpcNetworkConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<VpcNetworkFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWarehouseAisleConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WarehouseAisleFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWebhookDeliveryConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WebhookDeliveryFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWebhookEndpointConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WebhookEndpointFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWorkerPoolConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WorkerPoolFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWorkflowGraphConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WorkflowGraphFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWorkflowRunConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WorkflowRunFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWorkflowStepConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WorkflowStepFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryWorkspaceConnectionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<WorkspaceFilter>;
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type QueuePartition = EnterpriseEntity & {
  __typename?: 'QueuePartition';
  code: Scalars['String']['output'];
  entries: Array<QueuePartitionEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: QueuePartitionState;
  updatedAt: Scalars['DateTime']['output'];
  workerPool?: Maybe<WorkerPool>;
};


export type QueuePartitionEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type QueuePartitionChangeEvent = {
  __typename?: 'QueuePartitionChangeEvent';
  entity: QueuePartition;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<QueuePartitionState>;
};

export type QueuePartitionConnection = {
  __typename?: 'QueuePartitionConnection';
  edges: Array<QueuePartitionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type QueuePartitionEdge = {
  __typename?: 'QueuePartitionEdge';
  cursor: Scalars['String']['output'];
  node: QueuePartition;
};

export type QueuePartitionEntry = {
  __typename?: 'QueuePartitionEntry';
  id: Scalars['ID']['output'];
  owner: QueuePartition;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type QueuePartitionFilter = {
  and?: InputMaybe<Array<QueuePartitionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<QueuePartitionState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type QueuePartitionMatch = QueuePartition | QueuePartitionEntry;

export enum QueuePartitionState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type QuotaUsage = EnterpriseEntity & {
  __typename?: 'QuotaUsage';
  billingAccount?: Maybe<BillingAccount>;
  code: Scalars['String']['output'];
  entries: Array<QuotaUsageEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: QuotaUsageState;
  updatedAt: Scalars['DateTime']['output'];
};


export type QuotaUsageEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type QuotaUsageChangeEvent = {
  __typename?: 'QuotaUsageChangeEvent';
  entity: QuotaUsage;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<QuotaUsageState>;
};

export type QuotaUsageConnection = {
  __typename?: 'QuotaUsageConnection';
  edges: Array<QuotaUsageEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type QuotaUsageEdge = {
  __typename?: 'QuotaUsageEdge';
  cursor: Scalars['String']['output'];
  node: QuotaUsage;
};

export type QuotaUsageEntry = {
  __typename?: 'QuotaUsageEntry';
  id: Scalars['ID']['output'];
  owner: QuotaUsage;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type QuotaUsageFilter = {
  and?: InputMaybe<Array<QuotaUsageFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<QuotaUsageState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type QuotaUsageMatch = QuotaUsage | QuotaUsageEntry;

export enum QuotaUsageState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RateCard = EnterpriseEntity & {
  __typename?: 'RateCard';
  code: Scalars['String']['output'];
  entries: Array<RateCardEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: RateCardState;
  tierBracket?: Maybe<TierBracket>;
  updatedAt: Scalars['DateTime']['output'];
};


export type RateCardEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RateCardChangeEvent = {
  __typename?: 'RateCardChangeEvent';
  entity: RateCard;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RateCardState>;
};

export type RateCardConnection = {
  __typename?: 'RateCardConnection';
  edges: Array<RateCardEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RateCardEdge = {
  __typename?: 'RateCardEdge';
  cursor: Scalars['String']['output'];
  node: RateCard;
};

export type RateCardEntry = {
  __typename?: 'RateCardEntry';
  id: Scalars['ID']['output'];
  owner: RateCard;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RateCardFilter = {
  and?: InputMaybe<Array<RateCardFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RateCardState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RateCardMatch = RateCard | RateCardEntry;

export enum RateCardState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RateLimitBucket = EnterpriseEntity & {
  __typename?: 'RateLimitBucket';
  circuitBreaker?: Maybe<CircuitBreaker>;
  code: Scalars['String']['output'];
  entries: Array<RateLimitBucketEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: RateLimitBucketState;
  updatedAt: Scalars['DateTime']['output'];
};


export type RateLimitBucketEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RateLimitBucketChangeEvent = {
  __typename?: 'RateLimitBucketChangeEvent';
  entity: RateLimitBucket;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RateLimitBucketState>;
};

export type RateLimitBucketConnection = {
  __typename?: 'RateLimitBucketConnection';
  edges: Array<RateLimitBucketEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RateLimitBucketEdge = {
  __typename?: 'RateLimitBucketEdge';
  cursor: Scalars['String']['output'];
  node: RateLimitBucket;
};

export type RateLimitBucketEntry = {
  __typename?: 'RateLimitBucketEntry';
  id: Scalars['ID']['output'];
  owner: RateLimitBucket;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RateLimitBucketFilter = {
  and?: InputMaybe<Array<RateLimitBucketFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RateLimitBucketState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RateLimitBucketMatch = RateLimitBucket | RateLimitBucketEntry;

export enum RateLimitBucketState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ReactionBadge = EnterpriseEntity & {
  __typename?: 'ReactionBadge';
  code: Scalars['String']['output'];
  entries: Array<ReactionBadgeEntry>;
  fileAttachment?: Maybe<FileAttachment>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ReactionBadgeState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ReactionBadgeEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ReactionBadgeChangeEvent = {
  __typename?: 'ReactionBadgeChangeEvent';
  entity: ReactionBadge;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ReactionBadgeState>;
};

export type ReactionBadgeConnection = {
  __typename?: 'ReactionBadgeConnection';
  edges: Array<ReactionBadgeEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ReactionBadgeEdge = {
  __typename?: 'ReactionBadgeEdge';
  cursor: Scalars['String']['output'];
  node: ReactionBadge;
};

export type ReactionBadgeEntry = {
  __typename?: 'ReactionBadgeEntry';
  id: Scalars['ID']['output'];
  owner: ReactionBadge;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ReactionBadgeFilter = {
  and?: InputMaybe<Array<ReactionBadgeFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ReactionBadgeState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ReactionBadgeMatch = ReactionBadge | ReactionBadgeEntry;

export enum ReactionBadgeState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ReceiptScan = EnterpriseEntity & {
  __typename?: 'ReceiptScan';
  code: Scalars['String']['output'];
  entries: Array<ReceiptScanEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  perDiemPolicy?: Maybe<PerDiemPolicy>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ReceiptScanState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ReceiptScanEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ReceiptScanChangeEvent = {
  __typename?: 'ReceiptScanChangeEvent';
  entity: ReceiptScan;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ReceiptScanState>;
};

export type ReceiptScanConnection = {
  __typename?: 'ReceiptScanConnection';
  edges: Array<ReceiptScanEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ReceiptScanEdge = {
  __typename?: 'ReceiptScanEdge';
  cursor: Scalars['String']['output'];
  node: ReceiptScan;
};

export type ReceiptScanEntry = {
  __typename?: 'ReceiptScanEntry';
  id: Scalars['ID']['output'];
  owner: ReceiptScan;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ReceiptScanFilter = {
  and?: InputMaybe<Array<ReceiptScanFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ReceiptScanState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ReceiptScanMatch = ReceiptScan | ReceiptScanEntry;

export enum ReceiptScanState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ReceivingDock = EnterpriseEntity & {
  __typename?: 'ReceivingDock';
  code: Scalars['String']['output'];
  entries: Array<ReceivingDockEntry>;
  id: Scalars['ID']['output'];
  inspectionLot?: Maybe<InspectionLot>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ReceivingDockState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ReceivingDockEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ReceivingDockChangeEvent = {
  __typename?: 'ReceivingDockChangeEvent';
  entity: ReceivingDock;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ReceivingDockState>;
};

export type ReceivingDockConnection = {
  __typename?: 'ReceivingDockConnection';
  edges: Array<ReceivingDockEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ReceivingDockEdge = {
  __typename?: 'ReceivingDockEdge';
  cursor: Scalars['String']['output'];
  node: ReceivingDock;
};

export type ReceivingDockEntry = {
  __typename?: 'ReceivingDockEntry';
  id: Scalars['ID']['output'];
  owner: ReceivingDock;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ReceivingDockFilter = {
  and?: InputMaybe<Array<ReceivingDockFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ReceivingDockState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ReceivingDockMatch = ReceivingDock | ReceivingDockEntry;

export enum ReceivingDockState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RecruitingRole = EnterpriseEntity & {
  __typename?: 'RecruitingRole';
  candidateProfile?: Maybe<CandidateProfile>;
  code: Scalars['String']['output'];
  entries: Array<RecruitingRoleEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: RecruitingRoleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type RecruitingRoleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RecruitingRoleChangeEvent = {
  __typename?: 'RecruitingRoleChangeEvent';
  entity: RecruitingRole;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RecruitingRoleState>;
};

export type RecruitingRoleConnection = {
  __typename?: 'RecruitingRoleConnection';
  edges: Array<RecruitingRoleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RecruitingRoleEdge = {
  __typename?: 'RecruitingRoleEdge';
  cursor: Scalars['String']['output'];
  node: RecruitingRole;
};

export type RecruitingRoleEntry = {
  __typename?: 'RecruitingRoleEntry';
  id: Scalars['ID']['output'];
  owner: RecruitingRole;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RecruitingRoleFilter = {
  and?: InputMaybe<Array<RecruitingRoleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RecruitingRoleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RecruitingRoleMatch = RecruitingRole | RecruitingRoleEntry;

export enum RecruitingRoleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RefundLedger = EnterpriseEntity & {
  __typename?: 'RefundLedger';
  code: Scalars['String']['output'];
  entries: Array<RefundLedgerEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: RefundLedgerState;
  supplierProfile?: Maybe<SupplierProfile>;
  updatedAt: Scalars['DateTime']['output'];
};


export type RefundLedgerEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RefundLedgerChangeEvent = {
  __typename?: 'RefundLedgerChangeEvent';
  entity: RefundLedger;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RefundLedgerState>;
};

export type RefundLedgerConnection = {
  __typename?: 'RefundLedgerConnection';
  edges: Array<RefundLedgerEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RefundLedgerEdge = {
  __typename?: 'RefundLedgerEdge';
  cursor: Scalars['String']['output'];
  node: RefundLedger;
};

export type RefundLedgerEntry = {
  __typename?: 'RefundLedgerEntry';
  id: Scalars['ID']['output'];
  owner: RefundLedger;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RefundLedgerFilter = {
  and?: InputMaybe<Array<RefundLedgerFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RefundLedgerState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RefundLedgerMatch = RefundLedger | RefundLedgerEntry;

export enum RefundLedgerState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type Region = EnterpriseEntity & {
  __typename?: 'Region';
  cluster?: Maybe<Cluster>;
  code: Scalars['String']['output'];
  entries: Array<RegionEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: RegionState;
  updatedAt: Scalars['DateTime']['output'];
};


export type RegionEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RegionChangeEvent = {
  __typename?: 'RegionChangeEvent';
  entity: Region;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RegionState>;
};

export type RegionConnection = {
  __typename?: 'RegionConnection';
  edges: Array<RegionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RegionEdge = {
  __typename?: 'RegionEdge';
  cursor: Scalars['String']['output'];
  node: Region;
};

export type RegionEntry = {
  __typename?: 'RegionEntry';
  id: Scalars['ID']['output'];
  owner: Region;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RegionFilter = {
  and?: InputMaybe<Array<RegionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RegionState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RegionMatch = Region | RegionEntry;

export enum RegionState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ReleaseChannel = EnterpriseEntity & {
  __typename?: 'ReleaseChannel';
  code: Scalars['String']['output'];
  deploymentPlan?: Maybe<DeploymentPlan>;
  entries: Array<ReleaseChannelEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ReleaseChannelState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ReleaseChannelEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ReleaseChannelChangeEvent = {
  __typename?: 'ReleaseChannelChangeEvent';
  entity: ReleaseChannel;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ReleaseChannelState>;
};

export type ReleaseChannelConnection = {
  __typename?: 'ReleaseChannelConnection';
  edges: Array<ReleaseChannelEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ReleaseChannelEdge = {
  __typename?: 'ReleaseChannelEdge';
  cursor: Scalars['String']['output'];
  node: ReleaseChannel;
};

export type ReleaseChannelEntry = {
  __typename?: 'ReleaseChannelEntry';
  id: Scalars['ID']['output'];
  owner: ReleaseChannel;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ReleaseChannelFilter = {
  and?: InputMaybe<Array<ReleaseChannelFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ReleaseChannelState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ReleaseChannelMatch = ReleaseChannel | ReleaseChannelEntry;

export enum ReleaseChannelState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RenewalQuote = EnterpriseEntity & {
  __typename?: 'RenewalQuote';
  accountProfile?: Maybe<AccountProfile>;
  code: Scalars['String']['output'];
  entries: Array<RenewalQuoteEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: RenewalQuoteState;
  updatedAt: Scalars['DateTime']['output'];
};


export type RenewalQuoteEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RenewalQuoteChangeEvent = {
  __typename?: 'RenewalQuoteChangeEvent';
  entity: RenewalQuote;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RenewalQuoteState>;
};

export type RenewalQuoteConnection = {
  __typename?: 'RenewalQuoteConnection';
  edges: Array<RenewalQuoteEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RenewalQuoteEdge = {
  __typename?: 'RenewalQuoteEdge';
  cursor: Scalars['String']['output'];
  node: RenewalQuote;
};

export type RenewalQuoteEntry = {
  __typename?: 'RenewalQuoteEntry';
  id: Scalars['ID']['output'];
  owner: RenewalQuote;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RenewalQuoteFilter = {
  and?: InputMaybe<Array<RenewalQuoteFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RenewalQuoteState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RenewalQuoteMatch = RenewalQuote | RenewalQuoteEntry;

export enum RenewalQuoteState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ReplicationLink = EnterpriseEntity & {
  __typename?: 'ReplicationLink';
  cacheCluster?: Maybe<CacheCluster>;
  code: Scalars['String']['output'];
  entries: Array<ReplicationLinkEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ReplicationLinkState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ReplicationLinkEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ReplicationLinkChangeEvent = {
  __typename?: 'ReplicationLinkChangeEvent';
  entity: ReplicationLink;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ReplicationLinkState>;
};

export type ReplicationLinkConnection = {
  __typename?: 'ReplicationLinkConnection';
  edges: Array<ReplicationLinkEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ReplicationLinkEdge = {
  __typename?: 'ReplicationLinkEdge';
  cursor: Scalars['String']['output'];
  node: ReplicationLink;
};

export type ReplicationLinkEntry = {
  __typename?: 'ReplicationLinkEntry';
  id: Scalars['ID']['output'];
  owner: ReplicationLink;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ReplicationLinkFilter = {
  and?: InputMaybe<Array<ReplicationLinkFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ReplicationLinkState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ReplicationLinkMatch = ReplicationLink | ReplicationLinkEntry;

export enum ReplicationLinkState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RequirementSpec = EnterpriseEntity & {
  __typename?: 'RequirementSpec';
  code: Scalars['String']['output'];
  designAsset?: Maybe<DesignAsset>;
  entries: Array<RequirementSpecEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: RequirementSpecState;
  updatedAt: Scalars['DateTime']['output'];
};


export type RequirementSpecEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RequirementSpecChangeEvent = {
  __typename?: 'RequirementSpecChangeEvent';
  entity: RequirementSpec;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RequirementSpecState>;
};

export type RequirementSpecConnection = {
  __typename?: 'RequirementSpecConnection';
  edges: Array<RequirementSpecEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RequirementSpecEdge = {
  __typename?: 'RequirementSpecEdge';
  cursor: Scalars['String']['output'];
  node: RequirementSpec;
};

export type RequirementSpecEntry = {
  __typename?: 'RequirementSpecEntry';
  id: Scalars['ID']['output'];
  owner: RequirementSpec;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RequirementSpecFilter = {
  and?: InputMaybe<Array<RequirementSpecFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RequirementSpecState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RequirementSpecMatch = RequirementSpec | RequirementSpecEntry;

export enum RequirementSpecState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RestorePoint = EnterpriseEntity & {
  __typename?: 'RestorePoint';
  code: Scalars['String']['output'];
  entries: Array<RestorePointEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: RestorePointState;
  storageBucket?: Maybe<StorageBucket>;
  updatedAt: Scalars['DateTime']['output'];
};


export type RestorePointEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RestorePointChangeEvent = {
  __typename?: 'RestorePointChangeEvent';
  entity: RestorePoint;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RestorePointState>;
};

export type RestorePointConnection = {
  __typename?: 'RestorePointConnection';
  edges: Array<RestorePointEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RestorePointEdge = {
  __typename?: 'RestorePointEdge';
  cursor: Scalars['String']['output'];
  node: RestorePoint;
};

export type RestorePointEntry = {
  __typename?: 'RestorePointEntry';
  id: Scalars['ID']['output'];
  owner: RestorePoint;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RestorePointFilter = {
  and?: InputMaybe<Array<RestorePointFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RestorePointState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RestorePointMatch = RestorePoint | RestorePointEntry;

export enum RestorePointState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RetentionPolicy = EnterpriseEntity & {
  __typename?: 'RetentionPolicy';
  code: Scalars['String']['output'];
  entries: Array<RetentionPolicyEntry>;
  exportTask?: Maybe<ExportTask>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: RetentionPolicyState;
  updatedAt: Scalars['DateTime']['output'];
};


export type RetentionPolicyEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RetentionPolicyChangeEvent = {
  __typename?: 'RetentionPolicyChangeEvent';
  entity: RetentionPolicy;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RetentionPolicyState>;
};

export type RetentionPolicyConnection = {
  __typename?: 'RetentionPolicyConnection';
  edges: Array<RetentionPolicyEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RetentionPolicyEdge = {
  __typename?: 'RetentionPolicyEdge';
  cursor: Scalars['String']['output'];
  node: RetentionPolicy;
};

export type RetentionPolicyEntry = {
  __typename?: 'RetentionPolicyEntry';
  id: Scalars['ID']['output'];
  owner: RetentionPolicy;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RetentionPolicyFilter = {
  and?: InputMaybe<Array<RetentionPolicyFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RetentionPolicyState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RetentionPolicyMatch = RetentionPolicy | RetentionPolicyEntry;

export enum RetentionPolicyState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ReturnRequest = EnterpriseEntity & {
  __typename?: 'ReturnRequest';
  code: Scalars['String']['output'];
  entries: Array<ReturnRequestEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  refundLedger?: Maybe<RefundLedger>;
  score: Scalars['Decimal']['output'];
  state: ReturnRequestState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ReturnRequestEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ReturnRequestChangeEvent = {
  __typename?: 'ReturnRequestChangeEvent';
  entity: ReturnRequest;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ReturnRequestState>;
};

export type ReturnRequestConnection = {
  __typename?: 'ReturnRequestConnection';
  edges: Array<ReturnRequestEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ReturnRequestEdge = {
  __typename?: 'ReturnRequestEdge';
  cursor: Scalars['String']['output'];
  node: ReturnRequest;
};

export type ReturnRequestEntry = {
  __typename?: 'ReturnRequestEntry';
  id: Scalars['ID']['output'];
  owner: ReturnRequest;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ReturnRequestFilter = {
  and?: InputMaybe<Array<ReturnRequestFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ReturnRequestState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ReturnRequestMatch = ReturnRequest | ReturnRequestEntry;

export enum ReturnRequestState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ReviewChecklist = EnterpriseEntity & {
  __typename?: 'ReviewChecklist';
  code: Scalars['String']['output'];
  entries: Array<ReviewChecklistEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ReviewChecklistState;
  taskBoard?: Maybe<TaskBoard>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ReviewChecklistEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ReviewChecklistChangeEvent = {
  __typename?: 'ReviewChecklistChangeEvent';
  entity: ReviewChecklist;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ReviewChecklistState>;
};

export type ReviewChecklistConnection = {
  __typename?: 'ReviewChecklistConnection';
  edges: Array<ReviewChecklistEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ReviewChecklistEdge = {
  __typename?: 'ReviewChecklistEdge';
  cursor: Scalars['String']['output'];
  node: ReviewChecklist;
};

export type ReviewChecklistEntry = {
  __typename?: 'ReviewChecklistEntry';
  id: Scalars['ID']['output'];
  owner: ReviewChecklist;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ReviewChecklistFilter = {
  and?: InputMaybe<Array<ReviewChecklistFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ReviewChecklistState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ReviewChecklistMatch = ReviewChecklist | ReviewChecklistEntry;

export enum ReviewChecklistState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ReviewThread = EnterpriseEntity & {
  __typename?: 'ReviewThread';
  code: Scalars['String']['output'];
  entries: Array<ReviewThreadEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  packageVersion?: Maybe<PackageVersion>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ReviewThreadState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ReviewThreadEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ReviewThreadChangeEvent = {
  __typename?: 'ReviewThreadChangeEvent';
  entity: ReviewThread;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ReviewThreadState>;
};

export type ReviewThreadConnection = {
  __typename?: 'ReviewThreadConnection';
  edges: Array<ReviewThreadEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ReviewThreadEdge = {
  __typename?: 'ReviewThreadEdge';
  cursor: Scalars['String']['output'];
  node: ReviewThread;
};

export type ReviewThreadEntry = {
  __typename?: 'ReviewThreadEntry';
  id: Scalars['ID']['output'];
  owner: ReviewThread;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ReviewThreadFilter = {
  and?: InputMaybe<Array<ReviewThreadFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ReviewThreadState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ReviewThreadMatch = ReviewThread | ReviewThreadEntry;

export enum ReviewThreadState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RiskAssessment = EnterpriseEntity & {
  __typename?: 'RiskAssessment';
  accessGrant?: Maybe<AccessGrant>;
  code: Scalars['String']['output'];
  entries: Array<RiskAssessmentEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: RiskAssessmentState;
  updatedAt: Scalars['DateTime']['output'];
};


export type RiskAssessmentEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RiskAssessmentChangeEvent = {
  __typename?: 'RiskAssessmentChangeEvent';
  entity: RiskAssessment;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RiskAssessmentState>;
};

export type RiskAssessmentConnection = {
  __typename?: 'RiskAssessmentConnection';
  edges: Array<RiskAssessmentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RiskAssessmentEdge = {
  __typename?: 'RiskAssessmentEdge';
  cursor: Scalars['String']['output'];
  node: RiskAssessment;
};

export type RiskAssessmentEntry = {
  __typename?: 'RiskAssessmentEntry';
  id: Scalars['ID']['output'];
  owner: RiskAssessment;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RiskAssessmentFilter = {
  and?: InputMaybe<Array<RiskAssessmentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RiskAssessmentState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RiskAssessmentMatch = RiskAssessment | RiskAssessmentEntry;

export enum RiskAssessmentState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RiskMitigation = EnterpriseEntity & {
  __typename?: 'RiskMitigation';
  code: Scalars['String']['output'];
  controlTest?: Maybe<ControlTest>;
  entries: Array<RiskMitigationEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: RiskMitigationState;
  updatedAt: Scalars['DateTime']['output'];
};


export type RiskMitigationEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RiskMitigationChangeEvent = {
  __typename?: 'RiskMitigationChangeEvent';
  entity: RiskMitigation;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RiskMitigationState>;
};

export type RiskMitigationConnection = {
  __typename?: 'RiskMitigationConnection';
  edges: Array<RiskMitigationEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RiskMitigationEdge = {
  __typename?: 'RiskMitigationEdge';
  cursor: Scalars['String']['output'];
  node: RiskMitigation;
};

export type RiskMitigationEntry = {
  __typename?: 'RiskMitigationEntry';
  id: Scalars['ID']['output'];
  owner: RiskMitigation;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RiskMitigationFilter = {
  and?: InputMaybe<Array<RiskMitigationFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RiskMitigationState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RiskMitigationMatch = RiskMitigation | RiskMitigationEntry;

export enum RiskMitigationState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RoadmapItem = EnterpriseEntity & {
  __typename?: 'RoadmapItem';
  code: Scalars['String']['output'];
  entries: Array<RoadmapItemEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  requirementSpec?: Maybe<RequirementSpec>;
  score: Scalars['Decimal']['output'];
  state: RoadmapItemState;
  updatedAt: Scalars['DateTime']['output'];
};


export type RoadmapItemEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RoadmapItemChangeEvent = {
  __typename?: 'RoadmapItemChangeEvent';
  entity: RoadmapItem;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RoadmapItemState>;
};

export type RoadmapItemConnection = {
  __typename?: 'RoadmapItemConnection';
  edges: Array<RoadmapItemEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RoadmapItemEdge = {
  __typename?: 'RoadmapItemEdge';
  cursor: Scalars['String']['output'];
  node: RoadmapItem;
};

export type RoadmapItemEntry = {
  __typename?: 'RoadmapItemEntry';
  id: Scalars['ID']['output'];
  owner: RoadmapItem;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RoadmapItemFilter = {
  and?: InputMaybe<Array<RoadmapItemFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RoadmapItemState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RoadmapItemMatch = RoadmapItem | RoadmapItemEntry;

export enum RoadmapItemState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RoleBinding = EnterpriseEntity & {
  __typename?: 'RoleBinding';
  code: Scalars['String']['output'];
  entries: Array<RoleBindingEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  serviceAccount?: Maybe<ServiceAccount>;
  state: RoleBindingState;
  updatedAt: Scalars['DateTime']['output'];
};


export type RoleBindingEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RoleBindingChangeEvent = {
  __typename?: 'RoleBindingChangeEvent';
  entity: RoleBinding;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RoleBindingState>;
};

export type RoleBindingConnection = {
  __typename?: 'RoleBindingConnection';
  edges: Array<RoleBindingEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RoleBindingEdge = {
  __typename?: 'RoleBindingEdge';
  cursor: Scalars['String']['output'];
  node: RoleBinding;
};

export type RoleBindingEntry = {
  __typename?: 'RoleBindingEntry';
  id: Scalars['ID']['output'];
  owner: RoleBinding;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RoleBindingFilter = {
  and?: InputMaybe<Array<RoleBindingFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RoleBindingState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RoleBindingMatch = RoleBinding | RoleBindingEntry;

export enum RoleBindingState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RolloutStage = EnterpriseEntity & {
  __typename?: 'RolloutStage';
  canaryMetric?: Maybe<CanaryMetric>;
  code: Scalars['String']['output'];
  entries: Array<RolloutStageEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: RolloutStageState;
  updatedAt: Scalars['DateTime']['output'];
};


export type RolloutStageEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RolloutStageChangeEvent = {
  __typename?: 'RolloutStageChangeEvent';
  entity: RolloutStage;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RolloutStageState>;
};

export type RolloutStageConnection = {
  __typename?: 'RolloutStageConnection';
  edges: Array<RolloutStageEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RolloutStageEdge = {
  __typename?: 'RolloutStageEdge';
  cursor: Scalars['String']['output'];
  node: RolloutStage;
};

export type RolloutStageEntry = {
  __typename?: 'RolloutStageEntry';
  id: Scalars['ID']['output'];
  owner: RolloutStage;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RolloutStageFilter = {
  and?: InputMaybe<Array<RolloutStageFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RolloutStageState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RolloutStageMatch = RolloutStage | RolloutStageEntry;

export enum RolloutStageState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RouteManifest = EnterpriseEntity & {
  __typename?: 'RouteManifest';
  code: Scalars['String']['output'];
  dispatchStop?: Maybe<DispatchStop>;
  entries: Array<RouteManifestEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: RouteManifestState;
  updatedAt: Scalars['DateTime']['output'];
};


export type RouteManifestEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RouteManifestChangeEvent = {
  __typename?: 'RouteManifestChangeEvent';
  entity: RouteManifest;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RouteManifestState>;
};

export type RouteManifestConnection = {
  __typename?: 'RouteManifestConnection';
  edges: Array<RouteManifestEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RouteManifestEdge = {
  __typename?: 'RouteManifestEdge';
  cursor: Scalars['String']['output'];
  node: RouteManifest;
};

export type RouteManifestEntry = {
  __typename?: 'RouteManifestEntry';
  id: Scalars['ID']['output'];
  owner: RouteManifest;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RouteManifestFilter = {
  and?: InputMaybe<Array<RouteManifestFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RouteManifestState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RouteManifestMatch = RouteManifest | RouteManifestEntry;

export enum RouteManifestState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type RunnerAgent = EnterpriseEntity & {
  __typename?: 'RunnerAgent';
  catalogProduct?: Maybe<CatalogProduct>;
  code: Scalars['String']['output'];
  entries: Array<RunnerAgentEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: RunnerAgentState;
  updatedAt: Scalars['DateTime']['output'];
};


export type RunnerAgentEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type RunnerAgentChangeEvent = {
  __typename?: 'RunnerAgentChangeEvent';
  entity: RunnerAgent;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<RunnerAgentState>;
};

export type RunnerAgentConnection = {
  __typename?: 'RunnerAgentConnection';
  edges: Array<RunnerAgentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type RunnerAgentEdge = {
  __typename?: 'RunnerAgentEdge';
  cursor: Scalars['String']['output'];
  node: RunnerAgent;
};

export type RunnerAgentEntry = {
  __typename?: 'RunnerAgentEntry';
  id: Scalars['ID']['output'];
  owner: RunnerAgent;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type RunnerAgentFilter = {
  and?: InputMaybe<Array<RunnerAgentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<RunnerAgentState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type RunnerAgentMatch = RunnerAgent | RunnerAgentEntry;

export enum RunnerAgentState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SavedQuery = EnterpriseEntity & {
  __typename?: 'SavedQuery';
  code: Scalars['String']['output'];
  dataSource?: Maybe<DataSource>;
  entries: Array<SavedQueryEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SavedQueryState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SavedQueryEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SavedQueryChangeEvent = {
  __typename?: 'SavedQueryChangeEvent';
  entity: SavedQuery;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SavedQueryState>;
};

export type SavedQueryConnection = {
  __typename?: 'SavedQueryConnection';
  edges: Array<SavedQueryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SavedQueryEdge = {
  __typename?: 'SavedQueryEdge';
  cursor: Scalars['String']['output'];
  node: SavedQuery;
};

export type SavedQueryEntry = {
  __typename?: 'SavedQueryEntry';
  id: Scalars['ID']['output'];
  owner: SavedQuery;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SavedQueryFilter = {
  and?: InputMaybe<Array<SavedQueryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SavedQueryState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SavedQueryMatch = SavedQuery | SavedQueryEntry;

export enum SavedQueryState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SchemaRegistry = EnterpriseEntity & {
  __typename?: 'SchemaRegistry';
  code: Scalars['String']['output'];
  datasetSnapshot?: Maybe<DatasetSnapshot>;
  entries: Array<SchemaRegistryEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SchemaRegistryState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SchemaRegistryEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SchemaRegistryChangeEvent = {
  __typename?: 'SchemaRegistryChangeEvent';
  entity: SchemaRegistry;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SchemaRegistryState>;
};

export type SchemaRegistryConnection = {
  __typename?: 'SchemaRegistryConnection';
  edges: Array<SchemaRegistryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SchemaRegistryEdge = {
  __typename?: 'SchemaRegistryEdge';
  cursor: Scalars['String']['output'];
  node: SchemaRegistry;
};

export type SchemaRegistryEntry = {
  __typename?: 'SchemaRegistryEntry';
  id: Scalars['ID']['output'];
  owner: SchemaRegistry;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SchemaRegistryFilter = {
  and?: InputMaybe<Array<SchemaRegistryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SchemaRegistryState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SchemaRegistryMatch = SchemaRegistry | SchemaRegistryEntry;

export enum SchemaRegistryState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SeatAllocation = EnterpriseEntity & {
  __typename?: 'SeatAllocation';
  code: Scalars['String']['output'];
  entries: Array<SeatAllocationEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  licenseKey?: Maybe<LicenseKey>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SeatAllocationState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SeatAllocationEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SeatAllocationChangeEvent = {
  __typename?: 'SeatAllocationChangeEvent';
  entity: SeatAllocation;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SeatAllocationState>;
};

export type SeatAllocationConnection = {
  __typename?: 'SeatAllocationConnection';
  edges: Array<SeatAllocationEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SeatAllocationEdge = {
  __typename?: 'SeatAllocationEdge';
  cursor: Scalars['String']['output'];
  node: SeatAllocation;
};

export type SeatAllocationEntry = {
  __typename?: 'SeatAllocationEntry';
  id: Scalars['ID']['output'];
  owner: SeatAllocation;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SeatAllocationFilter = {
  and?: InputMaybe<Array<SeatAllocationFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SeatAllocationState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SeatAllocationMatch = SeatAllocation | SeatAllocationEntry;

export enum SeatAllocationState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type Secret = EnterpriseEntity & {
  __typename?: 'Secret';
  certificate?: Maybe<Certificate>;
  code: Scalars['String']['output'];
  entries: Array<SecretEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SecretState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SecretEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SecretChangeEvent = {
  __typename?: 'SecretChangeEvent';
  entity: Secret;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SecretState>;
};

export type SecretConnection = {
  __typename?: 'SecretConnection';
  edges: Array<SecretEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SecretEdge = {
  __typename?: 'SecretEdge';
  cursor: Scalars['String']['output'];
  node: Secret;
};

export type SecretEntry = {
  __typename?: 'SecretEntry';
  id: Scalars['ID']['output'];
  owner: Secret;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SecretFilter = {
  and?: InputMaybe<Array<SecretFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SecretState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SecretMatch = Secret | SecretEntry;

export enum SecretState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SensorReading = EnterpriseEntity & {
  __typename?: 'SensorReading';
  code: Scalars['String']['output'];
  entries: Array<SensorReadingEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  maintenanceLog?: Maybe<MaintenanceLog>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SensorReadingState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SensorReadingEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SensorReadingChangeEvent = {
  __typename?: 'SensorReadingChangeEvent';
  entity: SensorReading;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SensorReadingState>;
};

export type SensorReadingConnection = {
  __typename?: 'SensorReadingConnection';
  edges: Array<SensorReadingEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SensorReadingEdge = {
  __typename?: 'SensorReadingEdge';
  cursor: Scalars['String']['output'];
  node: SensorReading;
};

export type SensorReadingEntry = {
  __typename?: 'SensorReadingEntry';
  id: Scalars['ID']['output'];
  owner: SensorReading;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SensorReadingFilter = {
  and?: InputMaybe<Array<SensorReadingFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SensorReadingState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SensorReadingMatch = SensorReading | SensorReadingEntry;

export enum SensorReadingState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type ServiceAccount = EnterpriseEntity & {
  __typename?: 'ServiceAccount';
  auditEvent?: Maybe<AuditEvent>;
  code: Scalars['String']['output'];
  entries: Array<ServiceAccountEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: ServiceAccountState;
  updatedAt: Scalars['DateTime']['output'];
};


export type ServiceAccountEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type ServiceAccountChangeEvent = {
  __typename?: 'ServiceAccountChangeEvent';
  entity: ServiceAccount;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<ServiceAccountState>;
};

export type ServiceAccountConnection = {
  __typename?: 'ServiceAccountConnection';
  edges: Array<ServiceAccountEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type ServiceAccountEdge = {
  __typename?: 'ServiceAccountEdge';
  cursor: Scalars['String']['output'];
  node: ServiceAccount;
};

export type ServiceAccountEntry = {
  __typename?: 'ServiceAccountEntry';
  id: Scalars['ID']['output'];
  owner: ServiceAccount;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type ServiceAccountFilter = {
  and?: InputMaybe<Array<ServiceAccountFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<ServiceAccountState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ServiceAccountMatch = ServiceAccount | ServiceAccountEntry;

export enum ServiceAccountState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SessionToken = EnterpriseEntity & {
  __typename?: 'SessionToken';
  code: Scalars['String']['output'];
  entries: Array<SessionTokenEntry>;
  id: Scalars['ID']['output'];
  identityProvider?: Maybe<IdentityProvider>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SessionTokenState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SessionTokenEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SessionTokenChangeEvent = {
  __typename?: 'SessionTokenChangeEvent';
  entity: SessionToken;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SessionTokenState>;
};

export type SessionTokenConnection = {
  __typename?: 'SessionTokenConnection';
  edges: Array<SessionTokenEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SessionTokenEdge = {
  __typename?: 'SessionTokenEdge';
  cursor: Scalars['String']['output'];
  node: SessionToken;
};

export type SessionTokenEntry = {
  __typename?: 'SessionTokenEntry';
  id: Scalars['ID']['output'];
  owner: SessionToken;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SessionTokenFilter = {
  and?: InputMaybe<Array<SessionTokenFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SessionTokenState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SessionTokenMatch = SessionToken | SessionTokenEntry;

export enum SessionTokenState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SlaTarget = EnterpriseEntity & {
  __typename?: 'SlaTarget';
  code: Scalars['String']['output'];
  entries: Array<SlaTargetEntry>;
  id: Scalars['ID']['output'];
  knowledgeArticle?: Maybe<KnowledgeArticle>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SlaTargetState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SlaTargetEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SlaTargetChangeEvent = {
  __typename?: 'SlaTargetChangeEvent';
  entity: SlaTarget;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SlaTargetState>;
};

export type SlaTargetConnection = {
  __typename?: 'SlaTargetConnection';
  edges: Array<SlaTargetEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SlaTargetEdge = {
  __typename?: 'SlaTargetEdge';
  cursor: Scalars['String']['output'];
  node: SlaTarget;
};

export type SlaTargetEntry = {
  __typename?: 'SlaTargetEntry';
  id: Scalars['ID']['output'];
  owner: SlaTarget;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SlaTargetFilter = {
  and?: InputMaybe<Array<SlaTargetFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SlaTargetState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SlaTargetMatch = SlaTarget | SlaTargetEntry;

export enum SlaTargetState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SmsDispatch = EnterpriseEntity & {
  __typename?: 'SmsDispatch';
  code: Scalars['String']['output'];
  entries: Array<SmsDispatchEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  pushDevice?: Maybe<PushDevice>;
  score: Scalars['Decimal']['output'];
  state: SmsDispatchState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SmsDispatchEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SmsDispatchChangeEvent = {
  __typename?: 'SmsDispatchChangeEvent';
  entity: SmsDispatch;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SmsDispatchState>;
};

export type SmsDispatchConnection = {
  __typename?: 'SmsDispatchConnection';
  edges: Array<SmsDispatchEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SmsDispatchEdge = {
  __typename?: 'SmsDispatchEdge';
  cursor: Scalars['String']['output'];
  node: SmsDispatch;
};

export type SmsDispatchEntry = {
  __typename?: 'SmsDispatchEntry';
  id: Scalars['ID']['output'];
  owner: SmsDispatch;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SmsDispatchFilter = {
  and?: InputMaybe<Array<SmsDispatchFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SmsDispatchState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SmsDispatchMatch = SmsDispatch | SmsDispatchEntry;

export enum SmsDispatchState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SnapshotSchedule = EnterpriseEntity & {
  __typename?: 'SnapshotSchedule';
  code: Scalars['String']['output'];
  entries: Array<SnapshotScheduleEntry>;
  gpuAllocation?: Maybe<GpuAllocation>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SnapshotScheduleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SnapshotScheduleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SnapshotScheduleChangeEvent = {
  __typename?: 'SnapshotScheduleChangeEvent';
  entity: SnapshotSchedule;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SnapshotScheduleState>;
};

export type SnapshotScheduleConnection = {
  __typename?: 'SnapshotScheduleConnection';
  edges: Array<SnapshotScheduleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SnapshotScheduleEdge = {
  __typename?: 'SnapshotScheduleEdge';
  cursor: Scalars['String']['output'];
  node: SnapshotSchedule;
};

export type SnapshotScheduleEntry = {
  __typename?: 'SnapshotScheduleEntry';
  id: Scalars['ID']['output'];
  owner: SnapshotSchedule;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SnapshotScheduleFilter = {
  and?: InputMaybe<Array<SnapshotScheduleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SnapshotScheduleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SnapshotScheduleMatch = SnapshotSchedule | SnapshotScheduleEntry;

export enum SnapshotScheduleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SprintCycle = EnterpriseEntity & {
  __typename?: 'SprintCycle';
  code: Scalars['String']['output'];
  entries: Array<SprintCycleEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  milestoneGoal?: Maybe<MilestoneGoal>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SprintCycleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SprintCycleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SprintCycleChangeEvent = {
  __typename?: 'SprintCycleChangeEvent';
  entity: SprintCycle;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SprintCycleState>;
};

export type SprintCycleConnection = {
  __typename?: 'SprintCycleConnection';
  edges: Array<SprintCycleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SprintCycleEdge = {
  __typename?: 'SprintCycleEdge';
  cursor: Scalars['String']['output'];
  node: SprintCycle;
};

export type SprintCycleEntry = {
  __typename?: 'SprintCycleEntry';
  id: Scalars['ID']['output'];
  owner: SprintCycle;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SprintCycleFilter = {
  and?: InputMaybe<Array<SprintCycleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SprintCycleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SprintCycleMatch = SprintCycle | SprintCycleEntry;

export enum SprintCycleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type StaffMember = EnterpriseEntity & {
  __typename?: 'StaffMember';
  code: Scalars['String']['output'];
  entries: Array<StaffMemberEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  orgUnit?: Maybe<OrgUnit>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: StaffMemberState;
  updatedAt: Scalars['DateTime']['output'];
};


export type StaffMemberEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type StaffMemberChangeEvent = {
  __typename?: 'StaffMemberChangeEvent';
  entity: StaffMember;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<StaffMemberState>;
};

export type StaffMemberConnection = {
  __typename?: 'StaffMemberConnection';
  edges: Array<StaffMemberEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type StaffMemberEdge = {
  __typename?: 'StaffMemberEdge';
  cursor: Scalars['String']['output'];
  node: StaffMember;
};

export type StaffMemberEntry = {
  __typename?: 'StaffMemberEntry';
  id: Scalars['ID']['output'];
  owner: StaffMember;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type StaffMemberFilter = {
  and?: InputMaybe<Array<StaffMemberFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<StaffMemberState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type StaffMemberMatch = StaffMember | StaffMemberEntry;

export enum StaffMemberState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type StatusComponent = EnterpriseEntity & {
  __typename?: 'StatusComponent';
  code: Scalars['String']['output'];
  entries: Array<StatusComponentEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  maintenanceWindow?: Maybe<MaintenanceWindow>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: StatusComponentState;
  updatedAt: Scalars['DateTime']['output'];
};


export type StatusComponentEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type StatusComponentChangeEvent = {
  __typename?: 'StatusComponentChangeEvent';
  entity: StatusComponent;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<StatusComponentState>;
};

export type StatusComponentConnection = {
  __typename?: 'StatusComponentConnection';
  edges: Array<StatusComponentEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type StatusComponentEdge = {
  __typename?: 'StatusComponentEdge';
  cursor: Scalars['String']['output'];
  node: StatusComponent;
};

export type StatusComponentEntry = {
  __typename?: 'StatusComponentEntry';
  id: Scalars['ID']['output'];
  owner: StatusComponent;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type StatusComponentFilter = {
  and?: InputMaybe<Array<StatusComponentFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<StatusComponentState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type StatusComponentMatch = StatusComponent | StatusComponentEntry;

export enum StatusComponentState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type StatusPage = EnterpriseEntity & {
  __typename?: 'StatusPage';
  code: Scalars['String']['output'];
  entries: Array<StatusPageEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: StatusPageState;
  statusComponent?: Maybe<StatusComponent>;
  updatedAt: Scalars['DateTime']['output'];
};


export type StatusPageEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type StatusPageChangeEvent = {
  __typename?: 'StatusPageChangeEvent';
  entity: StatusPage;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<StatusPageState>;
};

export type StatusPageConnection = {
  __typename?: 'StatusPageConnection';
  edges: Array<StatusPageEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type StatusPageEdge = {
  __typename?: 'StatusPageEdge';
  cursor: Scalars['String']['output'];
  node: StatusPage;
};

export type StatusPageEntry = {
  __typename?: 'StatusPageEntry';
  id: Scalars['ID']['output'];
  owner: StatusPage;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type StatusPageFilter = {
  and?: InputMaybe<Array<StatusPageFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<StatusPageState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type StatusPageMatch = StatusPage | StatusPageEntry;

export enum StatusPageState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type StockLedger = EnterpriseEntity & {
  __typename?: 'StockLedger';
  code: Scalars['String']['output'];
  entries: Array<StockLedgerEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: StockLedgerState;
  updatedAt: Scalars['DateTime']['output'];
  warehouseAisle?: Maybe<WarehouseAisle>;
};


export type StockLedgerEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type StockLedgerChangeEvent = {
  __typename?: 'StockLedgerChangeEvent';
  entity: StockLedger;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<StockLedgerState>;
};

export type StockLedgerConnection = {
  __typename?: 'StockLedgerConnection';
  edges: Array<StockLedgerEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type StockLedgerEdge = {
  __typename?: 'StockLedgerEdge';
  cursor: Scalars['String']['output'];
  node: StockLedger;
};

export type StockLedgerEntry = {
  __typename?: 'StockLedgerEntry';
  id: Scalars['ID']['output'];
  owner: StockLedger;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type StockLedgerFilter = {
  and?: InputMaybe<Array<StockLedgerFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<StockLedgerState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type StockLedgerMatch = StockLedger | StockLedgerEntry;

export enum StockLedgerState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type StorageBucket = EnterpriseEntity & {
  __typename?: 'StorageBucket';
  code: Scalars['String']['output'];
  entries: Array<StorageBucketEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  objectVersion?: Maybe<ObjectVersion>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: StorageBucketState;
  updatedAt: Scalars['DateTime']['output'];
};


export type StorageBucketEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type StorageBucketChangeEvent = {
  __typename?: 'StorageBucketChangeEvent';
  entity: StorageBucket;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<StorageBucketState>;
};

export type StorageBucketConnection = {
  __typename?: 'StorageBucketConnection';
  edges: Array<StorageBucketEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type StorageBucketEdge = {
  __typename?: 'StorageBucketEdge';
  cursor: Scalars['String']['output'];
  node: StorageBucket;
};

export type StorageBucketEntry = {
  __typename?: 'StorageBucketEntry';
  id: Scalars['ID']['output'];
  owner: StorageBucket;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type StorageBucketFilter = {
  and?: InputMaybe<Array<StorageBucketFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<StorageBucketState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type StorageBucketMatch = StorageBucket | StorageBucketEntry;

export enum StorageBucketState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SubnetAllocation = EnterpriseEntity & {
  __typename?: 'SubnetAllocation';
  code: Scalars['String']['output'];
  entries: Array<SubnetAllocationEntry>;
  gatewayPeer?: Maybe<GatewayPeer>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SubnetAllocationState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SubnetAllocationEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SubnetAllocationChangeEvent = {
  __typename?: 'SubnetAllocationChangeEvent';
  entity: SubnetAllocation;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SubnetAllocationState>;
};

export type SubnetAllocationConnection = {
  __typename?: 'SubnetAllocationConnection';
  edges: Array<SubnetAllocationEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SubnetAllocationEdge = {
  __typename?: 'SubnetAllocationEdge';
  cursor: Scalars['String']['output'];
  node: SubnetAllocation;
};

export type SubnetAllocationEntry = {
  __typename?: 'SubnetAllocationEntry';
  id: Scalars['ID']['output'];
  owner: SubnetAllocation;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SubnetAllocationFilter = {
  and?: InputMaybe<Array<SubnetAllocationFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SubnetAllocationState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SubnetAllocationMatch = SubnetAllocation | SubnetAllocationEntry;

export enum SubnetAllocationState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type Subscription = {
  __typename?: 'Subscription';
  onAccessGrantChanged: AccessGrantChangeEvent;
  onAccountCodeChanged: AccountCodeChangeEvent;
  onAccountProfileChanged: AccountProfileChangeEvent;
  onAlertIncidentChanged: AlertIncidentChangeEvent;
  onAlertRuleChanged: AlertRuleChangeEvent;
  onAmortizationEntryChanged: AmortizationEntryChangeEvent;
  onAnnouncementPostChanged: AnnouncementPostChangeEvent;
  onAnomalySignalChanged: AnomalySignalChangeEvent;
  onApiKeyChanged: ApiKeyChangeEvent;
  onApprovalRequestChanged: ApprovalRequestChangeEvent;
  onArticleRevisionChanged: ArticleRevisionChangeEvent;
  onArtifactBuildChanged: ArtifactBuildChangeEvent;
  onAssetRegisterChanged: AssetRegisterChangeEvent;
  onAuditEventChanged: AuditEventChangeEvent;
  onBackupArchiveChanged: BackupArchiveChangeEvent;
  onBadgeSwipeChanged: BadgeSwipeChangeEvent;
  onBankFeedChanged: BankFeedChangeEvent;
  onBenefitEnrollmentChanged: BenefitEnrollmentChangeEvent;
  onBillingAccountChanged: BillingAccountChangeEvent;
  onBinLocationChanged: BinLocationChangeEvent;
  onBoardColumnChanged: BoardColumnChangeEvent;
  onBranchRuleChanged: BranchRuleChangeEvent;
  onBudgetLineChanged: BudgetLineChangeEvent;
  onBuildPipelineChanged: BuildPipelineChangeEvent;
  onCacheClusterChanged: CacheClusterChangeEvent;
  onCacheKeyChanged: CacheKeyChangeEvent;
  onCalibrationRecordChanged: CalibrationRecordChangeEvent;
  onCanaryMetricChanged: CanaryMetricChangeEvent;
  onCandidateProfileChanged: CandidateProfileChangeEvent;
  onCarrierLabelChanged: CarrierLabelChangeEvent;
  onCaseMessageChanged: CaseMessageChangeEvent;
  onCashPositionChanged: CashPositionChangeEvent;
  onCatalogAssetChanged: CatalogAssetChangeEvent;
  onCatalogProductChanged: CatalogProductChangeEvent;
  onCertificateChanged: CertificateChangeEvent;
  onCertificationBadgeChanged: CertificationBadgeChangeEvent;
  onChangelogEntryChanged: ChangelogEntryChangeEvent;
  onChannelMemberChanged: ChannelMemberChangeEvent;
  onChatChannelChanged: ChatChannelChangeEvent;
  onCircuitBreakerChanged: CircuitBreakerChangeEvent;
  onClusterChanged: ClusterChangeEvent;
  onCodeRepositoryChanged: CodeRepositoryChangeEvent;
  onCommitRecordChanged: CommitRecordChangeEvent;
  onCompensationBandChanged: CompensationBandChangeEvent;
  onComplianceFilingChanged: ComplianceFilingChangeEvent;
  onComplianceReportChanged: ComplianceReportChangeEvent;
  onComputeNodeChanged: ComputeNodeChangeEvent;
  onConflictRecordChanged: ConflictRecordChangeEvent;
  onContactPersonChanged: ContactPersonChangeEvent;
  onContainerImageChanged: ContainerImageChangeEvent;
  onContractTermChanged: ContractTermChangeEvent;
  onControlTestChanged: ControlTestChangeEvent;
  onCorrectivePlanChanged: CorrectivePlanChangeEvent;
  onCostAllocationChanged: CostAllocationChangeEvent;
  onCouponCodeChanged: CouponCodeChangeEvent;
  onCreditNoteChanged: CreditNoteChangeEvent;
  onCronScheduleChanged: CronScheduleChangeEvent;
  onCustomsManifestChanged: CustomsManifestChangeEvent;
  onDashboardPanelChanged: DashboardPanelChangeEvent;
  onDataPipelineChanged: DataPipelineChangeEvent;
  onDataSourceChanged: DataSourceChangeEvent;
  onDatasetSnapshotChanged: DatasetSnapshotChangeEvent;
  onDeadLetterItemChanged: DeadLetterItemChangeEvent;
  onDeductionRuleChanged: DeductionRuleChangeEvent;
  onDefectReportChanged: DefectReportChangeEvent;
  onDependencyAlertChanged: DependencyAlertChangeEvent;
  onDeploymentPlanChanged: DeploymentPlanChangeEvent;
  onDesignAssetChanged: DesignAssetChangeEvent;
  onDeskBookingChanged: DeskBookingChangeEvent;
  onDirectMessageChanged: DirectMessageChangeEvent;
  onDirectoryGroupChanged: DirectoryGroupChangeEvent;
  onDispatchStopChanged: DispatchStopChangeEvent;
  onDnsRecordChanged: DnsRecordChangeEvent;
  onDnsZoneChanged: DnsZoneChangeEvent;
  onDocumentFolderChanged: DocumentFolderChangeEvent;
  onDocumentPageChanged: DocumentPageChangeEvent;
  onEmailTemplateChanged: EmailTemplateChangeEvent;
  onEnvironmentChanged: EnvironmentChangeEvent;
  onEquipmentAssetChanged: EquipmentAssetChangeEvent;
  onEscalationPolicyChanged: EscalationPolicyChangeEvent;
  onEventStreamChanged: EventStreamChangeEvent;
  onEventSubscriptionChanged: EventSubscriptionChangeEvent;
  onEvidenceFileChanged: EvidenceFileChangeEvent;
  onExpenseReportChanged: ExpenseReportChangeEvent;
  onExperimentArmChanged: ExperimentArmChangeEvent;
  onExportTaskChanged: ExportTaskChangeEvent;
  onFacilityZoneChanged: FacilityZoneChangeEvent;
  onFeatureFlagChanged: FeatureFlagChangeEvent;
  onFeedbackEntryChanged: FeedbackEntryChangeEvent;
  onFieldMappingChanged: FieldMappingChangeEvent;
  onFileAttachmentChanged: FileAttachmentChangeEvent;
  onFirewallRuleChanged: FirewallRuleChangeEvent;
  onFiscalQuarterChanged: FiscalQuarterChangeEvent;
  onFlagRuleChanged: FlagRuleChangeEvent;
  onFleetAssetChanged: FleetAssetChangeEvent;
  onFloorPlanChanged: FloorPlanChangeEvent;
  onForecastScenarioChanged: ForecastScenarioChangeEvent;
  onFreightQuoteChanged: FreightQuoteChangeEvent;
  onFuelLogChanged: FuelLogChangeEvent;
  onFulfillmentOrderChanged: FulfillmentOrderChangeEvent;
  onGatewayPeerChanged: GatewayPeerChangeEvent;
  onGlossaryTermChanged: GlossaryTermChangeEvent;
  onGoalCheckinChanged: GoalCheckinChangeEvent;
  onGpuAllocationChanged: GpuAllocationChangeEvent;
  onIdentityProviderChanged: IdentityProviderChangeEvent;
  onImportBatchChanged: ImportBatchChangeEvent;
  onInboxThreadChanged: InboxThreadChangeEvent;
  onIncidentClaimChanged: IncidentClaimChangeEvent;
  onIngressRuleChanged: IngressRuleChangeEvent;
  onInspectionLotChanged: InspectionLotChangeEvent;
  onInsurancePolicyChanged: InsurancePolicyChangeEvent;
  onInterviewStageChanged: InterviewStageChangeEvent;
  onInventoryLotChanged: InventoryLotChangeEvent;
  onInvoiceCycleChanged: InvoiceCycleChangeEvent;
  onInvoiceItemChanged: InvoiceItemChangeEvent;
  onJobDefinitionChanged: JobDefinitionChangeEvent;
  onJobExecutionChanged: JobExecutionChangeEvent;
  onJobPositionChanged: JobPositionChangeEvent;
  onJournalBatchChanged: JournalBatchChangeEvent;
  onKnowledgeArticleChanged: KnowledgeArticleChangeEvent;
  onLeaveBalanceChanged: LeaveBalanceChangeEvent;
  onLedgerBookChanged: LedgerBookChangeEvent;
  onLegalEntityChanged: LegalEntityChangeEvent;
  onLicenseKeyChanged: LicenseKeyChangeEvent;
  onLifecycleRuleChanged: LifecycleRuleChangeEvent;
  onLineageEdgeChanged: LineageEdgeChangeEvent;
  onLoadBalancerChanged: LoadBalancerChangeEvent;
  onLogArchiveChanged: LogArchiveChangeEvent;
  onMailingAddressChanged: MailingAddressChangeEvent;
  onMaintenanceLogChanged: MaintenanceLogChangeEvent;
  onMaintenanceWindowChanged: MaintenanceWindowChangeEvent;
  onMatchRuleChanged: MatchRuleChangeEvent;
  onMergeRequestChanged: MergeRequestChangeEvent;
  onMetricRollupChanged: MetricRollupChangeEvent;
  onMetricSeriesChanged: MetricSeriesChangeEvent;
  onMilestoneGoalChanged: MilestoneGoalChangeEvent;
  onNamespaceChanged: NamespaceChangeEvent;
  onNodePoolChanged: NodePoolChangeEvent;
  onNotificationLogChanged: NotificationLogChangeEvent;
  onNotificationRuleChanged: NotificationRuleChangeEvent;
  onObjectVersionChanged: ObjectVersionChangeEvent;
  onOfferLetterChanged: OfferLetterChangeEvent;
  onOnCallShiftChanged: OnCallShiftChangeEvent;
  onOnboardingTaskChanged: OnboardingTaskChangeEvent;
  onOrgUnitChanged: OrgUnitChangeEvent;
  onOwnershipTagChanged: OwnershipTagChangeEvent;
  onPackageVersionChanged: PackageVersionChangeEvent;
  onPackingCartonChanged: PackingCartonChangeEvent;
  onPageCommentChanged: PageCommentChangeEvent;
  onPartitionIndexChanged: PartitionIndexChangeEvent;
  onPatchSetChanged: PatchSetChangeEvent;
  onPaymentMethodChanged: PaymentMethodChangeEvent;
  onPayoutTransferChanged: PayoutTransferChangeEvent;
  onPayrollBatchChanged: PayrollBatchChangeEvent;
  onPerDiemPolicyChanged: PerDiemPolicyChangeEvent;
  onPerformanceCycleChanged: PerformanceCycleChangeEvent;
  onPickListChanged: PickListChangeEvent;
  onPipelineStageChanged: PipelineStageChangeEvent;
  onPlanEntitlementChanged: PlanEntitlementChangeEvent;
  onPolicyChanged: PolicyChangeEvent;
  onPostingLineChanged: PostingLineChangeEvent;
  onPricingPlanChanged: PricingPlanChangeEvent;
  onProductFamilyChanged: ProductFamilyChangeEvent;
  onPrototypeFrameChanged: PrototypeFrameChangeEvent;
  onPurchaseDraftChanged: PurchaseDraftChangeEvent;
  onPushDeviceChanged: PushDeviceChangeEvent;
  onQualityCheckChanged: QualityCheckChangeEvent;
  onQualityDefectChanged: QualityDefectChangeEvent;
  onQueuePartitionChanged: QueuePartitionChangeEvent;
  onQuotaUsageChanged: QuotaUsageChangeEvent;
  onRateCardChanged: RateCardChangeEvent;
  onRateLimitBucketChanged: RateLimitBucketChangeEvent;
  onReactionBadgeChanged: ReactionBadgeChangeEvent;
  onReceiptScanChanged: ReceiptScanChangeEvent;
  onReceivingDockChanged: ReceivingDockChangeEvent;
  onRecruitingRoleChanged: RecruitingRoleChangeEvent;
  onRefundLedgerChanged: RefundLedgerChangeEvent;
  onRegionChanged: RegionChangeEvent;
  onReleaseChannelChanged: ReleaseChannelChangeEvent;
  onRenewalQuoteChanged: RenewalQuoteChangeEvent;
  onReplicationLinkChanged: ReplicationLinkChangeEvent;
  onRequirementSpecChanged: RequirementSpecChangeEvent;
  onRestorePointChanged: RestorePointChangeEvent;
  onRetentionPolicyChanged: RetentionPolicyChangeEvent;
  onReturnRequestChanged: ReturnRequestChangeEvent;
  onReviewChecklistChanged: ReviewChecklistChangeEvent;
  onReviewThreadChanged: ReviewThreadChangeEvent;
  onRiskAssessmentChanged: RiskAssessmentChangeEvent;
  onRiskMitigationChanged: RiskMitigationChangeEvent;
  onRoadmapItemChanged: RoadmapItemChangeEvent;
  onRoleBindingChanged: RoleBindingChangeEvent;
  onRolloutStageChanged: RolloutStageChangeEvent;
  onRouteManifestChanged: RouteManifestChangeEvent;
  onRunnerAgentChanged: RunnerAgentChangeEvent;
  onSavedQueryChanged: SavedQueryChangeEvent;
  onSchemaRegistryChanged: SchemaRegistryChangeEvent;
  onSeatAllocationChanged: SeatAllocationChangeEvent;
  onSecretChanged: SecretChangeEvent;
  onSensorReadingChanged: SensorReadingChangeEvent;
  onServiceAccountChanged: ServiceAccountChangeEvent;
  onSessionTokenChanged: SessionTokenChangeEvent;
  onSlaTargetChanged: SlaTargetChangeEvent;
  onSmsDispatchChanged: SmsDispatchChangeEvent;
  onSnapshotScheduleChanged: SnapshotScheduleChangeEvent;
  onSprintCycleChanged: SprintCycleChangeEvent;
  onStaffMemberChanged: StaffMemberChangeEvent;
  onStatusComponentChanged: StatusComponentChangeEvent;
  onStatusPageChanged: StatusPageChangeEvent;
  onStockLedgerChanged: StockLedgerChangeEvent;
  onStorageBucketChanged: StorageBucketChangeEvent;
  onSubnetAllocationChanged: SubnetAllocationChangeEvent;
  onSupplierCatalogChanged: SupplierCatalogChangeEvent;
  onSupplierProfileChanged: SupplierProfileChangeEvent;
  onSupportCaseChanged: SupportCaseChangeEvent;
  onSurveyResponseChanged: SurveyResponseChangeEvent;
  onSyncConnectorChanged: SyncConnectorChangeEvent;
  onSyncCursorChanged: SyncCursorChangeEvent;
  onTariffScheduleChanged: TariffScheduleChangeEvent;
  onTaskBoardChanged: TaskBoardChangeEvent;
  onTaxExemptionChanged: TaxExemptionChangeEvent;
  onTaxJurisdictionChanged: TaxJurisdictionChangeEvent;
  onTelemetrySpanChanged: TelemetrySpanChangeEvent;
  onTenantChanged: TenantChangeEvent;
  onTestCaseChanged: TestCaseChangeEvent;
  onTestRunChanged: TestRunChangeEvent;
  onTestSuiteChanged: TestSuiteChangeEvent;
  onTierBracketChanged: TierBracketChangeEvent;
  onTimeSheetChanged: TimeSheetChangeEvent;
  onTraceSampleChanged: TraceSampleChangeEvent;
  onTrackingCheckpointChanged: TrackingCheckpointChangeEvent;
  onTrafficRouteChanged: TrafficRouteChangeEvent;
  onTrainingCourseChanged: TrainingCourseChangeEvent;
  onTransformRuleChanged: TransformRuleChangeEvent;
  onTreasuryTransferChanged: TreasuryTransferChangeEvent;
  onTunnelEndpointChanged: TunnelEndpointChangeEvent;
  onUsageMeterChanged: UsageMeterChangeEvent;
  onVariantOptionChanged: VariantOptionChangeEvent;
  onVendorContractChanged: VendorContractChangeEvent;
  onVisitorPassChanged: VisitorPassChangeEvent;
  onVolumeClaimChanged: VolumeClaimChangeEvent;
  onVpcNetworkChanged: VpcNetworkChangeEvent;
  onWarehouseAisleChanged: WarehouseAisleChangeEvent;
  onWebhookDeliveryChanged: WebhookDeliveryChangeEvent;
  onWebhookEndpointChanged: WebhookEndpointChangeEvent;
  onWorkerPoolChanged: WorkerPoolChangeEvent;
  onWorkflowGraphChanged: WorkflowGraphChangeEvent;
  onWorkflowRunChanged: WorkflowRunChangeEvent;
  onWorkflowStepChanged: WorkflowStepChangeEvent;
  onWorkspaceChanged: WorkspaceChangeEvent;
};


export type SubscriptionOnAccessGrantChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnAccountCodeChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnAccountProfileChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnAlertIncidentChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnAlertRuleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnAmortizationEntryChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnAnnouncementPostChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnAnomalySignalChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnApiKeyChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnApprovalRequestChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnArticleRevisionChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnArtifactBuildChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnAssetRegisterChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnAuditEventChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnBackupArchiveChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnBadgeSwipeChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnBankFeedChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnBenefitEnrollmentChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnBillingAccountChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnBinLocationChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnBoardColumnChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnBranchRuleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnBudgetLineChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnBuildPipelineChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCacheClusterChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCacheKeyChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCalibrationRecordChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCanaryMetricChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCandidateProfileChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCarrierLabelChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCaseMessageChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCashPositionChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCatalogAssetChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCatalogProductChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCertificateChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCertificationBadgeChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnChangelogEntryChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnChannelMemberChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnChatChannelChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCircuitBreakerChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnClusterChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCodeRepositoryChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCommitRecordChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCompensationBandChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnComplianceFilingChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnComplianceReportChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnComputeNodeChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnConflictRecordChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnContactPersonChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnContainerImageChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnContractTermChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnControlTestChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCorrectivePlanChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCostAllocationChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCouponCodeChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCreditNoteChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCronScheduleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnCustomsManifestChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDashboardPanelChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDataPipelineChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDataSourceChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDatasetSnapshotChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDeadLetterItemChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDeductionRuleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDefectReportChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDependencyAlertChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDeploymentPlanChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDesignAssetChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDeskBookingChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDirectMessageChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDirectoryGroupChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDispatchStopChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDnsRecordChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDnsZoneChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDocumentFolderChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnDocumentPageChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnEmailTemplateChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnEnvironmentChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnEquipmentAssetChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnEscalationPolicyChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnEventStreamChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnEventSubscriptionChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnEvidenceFileChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnExpenseReportChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnExperimentArmChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnExportTaskChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnFacilityZoneChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnFeatureFlagChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnFeedbackEntryChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnFieldMappingChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnFileAttachmentChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnFirewallRuleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnFiscalQuarterChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnFlagRuleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnFleetAssetChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnFloorPlanChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnForecastScenarioChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnFreightQuoteChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnFuelLogChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnFulfillmentOrderChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnGatewayPeerChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnGlossaryTermChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnGoalCheckinChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnGpuAllocationChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnIdentityProviderChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnImportBatchChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnInboxThreadChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnIncidentClaimChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnIngressRuleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnInspectionLotChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnInsurancePolicyChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnInterviewStageChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnInventoryLotChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnInvoiceCycleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnInvoiceItemChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnJobDefinitionChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnJobExecutionChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnJobPositionChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnJournalBatchChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnKnowledgeArticleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnLeaveBalanceChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnLedgerBookChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnLegalEntityChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnLicenseKeyChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnLifecycleRuleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnLineageEdgeChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnLoadBalancerChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnLogArchiveChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnMailingAddressChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnMaintenanceLogChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnMaintenanceWindowChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnMatchRuleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnMergeRequestChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnMetricRollupChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnMetricSeriesChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnMilestoneGoalChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnNamespaceChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnNodePoolChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnNotificationLogChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnNotificationRuleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnObjectVersionChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnOfferLetterChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnOnCallShiftChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnOnboardingTaskChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnOrgUnitChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnOwnershipTagChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPackageVersionChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPackingCartonChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPageCommentChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPartitionIndexChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPatchSetChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPaymentMethodChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPayoutTransferChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPayrollBatchChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPerDiemPolicyChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPerformanceCycleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPickListChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPipelineStageChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPlanEntitlementChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPolicyChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPostingLineChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPricingPlanChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnProductFamilyChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPrototypeFrameChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPurchaseDraftChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnPushDeviceChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnQualityCheckChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnQualityDefectChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnQueuePartitionChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnQuotaUsageChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRateCardChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRateLimitBucketChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnReactionBadgeChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnReceiptScanChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnReceivingDockChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRecruitingRoleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRefundLedgerChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRegionChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnReleaseChannelChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRenewalQuoteChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnReplicationLinkChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRequirementSpecChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRestorePointChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRetentionPolicyChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnReturnRequestChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnReviewChecklistChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnReviewThreadChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRiskAssessmentChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRiskMitigationChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRoadmapItemChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRoleBindingChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRolloutStageChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRouteManifestChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnRunnerAgentChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSavedQueryChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSchemaRegistryChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSeatAllocationChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSecretChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSensorReadingChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnServiceAccountChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSessionTokenChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSlaTargetChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSmsDispatchChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSnapshotScheduleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSprintCycleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnStaffMemberChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnStatusComponentChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnStatusPageChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnStockLedgerChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnStorageBucketChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSubnetAllocationChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSupplierCatalogChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSupplierProfileChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSupportCaseChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSurveyResponseChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSyncConnectorChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnSyncCursorChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTariffScheduleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTaskBoardChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTaxExemptionChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTaxJurisdictionChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTelemetrySpanChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTenantChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTestCaseChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTestRunChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTestSuiteChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTierBracketChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTimeSheetChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTraceSampleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTrackingCheckpointChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTrafficRouteChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTrainingCourseChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTransformRuleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTreasuryTransferChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnTunnelEndpointChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnUsageMeterChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnVariantOptionChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnVendorContractChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnVisitorPassChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnVolumeClaimChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnVpcNetworkChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnWarehouseAisleChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnWebhookDeliveryChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnWebhookEndpointChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnWorkerPoolChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnWorkflowGraphChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnWorkflowRunChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnWorkflowStepChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type SubscriptionOnWorkspaceChangedArgs = {
  ids: Array<Scalars['ID']['input']>;
};

export type SupplierCatalog = EnterpriseEntity & {
  __typename?: 'SupplierCatalog';
  code: Scalars['String']['output'];
  entries: Array<SupplierCatalogEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  purchaseDraft?: Maybe<PurchaseDraft>;
  score: Scalars['Decimal']['output'];
  state: SupplierCatalogState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SupplierCatalogEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SupplierCatalogChangeEvent = {
  __typename?: 'SupplierCatalogChangeEvent';
  entity: SupplierCatalog;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SupplierCatalogState>;
};

export type SupplierCatalogConnection = {
  __typename?: 'SupplierCatalogConnection';
  edges: Array<SupplierCatalogEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SupplierCatalogEdge = {
  __typename?: 'SupplierCatalogEdge';
  cursor: Scalars['String']['output'];
  node: SupplierCatalog;
};

export type SupplierCatalogEntry = {
  __typename?: 'SupplierCatalogEntry';
  id: Scalars['ID']['output'];
  owner: SupplierCatalog;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SupplierCatalogFilter = {
  and?: InputMaybe<Array<SupplierCatalogFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SupplierCatalogState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SupplierCatalogMatch = SupplierCatalog | SupplierCatalogEntry;

export enum SupplierCatalogState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SupplierProfile = EnterpriseEntity & {
  __typename?: 'SupplierProfile';
  code: Scalars['String']['output'];
  entries: Array<SupplierProfileEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SupplierProfileState;
  supplierCatalog?: Maybe<SupplierCatalog>;
  updatedAt: Scalars['DateTime']['output'];
};


export type SupplierProfileEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SupplierProfileChangeEvent = {
  __typename?: 'SupplierProfileChangeEvent';
  entity: SupplierProfile;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SupplierProfileState>;
};

export type SupplierProfileConnection = {
  __typename?: 'SupplierProfileConnection';
  edges: Array<SupplierProfileEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SupplierProfileEdge = {
  __typename?: 'SupplierProfileEdge';
  cursor: Scalars['String']['output'];
  node: SupplierProfile;
};

export type SupplierProfileEntry = {
  __typename?: 'SupplierProfileEntry';
  id: Scalars['ID']['output'];
  owner: SupplierProfile;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SupplierProfileFilter = {
  and?: InputMaybe<Array<SupplierProfileFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SupplierProfileState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SupplierProfileMatch = SupplierProfile | SupplierProfileEntry;

export enum SupplierProfileState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SupportCase = EnterpriseEntity & {
  __typename?: 'SupportCase';
  caseMessage?: Maybe<CaseMessage>;
  code: Scalars['String']['output'];
  entries: Array<SupportCaseEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SupportCaseState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SupportCaseEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SupportCaseChangeEvent = {
  __typename?: 'SupportCaseChangeEvent';
  entity: SupportCase;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SupportCaseState>;
};

export type SupportCaseConnection = {
  __typename?: 'SupportCaseConnection';
  edges: Array<SupportCaseEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SupportCaseEdge = {
  __typename?: 'SupportCaseEdge';
  cursor: Scalars['String']['output'];
  node: SupportCase;
};

export type SupportCaseEntry = {
  __typename?: 'SupportCaseEntry';
  id: Scalars['ID']['output'];
  owner: SupportCase;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SupportCaseFilter = {
  and?: InputMaybe<Array<SupportCaseFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SupportCaseState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SupportCaseMatch = SupportCase | SupportCaseEntry;

export enum SupportCaseState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SurveyResponse = EnterpriseEntity & {
  __typename?: 'SurveyResponse';
  announcementPost?: Maybe<AnnouncementPost>;
  code: Scalars['String']['output'];
  entries: Array<SurveyResponseEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SurveyResponseState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SurveyResponseEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SurveyResponseChangeEvent = {
  __typename?: 'SurveyResponseChangeEvent';
  entity: SurveyResponse;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SurveyResponseState>;
};

export type SurveyResponseConnection = {
  __typename?: 'SurveyResponseConnection';
  edges: Array<SurveyResponseEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SurveyResponseEdge = {
  __typename?: 'SurveyResponseEdge';
  cursor: Scalars['String']['output'];
  node: SurveyResponse;
};

export type SurveyResponseEntry = {
  __typename?: 'SurveyResponseEntry';
  id: Scalars['ID']['output'];
  owner: SurveyResponse;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SurveyResponseFilter = {
  and?: InputMaybe<Array<SurveyResponseFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SurveyResponseState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SurveyResponseMatch = SurveyResponse | SurveyResponseEntry;

export enum SurveyResponseState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SyncConnector = EnterpriseEntity & {
  __typename?: 'SyncConnector';
  code: Scalars['String']['output'];
  entries: Array<SyncConnectorEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SyncConnectorState;
  syncCursor?: Maybe<SyncCursor>;
  updatedAt: Scalars['DateTime']['output'];
};


export type SyncConnectorEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SyncConnectorChangeEvent = {
  __typename?: 'SyncConnectorChangeEvent';
  entity: SyncConnector;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SyncConnectorState>;
};

export type SyncConnectorConnection = {
  __typename?: 'SyncConnectorConnection';
  edges: Array<SyncConnectorEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SyncConnectorEdge = {
  __typename?: 'SyncConnectorEdge';
  cursor: Scalars['String']['output'];
  node: SyncConnector;
};

export type SyncConnectorEntry = {
  __typename?: 'SyncConnectorEntry';
  id: Scalars['ID']['output'];
  owner: SyncConnector;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SyncConnectorFilter = {
  and?: InputMaybe<Array<SyncConnectorFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SyncConnectorState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SyncConnectorMatch = SyncConnector | SyncConnectorEntry;

export enum SyncConnectorState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type SyncCursor = EnterpriseEntity & {
  __typename?: 'SyncCursor';
  code: Scalars['String']['output'];
  entries: Array<SyncCursorEntry>;
  fieldMapping?: Maybe<FieldMapping>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: SyncCursorState;
  updatedAt: Scalars['DateTime']['output'];
};


export type SyncCursorEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type SyncCursorChangeEvent = {
  __typename?: 'SyncCursorChangeEvent';
  entity: SyncCursor;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<SyncCursorState>;
};

export type SyncCursorConnection = {
  __typename?: 'SyncCursorConnection';
  edges: Array<SyncCursorEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type SyncCursorEdge = {
  __typename?: 'SyncCursorEdge';
  cursor: Scalars['String']['output'];
  node: SyncCursor;
};

export type SyncCursorEntry = {
  __typename?: 'SyncCursorEntry';
  id: Scalars['ID']['output'];
  owner: SyncCursor;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type SyncCursorFilter = {
  and?: InputMaybe<Array<SyncCursorFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<SyncCursorState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type SyncCursorMatch = SyncCursor | SyncCursorEntry;

export enum SyncCursorState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TariffSchedule = EnterpriseEntity & {
  __typename?: 'TariffSchedule';
  code: Scalars['String']['output'];
  entries: Array<TariffScheduleEntry>;
  freightQuote?: Maybe<FreightQuote>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TariffScheduleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type TariffScheduleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TariffScheduleChangeEvent = {
  __typename?: 'TariffScheduleChangeEvent';
  entity: TariffSchedule;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TariffScheduleState>;
};

export type TariffScheduleConnection = {
  __typename?: 'TariffScheduleConnection';
  edges: Array<TariffScheduleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TariffScheduleEdge = {
  __typename?: 'TariffScheduleEdge';
  cursor: Scalars['String']['output'];
  node: TariffSchedule;
};

export type TariffScheduleEntry = {
  __typename?: 'TariffScheduleEntry';
  id: Scalars['ID']['output'];
  owner: TariffSchedule;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TariffScheduleFilter = {
  and?: InputMaybe<Array<TariffScheduleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TariffScheduleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TariffScheduleMatch = TariffSchedule | TariffScheduleEntry;

export enum TariffScheduleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TaskBoard = EnterpriseEntity & {
  __typename?: 'TaskBoard';
  boardColumn?: Maybe<BoardColumn>;
  code: Scalars['String']['output'];
  entries: Array<TaskBoardEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TaskBoardState;
  updatedAt: Scalars['DateTime']['output'];
};


export type TaskBoardEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TaskBoardChangeEvent = {
  __typename?: 'TaskBoardChangeEvent';
  entity: TaskBoard;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TaskBoardState>;
};

export type TaskBoardConnection = {
  __typename?: 'TaskBoardConnection';
  edges: Array<TaskBoardEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TaskBoardEdge = {
  __typename?: 'TaskBoardEdge';
  cursor: Scalars['String']['output'];
  node: TaskBoard;
};

export type TaskBoardEntry = {
  __typename?: 'TaskBoardEntry';
  id: Scalars['ID']['output'];
  owner: TaskBoard;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TaskBoardFilter = {
  and?: InputMaybe<Array<TaskBoardFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TaskBoardState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TaskBoardMatch = TaskBoard | TaskBoardEntry;

export enum TaskBoardState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TaxExemption = EnterpriseEntity & {
  __typename?: 'TaxExemption';
  code: Scalars['String']['output'];
  couponCode?: Maybe<CouponCode>;
  entries: Array<TaxExemptionEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TaxExemptionState;
  updatedAt: Scalars['DateTime']['output'];
};


export type TaxExemptionEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TaxExemptionChangeEvent = {
  __typename?: 'TaxExemptionChangeEvent';
  entity: TaxExemption;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TaxExemptionState>;
};

export type TaxExemptionConnection = {
  __typename?: 'TaxExemptionConnection';
  edges: Array<TaxExemptionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TaxExemptionEdge = {
  __typename?: 'TaxExemptionEdge';
  cursor: Scalars['String']['output'];
  node: TaxExemption;
};

export type TaxExemptionEntry = {
  __typename?: 'TaxExemptionEntry';
  id: Scalars['ID']['output'];
  owner: TaxExemption;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TaxExemptionFilter = {
  and?: InputMaybe<Array<TaxExemptionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TaxExemptionState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TaxExemptionMatch = TaxExemption | TaxExemptionEntry;

export enum TaxExemptionState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TaxJurisdiction = EnterpriseEntity & {
  __typename?: 'TaxJurisdiction';
  code: Scalars['String']['output'];
  entries: Array<TaxJurisdictionEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TaxJurisdictionState;
  taxExemption?: Maybe<TaxExemption>;
  updatedAt: Scalars['DateTime']['output'];
};


export type TaxJurisdictionEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TaxJurisdictionChangeEvent = {
  __typename?: 'TaxJurisdictionChangeEvent';
  entity: TaxJurisdiction;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TaxJurisdictionState>;
};

export type TaxJurisdictionConnection = {
  __typename?: 'TaxJurisdictionConnection';
  edges: Array<TaxJurisdictionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TaxJurisdictionEdge = {
  __typename?: 'TaxJurisdictionEdge';
  cursor: Scalars['String']['output'];
  node: TaxJurisdiction;
};

export type TaxJurisdictionEntry = {
  __typename?: 'TaxJurisdictionEntry';
  id: Scalars['ID']['output'];
  owner: TaxJurisdiction;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TaxJurisdictionFilter = {
  and?: InputMaybe<Array<TaxJurisdictionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TaxJurisdictionState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TaxJurisdictionMatch = TaxJurisdiction | TaxJurisdictionEntry;

export enum TaxJurisdictionState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TelemetrySpan = EnterpriseEntity & {
  __typename?: 'TelemetrySpan';
  code: Scalars['String']['output'];
  entries: Array<TelemetrySpanEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  metricSeries?: Maybe<MetricSeries>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TelemetrySpanState;
  updatedAt: Scalars['DateTime']['output'];
};


export type TelemetrySpanEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TelemetrySpanChangeEvent = {
  __typename?: 'TelemetrySpanChangeEvent';
  entity: TelemetrySpan;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TelemetrySpanState>;
};

export type TelemetrySpanConnection = {
  __typename?: 'TelemetrySpanConnection';
  edges: Array<TelemetrySpanEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TelemetrySpanEdge = {
  __typename?: 'TelemetrySpanEdge';
  cursor: Scalars['String']['output'];
  node: TelemetrySpan;
};

export type TelemetrySpanEntry = {
  __typename?: 'TelemetrySpanEntry';
  id: Scalars['ID']['output'];
  owner: TelemetrySpan;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TelemetrySpanFilter = {
  and?: InputMaybe<Array<TelemetrySpanFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TelemetrySpanState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TelemetrySpanMatch = TelemetrySpan | TelemetrySpanEntry;

export enum TelemetrySpanState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type Tenant = EnterpriseEntity & {
  __typename?: 'Tenant';
  code: Scalars['String']['output'];
  entries: Array<TenantEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TenantState;
  updatedAt: Scalars['DateTime']['output'];
  workspace?: Maybe<Workspace>;
};


export type TenantEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TenantChangeEvent = {
  __typename?: 'TenantChangeEvent';
  entity: Tenant;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TenantState>;
};

export type TenantConnection = {
  __typename?: 'TenantConnection';
  edges: Array<TenantEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TenantEdge = {
  __typename?: 'TenantEdge';
  cursor: Scalars['String']['output'];
  node: Tenant;
};

export type TenantEntry = {
  __typename?: 'TenantEntry';
  id: Scalars['ID']['output'];
  owner: Tenant;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TenantFilter = {
  and?: InputMaybe<Array<TenantFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TenantState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TenantMatch = Tenant | TenantEntry;

export enum TenantState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TestCase = EnterpriseEntity & {
  __typename?: 'TestCase';
  code: Scalars['String']['output'];
  entries: Array<TestCaseEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TestCaseState;
  testRun?: Maybe<TestRun>;
  updatedAt: Scalars['DateTime']['output'];
};


export type TestCaseEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TestCaseChangeEvent = {
  __typename?: 'TestCaseChangeEvent';
  entity: TestCase;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TestCaseState>;
};

export type TestCaseConnection = {
  __typename?: 'TestCaseConnection';
  edges: Array<TestCaseEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TestCaseEdge = {
  __typename?: 'TestCaseEdge';
  cursor: Scalars['String']['output'];
  node: TestCase;
};

export type TestCaseEntry = {
  __typename?: 'TestCaseEntry';
  id: Scalars['ID']['output'];
  owner: TestCase;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TestCaseFilter = {
  and?: InputMaybe<Array<TestCaseFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TestCaseState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TestCaseMatch = TestCase | TestCaseEntry;

export enum TestCaseState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TestRun = EnterpriseEntity & {
  __typename?: 'TestRun';
  code: Scalars['String']['output'];
  defectReport?: Maybe<DefectReport>;
  entries: Array<TestRunEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TestRunState;
  updatedAt: Scalars['DateTime']['output'];
};


export type TestRunEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TestRunChangeEvent = {
  __typename?: 'TestRunChangeEvent';
  entity: TestRun;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TestRunState>;
};

export type TestRunConnection = {
  __typename?: 'TestRunConnection';
  edges: Array<TestRunEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TestRunEdge = {
  __typename?: 'TestRunEdge';
  cursor: Scalars['String']['output'];
  node: TestRun;
};

export type TestRunEntry = {
  __typename?: 'TestRunEntry';
  id: Scalars['ID']['output'];
  owner: TestRun;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TestRunFilter = {
  and?: InputMaybe<Array<TestRunFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TestRunState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TestRunMatch = TestRun | TestRunEntry;

export enum TestRunState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TestSuite = EnterpriseEntity & {
  __typename?: 'TestSuite';
  code: Scalars['String']['output'];
  entries: Array<TestSuiteEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TestSuiteState;
  testCase?: Maybe<TestCase>;
  updatedAt: Scalars['DateTime']['output'];
};


export type TestSuiteEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TestSuiteChangeEvent = {
  __typename?: 'TestSuiteChangeEvent';
  entity: TestSuite;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TestSuiteState>;
};

export type TestSuiteConnection = {
  __typename?: 'TestSuiteConnection';
  edges: Array<TestSuiteEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TestSuiteEdge = {
  __typename?: 'TestSuiteEdge';
  cursor: Scalars['String']['output'];
  node: TestSuite;
};

export type TestSuiteEntry = {
  __typename?: 'TestSuiteEntry';
  id: Scalars['ID']['output'];
  owner: TestSuite;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TestSuiteFilter = {
  and?: InputMaybe<Array<TestSuiteFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TestSuiteState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TestSuiteMatch = TestSuite | TestSuiteEntry;

export enum TestSuiteState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TierBracket = EnterpriseEntity & {
  __typename?: 'TierBracket';
  code: Scalars['String']['output'];
  entries: Array<TierBracketEntry>;
  id: Scalars['ID']['output'];
  invoiceCycle?: Maybe<InvoiceCycle>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TierBracketState;
  updatedAt: Scalars['DateTime']['output'];
};


export type TierBracketEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TierBracketChangeEvent = {
  __typename?: 'TierBracketChangeEvent';
  entity: TierBracket;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TierBracketState>;
};

export type TierBracketConnection = {
  __typename?: 'TierBracketConnection';
  edges: Array<TierBracketEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TierBracketEdge = {
  __typename?: 'TierBracketEdge';
  cursor: Scalars['String']['output'];
  node: TierBracket;
};

export type TierBracketEntry = {
  __typename?: 'TierBracketEntry';
  id: Scalars['ID']['output'];
  owner: TierBracket;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TierBracketFilter = {
  and?: InputMaybe<Array<TierBracketFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TierBracketState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TierBracketMatch = TierBracket | TierBracketEntry;

export enum TierBracketState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TimeSheet = EnterpriseEntity & {
  __typename?: 'TimeSheet';
  code: Scalars['String']['output'];
  entries: Array<TimeSheetEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TimeSheetState;
  trainingCourse?: Maybe<TrainingCourse>;
  updatedAt: Scalars['DateTime']['output'];
};


export type TimeSheetEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TimeSheetChangeEvent = {
  __typename?: 'TimeSheetChangeEvent';
  entity: TimeSheet;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TimeSheetState>;
};

export type TimeSheetConnection = {
  __typename?: 'TimeSheetConnection';
  edges: Array<TimeSheetEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TimeSheetEdge = {
  __typename?: 'TimeSheetEdge';
  cursor: Scalars['String']['output'];
  node: TimeSheet;
};

export type TimeSheetEntry = {
  __typename?: 'TimeSheetEntry';
  id: Scalars['ID']['output'];
  owner: TimeSheet;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TimeSheetFilter = {
  and?: InputMaybe<Array<TimeSheetFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TimeSheetState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TimeSheetMatch = TimeSheet | TimeSheetEntry;

export enum TimeSheetState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TraceSample = EnterpriseEntity & {
  __typename?: 'TraceSample';
  code: Scalars['String']['output'];
  dashboardPanel?: Maybe<DashboardPanel>;
  entries: Array<TraceSampleEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TraceSampleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type TraceSampleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TraceSampleChangeEvent = {
  __typename?: 'TraceSampleChangeEvent';
  entity: TraceSample;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TraceSampleState>;
};

export type TraceSampleConnection = {
  __typename?: 'TraceSampleConnection';
  edges: Array<TraceSampleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TraceSampleEdge = {
  __typename?: 'TraceSampleEdge';
  cursor: Scalars['String']['output'];
  node: TraceSample;
};

export type TraceSampleEntry = {
  __typename?: 'TraceSampleEntry';
  id: Scalars['ID']['output'];
  owner: TraceSample;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TraceSampleFilter = {
  and?: InputMaybe<Array<TraceSampleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TraceSampleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TraceSampleMatch = TraceSample | TraceSampleEntry;

export enum TraceSampleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TrackingCheckpoint = EnterpriseEntity & {
  __typename?: 'TrackingCheckpoint';
  code: Scalars['String']['output'];
  entries: Array<TrackingCheckpointEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  returnRequest?: Maybe<ReturnRequest>;
  score: Scalars['Decimal']['output'];
  state: TrackingCheckpointState;
  updatedAt: Scalars['DateTime']['output'];
};


export type TrackingCheckpointEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TrackingCheckpointChangeEvent = {
  __typename?: 'TrackingCheckpointChangeEvent';
  entity: TrackingCheckpoint;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TrackingCheckpointState>;
};

export type TrackingCheckpointConnection = {
  __typename?: 'TrackingCheckpointConnection';
  edges: Array<TrackingCheckpointEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TrackingCheckpointEdge = {
  __typename?: 'TrackingCheckpointEdge';
  cursor: Scalars['String']['output'];
  node: TrackingCheckpoint;
};

export type TrackingCheckpointEntry = {
  __typename?: 'TrackingCheckpointEntry';
  id: Scalars['ID']['output'];
  owner: TrackingCheckpoint;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TrackingCheckpointFilter = {
  and?: InputMaybe<Array<TrackingCheckpointFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TrackingCheckpointState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TrackingCheckpointMatch = TrackingCheckpoint | TrackingCheckpointEntry;

export enum TrackingCheckpointState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TrafficRoute = EnterpriseEntity & {
  __typename?: 'TrafficRoute';
  code: Scalars['String']['output'];
  entries: Array<TrafficRouteEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  loadBalancer?: Maybe<LoadBalancer>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TrafficRouteState;
  updatedAt: Scalars['DateTime']['output'];
};


export type TrafficRouteEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TrafficRouteChangeEvent = {
  __typename?: 'TrafficRouteChangeEvent';
  entity: TrafficRoute;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TrafficRouteState>;
};

export type TrafficRouteConnection = {
  __typename?: 'TrafficRouteConnection';
  edges: Array<TrafficRouteEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TrafficRouteEdge = {
  __typename?: 'TrafficRouteEdge';
  cursor: Scalars['String']['output'];
  node: TrafficRoute;
};

export type TrafficRouteEntry = {
  __typename?: 'TrafficRouteEntry';
  id: Scalars['ID']['output'];
  owner: TrafficRoute;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TrafficRouteFilter = {
  and?: InputMaybe<Array<TrafficRouteFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TrafficRouteState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TrafficRouteMatch = TrafficRoute | TrafficRouteEntry;

export enum TrafficRouteState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TrainingCourse = EnterpriseEntity & {
  __typename?: 'TrainingCourse';
  certificationBadge?: Maybe<CertificationBadge>;
  code: Scalars['String']['output'];
  entries: Array<TrainingCourseEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TrainingCourseState;
  updatedAt: Scalars['DateTime']['output'];
};


export type TrainingCourseEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TrainingCourseChangeEvent = {
  __typename?: 'TrainingCourseChangeEvent';
  entity: TrainingCourse;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TrainingCourseState>;
};

export type TrainingCourseConnection = {
  __typename?: 'TrainingCourseConnection';
  edges: Array<TrainingCourseEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TrainingCourseEdge = {
  __typename?: 'TrainingCourseEdge';
  cursor: Scalars['String']['output'];
  node: TrainingCourse;
};

export type TrainingCourseEntry = {
  __typename?: 'TrainingCourseEntry';
  id: Scalars['ID']['output'];
  owner: TrainingCourse;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TrainingCourseFilter = {
  and?: InputMaybe<Array<TrainingCourseFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TrainingCourseState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TrainingCourseMatch = TrainingCourse | TrainingCourseEntry;

export enum TrainingCourseState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TransformRule = EnterpriseEntity & {
  __typename?: 'TransformRule';
  code: Scalars['String']['output'];
  entries: Array<TransformRuleEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  schemaRegistry?: Maybe<SchemaRegistry>;
  score: Scalars['Decimal']['output'];
  state: TransformRuleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type TransformRuleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TransformRuleChangeEvent = {
  __typename?: 'TransformRuleChangeEvent';
  entity: TransformRule;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TransformRuleState>;
};

export type TransformRuleConnection = {
  __typename?: 'TransformRuleConnection';
  edges: Array<TransformRuleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TransformRuleEdge = {
  __typename?: 'TransformRuleEdge';
  cursor: Scalars['String']['output'];
  node: TransformRule;
};

export type TransformRuleEntry = {
  __typename?: 'TransformRuleEntry';
  id: Scalars['ID']['output'];
  owner: TransformRule;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TransformRuleFilter = {
  and?: InputMaybe<Array<TransformRuleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TransformRuleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TransformRuleMatch = TransformRule | TransformRuleEntry;

export enum TransformRuleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TreasuryTransfer = EnterpriseEntity & {
  __typename?: 'TreasuryTransfer';
  bankFeed?: Maybe<BankFeed>;
  code: Scalars['String']['output'];
  entries: Array<TreasuryTransferEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TreasuryTransferState;
  updatedAt: Scalars['DateTime']['output'];
};


export type TreasuryTransferEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TreasuryTransferChangeEvent = {
  __typename?: 'TreasuryTransferChangeEvent';
  entity: TreasuryTransfer;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TreasuryTransferState>;
};

export type TreasuryTransferConnection = {
  __typename?: 'TreasuryTransferConnection';
  edges: Array<TreasuryTransferEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TreasuryTransferEdge = {
  __typename?: 'TreasuryTransferEdge';
  cursor: Scalars['String']['output'];
  node: TreasuryTransfer;
};

export type TreasuryTransferEntry = {
  __typename?: 'TreasuryTransferEntry';
  id: Scalars['ID']['output'];
  owner: TreasuryTransfer;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TreasuryTransferFilter = {
  and?: InputMaybe<Array<TreasuryTransferFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TreasuryTransferState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TreasuryTransferMatch = TreasuryTransfer | TreasuryTransferEntry;

export enum TreasuryTransferState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type TunnelEndpoint = EnterpriseEntity & {
  __typename?: 'TunnelEndpoint';
  code: Scalars['String']['output'];
  computeNode?: Maybe<ComputeNode>;
  entries: Array<TunnelEndpointEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: TunnelEndpointState;
  updatedAt: Scalars['DateTime']['output'];
};


export type TunnelEndpointEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type TunnelEndpointChangeEvent = {
  __typename?: 'TunnelEndpointChangeEvent';
  entity: TunnelEndpoint;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<TunnelEndpointState>;
};

export type TunnelEndpointConnection = {
  __typename?: 'TunnelEndpointConnection';
  edges: Array<TunnelEndpointEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type TunnelEndpointEdge = {
  __typename?: 'TunnelEndpointEdge';
  cursor: Scalars['String']['output'];
  node: TunnelEndpoint;
};

export type TunnelEndpointEntry = {
  __typename?: 'TunnelEndpointEntry';
  id: Scalars['ID']['output'];
  owner: TunnelEndpoint;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type TunnelEndpointFilter = {
  and?: InputMaybe<Array<TunnelEndpointFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<TunnelEndpointState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type TunnelEndpointMatch = TunnelEndpoint | TunnelEndpointEntry;

export enum TunnelEndpointState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type UsageMeter = EnterpriseEntity & {
  __typename?: 'UsageMeter';
  code: Scalars['String']['output'];
  entries: Array<UsageMeterEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  rateCard?: Maybe<RateCard>;
  score: Scalars['Decimal']['output'];
  state: UsageMeterState;
  updatedAt: Scalars['DateTime']['output'];
};


export type UsageMeterEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type UsageMeterChangeEvent = {
  __typename?: 'UsageMeterChangeEvent';
  entity: UsageMeter;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<UsageMeterState>;
};

export type UsageMeterConnection = {
  __typename?: 'UsageMeterConnection';
  edges: Array<UsageMeterEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type UsageMeterEdge = {
  __typename?: 'UsageMeterEdge';
  cursor: Scalars['String']['output'];
  node: UsageMeter;
};

export type UsageMeterEntry = {
  __typename?: 'UsageMeterEntry';
  id: Scalars['ID']['output'];
  owner: UsageMeter;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type UsageMeterFilter = {
  and?: InputMaybe<Array<UsageMeterFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<UsageMeterState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type UsageMeterMatch = UsageMeter | UsageMeterEntry;

export enum UsageMeterState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type VariantOption = EnterpriseEntity & {
  __typename?: 'VariantOption';
  code: Scalars['String']['output'];
  entries: Array<VariantOptionEntry>;
  id: Scalars['ID']['output'];
  inventoryLot?: Maybe<InventoryLot>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: VariantOptionState;
  updatedAt: Scalars['DateTime']['output'];
};


export type VariantOptionEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type VariantOptionChangeEvent = {
  __typename?: 'VariantOptionChangeEvent';
  entity: VariantOption;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<VariantOptionState>;
};

export type VariantOptionConnection = {
  __typename?: 'VariantOptionConnection';
  edges: Array<VariantOptionEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type VariantOptionEdge = {
  __typename?: 'VariantOptionEdge';
  cursor: Scalars['String']['output'];
  node: VariantOption;
};

export type VariantOptionEntry = {
  __typename?: 'VariantOptionEntry';
  id: Scalars['ID']['output'];
  owner: VariantOption;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type VariantOptionFilter = {
  and?: InputMaybe<Array<VariantOptionFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<VariantOptionState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type VariantOptionMatch = VariantOption | VariantOptionEntry;

export enum VariantOptionState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type VendorContract = EnterpriseEntity & {
  __typename?: 'VendorContract';
  code: Scalars['String']['output'];
  entries: Array<VendorContractEntry>;
  id: Scalars['ID']['output'];
  insurancePolicy?: Maybe<InsurancePolicy>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: VendorContractState;
  updatedAt: Scalars['DateTime']['output'];
};


export type VendorContractEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type VendorContractChangeEvent = {
  __typename?: 'VendorContractChangeEvent';
  entity: VendorContract;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<VendorContractState>;
};

export type VendorContractConnection = {
  __typename?: 'VendorContractConnection';
  edges: Array<VendorContractEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type VendorContractEdge = {
  __typename?: 'VendorContractEdge';
  cursor: Scalars['String']['output'];
  node: VendorContract;
};

export type VendorContractEntry = {
  __typename?: 'VendorContractEntry';
  id: Scalars['ID']['output'];
  owner: VendorContract;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type VendorContractFilter = {
  and?: InputMaybe<Array<VendorContractFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<VendorContractState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type VendorContractMatch = VendorContract | VendorContractEntry;

export enum VendorContractState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type VisitorPass = EnterpriseEntity & {
  __typename?: 'VisitorPass';
  badgeSwipe?: Maybe<BadgeSwipe>;
  code: Scalars['String']['output'];
  entries: Array<VisitorPassEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: VisitorPassState;
  updatedAt: Scalars['DateTime']['output'];
};


export type VisitorPassEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type VisitorPassChangeEvent = {
  __typename?: 'VisitorPassChangeEvent';
  entity: VisitorPass;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<VisitorPassState>;
};

export type VisitorPassConnection = {
  __typename?: 'VisitorPassConnection';
  edges: Array<VisitorPassEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type VisitorPassEdge = {
  __typename?: 'VisitorPassEdge';
  cursor: Scalars['String']['output'];
  node: VisitorPass;
};

export type VisitorPassEntry = {
  __typename?: 'VisitorPassEntry';
  id: Scalars['ID']['output'];
  owner: VisitorPass;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type VisitorPassFilter = {
  and?: InputMaybe<Array<VisitorPassFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<VisitorPassState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type VisitorPassMatch = VisitorPass | VisitorPassEntry;

export enum VisitorPassState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type VolumeClaim = EnterpriseEntity & {
  __typename?: 'VolumeClaim';
  code: Scalars['String']['output'];
  entries: Array<VolumeClaimEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  snapshotSchedule?: Maybe<SnapshotSchedule>;
  state: VolumeClaimState;
  updatedAt: Scalars['DateTime']['output'];
};


export type VolumeClaimEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type VolumeClaimChangeEvent = {
  __typename?: 'VolumeClaimChangeEvent';
  entity: VolumeClaim;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<VolumeClaimState>;
};

export type VolumeClaimConnection = {
  __typename?: 'VolumeClaimConnection';
  edges: Array<VolumeClaimEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type VolumeClaimEdge = {
  __typename?: 'VolumeClaimEdge';
  cursor: Scalars['String']['output'];
  node: VolumeClaim;
};

export type VolumeClaimEntry = {
  __typename?: 'VolumeClaimEntry';
  id: Scalars['ID']['output'];
  owner: VolumeClaim;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type VolumeClaimFilter = {
  and?: InputMaybe<Array<VolumeClaimFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<VolumeClaimState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type VolumeClaimMatch = VolumeClaim | VolumeClaimEntry;

export enum VolumeClaimState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type VpcNetwork = EnterpriseEntity & {
  __typename?: 'VpcNetwork';
  code: Scalars['String']['output'];
  entries: Array<VpcNetworkEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: VpcNetworkState;
  subnetAllocation?: Maybe<SubnetAllocation>;
  updatedAt: Scalars['DateTime']['output'];
};


export type VpcNetworkEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type VpcNetworkChangeEvent = {
  __typename?: 'VpcNetworkChangeEvent';
  entity: VpcNetwork;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<VpcNetworkState>;
};

export type VpcNetworkConnection = {
  __typename?: 'VpcNetworkConnection';
  edges: Array<VpcNetworkEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type VpcNetworkEdge = {
  __typename?: 'VpcNetworkEdge';
  cursor: Scalars['String']['output'];
  node: VpcNetwork;
};

export type VpcNetworkEntry = {
  __typename?: 'VpcNetworkEntry';
  id: Scalars['ID']['output'];
  owner: VpcNetwork;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type VpcNetworkFilter = {
  and?: InputMaybe<Array<VpcNetworkFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<VpcNetworkState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type VpcNetworkMatch = VpcNetwork | VpcNetworkEntry;

export enum VpcNetworkState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type WarehouseAisle = EnterpriseEntity & {
  __typename?: 'WarehouseAisle';
  binLocation?: Maybe<BinLocation>;
  code: Scalars['String']['output'];
  entries: Array<WarehouseAisleEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: WarehouseAisleState;
  updatedAt: Scalars['DateTime']['output'];
};


export type WarehouseAisleEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type WarehouseAisleChangeEvent = {
  __typename?: 'WarehouseAisleChangeEvent';
  entity: WarehouseAisle;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<WarehouseAisleState>;
};

export type WarehouseAisleConnection = {
  __typename?: 'WarehouseAisleConnection';
  edges: Array<WarehouseAisleEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type WarehouseAisleEdge = {
  __typename?: 'WarehouseAisleEdge';
  cursor: Scalars['String']['output'];
  node: WarehouseAisle;
};

export type WarehouseAisleEntry = {
  __typename?: 'WarehouseAisleEntry';
  id: Scalars['ID']['output'];
  owner: WarehouseAisle;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type WarehouseAisleFilter = {
  and?: InputMaybe<Array<WarehouseAisleFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<WarehouseAisleState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type WarehouseAisleMatch = WarehouseAisle | WarehouseAisleEntry;

export enum WarehouseAisleState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type WebhookDelivery = EnterpriseEntity & {
  __typename?: 'WebhookDelivery';
  code: Scalars['String']['output'];
  entries: Array<WebhookDeliveryEntry>;
  eventStream?: Maybe<EventStream>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: WebhookDeliveryState;
  updatedAt: Scalars['DateTime']['output'];
};


export type WebhookDeliveryEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type WebhookDeliveryChangeEvent = {
  __typename?: 'WebhookDeliveryChangeEvent';
  entity: WebhookDelivery;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<WebhookDeliveryState>;
};

export type WebhookDeliveryConnection = {
  __typename?: 'WebhookDeliveryConnection';
  edges: Array<WebhookDeliveryEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type WebhookDeliveryEdge = {
  __typename?: 'WebhookDeliveryEdge';
  cursor: Scalars['String']['output'];
  node: WebhookDelivery;
};

export type WebhookDeliveryEntry = {
  __typename?: 'WebhookDeliveryEntry';
  id: Scalars['ID']['output'];
  owner: WebhookDelivery;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type WebhookDeliveryFilter = {
  and?: InputMaybe<Array<WebhookDeliveryFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<WebhookDeliveryState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type WebhookDeliveryMatch = WebhookDelivery | WebhookDeliveryEntry;

export enum WebhookDeliveryState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type WebhookEndpoint = EnterpriseEntity & {
  __typename?: 'WebhookEndpoint';
  code: Scalars['String']['output'];
  entries: Array<WebhookEndpointEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: WebhookEndpointState;
  updatedAt: Scalars['DateTime']['output'];
  webhookDelivery?: Maybe<WebhookDelivery>;
};


export type WebhookEndpointEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type WebhookEndpointChangeEvent = {
  __typename?: 'WebhookEndpointChangeEvent';
  entity: WebhookEndpoint;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<WebhookEndpointState>;
};

export type WebhookEndpointConnection = {
  __typename?: 'WebhookEndpointConnection';
  edges: Array<WebhookEndpointEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type WebhookEndpointEdge = {
  __typename?: 'WebhookEndpointEdge';
  cursor: Scalars['String']['output'];
  node: WebhookEndpoint;
};

export type WebhookEndpointEntry = {
  __typename?: 'WebhookEndpointEntry';
  id: Scalars['ID']['output'];
  owner: WebhookEndpoint;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type WebhookEndpointFilter = {
  and?: InputMaybe<Array<WebhookEndpointFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<WebhookEndpointState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type WebhookEndpointMatch = WebhookEndpoint | WebhookEndpointEntry;

export enum WebhookEndpointState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type WorkerPool = EnterpriseEntity & {
  __typename?: 'WorkerPool';
  code: Scalars['String']['output'];
  entries: Array<WorkerPoolEntry>;
  id: Scalars['ID']['output'];
  jobDefinition?: Maybe<JobDefinition>;
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: WorkerPoolState;
  updatedAt: Scalars['DateTime']['output'];
};


export type WorkerPoolEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type WorkerPoolChangeEvent = {
  __typename?: 'WorkerPoolChangeEvent';
  entity: WorkerPool;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<WorkerPoolState>;
};

export type WorkerPoolConnection = {
  __typename?: 'WorkerPoolConnection';
  edges: Array<WorkerPoolEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type WorkerPoolEdge = {
  __typename?: 'WorkerPoolEdge';
  cursor: Scalars['String']['output'];
  node: WorkerPool;
};

export type WorkerPoolEntry = {
  __typename?: 'WorkerPoolEntry';
  id: Scalars['ID']['output'];
  owner: WorkerPool;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type WorkerPoolFilter = {
  and?: InputMaybe<Array<WorkerPoolFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<WorkerPoolState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type WorkerPoolMatch = WorkerPool | WorkerPoolEntry;

export enum WorkerPoolState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type WorkflowGraph = EnterpriseEntity & {
  __typename?: 'WorkflowGraph';
  code: Scalars['String']['output'];
  entries: Array<WorkflowGraphEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: WorkflowGraphState;
  updatedAt: Scalars['DateTime']['output'];
  workflowStep?: Maybe<WorkflowStep>;
};


export type WorkflowGraphEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type WorkflowGraphChangeEvent = {
  __typename?: 'WorkflowGraphChangeEvent';
  entity: WorkflowGraph;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<WorkflowGraphState>;
};

export type WorkflowGraphConnection = {
  __typename?: 'WorkflowGraphConnection';
  edges: Array<WorkflowGraphEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type WorkflowGraphEdge = {
  __typename?: 'WorkflowGraphEdge';
  cursor: Scalars['String']['output'];
  node: WorkflowGraph;
};

export type WorkflowGraphEntry = {
  __typename?: 'WorkflowGraphEntry';
  id: Scalars['ID']['output'];
  owner: WorkflowGraph;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type WorkflowGraphFilter = {
  and?: InputMaybe<Array<WorkflowGraphFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<WorkflowGraphState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type WorkflowGraphMatch = WorkflowGraph | WorkflowGraphEntry;

export enum WorkflowGraphState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type WorkflowRun = EnterpriseEntity & {
  __typename?: 'WorkflowRun';
  artifactBuild?: Maybe<ArtifactBuild>;
  code: Scalars['String']['output'];
  entries: Array<WorkflowRunEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: WorkflowRunState;
  updatedAt: Scalars['DateTime']['output'];
};


export type WorkflowRunEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type WorkflowRunChangeEvent = {
  __typename?: 'WorkflowRunChangeEvent';
  entity: WorkflowRun;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<WorkflowRunState>;
};

export type WorkflowRunConnection = {
  __typename?: 'WorkflowRunConnection';
  edges: Array<WorkflowRunEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type WorkflowRunEdge = {
  __typename?: 'WorkflowRunEdge';
  cursor: Scalars['String']['output'];
  node: WorkflowRun;
};

export type WorkflowRunEntry = {
  __typename?: 'WorkflowRunEntry';
  id: Scalars['ID']['output'];
  owner: WorkflowRun;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type WorkflowRunFilter = {
  and?: InputMaybe<Array<WorkflowRunFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<WorkflowRunState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type WorkflowRunMatch = WorkflowRun | WorkflowRunEntry;

export enum WorkflowRunState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type WorkflowStep = EnterpriseEntity & {
  __typename?: 'WorkflowStep';
  code: Scalars['String']['output'];
  entries: Array<WorkflowStepEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  score: Scalars['Decimal']['output'];
  state: WorkflowStepState;
  updatedAt: Scalars['DateTime']['output'];
  workflowRun?: Maybe<WorkflowRun>;
};


export type WorkflowStepEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type WorkflowStepChangeEvent = {
  __typename?: 'WorkflowStepChangeEvent';
  entity: WorkflowStep;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<WorkflowStepState>;
};

export type WorkflowStepConnection = {
  __typename?: 'WorkflowStepConnection';
  edges: Array<WorkflowStepEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type WorkflowStepEdge = {
  __typename?: 'WorkflowStepEdge';
  cursor: Scalars['String']['output'];
  node: WorkflowStep;
};

export type WorkflowStepEntry = {
  __typename?: 'WorkflowStepEntry';
  id: Scalars['ID']['output'];
  owner: WorkflowStep;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type WorkflowStepFilter = {
  and?: InputMaybe<Array<WorkflowStepFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<WorkflowStepState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type WorkflowStepMatch = WorkflowStep | WorkflowStepEntry;

export enum WorkflowStepState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}

export type Workspace = EnterpriseEntity & {
  __typename?: 'Workspace';
  code: Scalars['String']['output'];
  entries: Array<WorkspaceEntry>;
  id: Scalars['ID']['output'];
  labels: Array<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  publicId: Scalars['UUID']['output'];
  region?: Maybe<Region>;
  score: Scalars['Decimal']['output'];
  state: WorkspaceState;
  updatedAt: Scalars['DateTime']['output'];
};


export type WorkspaceEntriesArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
};

export type WorkspaceChangeEvent = {
  __typename?: 'WorkspaceChangeEvent';
  entity: Workspace;
  occurredAt: Scalars['DateTime']['output'];
  previousState?: Maybe<WorkspaceState>;
};

export type WorkspaceConnection = {
  __typename?: 'WorkspaceConnection';
  edges: Array<WorkspaceEdge>;
  nextCursor?: Maybe<Scalars['String']['output']>;
};

export type WorkspaceEdge = {
  __typename?: 'WorkspaceEdge';
  cursor: Scalars['String']['output'];
  node: Workspace;
};

export type WorkspaceEntry = {
  __typename?: 'WorkspaceEntry';
  id: Scalars['ID']['output'];
  owner: Workspace;
  recordedAt: Scalars['DateTime']['output'];
  summary: Scalars['String']['output'];
};

export type WorkspaceFilter = {
  and?: InputMaybe<Array<WorkspaceFilter>>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  states?: InputMaybe<Array<WorkspaceState>>;
  updatedAfter?: InputMaybe<Scalars['DateTime']['input']>;
};

export type WorkspaceMatch = Workspace | WorkspaceEntry;

export enum WorkspaceState {
  Active = 'ACTIVE',
  Archived = 'ARCHIVED',
  Paused = 'PAUSED'
}
