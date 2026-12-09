import { mkdir, writeFile } from 'node:fs/promises';

const domains = [
  ['Customer', 'Account'],
  ['Account', 'Contact'],
  ['Contact', 'Customer'],
  ['Address', 'Customer'],
  ['Product', 'Category'],
  ['Category', 'Product'],
  ['Inventory', 'Warehouse'],
  ['Warehouse', 'Address'],
  ['Supplier', 'Product'],
  ['PurchaseOrder', 'Supplier'],
  ['Order', 'Customer'],
  ['OrderLine', 'Product'],
  ['Shipment', 'Order'],
  ['Delivery', 'Shipment'],
  ['Invoice', 'Order'],
  ['Payment', 'Invoice'],
  ['Refund', 'Payment'],
  ['Return', 'OrderLine'],
  ['Promotion', 'Category'],
  ['Coupon', 'Promotion'],
  ['SupportTicket', 'Order'],
  ['SupportAgent', 'SupportTicket'],
  ['Review', 'Product'],
  ['Notification', 'Customer'],
];

const activityDomains = [
  'Customer',
  'Product',
  'Inventory',
  'Order',
  'Shipment',
  'Payment',
  'Return',
  'SupportTicket',
];

const schema = [];
const fragments = [];
const operations = [];
const queryFields = ['  node(id: ID!): RecordNode'];
const mutationFields = [];
const subscriptionFields = [];

schema.push(`scalar DateTime
scalar JSON
scalar UUID
scalar BigInt

interface RecordNode {
  id: ID!
  publicId: UUID!
  updatedAt: DateTime!
}`);

for (const [type, relatedType] of domains) {
  const field = type[0].toLowerCase() + type.slice(1);
  const relatedField = relatedType[0].toLowerCase() + relatedType.slice(1);

  schema.push(`enum ${type}State {
  ACTIVE
  ARCHIVED
  PENDING
}

input ${type}Filter {
  ids: [ID!]
  states: [${type}State!] = [ACTIVE]
  updatedAfter: DateTime
  and: [${type}Filter!]
}

type ${type} implements RecordNode {
  id: ID!
  publicId: UUID!
  updatedAt: DateTime!
  label: String!
  state: ${type}State!
  revision: BigInt!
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
  previousState: ${type}State
  record: ${type}!
}`);

  queryFields.push(
    `  ${field}Page(filter: ${type}Filter, first: Int = 20, after: String): ${type}Connection!`,
    `  search${type}(text: String!): [${type}SearchHit!]!`,
  );

  fragments.push(`fragment ${type}Summary on ${type} {
  id
  publicId
  label
  state
  updatedAt
  revision
  tags
}`);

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
          label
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

  mutationFields.push(
    `  set${type}State(id: ID!, state: ${type}State!): ${type}Event!`,
  );
  subscriptionFields.push(
    `  watch${type}(ids: [ID!]!): ${type}Event!`,
  );

  if (activityDomains.includes(type)) {
    operations.push(`mutation Set${type}State($id: ID!, $state: ${type}State!) {
  change: set${type}State(id: $id, state: $state) {
    occurredAt
    previousState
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

const directory = new URL('../parity/fixtures/90_stress_200_types/', import.meta.url);
await mkdir(directory, { recursive: true });

const files = {
  'schema.graphql': schema.join('\n\n'),
  'operations.graphql': [...fragments, ...operations].join('\n\n'),
  'config.json': '{}',
  'description.txt': 'Commerce operations schema with 200 explicitly defined types (123 objects, 1 interface, 24 unions, 24 enums, 24 inputs, 4 custom scalars) and 40 operations (24 queries, 8 mutations, 8 subscriptions).',
};

await Promise.all(
  Object.entries(files).map(([name, contents]) =>
    writeFile(new URL(name, directory), `${contents}\n`),
  ),
);
