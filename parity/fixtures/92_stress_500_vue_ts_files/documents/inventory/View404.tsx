// React view #404 (inventory)
export const DOC_404 = graphql(`
  query FetchAccount404($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View404() {
  return <div data-id="404" />;
}
