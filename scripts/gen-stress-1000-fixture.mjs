import { mkdir, writeFile } from 'node:fs/promises';

// 124 realistic SaaS ERP domain entities -> 124 * 8 + 4 scalars + 1 interface + 3 roots = 1,000 types.
const domainNames = [
  'Organization', 'BusinessUnit', 'Subsidiary', 'CostCenter', 'ProfitCenter', 'Department',
  'Employee', 'Contractor', 'Team', 'ShiftSchedule', 'TimeEntry', 'PayrollRun',
  'PayStub', 'BenefitPlan', 'ExpenseClaim', 'ExpensePolicy', 'TravelRequest', 'ApprovalChain',
  'LedgerAccount', 'JournalEntry', 'JournalLine', 'FiscalPeriod', 'TrialBalance', 'BudgetPlan',
  'BudgetAllocation', 'ForecastModel', 'CashFlowItem', 'BankAccount', 'BankStatement', 'Reconciliation',
  'TaxCode', 'TaxReturn', 'CurrencyRate', 'FixedAsset', 'DepreciationRule', 'AuditTrail',
  'CustomerAccount', 'CustomerContact', 'CustomerAddress', 'CreditLimit', 'PriceList', 'DiscountRule',
  'Quote', 'QuoteLine', 'SalesOrder', 'SalesOrderLine', 'SalesReturn', 'CreditMemo',
  'BillingSchedule', 'Invoice', 'InvoiceLine', 'PaymentReceipt', 'PaymentAllocation', 'DunningNotice',
  'SubscriptionPlan', 'SubscriptionContract', 'UsageRecord', 'RenewalNotice', 'CommissionRule', 'SalesTerritory',
  'Vendor', 'VendorContact', 'VendorRating', 'PurchaseRequisition', 'RequestForQuote', 'VendorBid',
  'PurchaseOrder', 'PurchaseOrderLine', 'GoodsReceipt', 'VendorBill', 'VendorPayment', 'DebitMemo',
  'ItemMaster', 'ItemVariant', 'ItemCategory', 'ItemAttribute', 'UnitOfMeasure', 'BarcodeRecord',
  'Warehouse', 'WarehouseZone', 'StorageBin', 'InventoryBalance', 'StockMovement', 'StockReservation',
  'CycleCount', 'StockAdjustment', 'LotBatch', 'SerialNumber', 'ExpiryAlert', 'ReorderPolicy',
  'BillOfMaterials', 'BomComponent', 'WorkCenter', 'MachineAsset', 'RoutingStep', 'ProductionPlan',
  'WorkOrder', 'WorkOrderTask', 'MaterialIssue', 'ShopFloorLog', 'ScrapReport', 'YieldMetric',
  'QualityPlan', 'InspectionCheck', 'NonConformance', 'CorrectiveAction', 'CalibrationLog', 'ComplianceCert',
  'MaintenancePlan', 'MaintenanceTicket', 'SparePart', 'EquipmentMeter', 'Carrier', 'ShippingRate',
  'Shipment', 'ShipmentParcel', 'PickWave', 'PackSlip', 'DeliveryRoute', 'FleetVehicle',
  'DriverLog', 'CustomsDeclaration', 'WarehouseTransfer', 'KpiSnapshot',
];

if (domainNames.length !== 124) {
  throw new Error(`Expected 124 domains for exactly 1000 types, got ${domainNames.length}`);
}

const schema = [];
const fragments = [];
const operations = [];
const queryFields = ['  node(id: ID!): AuditableRecord'];
const mutationFields = [];
const subscriptionFields = [];

schema.push(`scalar DateTime
scalar JSON
scalar UUID
scalar Decimal

interface AuditableRecord {
  id: ID!
  publicId: UUID!
  updatedAt: DateTime!
}`);

