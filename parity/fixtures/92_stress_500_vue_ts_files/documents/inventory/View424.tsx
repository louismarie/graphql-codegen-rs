// React view #424 (inventory)
export const DOC_424 = graphql(`
  query FetchAccount424($id: ID!) {
    account(id: $id) {
      id
      name
      email
      status
      updatedAt
    }
  }
`);

export function View424() {
  return <div data-id="424" />;
}
