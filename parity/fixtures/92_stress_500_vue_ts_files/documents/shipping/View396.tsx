// React view #396 (shipping)
export const DOC_396 = graphql(`
  query FetchAccount396($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View396() {
  return <div data-id="396" />;
}
