import gql from 'graphql-tag';

export const CREDIT_ORG = gql`
  mutation CreditOrg($id: ID!, $amount: Money!) {
    creditOrganization(id: $id, amount: $amount) {
      ...OrgCard
    }
  }
`;

export const WATCH_AUDIT = gql`
  subscription WatchOrgAudit($orgId: ID!) {
    auditEventLogged(orgId: $orgId) {
      ...AuditLine
    }
  }
`;
