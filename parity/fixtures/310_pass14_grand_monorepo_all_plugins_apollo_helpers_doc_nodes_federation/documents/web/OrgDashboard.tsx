import gql from 'graphql-tag';

export const ORG_DETAIL = gql`
  query LoadOrganization($lookup: OrgLookup!) {
    organization(lookup: $lookup) {
      ...OrgCard
      auditTrail @stream(initialCount: 3) {
        ...AuditLine
      }
    }
  }
`;
