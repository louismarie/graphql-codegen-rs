import React from "react";
export const ORG_QUERY = (/* GraphQL */ `
  query GetOrg($id: ID!) {
    org(id: $id) {
      id
      name
      tier
    }
  }
`) as const;
export const OrgBadge = () => <span>{String(ORG_QUERY)}</span>;
