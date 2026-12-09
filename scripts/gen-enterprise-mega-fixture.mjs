#!/usr/bin/env node
// Generates `parity/fixtures/103_enterprise_mega_schema_multiframework`:
// A realistic 120+ type enterprise GraphQL schema (Relay Connection/Edge/PageInfo,
// polymorphic interfaces & unions, recursive bool_exp / order_by / aggregate inputs,
// subscriptions, custom scalars & directives) with 28 operations and 10 shared fragments
// spread across .graphql, .ts, .tsx, and .vue SFC files.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FIXTURE_DIR = join(ROOT, 'parity/fixtures/103_enterprise_mega_schema_multiframework');

function write(rel, content) {
  const full = join(FIXTURE_DIR, rel);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content);
}

const entities = [
  {
    name: 'Organization',
    lower: 'organization',
    plural: 'organizations',
    interfaces: ['Node', 'Timestamped', 'Searchable'],
    fields: [
      'slug: String!',
      'displayName: String!',
      'plan: BillingPlan!',
      'seatLimit: Int!',
      'activeSeats: Int!',
      'websiteUrl: URL',
      'metadata: JSON',
    ],
    numFields: ['seatLimit', 'activeSeats'],
    strFields: ['slug', 'displayName'],
  },
  {
    name: 'Workspace',
    lower: 'workspace',
    plural: 'workspaces',
    interfaces: ['Node', 'Timestamped', 'Auditable'],
    fields: [
      'key: String!',
      'title: String!',
      'region: CloudRegion!',
      'organization: Organization!',
      'memberCount: Int!',
      'storageMb: Float!',
    ],
    numFields: ['memberCount', 'storageMb'],
    strFields: ['key', 'title'],
  },
  {
    name: 'User',
    lower: 'user',
    plural: 'users',
    interfaces: ['Node', 'Timestamped', 'Searchable'],
    fields: [
      'email: String!',
      'fullName: String!',
      'role: UserRole!',
      'active: Boolean!',
      'avatarUrl: URL',
      'loginCount: Int!',
      'organization: Organization!',
    ],
    numFields: ['loginCount'],
    strFields: ['email', 'fullName'],
  },
  {
    name: 'Project',
    lower: 'project',
    plural: 'projects',
    interfaces: ['Node', 'Timestamped', 'Auditable', 'Searchable'],
    fields: [
      'code: String!',
      'name: String!',
      'status: ProjectStatus!',
      'budgetCents: Int!',
      'spentCents: Int!',
      'workspace: Workspace!',
      'lead: User',
    ],
    numFields: ['budgetCents', 'spentCents'],
    strFields: ['code', 'name'],
  },
  {
    name: 'Product',
    lower: 'product',
    plural: 'products',
    interfaces: ['Node', 'Timestamped', 'Searchable'],
    fields: [
      'sku: String!',
      'title: String!',
      'unitPrice: Decimal!',
      'stockCount: Int!',
      'category: ProductCategory!',
      'attributes: JSON',
    ],
    numFields: ['stockCount'],
    strFields: ['sku', 'title'],
  },
  {
    name: 'Order',
    lower: 'order',
    plural: 'orders',
    interfaces: ['Node', 'Timestamped', 'Auditable'],
    fields: [
      'orderNumber: String!',
      'status: OrderStatus!',
      'totalAmount: Decimal!',
      'itemCount: Int!',
      'currency: CurrencyCode!',
      'customer: User!',
      'paymentMethod: PaymentMethod!',
      'lines: [OrderLine!]!',
    ],
    numFields: ['itemCount'],
    strFields: ['orderNumber'],
  },
  {
    name: 'Invoice',
    lower: 'invoice',
    plural: 'invoices',
    interfaces: ['Node', 'Timestamped', 'Auditable'],
    fields: [
      'invoiceNumber: String!',
      'status: InvoiceStatus!',
      'subtotal: Decimal!',
      'taxAmount: Decimal!',
      'dueAt: DateTime!',
      'paidAt: DateTime',
      'organization: Organization!',
    ],
    numFields: [],
    strFields: ['invoiceNumber'],
  },
  {
    name: 'Shipment',
    lower: 'shipment',
    plural: 'shipments',
    interfaces: ['Node', 'Timestamped'],
    fields: [
      'trackingCode: String!',
      'carrier: CarrierKind!',
      'status: ShipmentStatus!',
      'weightGrams: Int!',
      'order: Order!',
      'estimatedArrival: DateTime',
    ],
    numFields: ['weightGrams'],
    strFields: ['trackingCode'],
  },
  {
    name: 'AuditLog',
    lower: 'auditLog',
    plural: 'auditLogs',
    interfaces: ['Node', 'Timestamped'],
    fields: [
      'action: String!',
      'resourceType: String!',
      'resourceId: UUID!',
      'actor: User',
      'severity: AuditSeverity!',
      'payload: JSON',
      'ipAddress: String',
    ],
    numFields: [],
    strFields: ['action', 'resourceType'],
  },
  {
    name: 'Webhook',
    lower: 'webhook',
    plural: 'webhooks',
    interfaces: ['Node', 'Timestamped', 'Auditable'],
    fields: [
      'endpointUrl: URL!',
      'secretFingerprint: String!',
      'enabled: Boolean!',
      'failureCount: Int!',
      'subscribedEvents: [WebhookEventType!]!',
      'workspace: Workspace!',
    ],
    numFields: ['failureCount'],
    strFields: ['secretFingerprint'],
  },
];

