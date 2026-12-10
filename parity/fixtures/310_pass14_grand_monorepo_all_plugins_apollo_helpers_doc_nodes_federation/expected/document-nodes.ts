import { gql } from '@apollo/client';
export const FragOrgCardNode = /*#__PURE__*/ gql`
    fragment OrgCard on Organization {
  id
  slug
  balance
  createdAt
}
    `;
export const FragAuditLineNode = /*#__PURE__*/ gql`
    fragment AuditLine on AuditEvent {
  id
  action
  occurredAt
}
    `;
export const GqlLoadOrganizationNode = /*#__PURE__*/ gql`
    query LoadOrganization($lookup: OrgLookup!) {
  organization(lookup: $lookup) {
    ...OrgCard
    auditTrail @stream(initialCount: 3) {
      ...AuditLine
    }
  }
}
    ${FragOrgCardNode}
${FragAuditLineNode}`;
export const GqlListOrganizationsNode = /*#__PURE__*/ gql`
    query ListOrganizations($first: Int!, $after: String) {
  organizations(first: $first, after: $after) {
    totalCount
    pageInfo {
      hasNextPage
      endCursor
    }
    edges {
      cursor
      node {
        ...OrgCard
      }
    }
  }
}
    ${FragOrgCardNode}`;
export const GqlCreditOrgNode = /*#__PURE__*/ gql`
    mutation CreditOrg($id: ID!, $amount: Money!) {
  creditOrganization(id: $id, amount: $amount) {
    ...OrgCard
  }
}
    ${FragOrgCardNode}`;
export const GqlWatchOrgAuditNode = /*#__PURE__*/ gql`
    subscription WatchOrgAudit($orgId: ID!) {
  auditEventLogged(orgId: $orgId) {
    ...AuditLine
  }
}
    ${FragAuditLineNode}`;