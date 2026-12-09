#!/usr/bin/env node
// Generates parity/fixtures/92_stress_500_vue_ts_files:
// A realistic 500-file TypeScript + Vue SFC monorepo stress fixture (250 .vue + 250 .ts/.tsx)
// exercising parallel multi-file GraphQL document extraction.

import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const FIXTURE_DIR = resolve('parity/fixtures/92_stress_500_vue_ts_files');
const DOCS_DIR = join(FIXTURE_DIR, 'documents');

rmSync(FIXTURE_DIR, { recursive: true, force: true });
mkdirSync(DOCS_DIR, { recursive: true });

const DOMAINS = ['catalog', 'orders', 'billing', 'inventory', 'customers', 'shipping', 'analytics', 'support', 'warehouse', 'reports'];

const schema = `scalar DateTime
scalar JSON

enum RecordStatus {
  DRAFT
  ACTIVE
  ARCHIVED
}

interface Node {
  id: ID!
  updatedAt: DateTime!
}

type Account implements Node {
  id: ID!
  updatedAt: DateTime!
  name: String!
  email: String!
  status: RecordStatus!
}

type Product implements Node {
  id: ID!
  updatedAt: DateTime!
  sku: String!
  title: String!
  priceCents: Int!
  tags: [String!]!
  metadata: JSON
}

type OrderLine {
  id: ID!
  quantity: Int!
  product: Product!
}

type Order implements Node {
  id: ID!
  updatedAt: DateTime!
  code: String!
  status: RecordStatus!
  customer: Account!
  lines: [OrderLine!]!
}

union SearchHit = Account | Product | Order

input SearchFilter {
  query: String
  status: RecordStatus = ACTIVE
  limit: Int = 25
}

type Query {
  account(id: ID!): Account
  product(sku: String!): Product
  orders(filter: SearchFilter): [Order!]!
  search(query: String!): [SearchHit!]!
}

type Mutation {
  archiveOrder(id: ID!): Order
  updateProductPrice(sku: String!, priceCents: Int!): Product
}
`;

writeFileSync(join(FIXTURE_DIR, 'schema.graphql'), schema);
writeFileSync(
  join(FIXTURE_DIR, 'config.json'),
  JSON.stringify(
    {
      scalars: {
        DateTime: 'string',
        JSON: 'Record<string, unknown>',
      },
      useTypeImports: true,
    },
    null,
    2,
  ) + '\n',
);
writeFileSync(
  join(FIXTURE_DIR, 'description.txt'),
  '500-file TypeScript/TSX/Vue SFC monorepo stress fixture (250 .vue + 250 .ts/.tsx) exercising parallel GraphQL document extraction.\n',
);

for (let i = 1; i <= 500; i++) {
  const pad = String(i).padStart(3, '0');
  const domain = DOMAINS[(i - 1) % DOMAINS.length];
  const subDir = join(DOCS_DIR, domain);
  mkdirSync(subDir, { recursive: true });

  const kind = i % 4;
  let gqlBody;
  if (kind === 0) {
    gqlBody = `
  query FetchAccount${pad}($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`;
  } else if (kind === 1) {
    gqlBody = `
  query ListOrders${pad}($filter: SearchFilter) {
    orders(filter: $filter) {
      id
      code
      status
      customer {
        id
        name
      }
      lines {
        id
        quantity
        product {
          sku
          title
          priceCents
        }
      }
    }
  }
`;
  } else if (kind === 2) {
    gqlBody = `
  query SearchCatalog${pad}($query: String!) {
    search(query: $query) {
      __typename
      ... on Account {
        id
        name
      }
      ... on Product {
        id
        sku
        title
        metadata
      }
      ... on Order {
        id
        code
        status
      }
    }
  }
`;
  } else {
    gqlBody = `
  mutation UpdatePrice${pad}($sku: String!, $priceCents: Int!) {
    updateProductPrice(sku: $sku, priceCents: $priceCents) {
      id
      sku
      priceCents
      tags
      updatedAt
    }
  }
`;
  }

  if (i <= 250) {
    // Vue SFC (.vue)
    const tagStyle = i % 2 === 0 ? `graphql(\`${gqlBody}\`)` : `gql\`${gqlBody}\``;
    const vue = `<template>
  <section class="panel-${pad}">
    <h2>{{ title }}</h2>
  </section>
</template>

<script setup lang="ts">
// Domain: ${domain}, component #${pad}
const title = 'Panel ${pad}';
const DOC_${pad} = ${tagStyle};
</script>

<style scoped>
.panel-${pad} { padding: 8px; }
</style>
`;
    writeFileSync(join(subDir, `Component${pad}.vue`), vue);
  } else if (i <= 375) {
    // TypeScript (.ts) with /* GraphQL */ magic comment or graphql(/* GraphQL */ ...)
    const ts = `// Service module #${pad} (${domain})
const ignored = \`not graphql ${pad}\`;
export const DOC_${pad} = /* GraphQL */ \`${gqlBody}\`;
export function getTag${pad}(): string {
  return ignored;
}
`;
    writeFileSync(join(subDir, `service${pad}.ts`), ts);
  } else {
    // TSX (.tsx) with graphql(...)
    const tsx = `// React view #${pad} (${domain})
export const DOC_${pad} = graphql(\`${gqlBody}\`);

export function View${pad}() {
  return <div data-id="${pad}" />;
}
`;
    writeFileSync(join(subDir, `View${pad}.tsx`), tsx);
  }
}

console.log('Generated 500 document files in', DOCS_DIR);