const sdlParts = [];

sdlParts.push(`"""ISO-8601 UTC timestamp string"""
scalar DateTime
"""RFC-4122 universally unique identifier"""
scalar UUID
"""Arbitrary JSON value"""
scalar JSON
"""Fixed-precision monetary decimal string"""
scalar Decimal
"""Absolute HTTP/HTTPS URL"""
scalar URL
"""Base64-encoded binary digest"""
scalar Bytea

directive @auth(requires: UserRole = MEMBER) on FIELD_DEFINITION | OBJECT
directive @cacheControl(maxAge: Int!, scope: CacheScope = PRIVATE) on FIELD_DEFINITION | OBJECT
directive @rateLimit(maxRequests: Int!, windowSeconds: Int! = 60) on FIELD_DEFINITION

enum CacheScope {
  PUBLIC
  PRIVATE
}

enum order_by {
  asc
  asc_nulls_first
  asc_nulls_last
  desc
  desc_nulls_first
  desc_nulls_last
}

enum BillingPlan {
  STARTER
  GROWTH
  ENTERPRISE
}

enum CloudRegion {
  US_EAST
  EU_WEST
  AP_SOUTH
}

enum UserRole {
  OWNER
  ADMIN
  MEMBER
  VIEWER
}

enum ProjectStatus {
  DRAFT
  ACTIVE
  PAUSED
  ARCHIVED
}

enum ProductCategory {
  HARDWARE
  SOFTWARE
  SUBSCRIPTION
  SERVICE
}

enum OrderStatus {
  PENDING
  CONFIRMED
  FULFILLED
  CANCELLED
}

enum InvoiceStatus {
  OPEN
  PAID
  OVERDUE
  VOID
}

enum CurrencyCode {
  USD
  EUR
  GBP
  JPY
}

enum CarrierKind {
  DHL
  FEDEX
  UPS
  INTERNAL
}

enum ShipmentStatus {
  LABEL_CREATED
  IN_TRANSIT
  OUT_FOR_DELIVERY
  DELIVERED
}

enum AuditSeverity {
  INFO
  WARNING
  CRITICAL
}

enum WebhookEventType {
  ORDER_CREATED
  INVOICE_PAID
  SHIPMENT_DELIVERED
  USER_INVITED
}

interface Node {
  id: ID!
}

interface Timestamped {
  createdAt: DateTime!
  updatedAt: DateTime!
}

interface Auditable implements Node & Timestamped {
  id: ID!
  createdAt: DateTime!
  updatedAt: DateTime!
  createdById: UUID
}

interface Searchable implements Node {
  id: ID!
  searchRank: Float!
}

type PageInfo {
  hasNextPage: Boolean!
  hasPreviousPage: Boolean!
  startCursor: String
  endCursor: String
}

type OrderLine {
  id: ID!
  product: Product!
  quantity: Int!
  unitPrice: Decimal!
  checksum: Bytea
}

type CardPayment {
  brand: String!
  last4: String!
  expMonth: Int!
  expYear: Int!
}

type BankTransferPayment {
  bankName: String!
  referenceCode: String!
  settledAt: DateTime
}

type CreditBalancePayment {
  accountId: UUID!
  remainingBalance: Decimal!
}

union PaymentMethod = CardPayment | BankTransferPayment | CreditBalancePayment

type CommentEvent {
  id: ID!
  body: String!
  author: User!
  createdAt: DateTime!
}

type StatusTransitionEvent {
  id: ID!
  fromStatus: String!
  toStatus: String!
  actor: User
  createdAt: DateTime!
}

type SystemNoticeEvent {
  id: ID!
  code: String!
  severity: AuditSeverity!
  createdAt: DateTime!
}

union TimelineEvent = CommentEvent | StatusTransitionEvent | SystemNoticeEvent

union SearchResult = Organization | User | Project | Product

input String_comparison_exp {
  _eq: String
  _neq: String
  _in: [String!]
  _ilike: String
  _is_null: Boolean
}

input Int_comparison_exp {
  _eq: Int
  _gt: Int
  _gte: Int
  _lt: Int
  _lte: Int
  _is_null: Boolean
}

input DateTime_comparison_exp {
  _eq: DateTime
  _gt: DateTime
  _gte: DateTime
  _lt: DateTime
  _lte: DateTime
}

input UUID_comparison_exp {
  _eq: UUID
  _in: [UUID!]
}

input Boolean_comparison_exp {
  _eq: Boolean
}

input CreateProjectInput {
  workspaceId: ID!
  code: String!
  name: String!
  budgetCents: Int = 0
}

input UpdateOrderStatusInput {
  orderId: ID!
  status: OrderStatus!
  note: String
}

input CreateWebhookInput {
  workspaceId: ID!
  endpointUrl: URL!
  subscribedEvents: [WebhookEventType!]!
}

input CreateOrderLineInput {
  productId: ID!
  quantity: Int!
}

input CreateOrderInput {
  customerId: ID!
  currency: CurrencyCode = USD
  lines: [CreateOrderLineInput!]!
}

input MarkInvoicePaidInput {
  invoiceId: ID!
  paidAt: DateTime!
  reference: String
}
`);