for (let i = 0; i < domainNames.length; i++) {
  const type = domainNames[i];
  const relatedType = domainNames[(i + 1) % domainNames.length];
  const field = type[0].toLowerCase() + type.slice(1);
  const relatedField = relatedType[0].toLowerCase() + relatedType.slice(1);

  schema.push(`enum ${type}Status {
  ACTIVE
  ARCHIVED
  PENDING
}

input ${type}Filter {
  ids: [ID!]
  statuses: [${type}Status!] = [ACTIVE]
  updatedAfter: DateTime
  and: [${type}Filter!]
}

type ${type} implements AuditableRecord {
  id: ID!
  publicId: UUID!
  updatedAt: DateTime!
  code: String!
  status: ${type}Status!
  amount: Decimal!
  metadata: JSON
  tags: [String!]!
  notes(first: Int = 5): [${type}Note!]!
  ${relatedField}: ${relatedType}
}

type ${type}Note {
  id: ID!
  body: String!
  createdAt: DateTime!
  subject: ${type}!
}

union ${type}SearchHit = ${type} | ${type}Note

type ${type}Edge {
  cursor: String!
  node: ${type}!
}

type ${type}Connection {
  edges: [${type}Edge!]!
  nextCursor: String
}

type ${type}Event {
  occurredAt: DateTime!
  previousStatus: ${type}Status
  record: ${type}!
}`);

  queryFields.push(
    `  ${field}Page(filter: ${type}Filter, first: Int = 20, after: String): ${type}Connection!`,
    `  search${type}(text: String!): [${type}SearchHit!]!`,
  );
  mutationFields.push(
    `  set${type}Status(id: ID!, status: ${type}Status!): ${type}Event!`,
  );
  subscriptionFields.push(
    `  watch${type}(ids: [ID!]!): ${type}Event!`,
  );

  fragments.push(`fragment ${type}Summary on ${type} {
  id
  publicId
  code
  status
  updatedAt
  amount
  tags
}`);

  if (i < 100) {
    operations.push(`query Browse${type}($filter: ${type}Filter, $first: Int = 10, $after: String, $text: String!) {
  page: ${field}Page(filter: $filter, first: $first, after: $after) {
    nextCursor
    edges {
      cursor
      node {
        ...${type}Summary
        recentNotes: notes(first: 2) {
          body
          createdAt
        }
        related: ${relatedField} {
          id
          code
        }
      }
    }
  }
  hits: search${type}(text: $text) {
    __typename
    ... on ${type} {
      ...${type}Summary
    }
    ... on ${type}Note {
      body
      subject {
        id
      }
    }
  }
}`);
  }

  if (i < 25) {
    operations.push(`mutation Set${type}Status($id: ID!, $status: ${type}Status!) {
  change: set${type}Status(id: $id, status: $status) {
    occurredAt
    previousStatus
    record {
      ...${type}Summary
    }
  }
}`);
    operations.push(`subscription Watch${type}($ids: [ID!]!) {
  watch${type}(ids: $ids) {
    occurredAt
    record {
      ...${type}Summary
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

const directory = new URL('../parity/fixtures/91_stress_1000_types/', import.meta.url);
await mkdir(directory, { recursive: true });

const files = {
  'schema.graphql': schema.join('\n\n'),
  'operations.graphql': [...fragments, ...operations].join('\n\n'),
  'config.json': JSON.stringify({ scalars: { DateTime: 'string', UUID: 'string', Decimal: 'string', JSON: 'Record<string, unknown>' } }, null, 2),
  'description.txt': 'Enterprise SaaS ERP schema with 1,000 explicitly defined types (623 objects, 1 interface, 124 unions, 124 enums, 124 inputs, 4 custom scalars) and 150 complex operations (100 queries, 25 mutations, 25 subscriptions) plus 124 fragments.',
};

await Promise.all(
  Object.entries(files).map(([name, contents]) =>
    writeFile(new URL(name, directory), `${contents}\n`),
  ),
);

console.log('Generated 91_stress_1000_types (1,000 types, 150 operations, 124 fragments).');
