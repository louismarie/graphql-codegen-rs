import { mkdir, writeFile } from 'node:fs/promises';

// 249 clean-room enterprise platform entities -> 249 * 8 + 4 scalars + 1 interface + 3 roots = 2,000 types.
const baseDomains = [
  'Tenant', 'Workspace', 'Region', 'Cluster', 'Namespace', 'Environment', 'Secret', 'Certificate',
  'Policy', 'RoleBinding', 'ServiceAccount', 'AuditEvent', 'ComplianceReport', 'RiskAssessment',
  'AccessGrant', 'SessionToken', 'IdentityProvider', 'DirectoryGroup', 'ApiKey', 'WebhookEndpoint',
  'WebhookDelivery', 'EventStream', 'EventSubscription', 'DeadLetterItem', 'QueuePartition',
  'WorkerPool', 'JobDefinition', 'JobExecution', 'CronSchedule', 'WorkflowGraph', 'WorkflowStep',
  'WorkflowRun', 'ArtifactBuild', 'ContainerImage', 'ReleaseChannel', 'DeploymentPlan',
  'RolloutStage', 'CanaryMetric', 'FeatureFlag', 'FlagRule', 'ExperimentArm', 'TelemetrySpan',
  'MetricSeries', 'AlertRule', 'AlertIncident', 'EscalationPolicy', 'OnCallShift', 'StatusPage',
  'StatusComponent', 'MaintenanceWindow', 'LogArchive', 'TraceSample', 'DashboardPanel',
  'SavedQuery', 'DataSource', 'DataPipeline', 'PipelineStage', 'TransformRule', 'SchemaRegistry',
  'DatasetSnapshot', 'PartitionIndex', 'LineageEdge', 'QualityCheck', 'AnomalySignal',
  'CatalogAsset', 'GlossaryTerm', 'OwnershipTag', 'RetentionPolicy', 'ExportTask', 'ImportBatch',
  'SyncConnector', 'SyncCursor', 'FieldMapping', 'ConflictRecord', 'BackupArchive', 'RestorePoint',
  'StorageBucket', 'ObjectVersion', 'LifecycleRule', 'ReplicationLink', 'CacheCluster', 'CacheKey',
  'RateLimitBucket', 'CircuitBreaker', 'TrafficRoute', 'LoadBalancer', 'IngressRule', 'FirewallRule',
  'DnsZone', 'DnsRecord', 'VpcNetwork', 'SubnetAllocation', 'GatewayPeer', 'TunnelEndpoint',
  'ComputeNode', 'NodePool', 'VolumeClaim', 'SnapshotSchedule', 'GpuAllocation', 'QuotaUsage',
  'BillingAccount', 'UsageMeter', 'RateCard', 'TierBracket', 'InvoiceCycle', 'InvoiceItem',
  'CreditNote', 'PaymentMethod', 'PayoutTransfer', 'TaxJurisdiction', 'TaxExemption', 'CouponCode',
  'PricingPlan', 'PlanEntitlement', 'SeatAllocation', 'LicenseKey', 'ContractTerm', 'RenewalQuote',
  'AccountProfile', 'ContactPerson', 'MailingAddress', 'SupportCase', 'CaseMessage', 'SlaTarget',
  'KnowledgeArticle', 'ArticleRevision', 'FeedbackEntry', 'SurveyResponse', 'AnnouncementPost',
  'ChangelogEntry', 'NotificationRule', 'NotificationLog', 'EmailTemplate', 'SmsDispatch',
  'PushDevice', 'InboxThread', 'ChatChannel', 'ChannelMember', 'DirectMessage', 'ReactionBadge',
  'FileAttachment', 'DocumentFolder', 'DocumentPage', 'PageComment', 'ApprovalRequest',
  'ReviewChecklist', 'TaskBoard', 'BoardColumn', 'SprintCycle', 'MilestoneGoal', 'RoadmapItem',
  'RequirementSpec', 'DesignAsset', 'PrototypeFrame', 'TestSuite', 'TestCase', 'TestRun',
  'DefectReport', 'PatchSet', 'CodeRepository', 'BranchRule', 'CommitRecord', 'MergeRequest',
  'ReviewThread', 'PackageVersion', 'DependencyAlert', 'BuildPipeline', 'RunnerAgent',
  'CatalogProduct', 'ProductFamily', 'VariantOption', 'InventoryLot', 'StockLedger',
  'WarehouseAisle', 'BinLocation', 'FulfillmentOrder', 'PickList', 'PackingCarton', 'CarrierLabel',
  'TrackingCheckpoint', 'ReturnRequest', 'RefundLedger', 'SupplierProfile', 'SupplierCatalog',
  'PurchaseDraft', 'ReceivingDock', 'InspectionLot', 'QualityDefect', 'CorrectivePlan',
  'EquipmentAsset', 'SensorReading', 'MaintenanceLog', 'CalibrationRecord', 'FacilityZone',
  'FloorPlan', 'DeskBooking', 'VisitorPass', 'BadgeSwipe', 'FleetAsset', 'RouteManifest',
  'DispatchStop', 'FuelLog', 'CustomsManifest', 'TariffSchedule', 'FreightQuote',
  'LedgerBook', 'AccountCode', 'JournalBatch', 'PostingLine', 'FiscalQuarter', 'BudgetLine',
  'ForecastScenario', 'CashPosition', 'TreasuryTransfer', 'BankFeed', 'MatchRule', 'AssetRegister',
  'AmortizationEntry', 'CostAllocation', 'ExpenseReport', 'ReceiptScan', 'PerDiemPolicy',
  'StaffMember', 'OrgUnit', 'JobPosition', 'CompensationBand', 'LeaveBalance', 'TimeSheet',
  'TrainingCourse', 'CertificationBadge', 'PerformanceCycle', 'GoalCheckin', 'RecruitingRole',
  'CandidateProfile', 'InterviewStage', 'OfferLetter', 'OnboardingTask', 'PayrollBatch',
  'DeductionRule', 'BenefitEnrollment', 'ComplianceFiling', 'LegalEntity', 'VendorContract',
  'InsurancePolicy', 'IncidentClaim', 'RiskMitigation', 'ControlTest', 'EvidenceFile',
  'MetricRollup',
];