for (const e of entities) {
  const impls = e.interfaces.join(' & ');
  const baseFields = ['id: ID!'];
  if (e.interfaces.includes('Timestamped')) {
    baseFields.push('createdAt: DateTime!', 'updatedAt: DateTime!');
  }
  if (e.interfaces.includes('Auditable')) {
    baseFields.push('createdById: UUID');
  }
  if (e.interfaces.includes('Searchable')) {
    baseFields.push('searchRank: Float!');
  }
  const allFields = [...baseFields, ...e.fields].map(f => `  ${f}`).join('\n');

  const boolFields = [
    `  _and: [${e.lower}_bool_exp!]`,
    `  _or: [${e.lower}_bool_exp!]`,
    `  _not: ${e.lower}_bool_exp`,
    `  id: UUID_comparison_exp`,
    `  createdAt: DateTime_comparison_exp`,
    ...e.strFields.map(f => `  ${f}: String_comparison_exp`),
    ...e.numFields.map(f => `  ${f}: Int_comparison_exp`),
  ];

  const orderFields = [
    `  id: order_by`,
    `  createdAt: order_by`,
    ...e.strFields.map(f => `  ${f}: order_by`),
    ...e.numFields.map(f => `  ${f}: order_by`),
  ];

  const aggSubTypes = [];
  const aggFields = ['  count: Int!'];
  if (e.numFields.length > 0) {
    aggSubTypes.push(`type ${e.lower}_sum_fields {\n${e.numFields.map(f => `  ${f}: Float`).join('\n')}\n}`);
    aggSubTypes.push(`type ${e.lower}_avg_fields {\n${e.numFields.map(f => `  ${f}: Float`).join('\n')}\n}`);
    aggFields.push(`  sum: ${e.lower}_sum_fields`);
    aggFields.push(`  avg: ${e.lower}_avg_fields`);
  }

  sdlParts.push(`type ${e.name} implements ${impls} @cacheControl(maxAge: 30) {
${allFields}
}

type ${e.name}Edge {
  cursor: String!
  node: ${e.name}!
}

type ${e.name}Connection {
  edges: [${e.name}Edge!]!
  pageInfo: PageInfo!
  totalCount: Int!
}

input ${e.lower}_bool_exp {
${boolFields.join('\n')}
}

input ${e.lower}_order_by {
${orderFields.join('\n')}
}

${aggSubTypes.join('\n\n')}

type ${e.lower}_aggregate_fields {
${aggFields.join('\n')}
}

type ${e.lower}_aggregate {
  aggregate: ${e.lower}_aggregate_fields
  nodes: [${e.name}!]!
}
`);
}

