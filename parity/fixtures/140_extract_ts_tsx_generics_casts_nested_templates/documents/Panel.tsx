import React from "react";

export function Panel() {
  const embedded = `wrap-${gql`
    query NestedGqlInTemplate {
      users { id }
    }
  `}-mid-${`#graphql
    query NestedHashInTemplate {
      users { name }
    }
  `}-end`;

  const typed = graphql<{ id: string }>(`
    query TsxGenericCall($id: ID!) {
      user(id: $id) {
        id
        active
      }
    }
  `);

  return <div data-embedded={embedded}>{String(typed)}</div>;
}