if (baseDomains.length !== 249) {
  throw new Error(`Expected 249 domains for exactly 2000 types, got ${baseDomains.length}`);
}

const schema = [];
const fragments = [];
const operations = [];
const queryFields = ['  node(id: ID!): EnterpriseEntity'];
const mutationFields = [];
const subscriptionFields = [];

schema.push(`scalar DateTime
scalar JSON
scalar UUID
scalar Decimal

interface EnterpriseEntity {
  id: ID!
  publicId: UUID!
  updatedAt: DateTime!
}`);

for (let i = 0; i < baseDomains.length; i++) {
  const type = baseDomains[i];
  const relatedType = baseDomains[(i + 1) % baseDomains.length];
  const field = type[0].toLowerCase() + type.slice(1);
  const relatedField = relatedType[0].toLowerCase() + relatedType.slice(1);

  schema.push(`enum ${type}State {
  ACTIVE
  PAUSED
  ARCHIVED
}

input ${type}Filter {
  ids: [ID!]
  states: [${type}State!] = [ACTIVE]
  updatedAfter: DateTime
  and: [${type}Filter!]
}

type ${type} implements EnterpriseEntity {
  id: ID!
  publicId: UUID!
  updatedAt: DateTime!
  code: String!
  state: ${type}State!
  score: Decimal!
  metadata: JSON
  labels: [String!]!
  entries(first: Int = 5): [${type}Entry!]!
  ${relatedField}: ${relatedType}
}

type ${type}Entry {
  id: ID!
  summary: String!
  recordedAt: DateTime!
  owner: ${type}!
}

union ${type}Match = ${type} | ${type}Entry

type ${type}Edge {
  cursor: String!
  node: ${type}!
}

type ${type}Connection {
  edges: [${type}Edge!]!
  nextCursor: String
}

type ${type}ChangeEvent {
  occurredAt: DateTime!
  previousState: ${type}State
  entity: ${type}!
}`);

  queryFields.push(
    `  ${field}Connection(filter: ${type}Filter, first: Int = 20, after: String): ${type}Connection!`,
    `  find${type}(query: String!): [${type}Match!]!`,
  );
  mutationFields.push(
    `  update${type}State(id: ID!, state: ${type}State!): ${type}ChangeEvent!`,
  );
  subscriptionFields.push(
    `  on${type}Changed(ids: [ID!]!): ${type}ChangeEvent!`,
  );

  fragments.push(`fragment ${type}Core on ${type} {
  id
  publicId
  code
  state
  updatedAt
  score
  labels
}`);

  if (i < 170) {
    operations.push(`query List${type}($filter: ${type}Filter, $first: Int = 10, $after: String, $query: String!) {
  page: ${field}Connection(filter: $filter, first: $first, after: $after) {
    nextCursor
    edges {
      cursor
      node {
        ...${type}Core
        latestEntries: entries(first: 2) {
          summary
          recordedAt
        }
        linked: ${relatedField} {
          id
          code
        }
      }
    }
  }
  matches: find${type}(query: $query) {
    __typename
    ... on ${type} {
      ...${type}Core
    }
    ... on ${type}Entry {
      summary
      owner {
        id
      }
    }
  }
}`);
  }

  if (i < 40) {
    operations.push(`mutation Update${type}State($id: ID!, $state: ${type}State!) {
  event: update${type}State(id: $id, state: $state) {
    occurredAt
    previousState
    entity {
      ...${type}Core
    }
  }
}`);
    operations.push(`subscription On${type}Changed($ids: [ID!]!) {
  on${type}Changed(ids: $ids) {
    occurredAt
    entity {
      ...${type}Core
    }
  }
}`);
  }
}

schema.push(
  `type Query {\n${queryFields.join('\n')}\n}`,
  `type Mutation {\n${mutationFields.join('\n')}\n}`,
  `type Subscription {\n${subscriptionFields.join('\n')}\n}`,
);

const directory = new URL('../parity/fixtures/60_stress_2000_types_enterprise/', import.meta.url);
await mkdir(directory, { recursive: true });

const files = {
  'schema.graphql': schema.join('\n\n'),
  'operations.graphql': [...fragments, ...operations].join('\n\n'),
  'config.json': JSON.stringify(
    {
      scalars: {
        DateTime: 'string',
        UUID: 'string',
        Decimal: 'string',
        JSON: 'Record<string, unknown>',
      },
    },
    null,
    2,
  ),
};

await Promise.all(
  Object.entries(files).map(([name, contents]) =>
    writeFile(new URL(name, directory), `${contents}\n`),
  ),
);

console.log(
  'Generated 60_stress_2000_types_enterprise (2,000 types, 250 operations, 249 fragments).',
);