sdlParts.push(`type Query {
  node(id: ID!): Node
  search(query: String!, limit: Int = 20): [SearchResult!]! @rateLimit(maxRequests: 30)
  timeline(projectId: ID!, limit: Int = 25): [TimelineEvent!]!
${entities
  .map(
    e =>
      `  ${e.lower}(id: ID!): ${e.name}\n` +
      `  ${e.plural}(where: ${e.lower}_bool_exp, order_by: [${e.lower}_order_by!], first: Int = 20, after: String): ${e.name}Connection!\n` +
      `  ${e.plural}_aggregate(where: ${e.lower}_bool_exp): ${e.lower}_aggregate!`
  )
  .join('\n')}
}

type Mutation {
  createProject(input: CreateProjectInput!): Project! @auth(requires: ADMIN)
  createOrder(input: CreateOrderInput!): Order! @auth(requires: MEMBER)
  updateOrderStatus(input: UpdateOrderStatusInput!): Order! @auth(requires: ADMIN)
  createWebhook(input: CreateWebhookInput!): Webhook! @auth(requires: OWNER)
  markInvoicePaid(input: MarkInvoicePaidInput!): Invoice! @auth(requires: ADMIN)
  deleteWebhook(id: ID!): Boolean! @auth(requires: OWNER)
}

type Subscription {
  orderStatusChanged(orderId: ID): Order!
  timelineEventAdded(projectId: ID!): TimelineEvent!
  auditLogStream(severity: AuditSeverity): AuditLog!
  shipmentTracked(trackingCode: String!): Shipment!
}
`);

const schemaSdl = sdlParts.join('\n');
write('schema.graphql', schemaSdl);

// Count explicitly defined types to verify >= 100
const typeCount = (schemaSdl.match(/^(?:scalar|enum|interface|union|type|input)\s+\w+/gm) || []).length;
console.log(`Enterprise mega-schema generated: ${typeCount} named types, ${schemaSdl.length} bytes.`);

