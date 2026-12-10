import { gql } from 'graphql-tag';
export const FIND_TENANT = gql`
  query FindTenant($lookup: TenantLookup!) {
    tenant(lookup: $lookup) {
      ...TenantCard
    }
  }
`;
export const LIST_TENANTS = gql`
  query ListTenants($first: Int!, $after: String) {
    tenants(first: $first, after: $after) {
      edges @stream(initialCount: 5, label: "tenantEdges") {
        cursor
        node {
          ...TenantCard @defer(label: "tenantCard")
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;
