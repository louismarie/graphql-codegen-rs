/* eslint-disable */
import * as types from './graphql';
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "fragment OrgCard on Organization {\n  id\n  slug\n  balance\n  createdAt\n}\n\nfragment AuditLine on AuditEvent {\n  id\n  action\n  occurredAt\n}": typeof types.OrgCardFragmentDoc,
    "\n  query LoadOrganization($lookup: OrgLookup!) {\n    organization(lookup: $lookup) {\n      ...OrgCard\n      auditTrail @stream(initialCount: 3) {\n        ...AuditLine\n      }\n    }\n  }\n": typeof types.LoadOrganizationDocument,
    "\n  query ListOrganizations($first: Int!, $after: String) {\n    organizations(first: $first, after: $after) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          ...OrgCard\n        }\n      }\n    }\n  }\n": typeof types.ListOrganizationsDocument,
    "\n  mutation CreditOrg($id: ID!, $amount: Money!) {\n    creditOrganization(id: $id, amount: $amount) {\n      ...OrgCard\n    }\n  }\n": typeof types.CreditOrgDocument,
    "\n  subscription WatchOrgAudit($orgId: ID!) {\n    auditEventLogged(orgId: $orgId) {\n      ...AuditLine\n    }\n  }\n": typeof types.WatchOrgAuditDocument,
};
const documents: Documents = {
    "fragment OrgCard on Organization {\n  id\n  slug\n  balance\n  createdAt\n}\n\nfragment AuditLine on AuditEvent {\n  id\n  action\n  occurredAt\n}": types.OrgCardFragmentDoc,
    "\n  query LoadOrganization($lookup: OrgLookup!) {\n    organization(lookup: $lookup) {\n      ...OrgCard\n      auditTrail @stream(initialCount: 3) {\n        ...AuditLine\n      }\n    }\n  }\n": types.LoadOrganizationDocument,
    "\n  query ListOrganizations($first: Int!, $after: String) {\n    organizations(first: $first, after: $after) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          ...OrgCard\n        }\n      }\n    }\n  }\n": types.ListOrganizationsDocument,
    "\n  mutation CreditOrg($id: ID!, $amount: Money!) {\n    creditOrganization(id: $id, amount: $amount) {\n      ...OrgCard\n    }\n  }\n": types.CreditOrgDocument,
    "\n  subscription WatchOrgAudit($orgId: ID!) {\n    auditEventLogged(orgId: $orgId) {\n      ...AuditLine\n    }\n  }\n": types.WatchOrgAuditDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "fragment OrgCard on Organization {\n  id\n  slug\n  balance\n  createdAt\n}\n\nfragment AuditLine on AuditEvent {\n  id\n  action\n  occurredAt\n}"): (typeof documents)["fragment OrgCard on Organization {\n  id\n  slug\n  balance\n  createdAt\n}\n\nfragment AuditLine on AuditEvent {\n  id\n  action\n  occurredAt\n}"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query LoadOrganization($lookup: OrgLookup!) {\n    organization(lookup: $lookup) {\n      ...OrgCard\n      auditTrail @stream(initialCount: 3) {\n        ...AuditLine\n      }\n    }\n  }\n"): (typeof documents)["\n  query LoadOrganization($lookup: OrgLookup!) {\n    organization(lookup: $lookup) {\n      ...OrgCard\n      auditTrail @stream(initialCount: 3) {\n        ...AuditLine\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ListOrganizations($first: Int!, $after: String) {\n    organizations(first: $first, after: $after) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          ...OrgCard\n        }\n      }\n    }\n  }\n"): (typeof documents)["\n  query ListOrganizations($first: Int!, $after: String) {\n    organizations(first: $first, after: $after) {\n      totalCount\n      pageInfo {\n        hasNextPage\n        endCursor\n      }\n      edges {\n        cursor\n        node {\n          ...OrgCard\n        }\n      }\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  mutation CreditOrg($id: ID!, $amount: Money!) {\n    creditOrganization(id: $id, amount: $amount) {\n      ...OrgCard\n    }\n  }\n"): (typeof documents)["\n  mutation CreditOrg($id: ID!, $amount: Money!) {\n    creditOrganization(id: $id, amount: $amount) {\n      ...OrgCard\n    }\n  }\n"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  subscription WatchOrgAudit($orgId: ID!) {\n    auditEventLogged(orgId: $orgId) {\n      ...AuditLine\n    }\n  }\n"): (typeof documents)["\n  subscription WatchOrgAudit($orgId: ID!) {\n    auditEventLogged(orgId: $orgId) {\n      ...AuditLine\n    }\n  }\n"];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;