// Shared fragments in .graphql
write(
  'documents/01_shared_fragments.graphql',
  `fragment PageInfoFields on PageInfo {
  hasNextPage
  hasPreviousPage
  startCursor
  endCursor
}

fragment AuditStamp on Auditable {
  id
  createdAt
  updatedAt
  createdById
}

fragment UserBadge on User {
  id
  email
  fullName
  role
  avatarUrl
}

fragment OrganizationSummary on Organization {
  id
  slug
  displayName
  plan
  seatLimit
  activeSeats
}

fragment ProductSummary on Product {
  id
  sku
  title
  unitPrice
  stockCount
  category
}

fragment PaymentDetails on PaymentMethod {
  __typename
  ... on CardPayment {
    brand
    last4
    expMonth
    expYear
  }
  ... on BankTransferPayment {
    bankName
    referenceCode
    settledAt
  }
  ... on CreditBalancePayment {
    accountId
    remainingBalance
  }
}

fragment TimelineItemFields on TimelineEvent {
  __typename
  ... on CommentEvent {
    id
    body
    createdAt
    author {
      ...UserBadge
    }
  }
  ... on StatusTransitionEvent {
    id
    fromStatus
    toStatus
    createdAt
    actor {
      ...UserBadge
    }
  }
  ... on SystemNoticeEvent {
    id
    code
    severity
    createdAt
  }
}

fragment SearchHitFields on SearchResult {
  __typename
  ... on Organization {
    ...OrganizationSummary
    searchRank
  }
  ... on User {
    ...UserBadge
    searchRank
  }
  ... on Project {
    id
    code
    name
    status
    searchRank
  }
  ... on Product {
    ...ProductSummary
    searchRank
  }
}
`
);

// Operations in .graphql (7 ops)
write(
  'documents/02_admin_operations.graphql',
  `query GetOrganizationOverview($id: ID!) {
  organization(id: $id) {
    ...OrganizationSummary
    websiteUrl
    metadata
    createdAt
  }
}

query ListWorkspaces($where: workspace_bool_exp, $orderBy: [workspace_order_by!], $first: Int, $after: String) {
  workspaces(where: $where, order_by: $orderBy, first: $first, after: $after) {
    totalCount
    pageInfo {
      ...PageInfoFields
    }
    edges {
      cursor
      node {
        ...AuditStamp
        key
        title
        region
        memberCount
        storageMb
      }
    }
  }
}

query AggregateWorkspaces($where: workspace_bool_exp) {
  workspaces_aggregate(where: $where) {
    aggregate {
      count
      sum {
        memberCount
        storageMb
      }
      avg {
        memberCount
      }
    }
  }
}

query InspectNode($id: ID!) {
  node(id: $id) {
    __typename
    id
    ... on User {
      ...UserBadge
    }
    ... on Project {
      code
      name
      projectStatus: status
    }
    ... on Invoice {
      invoiceNumber
      invoiceStatus: status
      subtotal
    }
  }
}

mutation CreateEnterpriseProject($input: CreateProjectInput!) {
  createProject(input: $input) {
    ...AuditStamp
    code
    name
    status
    budgetCents
    workspace {
      id
      key
    }
  }
}

mutation DeleteEnterpriseWebhook($id: ID!) {
  deleteWebhook(id: $id)
}

subscription WatchAuditLogs($severity: AuditSeverity) {
  auditLogStream(severity: $severity) {
    id
    action
    resourceType
    resourceId
    severity
    payload
    createdAt
    actor {
      ...UserBadge
    }
  }
}
`
);

// Operations in .ts (7 ops)
write(
  'documents/03_billing_service.ts',
  `import { gql } from 'graphql-tag';

export const LIST_INVOICES = gql\`
  query ListInvoices($where: invoice_bool_exp, $orderBy: [invoice_order_by!], $first: Int = 25) {
    invoices(where: $where, order_by: $orderBy, first: $first) {
      totalCount
      pageInfo {
        ...PageInfoFields
      }
      edges {
        cursor
        node {
          ...AuditStamp
          invoiceNumber
          status
          subtotal
          taxAmount
          dueAt
          paidAt
          organization {
            ...OrganizationSummary
          }
        }
      }
    }
  }
\`;

export const GET_INVOICE = /* GraphQL */ \`
  query GetInvoice($id: ID!) {
    invoice(id: $id) {
      ...AuditStamp
      invoiceNumber
      status
      subtotal
      taxAmount
      dueAt
      paidAt
    }
  }
\`;

export const MARK_INVOICE_PAID = \`#graphql
  mutation MarkInvoicePaid($input: MarkInvoicePaidInput!) {
    markInvoicePaid(input: $input) {
      id
      invoiceNumber
      status
      paidAt
    }
  }
\`;

export const LIST_ORDERS = gql\`
  query ListOrders($where: order_bool_exp, $orderBy: [order_order_by!], $first: Int) {
    orders(where: $where, order_by: $orderBy, first: $first) {
      totalCount
      pageInfo {
        ...PageInfoFields
      }
      edges {
        cursor
        node {
          ...AuditStamp
          orderNumber
          status
          totalAmount
          itemCount
          currency
          customer {
            ...UserBadge
          }
          paymentMethod {
            ...PaymentDetails
          }
          lines {
            id
            quantity
            unitPrice
            checksum
            product {
              ...ProductSummary
            }
          }
        }
      }
    }
  }
\`;

export const CREATE_ORDER = gql\`
  mutation CreateOrder($input: CreateOrderInput!) {
    createOrder(input: $input) {
      id
      orderNumber
      status
      totalAmount
      paymentMethod {
        ...PaymentDetails
      }
    }
  }
\`;

export const UPDATE_ORDER_STATUS = gql\`
  mutation UpdateOrderStatus($input: UpdateOrderStatusInput!) {
    updateOrderStatus(input: $input) {
      id
      orderNumber
      status
      updatedAt
    }
  }
\`;

export const SUBSCRIBE_ORDER_STATUS = gql\`
  subscription OnOrderStatusChanged($orderId: ID) {
    orderStatusChanged(orderId: $orderId) {
      id
      orderNumber
      status
      updatedAt
    }
  }
\`;
`
);

// Operations in .tsx (7 ops + fragment)
write(
  'documents/04_CatalogDashboard.tsx',
  `import React from 'react';
import { graphql } from 'gql-tag';

export const ProjectRowFragment = graphql(\`
  fragment ProjectRow on Project {
    ...AuditStamp
    code
    name
    status
    budgetCents
    spentCents
    lead {
      ...UserBadge
    }
  }
\`);

export const GlobalSearchQuery = graphql(\`
  query GlobalSearch($query: String!, $limit: Int = 15) {
    search(query: $query, limit: $limit) {
      ...SearchHitFields
    }
  }
\`);

export const ListProductsQuery = graphql(\`
  query ListProducts($where: product_bool_exp, $orderBy: [product_order_by!], $first: Int) {
    products(where: $where, order_by: $orderBy, first: $first) {
      totalCount
      pageInfo {
        ...PageInfoFields
      }
      edges {
        cursor
        node {
          ...ProductSummary
          attributes
        }
      }
    }
  }
\`);

export const ProductsAggregateQuery = graphql(\`
  query ProductsAggregate($where: product_bool_exp) {
    products_aggregate(where: $where) {
      aggregate {
        count
        sum {
          stockCount
        }
        avg {
          stockCount
        }
      }
      nodes {
        ...ProductSummary
      }
    }
  }
\`);

export const ListProjectsQuery = graphql(\`
  query ListProjects($where: project_bool_exp, $orderBy: [project_order_by!], $first: Int) {
    projects(where: $where, order_by: $orderBy, first: $first) {
      totalCount
      pageInfo {
        ...PageInfoFields
      }
      edges {
        cursor
        node {
          ...ProjectRow
        }
      }
    }
  }
\`);

export const ProjectsAggregateQuery = graphql(\`
  query ProjectsAggregate($where: project_bool_exp) {
    projects_aggregate(where: $where) {
      aggregate {
        count
        sum {
          budgetCents
          spentCents
        }
        avg {
          budgetCents
        }
      }
    }
  }
\`);

export const ProjectTimelineQuery = graphql(\`
  query GetProjectTimeline($projectId: ID!, $limit: Int = 20) {
    timeline(projectId: $projectId, limit: $limit) {
      ...TimelineItemFields
    }
  }
\`);

export const TimelineSubscription = graphql(\`
  subscription OnTimelineEvent($projectId: ID!) {
    timelineEventAdded(projectId: $projectId) {
      ...TimelineItemFields
    }
  }
\`);

export function CatalogDashboard() {
  return <section className="catalog">Catalog Dashboard</section>;
}
`
);

// Operations in .vue SFC (7 ops + fragment)
write(
  'documents/05_OperationsConsole.vue',
  `<template>
  <main class="ops-console">
    <h1>Operations Console</h1>
  </main>
</template>

<script lang="ts">
import { gql } from '@apollo/client/core';

export const ShipmentCardFragment = gql\`
  fragment ShipmentCard on Shipment {
    id
    trackingCode
    carrier
    status
    weightGrams
    estimatedArrival
  }
\`;

export const LIST_USERS_QUERY = gql\`
  query ListUsers($where: user_bool_exp, $orderBy: [user_order_by!], $first: Int, $withOrg: Boolean!) {
    users(where: $where, order_by: $orderBy, first: $first) {
      totalCount
      pageInfo {
        ...PageInfoFields
      }
      edges {
        cursor
        node {
          ...UserBadge
          active
          loginCount
          organization @include(if: $withOrg) {
            ...OrganizationSummary
          }
        }
      }
    }
  }
\`;

export const USERS_AGGREGATE_QUERY = gql\`
  query UsersAggregate($where: user_bool_exp) {
    users_aggregate(where: $where) {
      aggregate {
        count
        sum {
          loginCount
        }
      }
    }
  }
\`;
</script>

<script setup lang="ts">
const ListShipments = gql\`
  query ListShipments($where: shipment_bool_exp, $orderBy: [shipment_order_by!], $first: Int) {
    shipments(where: $where, order_by: $orderBy, first: $first) {
      totalCount
      pageInfo {
        ...PageInfoFields
      }
      edges {
        cursor
        node {
          ...ShipmentCard
          order {
            id
            orderNumber
            status
          }
        }
      }
    }
  }
\`;

const ShipmentsAggregate = gql\`
  query ShipmentsAggregate($where: shipment_bool_exp) {
    shipments_aggregate(where: $where) {
      aggregate {
        count
        sum {
          weightGrams
        }
        avg {
          weightGrams
        }
      }
    }
  }
\`;

const ListWebhooks = gql\`
  query ListWebhooks($where: webhook_bool_exp, $first: Int) {
    webhooks(where: $where, first: $first) {
      totalCount
      edges {
        cursor
        node {
          ...AuditStamp
          endpointUrl
          enabled
          failureCount
          subscribedEvents
        }
      }
    }
  }
\`;

const CreateWebhook = gql\`
  mutation CreateEnterpriseWebhook($input: CreateWebhookInput!) {
    createWebhook(input: $input) {
      ...AuditStamp
      endpointUrl
      enabled
      subscribedEvents
    }
  }
\`;

const TrackShipment = gql\`
  subscription OnShipmentTracked($trackingCode: String!) {
    shipmentTracked(trackingCode: $trackingCode) {
      ...ShipmentCard
    }
  }
\`;

void [ListShipments, ShipmentsAggregate, ListWebhooks, CreateWebhook, TrackShipment];
</script>
`
);

write(
  'config.json',
  JSON.stringify(
    {
      scalars: {
        DateTime: 'string',
        UUID: 'string',
        JSON: 'Record<string, unknown>',
        Decimal: 'string',
        URL: 'string',
        Bytea: 'string',
      },
      nonOptionalTypename: true,
      skipTypeNameForRoot: true,
      arrayInputCoercion: false,
      immutableTypes: true,
    },
    null,
    2
  ) + '\n'
);
